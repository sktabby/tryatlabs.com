import { defineConfig } from "vite";
import fs from "node:fs";

// Phones need HTTPS to use the camera. Put your own key.pem and cert.pem in
// .certs/ for that (never commit them). Without them the dev server uses HTTP.
const key = "./.certs/key.pem";
const cert = "./.certs/cert.pem";
const https =
  fs.existsSync(key) && fs.existsSync(cert)
    ? { key: fs.readFileSync(key), cert: fs.readFileSync(cert) }
    : undefined;

export default defineConfig({
  server: { host: true, https },
});
