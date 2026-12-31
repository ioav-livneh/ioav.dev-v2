// Builds the previous version of the site (the terminal portfolio at
// github.com/ioav-livneh/ioav.dev) into public/v1/, where this site serves it
// at /v1/. The power button beside the monitor on the home page runs it on
// the monitor's screen (V1Screen.js). Run it again whenever v1 changes:
//
//   npm run build-v1            (latest main)
//   npm run build-v1 -- <ref>   (a branch, tag or commit)
//
// The output is plain static files, so it's committed with the rest of
// public/ and Vercel doesn't need to build v1 itself.

const { execSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const REPO = "https://github.com/ioav-livneh/ioav.dev";
const ref = process.argv[2] || "main";
const BASE = "/v1"; // where it's served from on this site
const OUT = path.join(__dirname, "..", "public", "v1");

// Added to v1's page when it's built for here:
// - links open in a new tab rather than inside the monitor (most sites
//   refuse to be shown in a frame anyway)
// - no glow following the pointer (v1's .cursor-glow), here or on the monitor
// - no "whoami" intro at the end of the welcome screen (INTRO_LINES in v1's
//   Terminal.js, the welcome block's last child): it ends at the command menu
// - Escape, or typing `exit` or `logout`, asks the page around it to power
//   the monitor off (V1Screen.js listens for "v1:power-off")
const EMBED = `<base target="_blank"><style>.cursor-glow, .welcome > :last-child { display: none !important; }</style><script>
(function () {
  if (window.parent === window) return;
  function powerOff() { window.parent.postMessage({ type: "v1:power-off" }, location.origin); }
  addEventListener("keydown", function (event) {
    if (event.key === "Escape") return powerOff();
    var field = document.getElementById("command-field");
    if (event.key === "Enter" && event.target === field && /^(exit|logout)$/.test(field.value.trim())) powerOff();
  });
})();
</script>`;

const run = (command, cwd) => execSync(command, { cwd, stdio: "inherit" });

const work = fs.mkdtempSync(path.join(os.tmpdir(), "ioav-v1-"));
try {
  const src = path.join(work, "v1");
  run(`git clone --quiet ${REPO} "${src}"`);
  run(`git checkout --quiet ${JSON.stringify(ref)}`, src);

  run("npm ci --no-audit --no-fund --loglevel=error", src);
  execSync("npm run build", {
    cwd: src,
    stdio: "inherit",
    env: { ...process.env, PUBLIC_URL: BASE, GENERATE_SOURCEMAP: "false", CI: "false" },
  });

  const build = path.join(src, "build");
  const index = path.join(build, "index.html");
  const html = fs.readFileSync(index, "utf8");
  if (!html.includes("</head>")) throw new Error("No </head> in v1's index.html");
  fs.writeFileSync(index, html.replace("</head>", `${EMBED}</head>`));
  // v1's [resume] link is /resume.pdf, which is this site's own resume
  // (public/resume.pdf, also the navbar's Resume button), so no second copy
  fs.rmSync(path.join(build, "resume.pdf"), { force: true });

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.cpSync(build, OUT, { recursive: true });
  const commit = execSync("git rev-parse --short HEAD", { cwd: src }).toString().trim();
  console.log(`\nBuilt v1 (${commit}) into public/v1/`);
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}
