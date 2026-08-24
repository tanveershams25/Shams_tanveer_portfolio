Drop project screenshots in this folder, named to match each project's slug:

  eye-head-movement-ai.png
  picorv32-vlsi.png
  drip-to-sip.png
  air-quality-enhancing-system.png
  smart-agriculture-iot.png
  fire-extinguisher-bot.png
  opengenius.png
  prepare-buddy.png
  tx-rx.png

Then set the matching screenshotUrl in data/projects.ts, e.g.:

  screenshotUrl: "/projects/picorv32-vlsi.png",

Recommended aspect ratio: 16:9 (cards crop to aspect-video).
Once a project has no screenshotUrl set, its card just skips the image — no
code change needed for projects without one.
