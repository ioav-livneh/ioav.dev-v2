// How the CRT monitor is framed and turned, shared by the 3D scene
// (crtMonitorScene.js), the poster image rendered with it (public/crt-monitor.webp)
// and the page elements laid over it (CrtMonitor.js). No Three.js here, so the
// screen and the power button can be placed before the 3D scene has loaded.
//
// Model units: the bezel is 1 wide, the foot stands on y = 0, +Z faces you.

const DEG = Math.PI / 180;

// The visible screen: centre on the glass, size and corner radius (from the
// model's screen socket, see crtMonitorModel.js)
export const SCREEN = { center: [-0.0035, 0.6099, -0.0278], width: 0.8137, height: 0.6081, cornerRadius: 0.044 };

// The power button on the chin (its face, and the ring around it), which turns v1
// on. Keep in step with "power-button" in crtMonitorModel.js.
export const POWER_BUTTON = { center: [0.2786, 0.222, 0.0075], radius: 0.036 };

// The monitor turns about this point, near the middle of its body
export const PIVOT = [0, 0.5, -0.25];

// Angles in radians: yaw turns it left (-) or right (+), pitch tips its screen
// down (+) or up (-). At rest it's turned a little towards the headline on its
// left and tipped slightly down, so its side and top show it's solid. The
// pointer turns it up to FOLLOW further either way, to face the pointer.
export const REST = { yaw: -9 * DEG, pitch: 4 * DEG };
export const FOLLOW = { yaw: 9 * DEG, pitch: 5 * DEG };
export const FACING = { yaw: 0, pitch: 0 };

// The camera looks straight along -Z from the model's mid-height. The frame
// leaves room around the model (82% of the height) for it to turn.
const MODEL_HEIGHT = 1.02;
const FILL = 0.82;
export const CAMERA = {
  fov: 18,
  position: [0, MODEL_HEIGHT / 2, (MODEL_HEIGHT / FILL / 2) / Math.tan((18 * Math.PI) / 360)],
};

// A model point turned by `angles` about the pivot: pitch (about X) first, then
// yaw (about Y). Matches the scene's pivot group (rotation order "YXZ").
function turn([x, y, z], { yaw, pitch }) {
  const [px, py, pz] = PIVOT;
  const dx = x - px;
  const dy = y - py;
  const dz = z - pz;
  const y1 = dy * Math.cos(pitch) - dz * Math.sin(pitch);
  const z1 = dy * Math.sin(pitch) + dz * Math.cos(pitch);
  const x2 = dx * Math.cos(yaw) + z1 * Math.sin(yaw);
  const z2 = -dx * Math.sin(yaw) + z1 * Math.cos(yaw);
  return [px + x2, py + y1, pz + z2];
}

// Projects a point into a square frame `size` px wide: x and y in px from the
// frame's top left, and how many px one model unit covers at that depth
function project([x, y, z], size) {
  const [cx, cy, cz] = CAMERA.position;
  const focal = size / 2 / Math.tan((CAMERA.fov * Math.PI) / 360);
  const scale = focal / (cz - z);
  return { x: size / 2 + (x - cx) * scale, y: size / 2 - (y - cy) * scale, scale };
}

// The screen's box when the monitor faces you square on: its position and size
// in px, and its corner radius. The screen element is laid out at this size and
// then warped onto the turned screen (screenTransform).
export function screenRect(size) {
  const { x, y, scale } = project(SCREEN.center, size);
  return {
    left: x - (SCREEN.width / 2) * scale,
    top: y - (SCREEN.height / 2) * scale,
    width: SCREEN.width * scale,
    height: SCREEN.height * scale,
    radius: SCREEN.cornerRadius * scale,
  };
}

// The front of the monitor (the bezel: screen and chin, power button included)
// when it faces you: its box in px from the frame's top left. v1 zooms to fit it.
export const BEZEL = { left: -0.5, right: 0.5, bottom: 0.1828, top: 1.0193 };
export function bezelRect(size) {
  const topLeft = project([BEZEL.left, BEZEL.top, 0], size);
  const bottomRight = project([BEZEL.right, BEZEL.bottom, 0], size);
  return { left: topLeft.x, top: topLeft.y, width: bottomRight.x - topLeft.x, height: bottomRight.y - topLeft.y };
}

// A CSS matrix3d that maps a box `width` x `height` (its top left at 0,0) onto
// the four corners `quad` (top left, top right, bottom right, bottom left). A
// flat rectangle seen in perspective is exactly such a mapping (a homography).
function quadMatrix(width, height, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const h = (dx1 * dy3 - dx3 * dy1) / det;
  const a = (x1 - x0 + g * x1) / width;
  const b = (x3 - x0 + h * x3) / height;
  const d = (y1 - y0 + g * y1) / width;
  const e = (y3 - y0 + h * y3) / height;
  // With no perspective left (the monitor facing you), a flat 2D matrix: a 3D
  // one would have the browser draw v1 on the screen blurry once zoomed in
  if (Math.abs(g) < 1e-9 && Math.abs(h) < 1e-9) return `matrix(${[a, d, b, e, x0, y0].join(",")})`;
  return `matrix3d(${[a, d, 0, g / width, b, e, 0, h / height, 0, 0, 1, 0, x0, y0, 0, 1].join(",")})`;
}

// The transform that puts the screen element (laid out at screenRect's size, at
// the frame's top left) onto the screen of the monitor turned by `angles`
export function screenTransform(size, angles) {
  const { width, height } = screenRect(size);
  const [cx, cy, cz] = SCREEN.center;
  const w = SCREEN.width / 2;
  const h = SCREEN.height / 2;
  const corners = [[cx - w, cy + h], [cx + w, cy + h], [cx + w, cy - h], [cx - w, cy - h]].map(([x, y]) => {
    const point = project(turn([x, y, cz], angles), size);
    return [point.x, point.y];
  });
  return quadMatrix(width, height, corners);
}

// Where the power button falls on the monitor turned by `angles`: its centre
// and radius in px
export function powerButtonCircle(size, angles) {
  const { x, y, scale } = project(turn(POWER_BUTTON.center, angles), size);
  return { x, y, radius: POWER_BUTTON.radius * scale };
}
