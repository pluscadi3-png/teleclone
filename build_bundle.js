const fs = require("fs");
const path = require("path");

const VERSION = process.argv[2] || "66";

const CSS_FILES = [
  "css/variables.css",
  "css/layout.css",
  "css/chat.css",
  "css/modals.css",
  "css/settings.css",
  "css/auth.css",
  "css/bottomNav.css",
  "css/uiFixes.css"
];

const JS_FILES = [
  "js/store.js",
  "js/main.js",
  "js/botEngine.js",
  "js/chat.js",
  "js/social.js",
  "js/settings.js",
  "js/liveBridge.js",
  "js/bottomNav.js",
  "js/peerProfile.js",
  "js/downloadManager.js",
  "js/uiFixes.js",
  "js/voiceAndProfile.js",
  "js/offlineMode.js",
  "js/cameraCapture.js",
  "js/chatEnhancements.js",
  "js/proSettings.js",
  "js/proProfile.js",
  "js/smoothRenderFix.js",
  "js/optimisticSend.js",
  "js/googleAuth.js",
  "js/voiceCall.js",
  "js/conferenceCall.js",
  "js/pushNotifications.js",
  "js/mobileUxFix.js",
  "js/perfSmooth.js",
  "js/translator.js",
  "js/accountSwitchSmooth.js",
  "js/voiceChanger.js",
  "js/chatActions.js",
  "js/channelPro.js",
  "js/photoCropper.js",
  "js/videoEditor.js",
  "js/protectedMedia.js"
];

function minifyCssSafe(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

// Build css/bundle.css
let rawCssSize = 0;
const cssParts = CSS_FILES.map((f) => {
  if (!fs.existsSync(f)) throw new Error("Missing CSS file: " + f);
  const txt = fs.readFileSync(f, "utf8");
  rawCssSize += Buffer.byteLength(txt, "utf8");
  return minifyCssSafe(txt);
});
const cssBundle = cssParts.join("\n");
fs.writeFileSync("css/bundle.css", cssBundle, "utf8");
const minCssSize = Buffer.byteLength(cssBundle, "utf8");
console.log(
  "OK: Built css/bundle.css (" +
    CSS_FILES.length +
    " files: " +
    (rawCssSize / 1024).toFixed(1) +
    " KB -> " +
    (minCssSize / 1024).toFixed(1) +
    " KB)"
);

// Build js/bundle.js
let rawJsSize = 0;
const jsParts = JS_FILES.map((f) => {
  if (!fs.existsSync(f)) throw new Error("Missing JS file: " + f);
  const txt = fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  rawJsSize += Buffer.byteLength(txt, "utf8");
  return "/* === " + f + " === */\n" + txt + "\n;";
});
const jsBundle = jsParts.join("\n");
fs.writeFileSync("js/bundle.js", jsBundle, "utf8");
console.log(
  "OK: Built js/bundle.js (" +
    JS_FILES.length +
    " files: " +
    (rawJsSize / 1024).toFixed(1) +
    " KB -> 1 request)"
);

// Update index.html to load only css/bundle.css & js/bundle.js
let html = fs.readFileSync("index.html", "utf8").replace(/\r\n/g, "\n");

// Replace CSS links with single bundle link
let cssInserted = false;
html = html.replace(
  /^[ \t]*<link rel="stylesheet" href="css\/[a-zA-Z0-9_-]+\.css(?:\?v=\d+)?"\s*\/?>[ \t]*\n?/gm,
  () => {
    if (!cssInserted) {
      cssInserted = true;
      return '  <link rel="stylesheet" href="css/bundle.css?v=' + VERSION + '" />\n';
    }
    return "";
  }
);
if (!cssInserted) throw new Error("Could not find CSS link tags in index.html");

// Remove all individual local JS tags and place single bundle.js before </body>
html = html.replace(
  /^[ \t]*<script src="js\/[a-zA-Z0-9_-]+\.js(?:\?v=\d+)?"><\/script>[ \t]*\n?/gm,
  ""
);
if (!html.includes("</body>")) throw new Error("</body> not found in index.html");
html = html.replace(
  /<\/body>/,
  '  <script src="js/bundle.js?v=' + VERSION + '"></script>\n</body>'
);
fs.writeFileSync("index.html", html, "utf8");
console.log("OK: Updated index.html -> css/bundle.css?v=" + VERSION + " & js/bundle.js?v=" + VERSION);

// Update sw.js to precache only the 4 bundled shell items
if (fs.existsSync("sw.js")) {
  let sw = fs.readFileSync("sw.js", "utf8").replace(/\r\n/g, "\n");
  sw = sw.replace(/const SHELL_CACHE = "teleclone-shell-v\d+";/, 'const SHELL_CACHE = "teleclone-shell-v' + VERSION + '";');
  sw = sw.replace(
    /const PRECACHE_URLS = \[[\s\S]*?\];/,
    `const PRECACHE_URLS = [
  "/",
  "/css/bundle.css?v=${VERSION}",
  "/js/bundle.js?v=${VERSION}",
  "/logo.png"
];`
  );
  fs.writeFileSync("sw.js", sw, "utf8");
  console.log("OK: Updated sw.js PRECACHE_URLS (40 items -> 4 items, v" + VERSION + ")");
}
