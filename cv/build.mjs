// Gera assets/docs/CV_Gabriel_Benicio.pdf a partir de cv/cv.html.
// Uso: python3 -m http.server 8765 (na raiz) e depois node cv/build.mjs
// Precisa do playwright-core e de um Chromium (aqui, o Brave): ajuste os caminhos abaixo.
import { createRequire } from "module";
const require = createRequire(process.env.PW_DIR || "/home/bncgabriel/.npm-global/lib/node_modules/@playwright/cli/node_modules/");
const { chromium } = require("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.CHROME || "/opt/brave.com/brave/brave", headless: true });
const page = await browser.newPage();
await page.goto("http://localhost:8765/cv/cv.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "assets/docs/CV_Gabriel_Benicio.pdf", format: "A4", preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
await browser.close();
console.log("ok: assets/docs/CV_Gabriel_Benicio.pdf");
