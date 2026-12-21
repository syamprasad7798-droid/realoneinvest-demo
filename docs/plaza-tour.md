# Lexington RealOne Plaza

## Review the local showcase

Use Node 24 (tested with 24.24.0) and npm. Run `npm ci`, then `npm run dev -- --hostname 127.0.0.1 --port 3171`. Open [the showcase](http://127.0.0.1:3171/showcase/realone-plaza). For production testing use `npm run build` followed by `npm run start -- --hostname 127.0.0.1 --port 3172`. The existing site fetches Google fonts during build. No additional package or API token is required for local use.

Choose **Explore in 3D**. Drag or touch to take over the 7.8-second flight. On subsequent visits, or with reduced motion enabled, the experience opens directly on the overview. The settings menu replays the introduction. Open the current view name to choose a camera. The camera button pairs a calibrated-by-eye perspective with a historical photograph. Framing differs, especially in portrait. Use the pin control for clickable locations, the play control for a guided sequence, and the circular arrow to reset.

Choose **Start walking** to begin at the entrance between 10010 and 9964. In the tour, **Walk** enters the local frontage and **Aerial** returns to its overview. **All phases** shows the three destinations and the dotted route along Coit Road. Drag to look around and tap the chevron or clear pavement. A tap moves up to 12 model metres in about a second. The camera keeps its heading unless you turn it. A second tap retargets the walk. The mouse wheel moves a short distance. Movement stops on blur, Escape or loss of visibility. Nearby ground views glide between positions when there is clearance. Longer or obstructed changes between individual photographic viewpoints crossfade at eye level. The three phase destinations use continuous movement during a walk. Reduced motion skips automated camera travel. Tap the lower-left arrows for a short step or hold them to keep moving. With the scene focused, WASD moves, up and down walk, left and right turn, and Home resets. In the aerial view drag to orbit, pinch or scroll to zoom and Shift-drag or use two fingers to pan. Select a named viewpoint to restore photo comparison after moving freely. Use the X to exit the tour and release graphics resources. Without WebGL 2 users keep the aerial and gallery. A visitor can cancel startup. A missing texture, lost graphics context or 30-second startup timeout exposes the image gallery and a retry button.

## Scope and sources

The owner chose the whole complex visible in the January 2025 photos, including 9964 and 10030 Coit Road. No phase boundary is asserted. [RealOne's historical listing](https://realoneinvest.com/for-investment/lexington-phase-1/) associates Phase 1 with 9964 and describes a plan. The project records for other phases also reference 10030. The supplied Apple Maps redirect points to 10202–10426 at 33.162140, -96.767962. That range is not used as the site's address.

| Evidence | Use and confidence |
| --- | --- |
| RealOne aerials [front](../public/media/showcase/realone-plaza/drone-front.jpg), [corner](../public/media/showcase/realone-plaza/drone-corner.jpg) and [side](../public/media/showcase/realone-plaza/drone-side.jpg) | Six visible building groups, two cream corners, south patio and return, drive aisles, rooftop plant, rear wall, adjacent housing. The patio wing uses its own footprint within the southern group. |
| [9964](../public/media/showcase/realone-plaza/corner-tower.jpg), [paseo](../public/media/showcase/realone-plaza/paseo.jpg), [brick towers](../public/media/showcase/realone-plaza/towers.jpg) and [10030](../public/media/showcase/realone-plaza/storefronts-10030.jpg) | Window bands, metal shade structures, masonry, four rear awning bays at 10030, three rear brick towers and paver crossings. Addresses reproduce visible elevations. Photos do not verify occupancy today. |
| RealOne SharePoint [entrance](../public/media/showcase/realone-plaza/entrance.jpg), [10010](../public/media/showcase/realone-plaza/gateway.jpg), [10030](../public/media/showcase/realone-plaza/front-10030.jpg), [9984](../public/media/showcase/realone-plaza/front-9984.jpg) and [10050](../public/media/showcase/realone-plaza/front-10050.jpg) | Corner glazing, silver canopies and opposite tower placement at the central passage. Three awnings face the drive at 10030, mirrored at 9984. Two pairs flank the 10050 tower. Additional side and rear references informed the utility fittings, bays, pilasters and brick portals. Temporary construction equipment is omitted. |
| [Preliminary plan](../public/media/2026/01/phase-1-map.png-2023-04-27-05-05-36-5693-1.png), legacy phase maps and [brochure](../public/media/2026/01/Laxington_Phase_broucher.pdf), especially pages 4–6 | Check frontage, setbacks and row relationships against the photos. Drawings differ from the photographed development. Plans and future construction are excluded from current-state claims. |
| Reconstructed details | Every measurement, rear door, HVAC position, parking count, accessibility marking, vehicle, plant, curb, road width, light and shadow is approximate. No parcel, route, lease, compliance or tenant data should be inferred. The plan is a near-vertical perspective, unsuitable for measurement. |

Seven images came from the private repository at e62b40b. All 20 files in the supplied Phase 1 photo folder were reviewed, including a duplicate aerial (19 distinct files). Six additional RealOne images are included locally. The [rear path](../public/media/showcase/realone-plaza/rear-path.jpg) is WA0003 (2). The entrance is the dated WhatsApp photo, the 10010 glass source is “front old img.png” converted to JPEG, and the front elevations are WA0003 (12), (9) and (8), respectively. The sky and residential backdrop sample the front aerial. Window materials sample the corner, entrance, 10010, 10030 and 9984. The photographs record more than one stage of construction. Preserve the owner's rights and confirm public marketing clearance before release. The procedural meshes and material maps are authored locally. Existing Three.js (MIT), Lucide (ISC) and site fonts retain their upstream licenses. No external map pixels, scraped models or third-party texture packs ship. Look Around never rendered and the X video returned 403. Those references were not inspected visually. The research branch provides legacy content and screenshots but no additional matching 3D scan.

## Design decision

The old version mirrored the frontage, treated the paseo as a continuous strip, repeated detached houses, used two boxes per car and left a large map over the mobile viewport. Retain click-to-load Three.js, deterministic brick and stucco textures, brand typography and a photographic fallback. Rebuild geometry and controls independently of React.

| Method | Realism and accuracy | Development, performance and reuse |
| --- | --- | --- |
| Dense photo scan or splats | Strongest matching-angle detail with calibrated overlapping views. The available shots lack the continuous overlap needed to reconstruct every angle. | High capture and cleanup cost per site, heavy GPU and mobile streaming requirements. Separate collision and selection proxies needed. |
| Offline Blender scene with baked GLB and lightmaps | Good surface detail and occlusion if surveyed meshes and material references exist. Lighting changes require additional work. | Higher artist effort and asset maintenance. Optimized Meshopt and KTX2 delivery could scale well on phones. |
| Selected hybrid WebGL 2 | Editable dimensions and real glazing samples with interactive shadows and a photographic horizon. Repeated reflections, simple cars, foliage silhouettes and the horizon illusion are visible on close inspection. | Moderate modeling effort. Static meshes batch by material. Ground-level reflections share two render targets and the scene draws on demand. Reuse the viewer and replace the builder for each property. |

[Google's Immersive View research](https://research.google/blog/reconstructing-indoor-spaces-with-nerf/) illustrates the image coverage required for novel viewpoints. [Google Maps Platform's camera examples](https://mapsplatform.google.com/resources/blog/transform-your-maps-with-new-tools-for-immersive-3d-experiences-and-granular-place-information/) informed the controlled field of view. [Bruno Simon's interactive portfolio](https://bruno-simon.com/) is a reference for browser-controlled exploration. Here WebGL 2 fits the installed Three.js code and avoids a second rendering backend. A React renderer, external tiles, screen-space effects and mesh compression would add cost without addressing the missing source angles.

## Add a property

1. Collect rights-cleared photography and as-built survey or CAD. Confirm the actual footprint and date. Record source, date and uncertainty for each label. Keep proposed works and lease data separate.
2. Under `src/components/showcase/tour/`, copy `lexington.ts` and set the typed property ID, title, assets directory, bounds, sun, intro control points and views. Use Y up. In this model +Z faces the road and +X points south. Treat units as approximate metres. Keep the overview first and the frontage second for the portrait adjustment. A plan view points down. A walk camera needs a clear eye and target. Optional pins give world coordinates.
3. Put a `drone-corner.jpg` poster and referenced photos in the configured public directory. Add a lazy builder in the registry in `site-tour.tsx`. Implement the Site contract using `geometry.ts` and a property-specific grounds builder, or adapt a licensed GLB. Return the root with individual materials per mesh, obstacle rectangles, light-responsive materials and the distant scenery. A builder owns site geometry. The engine owns cameras, drawing, gestures, lighting and disposal.
4. Create the showcase route using the plaza example. Update the accessible gallery, metadata and source notes. Keep unverified content out of hotspots. Confirm all responsive crops, collisions, keyboard controls, fallback and lighting against the photos.

## Reflections, vehicles and surrounding buildings

At eye height, `reflections.ts` ranks visible window groups by their projected area and direction. The two most prominent planes get mirrored scene renders clipped at the glass. Fresnel-style weighting makes the reflection stronger at grazing angles while preserving the photographed surface detail. The two buffers are reused until the camera, lighting or quality changes. Marker graphics stay out of reflections. A single scene probe covers the other panes, vehicle finishes and aerial views. Mobile, Balanced, High and Ultra cap the longest mirror dimension at 384, 512, 832 and 1,280 pixels respectively. The builder supplies indexed, coplanar window quads with world-space positions and normals.

`vehicles.ts` generates parked SUV and sedan variations from body cross sections with separate glass, clear coat, trim, lights and wheels. `neighbourhood.ts` builds a row of hipped roofs behind the rear wall and along the side road. The geometry follows the architectural character visible in the photos. House positions, materials and window arrangements are illustrative. Keep the aerial horizon behind these nearer buildings. The curbside view illustrates the vehicle models. The rear path has a supplied reference photograph.

## QA and remaining work

Use Node 24. Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build`. Start the local production server and run the following checks.

```sh
node scripts/qa/plaza-motion.mjs
BASE=http://127.0.0.1:3172 CHANNEL=chrome node scripts/qa/plaza.mjs
```

The motion checks simulate input at 30, 60 and 120 Hz, deceleration, obstacles, reduced motion, focus loss and cleanup. The browser script writes screenshots to `test-results/plaza` unless OUT is supplied. It exercises all 14 views, labels, ground taps, short steps, camera settling, held walking, settings, photos, fullscreen, exit, repeat launch and WebGL failure. It also checks for shader errors and framebuffer feedback.

### Local production run, 17 December 2026

Headless Chrome on Apple M1, ANGLE Metal, device scale factor 1. Launch was measured from the launch click to the visible skip control, excluding initial page load. Browser animation callbacks were sampled for five seconds during the introduction and again while walking through the entrance. The numbers do not establish GPU presentation rate or physical phone performance.

| CSS viewport | Launch | Intro callbacks/s | Walking callbacks/s | Walking p95 interval |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 1,781 ms | 60.0 | 60.0 | 16.8 ms |
| 390 × 844, emulated touch | 923 ms | 60.0 | 60.0 | 16.7 ms |

Build, content resolution, typecheck and the scripted interaction checks passed. ESLint reported two existing unused-variable warnings in the research tools. RealOne Invest should verify publishing rights before any external use.

### Limitations

Nearby glass uses single-bounce reflections. Changes in the two selected reflection planes can be visible when turning. Photo textures retain some fixed highlights. Cars are stationary and their windshields share a reflection probe. The distant residential backdrop repeats as you orbit. Small fixtures and vegetation can still clip. This remains an approximate visual reconstruction with no Google imagery, measured depth or verified current tenancy. Physical iOS and Android testing, a survey and continuous overlapping walk and drone footage would help verify scale, surface detail and motion.

## Lexington Phases 2 and 3 · 18 December 2026

Both [the main address](http://127.0.0.1:3173/showcase/realone-plaza) and [the earlier Phases 2 and 3 link](http://127.0.0.1:3173/showcase/realone-plaza/phases-2-3) show the complete three-phase experience. Start the built server on port 3173 for these links. All 15 gallery images remain available without WebGL.

### Walking the entire frontage

Select **Start walking** at Phase 1. Under **Walk to**, select **2** to follow the front aisle out to the sidewalk, pass the Phase 3 frontage and stop facing 10402. Select **3** to walk back across the central drive. Choose **1** to reverse the route. **Slow** toggles a walking pace of about 1.8 model units per second. The default pace accelerates on long straight sections to shorten the trip. **Stop**, drag, tap, use the arrow pad or press a movement key to take over at the current position. A device requesting reduced motion goes directly to the selected destination. Free walking, including taps and keyboard controls, remains available across the whole frontage. The play button still runs the separate sequence of photographic viewpoints.

The builder loads both layouts into one Three.js scene. Each site retains its own material batches for frustum culling. The northern site is translated with the same offset for vertices, lights, barriers, viewpoints, reflection planes and pins. Both areas use one camera, a common Coit Road, one sky and a shared set of collision rectangles. The component stays mounted when crossing between phases. The route follows the sidewalk anchors in `lexington.ts`. `walk-route.ts` checks each segment for obstructions, searches a half-unit grid when needed, rounds clear corners and rotates toward the destination. The dotted overview shows the main route and omits local detours.

The photographs show an intervening parcel. Its width and landscape, the two sidewalk approaches, street furniture, background buildings and the alignment of the drives are approximations informed by the aerials and brochure page 5. The 300-unit drive separation is a modeling choice. This visualization does not establish a pedestrian right of way or provide real-world walking directions.

### Evidence and interpretation

RealOne supplied six aerial images in the combined “Phase 2 & 3” marketing folder. JPEG copies reside in `public/media/showcase/realone-plaza`. The names below refer to files there. RealOne retains the original photography rights. No SharePoint access link or credentials are needed to view these assets.

| File | Source and use |
| --- | --- |
| north-plan.jpg | Aerial Top view PNG. Nine footprints, two brick crossings, stall runs, sloped side road and fenced basin. |
| north-front.jpg | Top view 4K Edited. Frontage, median and driveway. |
| north-drive.jpg | Top view 2. Glazed corner volumes and the central axis. |
| north-crossings.jpg | Left tilt. 10402, awning rhythm, tower caps and sidewalk fixtures. |
| north-overview.jpg | Tilt zoom out. Site relationships, cover and residential horizon. |
| north-courts.jpg | Tilt. Back row, connected aisles, corner glazing and planting strips. |

The northern four footprints match the orientation of the [Phase 2 preliminary plan](../public/media/2025/12/phase-2-map.png-2023-04-27-05-03-55-9279.png) rotated to put Coit along the bottom. The five southern footprints match the arrangement on page 6 of the [combined brochure](../public/media/2026/01/Laxington_Phase_broucher.pdf) after the same rotation. The phase names are wayfinding aids. The photographs take precedence over the early plans. No legal boundary, surveyed distance, current occupancy or completion date is implied.

The northern site uses a separate footprint list, grounds, parking and collision layout. Both sites reuse the same facade components, glass samples, residential house builder, vehicle meshes and lighting. The combined folder contains only aerials. Ground details, side and rear treatments, glazing reflections, plantings, vehicles and the surrounding neighborhood are illustrative. Temporary construction machinery has been omitted.

Run both suites against the same built server. The second starts at the previously shared address and checks the northern viewpoints. Both suites verify continuous canvas identity, stop and resume controls, and reduced motion.

```sh
node scripts/qa/plaza-motion.mjs
BASE=http://127.0.0.1:3173 CHANNEL=chrome node scripts/qa/plaza.mjs
BASE=http://127.0.0.1:3173 CHANNEL=chrome PLAZA=north node scripts/qa/plaza.mjs
```

### Historical measurements before connecting the phases

In the 18 December local production run on an Apple M1, Chrome with ANGLE Metal reported 58.4 animation callbacks per second during the desktop intro and 60 while walking at 1440 × 900. At 390 × 844 with touch emulation the corresponding numbers were 60 and 59.8. The launch click to skip control took 1,044 ms and 919 ms respectively. These five-second samples use device scale 1 and do not measure physical phone performance. Measurements preceded a final adjustment to keep pin labels inside the viewport.

### Connected tour verification

In local Chrome on an Apple M1 using the optimized build, launch to the skip control took 1,316 ms at 1440 × 900 and 1,237 ms at 390 × 844 with touch emulation. Five-second samples recorded 60 animation callbacks per second while walking at each size. The 95th-percentile intervals were 16.8 ms and 16.7 ms respectively. The mobile result is an emulation on the Mac. Neither measurement demonstrates physical phone frame rates.

The desktop and touch walkthrough checks traveled from Phase 1 to 2, then to 3, at normal motion settings. The first leg took about 36 seconds at the default pace. A separate simulation sampled the camera at 30 Hz against the generated collision rectangles. All 63 routes from 21 walking viewpoints to the three phase entrances completed without entering an obstacle. The browser checks also cover stopping, taking over with the keyboard and changing pace.
