import * as T from "three";
import type { Site } from "./site-types";

// The builder merges the pane quads in world space. Group coplanar panes
// so a whole elevation shares one camera, regardless of its window count.
function elevations(site: Site) {
  const planes: { plane: T.Plane; panels: T.Box3[]; score: number }[] = [];
  site.root.traverse((obj) => {
    if (!(obj instanceof T.Mesh) || !site.glass.includes(obj.material) || !obj.material.map) return;
    const { position, normal } = obj.geometry.attributes;
    for (let i = 0; i < position.count; i += 4) {
      const n = new T.Vector3().fromBufferAttribute(normal, i);
      const box = new T.Box3();
      for (let j = 0; j < 4; j++) box.expandByPoint(new T.Vector3().fromBufferAttribute(position, i + j));
      const centre = box.getCenter(new T.Vector3());
      let group = planes.find((g) => g.plane.normal.dot(n) > 0.999 && Math.abs(g.plane.distanceToPoint(centre)) < 0.075);
      if (!group) {
        group = { plane: new T.Plane().setFromNormalAndCoplanarPoint(n, centre), panels: [], score: 0 };
        planes.push(group);
      }
      group.panels.push(box);
    }
  });
  return planes;
}

function channel() {
  const buffer = new T.WebGLRenderTarget(1, 1, { depthBuffer: true, samples: 2 });
  return { buffer, plane: { value: new T.Vector4(0, 0, 0, 999) }, projection: { value: new T.Matrix4() }, image: { value: null as T.Texture | null } };
}

export function storefrontReflections(renderer: T.WebGLRenderer, scene: T.Scene, site: Site) {
  const groups = elevations(site);
  const slots = [channel(), channel()];
  const [a, b] = slots;
  const normal = new T.Vector3(),
    view = new T.Vector3(),
    point = new T.Vector3(),
    centre = new T.Vector3(),
    size = new T.Vector3();
  const mirror = new T.PerspectiveCamera(),
    frustum = new T.Frustum(),
    vp = new T.Matrix4();
  const clip = new T.Plane(),
    c = new T.Vector4(),
    q = new T.Vector4();
  const strength = { value: 0 };
  for (const m of site.glass) {
    if (!m.map) continue;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, {
        glazeA: a.image,
        glazeB: b.image,
        planeA: a.plane,
        planeB: b.plane,
        projA: a.projection,
        projB: b.projection,
        reflectionStrength: strength,
      });
      s.vertexShader =
        "varying vec3 panePosition;\n" +
        s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\npanePosition=(modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader =
        `
    varying vec3 panePosition;
    uniform vec4 planeA,planeB;
    uniform sampler2D glazeA,glazeB;
    uniform mat4 projA,projB;
    uniform float reflectionStrength;
    ` +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
    if(reflectionStrength>0.){
      vec4 p=vec4(panePosition,1.);
      float da=abs(dot(planeA,p)),db=abs(dot(planeB,p));
      if(min(da,db)<.08){
        vec4 v=da<db?projA*p:projB*p;
        vec2 coord=.5+.5*v.xy/v.w;
        vec3 reflected=da<db?texture2D(glazeA,coord).rgb:texture2D(glazeB,coord).rgb;
        float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
        vec3 tint=vec3(.76,.89,.98);
        float f=.18+.51*grazing;
        vec3 base=totalDiffuse*.37+totalSpecular*.19+totalEmissiveRadiance;
        outgoingLight=mix(outgoingLight,base*(1.-f)+tint*reflected*f,reflectionStrength);
      }
    }
    #include <opaque_fragment>`,
        );
    };
    m.needsUpdate = true;
  }
  function capture(camera: T.PerspectiveCamera, plane: T.Plane, slot: ReturnType<typeof channel>) {
    normal.copy(plane.normal);
    mirror.position.copy(camera.position).addScaledVector(normal, -2 * plane.distanceToPoint(camera.position));
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal);
    mirror.lookAt(point.copy(view).reflect(normal).add(mirror.position));
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    slot.projection.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    slot.plane.value.set(...normal.toArray(), plane.constant);
    // Lengyel oblique near plane. Clip away the wall behind the glass.
    clip.copy(plane);
    clip.constant -= 0.035;
    clip.applyMatrix4(mirror.matrixWorldInverse);
    c.set(...clip.normal.toArray(), clip.constant);
    q.set(Math.sign(c.x), Math.sign(c.y), 1, 1).applyMatrix4(camera.projectionMatrixInverse);
    c.multiplyScalar(2 / c.dot(q));
    const p = mirror.projectionMatrix.elements;
    p[2] = c.x;
    p[6] = c.y;
    p[10] = c.z + 1;
    p[14] = c.w;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    renderer.setRenderTarget(slot.buffer);
    renderer.render(scene, mirror);
  }
  // A pointer hover only moves the navigation marker. Keep the mirror
  // passes cached until the camera, lighting or quality actually changes.
  const lastView = new T.Matrix4(),
    lastProjection = new T.Matrix4();
  let lastResolution = -1;
  function update(camera: T.PerspectiveCamera, resolution: number) {
    camera.updateMatrixWorld();
    if (
      !renderer.shadowMap.needsUpdate &&
      lastResolution === resolution &&
      lastView.equals(camera.matrixWorld) &&
      lastProjection.equals(camera.projectionMatrix)
    )
      return;
    lastResolution = resolution;
    lastView.copy(camera.matrixWorld);
    lastProjection.copy(camera.projectionMatrix);
    // Unbind both textures during the mirror passes to avoid sampling the active target.
    strength.value = 0;
    for (const slot of slots) {
      slot.image.value = null;
      slot.plane.value.w = 999;
    }
    if (camera.position.y >= 10 || !resolution) return;
    camera.getWorldDirection(view);
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const g of groups) {
      const facing = g.plane.distanceToPoint(camera.position);
      const previous = g.score;
      g.score = 0;
      if (facing < 0.08 || facing > 35) continue;
      for (const box of g.panels) {
        if (!frustum.intersectsBox(box)) continue;
        box.getCenter(centre).sub(camera.position);
        const distance = centre.length();
        if (distance > 40) continue;
        box.getSize(size);
        g.score += ((size.y * (size.x + size.z) * facing) / Math.max(1, distance ** 3)) * (0.35 + 0.65 * Math.max(0, view.dot(centre.normalize())));
      }
      if (previous > 0) g.score *= 1.12;
    }
    groups.sort((x, y) => y.score - x.score);
    for (let i = 2; i < groups.length; i++) groups[i].score = 0;
    if (!groups[0]?.score) return;
    const target = renderer.getRenderTarget();
    const width = Math.round(resolution * Math.min(1, camera.aspect)),
      height = Math.round(resolution / Math.max(1, camera.aspect));
    for (const [i, slot] of slots.entries()) {
      if (!groups[i]?.score) break;
      slot.buffer.setSize(width, height);
      capture(camera, groups[i].plane, slot);
    }
    renderer.setRenderTarget(target);
    for (const [i, slot] of slots.entries()) if (groups[i]?.score) slot.image.value = slot.buffer.texture;
    strength.value = 1 - T.MathUtils.smoothstep(camera.position.y, 3, 10);
  }
  return {
    update,
    dispose() {
      for (const slot of slots) slot.buffer.dispose();
    },
  };
}
