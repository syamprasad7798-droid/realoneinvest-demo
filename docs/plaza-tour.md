# Lexington RealOne Plaza

## Review the local showcase

Use Node 24 (tested with 24.24.0) and npm. Run `npm ci`, then `npm run dev -- --hostname 127.0.0.1 --port 3171`. Open [the showcase](http://127.0.0.1:3171/showcase/realone-plaza). For production testing use `npm run build` followed by `npm run start -- --hostname 127.0.0.1 --port 3172`. The existing site fetches Google fonts during build. No new dependency, API token, hosted service or public deployment is involved.

Choose **Explore in 3D**. Drag or touch to take over the 7.8-second flight. On subsequent visits, or with reduced motion enabled, the experience opens directly on the overview. The settings menu replays the introduction. Open the current view name to choose a camera. The camera button pairs a calibrated-by-eye perspective with a historical photograph. Framing differs, especially in portrait. Use the pin control for clickable locations, the play control for a guided sequence, and the circular arrow to reset.

Choose **Start walking** to begin at the entrance between 10010 and 9964. In the tour, **Walk** returns to this entrance and **Aerial** returns to the overview. Drag to look around, then tap clear ground up to about 28 model metres away. A ring marks the destination. Moving stops when you take over or the viewer loses focus. Reduced motion skips automated camera travel. Tap the lower-left arrows for a short step or hold them to keep moving. With the scene focused, WASD moves, up and down walk, left and right turn, and Home resets. In the aerial view drag to orbit, pinch or scroll to zoom and Shift-drag or use two fingers to pan. Select a named viewpoint to restore photo comparison after moving freely. Use the X to exit the tour and release graphics resources. Without WebGL 2 users keep the aerial and gallery.

## Scope and sources

The owner chose the whole complex visible in the January 2025 photos, including 9964 and 10030 Coit Road. No phase boundary is asserted. [RealOne's historical listing](https://realoneinvest.com/for-investment/lexington-phase-1/) associates Phase 1 with 9964 and describes a plan. The project records for other phases also reference 10030. The supplied Apple Maps redirect points to 10202–10426 at 33.162140, -96.767962. That range is not used as the site's address.

| Evidence | Use and confidence |
| --- | --- |
| RealOne aerials [front](../public/media/showcase/realone-plaza/drone-front.jpg), [corner](../public/media/showcase/realone-plaza/drone-corner.jpg) and [side](../public/media/showcase/realone-plaza/drone-side.jpg) | Six visible building groups, two cream corners, south patio and return, drive aisles, rooftop plant, rear wall, adjacent housing. The patio wing uses its own footprint within the southern group. |
| [9964](../public/media/showcase/realone-plaza/corner-tower.jpg), [paseo](../public/media/showcase/realone-plaza/paseo.jpg), [brick towers](../public/media/showcase/realone-plaza/towers.jpg) and [10030](../public/media/showcase/realone-plaza/storefronts-10030.jpg) | Window bands, metal shade structures, masonry, four rear awning bays at 10030, three rear brick towers and paver crossings. Addresses reproduce visible elevations. Photos do not verify occupancy today. |
| RealOne SharePoint [entrance](../public/media/showcase/realone-plaza/entrance.jpg), [10010](../public/media/showcase/realone-plaza/gateway.jpg), [10030](../public/media/showcase/realone-plaza/front-10030.jpg), [9984](../public/media/showcase/realone-plaza/front-9984.jpg) and [10050](../public/media/showcase/realone-plaza/front-10050.jpg) | Corner glazing, silver canopies and opposite tower placement at the central passage. Three awnings face the drive at 10030, mirrored at 9984. Two pairs flank the 10050 tower. Additional side and rear references informed the utility fittings, bays, pilasters and brick portals. Temporary construction equipment is omitted. |
| [Preliminary plan](../public/media/2026/01/phase-1-map.png-2023-04-27-05-05-36-5693-1.png), legacy phase maps and [brochure](../public/media/2026/01/Laxington_Phase_broucher.pdf), especially pages 4–6 | Check frontage, setbacks and row relationships against the photos. Drawings differ from the photographed development. Plans and future construction are excluded from current-state claims. |
| Reconstructed details | Every measurement, rear door, HVAC position, parking count, accessibility marking, vehicle, plant, curb, road width, light and shadow is approximate. No parcel, route, lease, compliance or tenant data should be inferred. The plan is a near-vertical perspective, unsuitable for measurement. |

Seven images came from the private repository at e62b40b. All 20 files in the supplied Phase 1 photo folder were reviewed, including a duplicate aerial (19 distinct files). Five additional RealOne images are included locally. The entrance is the dated WhatsApp photo, the 10010 glass source is “front old img.png” converted to JPEG, and the front elevations are WA0003 (12), (9) and (8), respectively. The sky and residential backdrop sample the front aerial. Window materials sample the corner, entrance, 10010, 10030 and 9984. The photographs record more than one stage of construction. Preserve the owner's rights and confirm public marketing clearance before release. The procedural meshes and material maps are authored locally. Existing Three.js (MIT), Lucide (ISC) and site fonts retain their upstream licenses. No external map pixels, scraped models or third-party texture packs ship. Look Around never rendered and the X video returned 403. Those references were not inspected visually. The research branch provides legacy content and screenshots but no additional matching 3D scan.

## Design decision

The old version mirrored the frontage, treated the paseo as a continuous strip, repeated detached houses, used two boxes per car and left a large map over the mobile viewport. Retain click-to-load Three.js, deterministic brick and stucco textures, brand typography and a photographic fallback. Rebuild geometry and controls independently of React.

| Method | Realism and accuracy | Development, performance and reuse |
| --- | --- | --- |
| Dense photo scan or splats | Strongest matching-angle detail with calibrated overlapping views. The available shots lack the continuous overlap needed to reconstruct every angle. | High capture and cleanup cost per site, heavy GPU and mobile streaming requirements. Separate collision and selection proxies needed. |
| Offline Blender scene with baked GLB and lightmaps | Good surface detail and occlusion if surveyed meshes and material references exist. Lighting changes require additional work. | Higher artist effort and asset maintenance. Optimized Meshopt and KTX2 delivery could scale well on phones. |
| Selected hybrid WebGL 2 | Editable dimensions and real glazing samples with interactive shadows and a photographic horizon. Repeated reflections, simple cars, foliage silhouettes and the horizon illusion are visible on close inspection. | Moderate modeling effort. Geometry batches per material, a single probe and on-demand drawing avoid a large model download. Reuse the viewer and replace the builder for each property. |

[Google's Immersive View research](https://research.google/blog/reconstructing-indoor-spaces-with-nerf/) illustrates the image coverage required for novel viewpoints. [Google Maps Platform's camera examples](https://mapsplatform.google.com/resources/blog/transform-your-maps-with-new-tools-for-immersive-3d-experiences-and-granular-place-information/) informed the controlled field of view. [Bruno Simon's interactive portfolio](https://bruno-simon.com/) is a reference for browser-controlled exploration. Here WebGL 2 fits the installed Three.js code and avoids a second rendering backend. A React renderer, external tiles, screen-space effects and mesh compression would add cost without addressing the missing source angles.

## Add a property

1. Collect rights-cleared photography and as-built survey or CAD. Confirm the actual footprint and date. Record source, date and uncertainty for each label. Keep proposed works and lease data separate.
2. Under `src/components/showcase/tour/`, copy `lexington.ts` and set the typed property ID, title, assets directory, bounds, sun, intro control points and views. Use Y up. In this model +Z faces the road and +X points south. Treat units as approximate metres. Keep the overview first and the frontage second for the portrait adjustment. A plan view points down. A walk camera needs a clear eye and target. Optional pins give world coordinates.
3. Put a `drone-corner.jpg` poster and referenced photos in the configured public directory. Add a lazy builder in the registry in `site-tour.tsx`. Implement the Site contract using `geometry.ts` and a property-specific grounds builder, or adapt a licensed GLB. Return the root with individual materials per mesh, obstacle rectangles, light-responsive materials and the distant scenery. A builder owns site geometry. The engine owns cameras, drawing, gestures, lighting and disposal.
4. Create the showcase route using the plaza example. Update the accessible gallery, metadata and source notes. Keep unverified content out of hotspots. Confirm all responsive crops, collisions, keyboard controls, fallback and lighting against the photos.

## QA and remaining work

Run `npm run typecheck`, `npm run lint`, `npm run build`, then start the local production server and run:

```sh
BASE=http://127.0.0.1:3172 CHANNEL=chrome node scripts/qa/plaza.mjs
```

The script writes to `test-results/plaza` unless OUT is supplied. It checks the initial poster, intro skip, 12 views, pin selection, direct walk entry, ground taps, short steps, held keyboard movement, canvas fit, quality, evening, photography, fullscreen, tour controls, exit, second visit and WebGL failure. It measures elapsed time from invoking the launch click to seeing the skip control and browser animation callback cadence for five seconds. This excludes page load, does not measure GPU presentation and uses no network throttling. A simulated touch viewport on this Mac cannot establish phone performance.

The approach uses a single local reflection probe, raster shadows updated on lighting or quality changes, material batching, generated bump and roughness detail, approximate contact patches and a fixed photographic background. Mobile through Ultra change the resolution cap and shadow atlas. There is no HDR panorama, baked GI, photogrammetric depth or moving traffic. A full orbit reveals repeated distant housing, simplified side and rear elevations and incomplete peripheral landscaping. Collision rectangles cover buildings, the patio, planted beds and cars. Small fixtures, individual trees and curbs can still clip. The biggest accuracy gains would come from a dimensioned plan, overlapping low and high drone orbits, more overlapping side views and a street-level panorama. Validate on physical iOS and Android devices before launch.

### Local production run, 17 December 2026

Headless Google Chrome, ANGLE Metal on Apple M1, device scale factor 1, final run per size. These measurements reflect the local setup.

| CSS viewport | Launch to skip control | Five-second callback rate | p95 frame interval |
| --- | ---: | ---: | ---: |
| 1440 × 900 | 791 ms | 60.0/s | 16.7 ms |
| 390 × 844, emulated touch | 687 ms | 60.0/s | 16.8 ms |

Build, content resolution, typecheck and the scripted interaction checks passed. ESLint reported two unused-variable warnings in the pre-existing research tools and no errors. The visual review corrected the old mirrored geometry, overlapping skyline images, daytime window emission, car placements obstructing views, camera framing and abrupt changes in altitude. The signed-in review also corrected the 10030 front / rear pairing, cleared trees from the middle row, narrowed the planted strips, adjusted glazing samples, and kept the controls visible after starting a walk on the emulated phone. Compare each view against its corresponding photograph before using it externally. The quality goal of photorealism remains open.
