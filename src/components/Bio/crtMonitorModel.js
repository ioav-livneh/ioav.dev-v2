// The CRT monitor on the home page, as an editable Three.js model.
//
// Reconstructed from a single front photo with img2threejs
// (https://github.com/img2threejs/img2threejs, Apache-2.0): every part's size and
// position was measured from the photo (units: the bezel is 1 wide, the foot stands
// on y = 0, +Z faces the viewer), then built and reviewed pass by pass against it.
// The cabinet's depth and the tube housing behind it are not in the photo, so they
// are estimates. This file was generated from the final spec;
// change a value here to change the model. The screen's position and size, for
// placing things on it, are in crtMonitorView.js.
import * as THREE from "three";

// Satin beige plastic, dark CRT glass and the unlit LED / button gaps, with colours
// calibrated against the photo under the lighting in crtMonitorScene.js. The
// glass reflects the room more weakly (envMapIntensity): seen straight on, as on
// the page, full strength washed it out to grey where the photo is charcoal.
export const MATERIALS = {
  "housing-plastic": {
    "color": "#9F9274",
    "roughness": 0.68,
    "metalness": 0.0,
    "clearcoat": 0.0,
    "clearcoatRoughness": 0.25,
    "ior": 1.5
  },
  "screen-glass": {
    "color": "#151412",
    "roughness": 0.6,
    "metalness": 0.0,
    "clearcoat": 0.2,
    "clearcoatRoughness": 0.18,
    "ior": 1.5,
    "envMapIntensity": 0.4
  },
  "power-icon": {
    "color": "#6B6760",
    "roughness": 0.5,
    "metalness": 0.0,
    "clearcoat": 0.0,
    "clearcoatRoughness": 0.25,
    "ior": 1.5
  },
  "power-led": {
    "color": "#8A7434",
    "roughness": 0.3,
    "metalness": 0.0,
    "clearcoat": 0.4,
    "clearcoatRoughness": 0.15,
    "ior": 1.5,
    "emissive": "#4ED37F",
    "emissiveIntensity": 0
  },
  "led-off": {
    "color": "#55514A",
    "roughness": 0.28,
    "metalness": 0.0,
    "clearcoat": 0.2,
    "clearcoatRoughness": 0.18,
    "ior": 1.5
  }
};

const PARTS = [{"id":"bezel","material":"housing-plastic","position":[0.0,0.6011,-0.07],"shape":{"type":"extrude","points":[[0.5,-0.39325],[0.49952,-0.39813],[0.4981,-0.40282],[0.49579,-0.40714],[0.49268,-0.41093],[0.48889,-0.41404],[0.48457,-0.41635],[0.47988,-0.41777],[0.475,-0.41825],[-0.475,-0.41825],[-0.47988,-0.41777],[-0.48457,-0.41635],[-0.48889,-0.41404],[-0.49268,-0.41093],[-0.49579,-0.40714],[-0.4981,-0.40282],[-0.49952,-0.39813],[-0.5,-0.39325],[-0.5,0.39325],[-0.49952,0.39813],[-0.4981,0.40282],[-0.49579,0.40714],[-0.49268,0.41093],[-0.48889,0.41404],[-0.48457,0.41635],[-0.47988,0.41777],[-0.475,0.41825],[0.475,0.41825],[0.47988,0.41777],[0.48457,0.41635],[0.48889,0.41404],[0.49268,0.41093],[0.49579,0.40714],[0.4981,0.40282],[0.49952,0.39813],[0.5,0.39325]],"holes":[[[0.42435,0.28385],[0.42339,0.2936],[0.42054,0.30298],[0.41592,0.31163],[0.40971,0.31921],[0.40213,0.32542],[0.39348,0.33004],[0.3841,0.33289],[0.37435,0.33385],[-0.38135,0.33385],[-0.3911,0.33289],[-0.40048,0.33004],[-0.40913,0.32542],[-0.41671,0.31921],[-0.42292,0.31163],[-0.42754,0.30298],[-0.43039,0.2936],[-0.43135,0.28385],[-0.43135,-0.26625],[-0.43039,-0.276],[-0.42754,-0.28538],[-0.42292,-0.29403],[-0.41671,-0.30161],[-0.40913,-0.30782],[-0.40048,-0.31244],[-0.3911,-0.31529],[-0.38135,-0.31625],[0.37435,-0.31625],[0.3841,-0.31529],[0.39348,-0.31244],[0.40213,-0.30782],[0.40971,-0.30161],[0.41592,-0.29403],[0.42054,-0.28538],[0.42339,-0.276],[0.42435,-0.26625]]],"depth":0.07}},{"id":"crt-screen","material":"screen-glass","position":[-0.0035,0.6099,-0.032],"shape":{"type":"box","size":[0.8437,0.6381,0.008]}},{"id":"bevel-outer","material":"housing-plastic","position":[-0.0035,0.6099,-0.019],"shape":{"type":"extrude","points":[[0.42985,-0.27155],[0.42878,-0.28238],[0.42563,-0.29279],[0.4205,-0.30238],[0.41359,-0.31079],[0.40518,-0.3177],[0.39559,-0.32283],[0.38518,-0.32598],[0.37435,-0.32705],[-0.37435,-0.32705],[-0.38518,-0.32598],[-0.39559,-0.32283],[-0.40518,-0.3177],[-0.41359,-0.31079],[-0.4205,-0.30238],[-0.42563,-0.29279],[-0.42878,-0.28238],[-0.42985,-0.27155],[-0.42985,0.27155],[-0.42878,0.28238],[-0.42563,0.29279],[-0.4205,0.30238],[-0.41359,0.31079],[-0.40518,0.3177],[-0.39559,0.32283],[-0.38518,0.32598],[-0.37435,0.32705],[0.37435,0.32705],[0.38518,0.32598],[0.39559,0.32283],[0.40518,0.3177],[0.41359,0.31079],[0.4205,0.30238],[0.42563,0.29279],[0.42878,0.28238],[0.42985,0.27155]],"holes":[[[0.41735,0.2653],[0.4164,0.27491],[0.4136,0.28415],[0.40905,0.29266],[0.40293,0.30013],[0.39546,0.30625],[0.38695,0.3108],[0.37771,0.3136],[0.3681,0.31455],[-0.3681,0.31455],[-0.37771,0.3136],[-0.38695,0.3108],[-0.39546,0.30625],[-0.40293,0.30013],[-0.40905,0.29266],[-0.4136,0.28415],[-0.4164,0.27491],[-0.41735,0.2653],[-0.41735,-0.2653],[-0.4164,-0.27491],[-0.4136,-0.28415],[-0.40905,-0.29266],[-0.40293,-0.30013],[-0.39546,-0.30625],[-0.38695,-0.3108],[-0.37771,-0.3136],[-0.3681,-0.31455],[0.3681,-0.31455],[0.37771,-0.3136],[0.38695,-0.3108],[0.39546,-0.30625],[0.40293,-0.30013],[0.40905,-0.29266],[0.4136,-0.28415],[0.4164,-0.27491],[0.41735,-0.2653]]],"depth":0.012}},{"id":"bevel-inner","material":"housing-plastic","position":[-0.0035,0.6099,-0.029],"shape":{"type":"extrude","points":[[0.41935,-0.2663],[0.41838,-0.2761],[0.41552,-0.28553],[0.41088,-0.29422],[0.40463,-0.30183],[0.39702,-0.30808],[0.38833,-0.31272],[0.3789,-0.31558],[0.3691,-0.31655],[-0.3691,-0.31655],[-0.3789,-0.31558],[-0.38833,-0.31272],[-0.39702,-0.30808],[-0.40463,-0.30183],[-0.41088,-0.29422],[-0.41552,-0.28553],[-0.41838,-0.2761],[-0.41935,-0.2663],[-0.41935,0.2663],[-0.41838,0.2761],[-0.41552,0.28553],[-0.41088,0.29422],[-0.40463,0.30183],[-0.39702,0.30808],[-0.38833,0.31272],[-0.3789,0.31558],[-0.3691,0.31655],[0.3691,0.31655],[0.3789,0.31558],[0.38833,0.31272],[0.39702,0.30808],[0.40463,0.30183],[0.41088,0.29422],[0.41552,0.28553],[0.41838,0.2761],[0.41935,0.2663]],"holes":[[[0.40685,0.26005],[0.406,0.26863],[0.4035,0.27689],[0.39943,0.2845],[0.39396,0.29116],[0.3873,0.29663],[0.37969,0.3007],[0.37143,0.3032],[0.36285,0.30405],[-0.36285,0.30405],[-0.37143,0.3032],[-0.37969,0.3007],[-0.3873,0.29663],[-0.39396,0.29116],[-0.39943,0.2845],[-0.4035,0.27689],[-0.406,0.26863],[-0.40685,0.26005],[-0.40685,-0.26005],[-0.406,-0.26863],[-0.4035,-0.27689],[-0.39943,-0.2845],[-0.39396,-0.29116],[-0.3873,-0.29663],[-0.37969,-0.3007],[-0.37143,-0.3032],[-0.36285,-0.30405],[0.36285,-0.30405],[0.37143,-0.3032],[0.37969,-0.3007],[0.3873,-0.29663],[0.39396,-0.29116],[0.39943,-0.2845],[0.4035,-0.27689],[0.406,-0.26863],[0.40685,-0.26005]]],"depth":0.012}},{"id":"cabinet","material":"housing-plastic","position":[0.0,0.5514,-0.23],"shape":{"type":"box","size":[0.8049,0.8357,0.33]}},{"id":"tube-housing","material":"housing-plastic","position":[0.0,0.5514,-0.39],"shape":{"type":"taperedSweep","stations":[{"position":[0,0,0],"rx":0.3823,"rz":0.3886,"twist":0},{"position":[0,-0.01,-0.2],"rx":0.2978,"rz":0.2925,"twist":0},{"position":[0,-0.03,-0.38],"rx":0.2012,"rz":0.1922,"twist":0}],"radialSegments":32,"capEnds":true}},{"id":"neck","material":"housing-plastic","position":[0.0,0.1257,-0.3],"shape":{"type":"cylinder","radiusTop":0.2619,"radiusBottom":0.2619,"height":0.0158}},{"id":"foot","material":"housing-plastic","position":[0.0,0.0,-0.56],"shape":{"type":"extrude","points":[[-0.31635,0],[-0.30135,0.065],[0.30135,0.065],[0.31635,0]],"holes":[],"depth":0.6}},{"id":"swivel-base","material":"housing-plastic","position":[0.0,0.063,-0.5],"shape":{"type":"extrude","points":[[-0.2812,0],[-0.26185,0.0548],[0.26185,0.0548],[0.2812,0]],"holes":[],"depth":0.4}},{"id":"chin-button-1","material":"housing-plastic","position":[-0.1098,0.222,0.0],"rotation":[1.5708,0,0],"shape":{"type":"lathe","points":[[0.00013,-0.005],[0.01762,-0.005],[0.01762,0.00187],[0.01313,0.00525],[0.0075,0.007],[0.00013,0.0075]],"segments":24}},{"id":"chin-button-2","material":"housing-plastic","position":[-0.0571,0.222,0.0],"rotation":[1.5708,0,0],"shape":{"type":"lathe","points":[[0.00013,-0.005],[0.01762,-0.005],[0.01762,0.00187],[0.01313,0.00525],[0.0075,0.007],[0.00013,0.0075]],"segments":24}},{"id":"chin-button-3","material":"housing-plastic","position":[-0.0062,0.222,0.0],"rotation":[1.5708,0,0],"shape":{"type":"lathe","points":[[0.00013,-0.005],[0.01762,-0.005],[0.01762,0.00187],[0.01313,0.00525],[0.0075,0.007],[0.00013,0.0075]],"segments":24}},{"id":"chin-button-4","material":"housing-plastic","position":[0.0466,0.222,0.0],"rotation":[1.5708,0,0],"shape":{"type":"lathe","points":[[0.00013,-0.005],[0.01762,-0.005],[0.01762,0.00187],[0.01313,0.00525],[0.0075,0.007],[0.00013,0.0075]],"segments":24}},{"id":"power-button","material":"housing-plastic","position":[0.2786,0.222,0.0],"rotation":[1.5708,0,0],"shape":{"type":"lathe","points":[[0.00013,-0.005],[0.0285,-0.005],[0.0285,0.00125],[0.026,0.00375],[0.02125,0.00687],[0.0125,0.00925],[0.00013,0.01]],"segments":32}},{"id":"power-led","material":"power-led","position":[0.23247,0.23087,0.00063],"shape":{"type":"ellipsoid","size":[0.01125,0.01125,0.00375]}},{"id":"chin-button-1-rim","material":"led-off","position":[-0.1098,0.222,0.00037],"shape":{"type":"ellipsoid","size":[0.044,0.044,0.002]}},{"id":"chin-button-2-rim","material":"led-off","position":[-0.0571,0.222,0.00037],"shape":{"type":"ellipsoid","size":[0.044,0.044,0.002]}},{"id":"chin-button-3-rim","material":"led-off","position":[-0.0062,0.222,0.00037],"shape":{"type":"ellipsoid","size":[0.044,0.044,0.002]}},{"id":"chin-button-4-rim","material":"led-off","position":[0.0466,0.222,0.00037],"shape":{"type":"ellipsoid","size":[0.044,0.044,0.002]}},{"id":"power-button-rim","material":"led-off","position":[0.2786,0.222,0.00037],"shape":{"type":"ellipsoid","size":[0.0645,0.0645,0.002]}},{"id":"power-button-ring","material":"housing-plastic","position":[0.2786,0.222,0.0015],"shape":{"type":"torus","radius":0.03275,"tube":0.00325}},{"id":"power-icon-arc","material":"power-icon","position":[0.2786,0.222,0.0095],"rotation":[0,0,2.0944],"shape":{"type":"torus","radius":0.01025,"tube":0.00131,"arc":5.23599}},{"id":"power-icon-bar","material":"power-icon","position":[0.2786,0.2285,0.00988],"shape":{"type":"box","size":[0.00262,0.0115,0.002]}},{"id":"power-led-cup","material":"housing-plastic","position":[0.23247,0.23087,0.001],"shape":{"type":"torus","radius":0.00725,"tube":0.00187}}];

// A loft through elliptical sections (the rear tube housing). Frames are carried
// along the path (parallel transport) so the surface never twists; faces wound
// outwards. From img2threejs's generated factory.
function taperedSweepGeometry({ stations, radialSegments = 10, capEnds = true }) {
  const radial = Math.max(3, radialSegments);
  const centres = stations.map((s) => new THREE.Vector3(...s.position));
  const tangents = centres.map((_, i) => {
    const t = centres[Math.min(centres.length - 1, i + 1)].clone().sub(centres[Math.max(0, i - 1)]);
    return t.lengthSq() < 1e-12 ? new THREE.Vector3(0, 1, 0) : t.normalize();
  });
  let ref = new THREE.Vector3(0, 0, 1);
  if (Math.abs(tangents[0].dot(ref)) > 0.9) ref = new THREE.Vector3(1, 0, 0);
  let carried = ref.clone().sub(tangents[0].clone().multiplyScalar(ref.dot(tangents[0]))).normalize();
  const normals = [];
  const binormals = [];
  for (const t of tangents) {
    const n = carried.clone().sub(t.clone().multiplyScalar(carried.dot(t)));
    if (n.lengthSq() < 1e-12) {
      const fallback = Math.abs(t.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      n.copy(fallback.sub(t.clone().multiplyScalar(fallback.dot(t))));
    }
    n.normalize();
    normals.push(n);
    binormals.push(new THREE.Vector3().crossVectors(t, n).normalize());
    carried = n;
  }
  const positions = [];
  const indices = [];
  const ringStart = [];
  stations.forEach((st, i) => {
    ringStart.push(positions.length / 3);
    for (let j = 0; j <= radial; j += 1) {
      const theta = (j / radial) * Math.PI * 2;
      const p = centres[i].clone()
        .add(normals[i].clone().multiplyScalar(Math.cos(theta) * st.rx))
        .add(binormals[i].clone().multiplyScalar(Math.sin(theta) * st.rz));
      positions.push(p.x, p.y, p.z);
    }
  });
  for (let i = 0; i < stations.length - 1; i += 1) {
    const a = ringStart[i];
    const b = ringStart[i + 1];
    for (let j = 0; j < radial; j += 1) {
      indices.push(a + j, a + j + 1, b + j, a + j + 1, b + j + 1, b + j);
    }
  }
  if (capEnds) {
    for (const end of [0, stations.length - 1]) {
      const centre = positions.length / 3;
      positions.push(centres[end].x, centres[end].y, centres[end].z);
      for (let j = 0; j < radial; j += 1) {
        if (end === 0) indices.push(centre, ringStart[end] + j + 1, ringStart[end] + j);
        else indices.push(centre, ringStart[end] + j, ringStart[end] + j + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function loop(points) {
  const path = new THREE.Path();
  points.forEach(([x, y], i) => (i === 0 ? path.moveTo(x, y) : path.lineTo(x, y)));
  return path;
}

function geometryFor(shape) {
  switch (shape.type) {
    case "extrude": {
      const outline = new THREE.Shape();
      shape.points.forEach(([x, y], i) => (i === 0 ? outline.moveTo(x, y) : outline.lineTo(x, y)));
      outline.holes = shape.holes.map(loop);
      return new THREE.ExtrudeGeometry(outline, { depth: shape.depth, bevelEnabled: false, steps: 1 });
    }
    case "lathe":
      return new THREE.LatheGeometry(
        shape.points.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y)),
        shape.segments,
      );
    case "box":
      return new THREE.BoxGeometry(...shape.size);
    case "ellipsoid":
      return new THREE.SphereGeometry(0.5, 32, 16).scale(...shape.size);
    case "torus":
      return new THREE.TorusGeometry(shape.radius, shape.tube, 12, 48, shape.arc ?? Math.PI * 2);
    case "cylinder":
      return new THREE.CylinderGeometry(shape.radiusTop, shape.radiusBottom, shape.height, 48);
    case "taperedSweep":
      return taperedSweepGeometry(shape);
    default:
      throw new Error(`Unknown shape ${shape.type}`);
  }
}

// The monitor as a THREE.Group, one named mesh per part. `environment` is the
// reflection map; each material takes it as its own envMap, since a material's
// envMapIntensity only scales its own map (not the scene's environment).
export function createCrtMonitor(environment = null) {
  const materials = Object.fromEntries(
    Object.entries(MATERIALS).map(([id, m]) => [
      id,
      new THREE.MeshPhysicalMaterial({
        envMap: environment,
        envMapIntensity: 1,
        ...m,
        color: new THREE.Color().setStyle(m.color, THREE.SRGBColorSpace),
        emissive: new THREE.Color().setStyle(m.emissive ?? "#000000", THREE.SRGBColorSpace),
      }),
    ]),
  );
  const group = new THREE.Group();
  group.name = "CRT monitor";
  for (const part of PARTS) {
    const mesh = new THREE.Mesh(geometryFor(part.shape), materials[part.material]);
    mesh.name = part.id;
    mesh.position.set(...part.position);
    if (part.rotation) mesh.rotation.set(...part.rotation);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
