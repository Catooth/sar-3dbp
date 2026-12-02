# Online 3D Bin Packing Replay Interface

A static GitHub Pages site for replaying online 3D bin packing trajectories in a
browser with WebGL enabled.

[Open Online 3D-BPP Lab](https://catooth.github.io/sar-3dbp/)

Replay guide: [English](https://catooth.github.io/sar-3dbp/guide/) · [简体中文](https://catooth.github.io/sar-3dbp/guide/zh.html)

## Deploy to GitHub Pages

1. Push the project files to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** and set **Source** to **Deploy from a branch**.
3. Select **main** and **/(root)**, then click **Save**.

The project site is served at `https://<owner>.github.io/<repository>/`.
The root `.nojekyll` file enables direct publication of the static files.

## Trajectory library

Select a bundled trajectory, then use **Play**, **Pause**, **Step**, and **Reset**
to control the replay. **Export current trajectory** downloads the current file.

When adding or removing bundled files, update `trajectories.json` to match
`histories/`. Keep trajectory URLs relative to the site root so they work under
the repository path on GitHub Pages.
