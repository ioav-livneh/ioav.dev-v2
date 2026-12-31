import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createCrtMonitor } from "./crtMonitorModel";
import { CAMERA, PIVOT, REST } from "./crtMonitorView";

// The lights the model's colours were matched to the photo under: a warm sky,
// a warm key from the upper left that casts soft shadows, a cool fill from the
// right and a rim from behind, plus a soft room reflection for the glass.
function addLights(scene) {
  scene.add(new THREE.HemisphereLight(0xfff0d6, 0x363b42, 0.72));

  const key = new THREE.DirectionalLight(0xffcf8a, 2.6);
  key.position.set(-4.5, 7.5, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.00025;
  key.shadow.normalBias = 0.018;
  key.shadow.radius = 7;
  Object.assign(key.shadow.camera, { near: 0.5, far: 30, left: -2.6, right: 2.6, top: 2.6, bottom: -2.6 });
  key.shadow.camera.updateProjectionMatrix();
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xa8c4ff, 0.42);
  fill.position.set(4, 3, 3.5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xfff1c4, 0.85);
  rim.position.set(0.5, 4.5, -6);
  scene.add(rim);
}

// The power button's parts, which move in together when it's pressed, and how far
const POWER_BUTTON_PARTS = ["power-button", "power-icon-arc", "power-icon-bar"];
const PRESS_DEPTH = 0.0035;
// The power light's colour while v1 is on: the accent (#4ed37f, App.css),
// a little brighter
const LED_ON = "#6adc94";
const BLACK = new THREE.Color(0, 0, 0);

// Draws the monitor into `container` (a square box), on a transparent canvas so
// the page shows behind it. It only draws again when something changes: the box's
// size, its angle, the power button being pressed, or its light. Returns
// { setAngles({ yaw, pitch }), setPressed(bool), setPowered(bool),
// setDetail(factor), dispose() }; dispose removes it and frees the GPU memory.
export function mountCrtMonitor(container, { onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const basePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(basePixelRatio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = "CrtMonitor-canvas";
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  addLights(scene);
  const model = createCrtMonitor(environment);
  // Turns about PIVOT: pitch first, then yaw (as crtMonitorView.js's maths)
  const pivot = new THREE.Group();
  pivot.position.set(...PIVOT);
  pivot.rotation.order = "YXZ";
  pivot.rotation.set(REST.pitch, REST.yaw, 0);
  model.position.set(-PIVOT[0], -PIVOT[1], -PIVOT[2]);
  pivot.add(model);
  scene.add(pivot);

  // Looks straight along -Z; the monitor turns, not the camera (crtMonitorView.js)
  const camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, 0.1, 20);
  camera.position.set(...CAMERA.position);

  const draw = () => {
    const size = container.clientWidth;
    if (!size) return;
    renderer.setSize(size, size, false);
    renderer.render(scene, camera);
  };

  container.appendChild(renderer.domElement);
  draw();
  onReady?.();
  const observer = new ResizeObserver(draw);
  observer.observe(container);

  const powerParts = POWER_BUTTON_PARTS.map((name) => model.getObjectByName(name));
  const restingZ = powerParts.map((part) => part.position.z);
  const led = model.getObjectByName("power-led").material;

  const setPressed = (pressed) => {
    powerParts.forEach((part, i) => {
      part.position.z = restingZ[i] - (pressed ? PRESS_DEPTH : 0);
    });
    draw();
  };
  // The light glows green while v1 is on, and is off otherwise. Lit, it skips
  // the tone mapping (which would wash it out to a pale mint) and shows exactly
  // LED_ON, plus the room's reflection on it.
  const ledOff = led.color.clone();
  const setPowered = (on) => {
    led.color.copy(on ? BLACK : ledOff);
    led.emissive.setStyle(LED_ON, THREE.SRGBColorSpace);
    led.emissiveIntensity = on ? 1 : 0;
    if (led.toneMapped === on) {
      led.toneMapped = !on;
      led.needsUpdate = true;
    }
    draw();
  };

  // Draws at `factor` times the usual resolution: while the page is zoomed in on
  // the monitor (v1), so it stays sharp
  const setDetail = (factor) => {
    renderer.setPixelRatio(basePixelRatio * factor);
    draw();
  };

  // Turns the monitor (angles in radians, see crtMonitorView.js)
  const setAngles = ({ yaw, pitch }) => {
    pivot.rotation.set(pitch, yaw, 0);
    draw();
  };

  const dispose = () => {
    observer.disconnect();
    renderer.domElement.remove();
    model.traverse((object) => {
      if (object.isMesh) object.geometry.dispose();
    });
    new Set(model.children.map((mesh) => mesh.material)).forEach((material) => material.dispose());
    environment.dispose();
    renderer.dispose();
  };
  return { setPressed, setPowered, setAngles, setDetail, dispose };
}
