const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");

const url = process.argv[2] || process.env.APP_URL;
if (!url) {
  console.error("Usage: npm run qr -- https://your-published-app-url");
  console.error("For Expo Go development, run: npx expo start --tunnel");
  process.exit(1);
}
const output = path.resolve(process.argv[3] || "athletes-edge-qr.png");
QRCode.toFile(output, url, {
  errorCorrectionLevel: "H",
  width: 900,
  margin: 2,
  color: { dark: "#111111", light: "#FFFFFF" }
}).then(() => {
  console.log(`QR code saved to ${output}`);
  console.log(`Encoded URL: ${url}`);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
