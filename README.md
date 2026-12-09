# THE BOSS — First Playable Prototype

A browser-based 3D prototype for **THE BOSS**, a mission-based party game.

## Current playable features

- 3D hotel lobby environment
- Third-person player character
- WASD movement and Shift to run
- Mouse-look camera (click the game to lock the pointer)
- Pick up and drop three objects with E
- Deliver objects to the glowing green target markers
- Four-minute mission timer
- Three mission objectives and win/lose screen
- Restartable mission

## Run locally

Because this project uses JavaScript modules, run it through a local web server rather than opening `index.html` directly.

If Python is installed:

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000`

## Publish with GitHub Pages

1. Create a new GitHub repository named `the-boss-game`.
2. Upload `index.html`, `style.css`, `game.js`, and `README.md` to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages settings.

## Controls

- `W A S D` — move
- `Mouse` — look around (click the game to enable mouse look)
- `E` — pick up / drop
- `Shift` — run

## Important limitations

This is the first playable single-player prototype. It does **not** yet include online multiplayer, a real boss-player role, character customization, all planned maps, or production-grade physics. The 3D library is loaded from jsDelivr, so an internet connection is required when playing.

## Next development steps

1. Add proper collision and jumping.
2. Improve the hotel room and add more interactive objects.
3. Add mission selection and a boss briefing screen.
4. Add more locations and mission types.
5. Implement real online multiplayer with a server-authoritative networking layer.
