// cypress.config.js  (put this file in the ROOT of boutique_frontend, next to package.json)

import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Your React app (npm run dev)
    baseUrl: "http://localhost:5173",
    // The API address and rooms page are in cypress/support/settings.js

    viewportWidth: 1280, // desktop size, so the full navbar is visible
    viewportHeight: 800,
    video: false,
  },
});
