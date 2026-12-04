# Athlete's Edge — Fitness App Prototype

A React Native / Expo school-project prototype based strictly on the supplied idea map, four wireframes, and mood board.

## Included screens

1. **Athlete's Edge (Home):** goals, start/stop training timer, weekly goal selector, and example schedule.
2. **Activity Tracker:** daily, weekly, and goal progress with simple bar-chart visuals.
3. **AI Assistant:** prompt-based search and sample responses.
4. **Profile:** training-since date, profile initials/photo placeholder, total hours, primary and secondary training purposes.
5. **Settings:** short prototype information page.

## Design palette

- Background: `#111111`
- Charcoal panels: `#202020` / `#292929`
- Athletic red: `#BF2F2F`
- Off-white: `#F0EEEA`
- Muted olive: `#686A52`
- Warm beige: `#BA9760`

## Requirements

- Node.js LTS
- VS Code
- Expo Go on your iPhone or Android phone

## Run the app

1. Extract this project folder.
2. Open the `athletes-edge` folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start Expo with a shareable development tunnel:

   ```bash
   npx expo start --tunnel
   ```

6. Expo displays a QR code in the terminal and the Expo developer tools. Open **Expo Go** on your phone and scan it. Keep the computer and Expo process running while people test the development version.

### QR code for classmates

The Expo QR is the easiest way to let classmates open the running prototype in Expo Go. It is a temporary development link and the Expo server must stay running.

For a standalone QR image after you publish/host the app, pass the final public URL to the included generator:

```bash
npm run qr -- https://your-published-app-url
```

This creates `athletes-edge-qr.png` in the project folder. Do not use a made-up URL: generate this QR only after you have a real hosted app URL. A QR code cannot make a locally running app publicly accessible by itself.

## Web preview

You can also try a browser preview:

```bash
npx expo start --web
```

## Prototype limitations

This version is a working front-end prototype. It uses sample progress/schedule values and local in-memory state. The AI Assistant uses predefined sample responses; it is not connected to a live AI model. There is no user account system, cloud database, wearable integration, or persistent cross-device storage yet. The running timer counts while the app is open. Those systems can be added later if the assignment requires them.

## Project files

- `App.tsx` — app screens, navigation, interactions and styling
- `app.json` — Expo app configuration
- `package.json` — dependencies and scripts
- `scripts/generate-qr.js` — generates a QR PNG from a real published URL
