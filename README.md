# Aditya Kumar | Scroll Studio
Use the separate Aditya-Scroll-Studio-v8.html file for a one-click local preview. This ZIP contains editable files for deployment.

## Local development on Windows
Extract the ZIP, open a terminal in the folder containing index.html and run python -m http.server 5173 --bind 127.0.0.1. Open http://127.0.0.1:5173 in Chrome. If your setup uses the Python launcher, replace python with py.

## Vercel
Check your public contact details in index.html first. From the same folder, with Node 22 installed, run npx vercel login and then npx vercel --prod. Choose the current directory, Other, no build command, and . for the output directory. Vercel will give you a public URL. No secrets are needed.

## Editing
Edit index.html for hero, projects, contact links and screenshots. Edit the matching links and case descriptions in app.js too. style.css contains the responsive layout and device framing. scene.js contains the original Three.js room, camera, chair, face, waves, clock and lighting. The scroll position drives both the WebGL scene and the Blender fallback. The fallback includes 49 rendered images and its clock is decorative. Reduced motion switches views without the camera sweep. The project screens use CSS perspective and actual captures, not live embedded sites.

CampusPass, CivicLens AI, PrismI and LNMIIT Scanner were captured from the linked apps. PrismI is cropped to the left side because the deployed illustration was unavailable. Rewiro uses its Google Play Library and Analytics images. Scanner marks, the outpass and CivicLens report pins are sample data. The scanner link may need time to start. Check the dated Play Store count before sharing. Licenses for Three.js and the fonts are included.

## Optional regeneration
After edits run python art/standalone.py from the site root to rebuild the offline HTML. To re-render the fallback frames, use a copy of this folder with Node 22.12+, Blender 4.3, ImageMagick and Bash installed. From the art folder run npm ci and bash bake.sh. The separate offline rendering model lives in art/make.mjs and the camera in art/render.py. Keep those aligned with your real-time model if you change it. The Blender job overwrites frames and takes several minutes. No artwork tooling is needed for deployment.

The sixth project, Ripple Effect, contains a lightweight Canvas 2D adaptation for offline previews. Original React and Three.js project at https://github.com/adi303330/Ripples-effect
