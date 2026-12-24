(() => {
  
  try {
// Procedural Textures (matched to reference photo)
  function makeWoodTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const shades = ['#c8a074', '#bc9367', '#c59d70', '#b88f64', '#cba57a', '#bf976b'];
    const ph = 256 / 8;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = shades[i % shades.length];
      ctx.fillRect(0, i * ph, 256, ph);
      ctx.strokeStyle = 'rgba(92, 62, 34, 0.16)';
      for (let g = 0; g < 9; g++) {
        const gy = i * ph + (g / 9) * ph;
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(256, gy + Math.sin(i + g) * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(85, 55, 28, 0.35)';
      ctx.fillRect(0, i * ph, 512, 2);
      ctx.fillRect(((i * 173 + 90) % 440) + 30, i * ph, 2, ph);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2.2, 2.2);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function makeConcreteTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c4bfb6';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 520; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(80,75,68,0.08)';
      ctx.fillRect((i * 97) % 512, (i * 193) % 512, (i % 5) * 3 + 2, (i % 3) * 2 + 2);
    }
    ctx.strokeStyle = 'rgba(90,85,78,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 128, 128); ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128); ctx.strokeRect(128, 128, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function makeScreenTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e3a5f'; ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#0f2744'; ctx.fillRect(0, 0, 256, 18);
    ctx.fillStyle = '#60a5fa'; ctx.fillRect(14, 34, 88, 8);
    ctx.fillStyle = '#93c5fd'; ctx.fillRect(14, 52, 118, 6); ctx.fillRect(14, 66, 70, 6);
    [28, 44, 38, 58, 48, 64].forEach((bh, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#818cf8';
      ctx.fillRect(148 + i * 15, 108 - bh, 10, bh);
    });
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  // Scene & Renderer
  const container = document.getElementById('canvas-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xede7dc);

  const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 160);
  const isMobile = window.matchMedia('(max-width: 800px), (pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.NoToneMapping;
  container.appendChild(renderer.domElement);

  // Materials
  const matWhite = new THREE.MeshStandardMaterial({ color: 0xebe8e2, roughness: 0.78 });
  const matWall = new THREE.MeshStandardMaterial({ color: 0xdcd7cf, roughness: 0.86 });
  const matWallCap = new THREE.MeshStandardMaterial({ color: 0xbbb5aa, roughness: 0.84 });
  const matPlinth = new THREE.MeshStandardMaterial({ color: 0xbcb6ab, roughness: 0.88 });
  const matConcrete = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(), roughness: 0.84 });
  const matWood = new THREE.MeshStandardMaterial({ map: makeWoodTexture(), roughness: 0.68 });
  const matWoodDark = new THREE.MeshStandardMaterial({ color: 0x946d47, roughness: 0.74 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.38, metalness: 0.52 });
  const matSofa = new THREE.MeshStandardMaterial({ color: 0xbcb2a2, roughness: 0.92 });
  const matSofaDark = new THREE.MeshStandardMaterial({ color: 0x9b907f, roughness: 0.92 });
  const matRug = new THREE.MeshStandardMaterial({ color: 0xa89f90, roughness: 0.96 });
  const matScreenFrame = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.32, metalness: 0.45 });
  const matScreenUI = new THREE.MeshStandardMaterial({ map: makeScreenTexture(), emissive: 0x1d4ed8, emissiveIntensity: 0.25, roughness: 0.35 });
  const matWarmLED = new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.62 });
  const matCyanGlow = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.2, roughness: 0.2 });
  const matHolo = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  const matHoloSoft = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false });
  const matGlass = new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.26, roughness: 0.1, depthWrite: false });
  const matGlassEtch = new THREE.MeshPhysicalMaterial({
    color: 0xdff7ff, transparent: true, opacity: 0.20,
    roughness: 0.24, metalness: 0.02, depthWrite: false,
    side: THREE.DoubleSide
  });
  const matWindowPane = new THREE.MeshStandardMaterial({ color: 0xdbeafe, emissive: 0xbfdbfe, emissiveIntensity: 0.18, roughness: 0.2 });

  // Static Architectural Lighting (Day / Dusk / Night presets)
  const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0x9c958b, 0.66);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfff5e4, 0.78);
  dirLight.position.set(-14, 22, 13);
  dirLight.castShadow = !isMobile;
  dirLight.shadow.mapSize.set(isMobile ? 512 : 1024, isMobile ? 512 : 1024);
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 70;
  const sd = 13.5;
  dirLight.shadow.camera.left = -sd; dirLight.shadow.camera.right = sd;
  dirLight.shadow.camera.top = sd; dirLight.shadow.camera.bottom = -sd;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.28);
  fillLight.position.set(14, 10, -12);
  scene.add(fillLight);

  const holoLight = new THREE.PointLight(0x38bdf8, isMobile ? 0 : 0.95, 12, 2);
  holoLight.position.set(0, 1.8, 1.0);
  if (!isMobile) scene.add(holoLight);

  const lampLights = [];
  [[-4.6, 3.2, -0.2], [-0.3, 3.4, -3.5], [4.4, 3.2, -0.8]].forEach(([x, y, z]) => {
    const pl = new THREE.PointLight(0xffcb74, isMobile ? 0 : 0.25, 11, 2);
    pl.position.set(x, y, z);
    if (!isMobile) { scene.add(pl); lampLights.push(pl); }
  });

  // The shadow-catching studio floor is desktop-only; mobile has no shadow map.
  if (!isMobile) {
    const studioFloor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.22 }));
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.52;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);
  }

  // Helpers
  const root = new THREE.Group();
  scene.add(root);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.14 });
  const addEdge = (m) => m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 35), lineMat));
  // Reuse identical primitive geometries to reduce allocations and memory on Android.
  const boxGeometryCache = new Map();
  const cylinderGeometryCache = new Map();

  function addBox(w, h, d, x, y, z, mat, parent = root, rx = 0, ry = 0, rz = 0, cast = true, edge = false) {
    const key = `${w}|${h}|${d}`;
    let geometry = boxGeometryCache.get(key);
    if (!geometry) { geometry = new THREE.BoxGeometry(w, h, d); boxGeometryCache.set(key, geometry); }
    const m = new THREE.Mesh(geometry, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    m.castShadow = cast && !isMobile; m.receiveShadow = !isMobile;
    if (edge) addEdge(m);
    parent.add(m);
    return m;
  }
  function addCyl(rt, rb, h, seg, x, y, z, mat, parent = root, cast = true) {
    const key = `${rt}|${rb}|${h}|${seg}`;
    let geometry = cylinderGeometryCache.get(key);
    if (!geometry) { geometry = new THREE.CylinderGeometry(rt, rb, h, seg); cylinderGeometryCache.set(key, geometry); }
    const m = new THREE.Mesh(geometry, mat);
    m.position.set(x, y, z); m.castShadow = cast && !isMobile; m.receiveShadow = !isMobile;
    parent.add(m);
    return m;
  }

  // Interactive hinged glass doors. Tap a door panel to toggle it open or closed.
  const doorControllers = [];
  function createHingedDoor(name, hingeX, hingeY, hingeZ, width, height, direction, openAngle) {
    const pivot = new THREE.Group();
    pivot.name = name + " hinge";
    pivot.position.set(hingeX, hingeY, hingeZ);
    const leaf = new THREE.Group();
    leaf.position.x = direction * width * 0.5;
    pivot.add(leaf);
    addBox(width, height, 0.075, 0, height * 0.5, 0, matFacadeGlass, leaf, 0, 0, 0, false);
    // Slim metal perimeter rails travel with the glass leaf.
    addBox(0.045, height, 0.10, -width * 0.5 + 0.025, height * 0.5, 0, matMetal, leaf, 0, 0, 0, false);
    addBox(0.045, height, 0.10, width * 0.5 - 0.025, height * 0.5, 0, matMetal, leaf, 0, 0, 0, false);
    addBox(width, 0.045, 0.10, 0, height - 0.025, 0, matMetal, leaf, 0, 0, 0, false);
    addBox(width, 0.035, 0.10, 0, 0.025, 0, matMetal, leaf, 0, 0, 0, false);
    addBox(width * 0.78, 0.095, 0.018, 0, height * 0.48, 0.052, matGlassEtch, leaf, 0, 0, 0, false);
    const handleX = direction * width * 0.30;
    addBox(0.035, 0.52, 0.065, handleX, height * 0.50, 0.075, matMetal, leaf, 0, 0, 0, false);
    addBox(0.13, 0.045, 0.07, handleX, height * 0.50 + 0.22, 0.075, matMetal, leaf, 0, 0, 0, false);
    // Invisible, raycastable touch surface keeps interaction reliable on phones.
    const hitArea = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 1.28, height * 1.08),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.001, colorWrite: false, depthWrite: false, side: THREE.DoubleSide })
    );
    hitArea.position.set(0, height * 0.5, 0.13);
    hitArea.renderOrder = 20;
    hitArea.frustumCulled = false;
    leaf.add(hitArea);
    const controller = {
      name, pivot, target: 0, openAngle, hitArea,
      doorwayX: hingeX + direction * width * 0.5,
      doorwayZ: hingeZ,
      autoOpenRadius: 1.65,
      autoCloseRadius: 2.35,
      agentPresence: false,
      manualOverrideUntil: 0
    };
    hitArea.userData.doorController = controller;
    doorControllers.push(controller);
    root.add(pivot);
    return controller;
  }

  // Hexagonal Plinth & Split Floor
  function hexShape(inset = 0) {
    const s = new THREE.Shape();
    const back = -6.2 + inset, left = -6.4 + inset, right = 6.4 - inset;
    const sh = 2.8 - inset * 0.5, tip = 6.3 - inset, fh = 2.9 - inset * 0.4;
    s.moveTo(left, -back); s.lineTo(right, -back); s.lineTo(right, -sh);
    s.lineTo(fh, -tip); s.lineTo(-fh, -tip); s.lineTo(left, -sh); s.closePath();
    return s;
  }
  const pGeo = new THREE.ExtrudeGeometry(hexShape(-0.48), { depth: 0.44, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
  pGeo.rotateX(-Math.PI / 2);
  const plinth = new THREE.Mesh(pGeo, matPlinth);
  plinth.position.y = -0.48; plinth.castShadow = true; plinth.receiveShadow = true;
  addEdge(plinth); root.add(plinth);

  const fGeo = new THREE.ExtrudeGeometry(hexShape(0), { depth: 0.16, bevelEnabled: false });
  fGeo.rotateX(-Math.PI / 2);
  const mainFloor = new THREE.Mesh(fGeo, matConcrete);
  mainFloor.position.y = -0.06; mainFloor.receiveShadow = true;
  addEdge(mainFloor); root.add(mainFloor);

  const wShape = new THREE.Shape();
  wShape.moveTo(1.15, 6.2); wShape.lineTo(6.38, 6.2); wShape.lineTo(6.38, -2.8);
  wShape.lineTo(2.9, -6.28); wShape.lineTo(1.15, -6.28); wShape.closePath();
  const wGeo = new THREE.ExtrudeGeometry(wShape, { depth: 0.03, bevelEnabled: false });
  wGeo.rotateX(-Math.PI / 2);
  const woodFloor = new THREE.Mesh(wGeo, matWood);
  woodFloor.position.y = 0.095; woodFloor.receiveShadow = true;
  root.add(woodFloor);
  addBox(5.2, 0.03, 3.6, -0.3, 0.105, -4.3, matWood, root, 0, 0, 0, false);

  // Glass perimeter facade: the reference shows an open-roof glass office cutaway.
  const matFacadeGlass = new THREE.MeshPhysicalMaterial({ color: 0xc9dce0, transparent: true, opacity: 0.16, roughness: 0.12, metalness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  function glassFacadeX(x1, x2, z, height) {
    const width = x2 - x1, mid = (x1 + x2) / 2;
    addBox(width, height, 0.045, mid, height / 2 + 0.08, z, matFacadeGlass, root, 0, 0, 0, false);
    addBox(width, 0.13, 0.13, mid, height + 0.08, z, matWallCap);
    addBox(width, 0.10, 0.10, mid, 0.12, z, matMetal);
    [x1, x2].forEach(x => addBox(0.10, height, 0.12, x, height / 2 + 0.08, z, matMetal));
    for (let x = x1 + 1.55; x < x2 - 0.4; x += 1.55) addBox(0.055, height, 0.12, x, height / 2 + 0.08, z, matMetal);
  }
  function glassFacadeZ(x, z1, z2, height) {
    const length = z2 - z1, mid = (z1 + z2) / 2;
    addBox(0.045, height, length, x, height / 2 + 0.08, mid, matFacadeGlass, root, 0, 0, 0, false);
    addBox(0.13, 0.13, length, x, height + 0.08, mid, matWallCap);
    addBox(0.10, 0.10, length, x, 0.12, mid, matMetal);
    [z1, z2].forEach(z => addBox(0.12, height, 0.10, x, height / 2 + 0.08, z, matMetal));
    for (let z = z1 + 1.55; z < z2 - 0.4; z += 1.55) addBox(0.12, height, 0.055, x, height / 2 + 0.08, z, matMetal);
  }
  // Continuous front glass facade: the main entrance has no door and no open gap.
  glassFacadeX(-6.25, 6.25, -6.2, 3.55);
  glassFacadeZ(-6.4, -6.1, 2.7, 3.55);
  glassFacadeZ(6.4, -6.1, -2.2, 3.55);

  const addRail = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1), ang = Math.atan2(x2 - x1, z2 - z1);
    addBox(0.04, 0.82, len, (x1 + x2) / 2, 0.51, (z1 + z2) / 2, matGlass, root, 0, ang, 0, false);
    addBox(0.09, 0.06, len, (x1 + x2) / 2, 0.92, (z1 + z2) / 2, matMetal, root, 0, ang, 0, true);
    addBox(0.08, 0.07, len, (x1 + x2) / 2, 0.13, (z1 + z2) / 2, matMetal, root, 0, ang, 0, false);
  };
  addRail(-6.35, 2.8, -2.9, 6.25); addRail(-2.9, 6.25, 2.9, 6.25);
  addRail(2.9, 6.25, 6.35, 2.8); addRail(6.35, 2.8, 6.35, -2.2);
  for (let i = 0; i < 11; i++) addBox(0.09, 3.4, 0.12, -2.8, 1.8, -3.5 + (i - 5) * 0.22, matWoodDark);

  function addPergola(x, y, z, w, d, slats = 7) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    addBox(w, 0.18, 0.18, 0, 0, -d / 2, matWhite, g, 0, 0, 0, true, true);
    addBox(w, 0.18, 0.18, 0, 0, d / 2, matWhite, g, 0, 0, 0, true, true);
    addBox(0.18, 0.18, d, -w / 2, 0, 0, matWhite, g, 0, 0, 0, true, true);
    addBox(0.18, 0.18, d, w / 2, 0, 0, matWhite, g, 0, 0, 0, true, true);
    for (let i = 0; i < slats; i++) {
      addBox(w - 0.2, 0.12, 0.12, 0, 0.02, -d / 2 + 0.35 + (i * (d - 0.7)) / (slats - 1), matWhite, g, 0, 0, 0, true, true);
    }
    addBox(w - 0.8, 0.04, 0.08, 0, -0.09, -d * 0.2, matWarmLED, g, 0, 0, 0, false);
    addBox(w - 0.8, 0.04, 0.08, 0, -0.09, d * 0.2, matWarmLED, g, 0, 0, 0, false);
    root.add(g);
  }
  addPergola(-4.6, 3.65, -0.4, 3.1, 3.8, 7);
  addPergola(-0.2, 3.72, -3.7, 3.6, 3.5, 7);
  addPergola(4.5, 3.65, -0.7, 3.0, 3.4, 6);

  // Toggleable Hologram Overlay
  const holoOverlay = new THREE.Group();
  const addLedLine = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1), ang = Math.atan2(x2 - x1, z2 - z1);
    addBox(0.05, 0.02, len, (x1 + x2) / 2, 0.13, (z1 + z2) / 2, matCyanGlow, holoOverlay, 0, ang, 0, false);
  };
  addLedLine(0, 1.0, 0, 5.9); addLedLine(0, 1.0, -3.1, 3.7); addLedLine(0, 1.0, 3.2, 3.5);
  addLedLine(0, 1.0, -2.5, -1.6); addLedLine(0, 1.0, 2.4, -1.6);

  const baseRing = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.32, 40), matCyanGlow);
  baseRing.rotation.x = -Math.PI / 2; baseRing.position.set(0, 0.13, 1.0);
  holoOverlay.add(baseRing);

  const holoModel = new THREE.Group(); holoModel.position.set(0, 1.48, 1.0);
  // Layered volumetric beam and orbit rings create a stronger holographic depth illusion.
  const holoBeamMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false });
  const holoBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.94, 1.72, 24, 1, true), holoBeamMat);
  holoBeam.position.y = -0.08; holoModel.add(holoBeam);
  const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.012, 6, 48), matHoloSoft);
  orbitRingA.rotation.set(0.55, 0.15, 0.35); holoModel.add(orbitRingA);
  const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.012, 6, 40), matHolo);
  orbitRingB.rotation.set(1.1, 0.7, 0.1); holoModel.add(orbitRingB);
  const holoNodes = [];
  for (let i = 0; i < 3; i++) {
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.9 }));
    holoModel.add(node); holoNodes.push(node);
  }
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.018, 8, 48), matHolo);
  r1.rotation.x = Math.PI / 2; holoModel.add(r1);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.016, 8, 36), matHolo);
  r2.rotation.set(Math.PI / 3, 0.3, 0); holoModel.add(r2);
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.78 }));
  core.position.y = 0.2; holoModel.add(core);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.34), matHoloSoft);
    p.position.set(Math.cos(a) * 0.9, 0.16 + (i % 2) * 0.18, Math.sin(a) * 0.9);
    p.lookAt(0, p.position.y, 0); holoModel.add(p);
  }
  holoOverlay.add(holoModel);

  const confHoloGroup = new THREE.Group();
  // Center the conference hologram inside the glass room and rotate the
  // entire assembly so the display and its frame share one consistent plane.
  confHoloGroup.position.set(-4.55, 1.92, -0.4);
  confHoloGroup.rotation.y = -Math.PI / 2;
  const confDisplayCanvas = document.createElement('canvas');
  confDisplayCanvas.width = 512; confDisplayCanvas.height = 320;
  const confCtx = confDisplayCanvas.getContext('2d');
  confCtx.fillStyle = '#061a32'; confCtx.fillRect(0, 0, 512, 320);
  confCtx.fillStyle = '#0b3154'; confCtx.fillRect(0, 0, 512, 42);
  confCtx.fillStyle = '#67e8f9'; confCtx.font = 'bold 19px system-ui'; confCtx.fillText('CONFERENCE • LIVE DATA', 22, 28);
  confCtx.strokeStyle = 'rgba(56,189,248,0.45)'; confCtx.lineWidth = 2;
  confCtx.strokeRect(20, 62, 220, 112); confCtx.strokeRect(258, 62, 234, 112);
  confCtx.strokeRect(20, 190, 472, 104);
  confCtx.fillStyle = '#bae6fd'; confCtx.font = '15px system-ui'; confCtx.fillText('PROJECT OVERVIEW', 34, 86);
  confCtx.fillText('SYSTEM STATUS', 274, 86); confCtx.fillText('DISCUSSION TIMELINE', 34, 215);
  confCtx.fillStyle = '#38bdf8';
  [46,68,54,88,72,102,80,116,94,126].forEach((h,i)=>confCtx.fillRect(38+i*18, 158-h*0.55, 9, h*0.55));
  [0,1,2,3,4].forEach(i=>{ confCtx.fillStyle=i===4?'#34d399':'#7dd3fc'; confCtx.fillRect(276, 105+i*12, 178-(i%2)*34, 5); });
  confCtx.strokeStyle = '#67e8f9'; confCtx.lineWidth = 3; confCtx.beginPath();
  for(let i=0;i<80;i++){ const x=35+i*5.5, y=263+Math.sin(i*0.23)*17+Math.cos(i*0.09)*8; if(i===0) confCtx.moveTo(x,y); else confCtx.lineTo(x,y); }
  confCtx.stroke();
  const confDisplayTexture = new THREE.CanvasTexture(confDisplayCanvas);
  confDisplayTexture.encoding = THREE.sRGBEncoding;
  const confDisplayMat = new THREE.MeshBasicMaterial({ map: confDisplayTexture, transparent: true, opacity: 0.94, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  const confHolo = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.0), confDisplayMat);
  confHoloGroup.add(confHolo);
  const confHoloFrameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 });
  const confFrameParts = [
    [1.84, 0.055, 0.055, 0, 0.54, 0],
    [1.84, 0.055, 0.055, 0, -0.54, 0],
    [0.055, 1.13, 0.055, -0.89, 0, 0],
    [0.055, 1.13, 0.055, 0.89, 0, 0]
  ];
  confFrameParts.forEach(([w,h,d,x,y,z]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), confHoloFrameMat);
    bar.position.set(x,y,z); confHoloGroup.add(bar);
  });
  holoOverlay.add(confHoloGroup);
  root.add(holoOverlay);

  // Office interior is intentionally kept free of trees, plants and planter props.
  // AI/personnel characters intentionally removed: this project now shows the office building only.
  function addSeatedPerson() {}

  [0.2, Math.PI / 2 + 0.2, Math.PI + 0.2, (3 * Math.PI) / 2 + 0.2].forEach((ang, idx) => {
    const seg = new THREE.Group(); seg.position.set(0, 0.1, 1.0); seg.rotation.y = ang;
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(2.13, 2.13, 0.42, 16, 1, false, -0.52, 1.04), matSofa);
    seat.position.y = 0.21; seat.castShadow = seat.receiveShadow = true; seg.add(seat);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.78, 16, 1, false, -0.52, 1.04), matSofaDark);
    back.position.y = 0.39; back.castShadow = back.receiveShadow = true; seg.add(back);
    root.add(seg);
    addSeatedPerson(Math.sin(ang) * 1.66, 0.14, 1.0 + Math.cos(ang) * 1.66, ang + Math.PI, [0x1e3a5f, 0x475569, 0x0f766e, 0x52525b][idx]);
  });

  // CONFERENCE ROOM — detailed glass enclosure and a visible hinged entry door.
  addBox(0.08, 3.3, 6.4, -3.05, 1.75, -1.45, matGlass, root, 0, 0, 0, false);
  // Back wall: two fixed glass sidelights with a central clear doorway.
  addBox(1.08, 3.3, 0.055, -5.72, 1.75, 1.75, matGlass, root, 0, 0, 0, false);
  addBox(1.08, 3.3, 0.055, -3.58, 1.75, 1.75, matGlass, root, 0, 0, 0, false);
  // Fixed jambs and head rail frame the animated glass meeting-room door.
  addBox(0.055, 3.18, 0.10, -5.15, 1.72, 1.68, matMetal);
  addBox(0.055, 3.18, 0.10, -4.15, 1.72, 1.68, matMetal);
  addBox(0.98, 0.075, 0.10, -4.65, 3.32, 1.68, matMetal);
  createHingedDoor("Pintu ruang rapat", -5.12, 0.10, 1.69, 0.94, 3.12, 1, -1.08);

  // Public bridge for future AI navigation: agents report their world position here.
  // A door opens when an agent approaches and closes after all agents leave.
  const officeDoorAgents = new Map();
  function setOfficeDoor(name, isOpen) {
    const door = doorControllers.find((item) => item.name === name);
    if (!door) return false;
    door.target = isOpen ? door.openAngle : 0;
    return true;
  }
  function updateOfficeAgentPosition(agentId, x, z) {
    if (agentId == null || !Number.isFinite(x) || !Number.isFinite(z)) return;
    officeDoorAgents.set(String(agentId), { x, z });
  }
  function removeOfficeAgent(agentId) {
    officeDoorAgents.delete(String(agentId));
  }
  function toggleDoorController(door) {
    const shouldOpen = Math.abs(door.target) < 0.01;
    door.target = shouldOpen ? door.openAngle : 0;
    door.manualOverrideUntil = performance.now() + 5000;
    return shouldOpen;
  }
  function setDoorGroup(doors, isOpen) {
    doors.forEach((door) => {
      door.target = isOpen ? door.openAngle : 0;
      door.manualOverrideUntil = performance.now() + 5000;
    });
  }
  const meetingDoor = doorControllers.find((door) => door.name === "Pintu ruang rapat");
  const managerEntry = doorControllers.find((door) => door.name === "Pintu Ruang Manajer");
  const bossEntry = doorControllers.find((door) => door.name === "Pintu Ruang Bos AI");
  const bindDoorButton = (id, doors, label) => {
    const button = document.getElementById(id);
    if (!button) return;
    button.addEventListener("click", () => {
      const open = doors.some((door) => Math.abs(door.target) < 0.01);
      setDoorGroup(doors, open);
      button.textContent = label + (open ? ": Tutup" : ": Buka");
      button.setAttribute("aria-pressed", String(open));
    });
  };
  bindDoorButton("door-meeting-toggle", meetingDoor ? [meetingDoor] : [], "Pintu Ruang Rapat");
  window.officeDoorSystem = {
    setDoor: (name, isOpen) => {
      const door = doorControllers.find((item) => item.name === name);
      if (!door) return false;
      door.target = Boolean(isOpen) ? door.openAngle : 0;
      door.manualOverrideUntil = performance.now() + 5000;
      return true;
    },
    updateAgentPosition: updateOfficeAgentPosition,
    removeAgent: removeOfficeAgent,
    getDoors: () => doorControllers.map((door) => ({ name: door.name, isOpen: Math.abs(door.target) > 0.01 })),
    openManagerDoor: (isOpen) => setOfficeDoor("Pintu Ruang Manajer", Boolean(isOpen)),
    openBossDoor: (isOpen) => setOfficeDoor("Pintu Ruang Bos AI", Boolean(isOpen))
  };

  // Lightweight waypoint navigation for future AI character objects.
  // Routes use corridor nodes rather than expensive physics or per-frame raycasts.
  const officeRouteGraph = {
    entrance: { x: 0, z: -5.25, links: ["south-hall"] },
    "south-hall": { x: 0, z: -3.35, links: ["entrance", "hub"] },
    hub: { x: 0, z: -1.25, links: ["south-hall", "center", "cafe-approach"] },
    center: { x: 0, z: 1.05, links: ["hub", "lounge", "meeting-approach"] },
    lounge: { x: 0, z: 3.15, links: ["center"] },
    "meeting-approach": { x: -4.55, z: 1.72, links: ["center", "meeting-room"] },
    "meeting-room": { x: -4.72, z: -0.25, links: ["meeting-approach"] },
    "cafe-approach": { x: 3.25, z: -2.55, links: ["hub", "cafe"] },
    cafe: { x: 4.25, z: -3.75, links: ["cafe-approach"] }
  };
  const officeAgents = new Map();
  function findOfficeRoute(start, destination) {
    const distances = new Map(Object.keys(officeRouteGraph).map((key) => [key, Infinity]));
    const previous = new Map();
    const pending = new Set(Object.keys(officeRouteGraph));
    distances.set(start, 0);
    while (pending.size) {
      let current = null;
      pending.forEach((key) => { if (current === null || distances.get(key) < distances.get(current)) current = key; });
      if (current === null || !Number.isFinite(distances.get(current))) break;
      pending.delete(current);
      if (current === destination) break;
      officeRouteGraph[current].links.forEach((next) => {
        if (!pending.has(next)) return;
        const a = officeRouteGraph[current], b = officeRouteGraph[next];
        const cost = Math.hypot(a.x - b.x, a.z - b.z);
        const alt = distances.get(current) + cost;
        if (alt < distances.get(next)) { distances.set(next, alt); previous.set(next, current); }
      });
    }
    if (start !== destination && !previous.has(destination)) return [];
    const route = [destination];
    while (route[0] !== start) {
      const parent = previous.get(route[0]);
      if (!parent) return [];
      route.unshift(parent);
    }
    return route;
  }
  const officeNavigation = {
    destinations: ["entrance", "lounge", "meeting-room", "cafe", "hub"],
    registerAgent(id, object3D, speed = 1.15) {
      if (id == null || !object3D || !object3D.position) return false;
      officeAgents.set(String(id), { object: object3D, speed: Math.max(0.25, Math.min(2.5, speed)), route: [], routeIndex: 0, state: "idle" });
      updateOfficeAgentPosition(id, object3D.position.x, object3D.position.z);
      return true;
    },
    navigateTo(id, destination) {
      const agent = officeAgents.get(String(id));
      if (!agent || !officeRouteGraph[destination]) return false;
      const nearest = Object.keys(officeRouteGraph).reduce((best, key) => {
        const node = officeRouteGraph[key], p = agent.object.position;
        return Math.hypot(node.x - p.x, node.z - p.z) < Math.hypot(officeRouteGraph[best].x - p.x, officeRouteGraph[best].z - p.z) ? key : best;
      }, Object.keys(officeRouteGraph)[0]);
      agent.route = findOfficeRouteAStar(nearest, destination);
      agent.routeIndex = agent.route.length > 1 ? 1 : 0;
      agent.state = agent.route.length > 1 ? "walking" : "idle";
      return agent.route.length > 0;
    },
    pause(id) { const a = officeAgents.get(String(id)); if (a) a.state = "paused"; },
    resume(id) { const a = officeAgents.get(String(id)); if (a && a.routeIndex < a.route.length) a.state = "walking"; },
    stop(id) { const a = officeAgents.get(String(id)); if (a) { a.route = []; a.routeIndex = 0; a.state = "idle"; } },
    unregisterAgent(id) { officeAgents.delete(String(id)); removeOfficeAgent(id); },
    getState(id) { const a = officeAgents.get(String(id)); return a ? a.state : "not-registered"; }
  };
  window.officeNavigation = officeNavigation;
  // Warm ceiling light strips and acoustic wall panels inside the meeting room.
  addBox(1.95, 0.045, 0.10, -4.75, 3.28, -2.0, matWarmLED, root, 0, 0, 0, false);
  addBox(1.95, 0.045, 0.10, -4.75, 3.28, -1.1, matWarmLED, root, 0, 0, 0, false);
  addBox(0.055, 1.55, 1.45, -3.105, 1.75, -1.45, matWallCap, root, 0, 0, 0, false);
  addBox(0.07, 0.045, 1.62, -3.06, 2.65, -1.45, matWarmLED, root, 0, 0, 0, false);
  // Meeting-room rug and a low storage credenza (not a work desk).
  addBox(2.05, 0.035, 4.85, -4.75, 0.13, -1.70, matRug, root, 0, 0, 0, false);
  addBox(1.35, 0.62, 0.42, -5.65, 0.43, -2.85, matWoodDark, root, 0, 0, 0, true, true);

  // GLASS MEETING ROOM — final architectural detailing (lightweight, no furniture).
  // Subtle etched privacy bands make the glass partition and door read clearly.
  addBox(0.018, 0.105, 6.12, -3.005, 1.08, -1.45, matGlassEtch, root, 0, 0, 0, false);
  addBox(0.018, 0.055, 6.12, -3.005, 2.42, -1.45, matGlassEtch, root, 0, 0, 0, false);
  // Fine satin bands on the two fixed glass sidelights and the central door leaf.
  addBox(0.78, 0.105, 0.018, -5.72, 1.60, 1.716, matGlassEtch, root, 0, 0, 0, false);
  addBox(0.78, 0.105, 0.018, -3.58, 1.60, 1.716, matGlassEtch, root, 0, 0, 0, false);
  // Refined door threshold, slim frame returns and concealed-looking hinge caps.
  addBox(1.02, 0.028, 0.14, -4.65, 0.205, 1.66, matMetal, root, 0, 0, 0, false);
  addBox(0.045, 0.075, 0.12, -5.15, 0.225, 1.66, matWallCap, root, 0, 0, 0, false);
  addBox(0.045, 0.075, 0.12, -4.15, 0.225, 1.66, matWallCap, root, 0, 0, 0, false);
  addBox(0.075, 0.11, 0.045, -5.08, 2.86, 1.625, matMetal, root, 0, 0, 0, false);
  addBox(0.075, 0.11, 0.045, -5.08, 0.72, 1.625, matMetal, root, 0, 0, 0, false);
  // Discreet floor inlay frames the meeting-room carpet without adding furniture.
  const matFloorInlay = new THREE.MeshStandardMaterial({ color: 0x777f89, roughness: 0.72, metalness: 0.18 });
  addBox(0.022, 0.012, 5.02, -5.78, 0.169, -1.70, matFloorInlay, root, 0, 0, 0, false);
  addBox(0.022, 0.012, 5.02, -3.72, 0.169, -1.70, matFloorInlay, root, 0, 0, 0, false);
  addBox(2.08, 0.012, 0.022, -4.75, 0.169, -4.21, matFloorInlay, root, 0, 0, 0, false);
  addBox(2.08, 0.012, 0.022, -4.75, 0.169, 0.81, matFloorInlay, root, 0, 0, 0, false);

  // Lounge: large animated holographic display mounted behind the sofa.
  const loungeDisplayCanvas = document.createElement('canvas');
  const loungeDisplayScale = isMobile ? 0.75 : 2;
  loungeDisplayCanvas.width = 1024 * loungeDisplayScale; loungeDisplayCanvas.height = 512 * loungeDisplayScale;
  const loungeDisplayCtx = loungeDisplayCanvas.getContext('2d');
  const loungeDisplayTexture = new THREE.CanvasTexture(loungeDisplayCanvas);
  loungeDisplayTexture.encoding = THREE.sRGBEncoding;
  loungeDisplayTexture.minFilter = THREE.LinearMipmapLinearFilter;
  loungeDisplayTexture.magFilter = THREE.LinearFilter;
  const loungeDisplayMat = new THREE.MeshBasicMaterial({ map: loungeDisplayTexture, toneMapped: false });
  const loungeDisplayGlow = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 });
  const loungeDisplayGroup = new THREE.Group();
  loungeDisplayGroup.position.set(-0.3, 2.15, -5.78);
  addBox(3.72, 2.12, 0.16, 0, 0, 0, matScreenFrame, loungeDisplayGroup, 0, 0, 0, false, true);
  addBox(3.52, 1.92, 0.025, 0, 0, 0.095, matMetal, loungeDisplayGroup, 0, 0, 0, false);
  const loungeDisplayPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.42, 1.82), loungeDisplayMat);
  loungeDisplayPlane.position.set(0, 0, 0.115);
  loungeDisplayGroup.add(loungeDisplayPlane);
  addBox(3.52, 0.025, 0.035, 0, 0.98, 0.13, loungeDisplayGlow, loungeDisplayGroup, 0, 0, 0, false);
  addBox(3.52, 0.025, 0.035, 0, -0.98, 0.13, loungeDisplayGlow, loungeDisplayGroup, 0, 0, 0, false);
  addBox(0.025, 1.92, 0.035, -1.76, 0, 0.13, loungeDisplayGlow, loungeDisplayGroup, 0, 0, 0, false);
  addBox(0.025, 1.92, 0.035, 1.76, 0, 0.13, loungeDisplayGlow, loungeDisplayGroup, 0, 0, 0, false);
  holoOverlay.add(loungeDisplayGroup);

  function drawLoungeDisplay(timeSeconds) {
    const c = loungeDisplayCtx, w = 1024, h = 512;
    c.setTransform(loungeDisplayScale, 0, 0, loungeDisplayScale, 0, 0);
    c.clearRect(0, 0, w, h);
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#061426'); bg.addColorStop(0.55, '#0b2540'); bg.addColorStop(1, '#07182b');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(56,189,248,0.13)'; c.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = '#7dd3fc'; c.font = 'bold 23px Arial'; c.fillText('HOLOGRAPHIC LOUNGE DISPLAY', 34, 44);
    c.fillStyle = '#dff7ff'; c.font = 'bold 34px Arial'; c.fillText('OFFICE OVERVIEW', 34, 94);
    c.fillStyle = '#67e8f9'; c.font = '18px Arial'; c.fillText('LIVE SYSTEM VISUALIZATION  •  3D ENVIRONMENT', 36, 126);
    c.save(); c.translate(500, 282); c.scale(1.0, 0.72);
    c.fillStyle = 'rgba(34,211,238,0.12)'; c.strokeStyle = '#67e8f9'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0,-118); c.lineTo(170,-28); c.lineTo(0,62); c.lineTo(-170,-28); c.closePath(); c.fill(); c.stroke();
    const rooms = [[0,-70,'#38bdf8'],[-82,-18,'#22d3ee'],[82,-18,'#818cf8'],[0,28,'#34d399']];
    rooms.forEach(([x,y,col]) => { c.fillStyle=col; c.globalAlpha=.24; c.fillRect(x-38,y-22,76,44); c.globalAlpha=1; c.strokeStyle=col; c.strokeRect(x-38,y-22,76,44); });
    c.strokeStyle='#a5f3fc'; c.lineWidth=4; c.beginPath(); c.moveTo(-130,-28); c.lineTo(0,42); c.lineTo(130,-28); c.stroke();
    c.restore();
    c.fillStyle='#93c5fd'; c.font='bold 19px Arial'; c.fillText('LIVE ACTIVITY', 760, 178);
    const vals=[48,76,58,96,68,112,84,128,92,116,74,102];
    vals.forEach((v,i)=>{ const pulse=Math.sin(timeSeconds*2+i*.7)*8; c.fillStyle=i%3===0?'#818cf8':'#22d3ee'; c.globalAlpha=.78; c.fillRect(760+i*17, 360-v-pulse, 10, v+pulse); });
    c.globalAlpha=1; c.strokeStyle='#67e8f9'; c.lineWidth=3; c.beginPath();
    for(let x=0;x<220;x+=4){const y=425+Math.sin(x*.055+timeSeconds*2.1)*12+Math.sin(x*.019-timeSeconds)*8; if(x===0)c.moveTo(760+x,y);else c.lineTo(760+x,y);}
    c.stroke();
    // Moving luminous scan band and fine scanlines add motion without post-processing.
    const sweepX = ((timeSeconds * 150) % (w + 180)) - 90;
    const sweep = c.createLinearGradient(sweepX - 70, 0, sweepX + 70, 0);
    sweep.addColorStop(0, 'rgba(34,211,238,0)');
    sweep.addColorStop(0.5, 'rgba(103,232,249,0.20)');
    sweep.addColorStop(1, 'rgba(34,211,238,0)');
    c.fillStyle = sweep; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(125,211,252,0.10)';
    const scanY = (timeSeconds * 92) % h;
    c.fillRect(0, scanY, w, 2);
    c.fillStyle='#dbeafe'; c.font='18px Arial'; c.fillText('3D SPACE  /  LOUNGE  /  HOLOGRAM', 34, 474);
    c.fillStyle='#67e8f9'; c.fillText('SIGNAL ACTIVE', 810, 474);
    c.fillStyle='#22d3ee'; c.beginPath(); c.arc(786,466,5,0,Math.PI*2); c.fill();
    loungeDisplayTexture.needsUpdate = true;
  }
  drawLoungeDisplay(0);

  // Lounge
  addBox(3.2, 0.03, 2.6, -0.3, 0.125, -3.8, matRug, root, 0, 0, 0, false);
  // Subtle inset border defines the lounge rug without adding furniture or clutter.
  const loungeRugEdge = new THREE.MeshStandardMaterial({ color: 0x7e8994, roughness: 0.96 });
  addBox(3.02, 0.012, 0.025, -0.3, 0.146, -5.075, loungeRugEdge, root, 0, 0, 0, false);
  addBox(3.02, 0.012, 0.025, -0.3, 0.146, -2.525, loungeRugEdge, root, 0, 0, 0, false);
  addBox(0.025, 0.012, 2.55, -1.81, 0.146, -3.8, loungeRugEdge, root, 0, 0, 0, false);
  addBox(0.025, 0.012, 2.55, 1.21, 0.146, -3.8, loungeRugEdge, root, 0, 0, 0, false);
  // Former lounge green wall and foliage removed; wall area left clear.

  // Curved three-module blue-grey lounge sofa, facing the holographic display.
  const loungeSofa = new THREE.Group();
  loungeSofa.position.set(-0.3, 0.12, -4.28);
  loungeSofa.rotation.y = Math.PI; // Turn the sofa opening toward the front of the office.
  const loungeSofaBaseMat = new THREE.MeshStandardMaterial({ color: 0x34465a, roughness: 0.88 });
  const loungeSofaSeatMat = new THREE.MeshStandardMaterial({ color: 0x78899b, roughness: 0.94 });
  const loungeSofaBackMat = new THREE.MeshStandardMaterial({ color: 0x53677d, roughness: 0.92 });
  const loungeSofaAccentMat = new THREE.MeshStandardMaterial({ color: 0xa8b7c5, roughness: 0.82 });

  const loungeSofaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, 0.28, 32, 1, false, -Math.PI / 2, Math.PI),
    loungeSofaBaseMat
  );
  loungeSofaBase.position.y = 0.16;
  loungeSofaBase.castShadow = loungeSofaBase.receiveShadow = true;
  loungeSofa.add(loungeSofaBase);

  const loungeSofaSeat = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 1.40, 32, 1, -Math.PI / 2, Math.PI),
    loungeSofaSeatMat
  );
  loungeSofaSeat.rotation.x = Math.PI / 2;
  loungeSofaSeat.position.y = 0.315;
  loungeSofaSeat.receiveShadow = true;
  loungeSofa.add(loungeSofaSeat);

  // Three individual back modules create the gently curved modular silhouette.
  [-1.02, 0, 1.02].forEach((angle) => {
    const backModule = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.24), loungeSofaBackMat);
    backModule.position.set(Math.sin(angle) * 1.22, 0.66, Math.cos(angle) * 1.22);
    backModule.rotation.y = angle;
    backModule.castShadow = backModule.receiveShadow = true;
    loungeSofa.add(backModule);
  });

  // Three separate seat cushions follow the same arc, with visible module gaps.
  [-0.88, 0, 0.88].forEach((angle) => {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.56), loungeSofaSeatMat);
    cushion.position.set(Math.sin(angle) * 0.82, 0.43, Math.cos(angle) * 0.82);
    cushion.rotation.y = angle;
    cushion.castShadow = cushion.receiveShadow = true;
    loungeSofa.add(cushion);
  });

  // Rounded continuous upper rail and compact end armrests finish the curved form.
  const loungeSofaRail = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.045, 8, 40, Math.PI), loungeSofaAccentMat);
  loungeSofaRail.rotation.x = Math.PI / 2;
  loungeSofaRail.position.y = 0.99;
  loungeSofa.add(loungeSofaRail);

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.52, 0.58), loungeSofaBackMat);
    arm.position.set(side * 1.30, 0.49, 0.04);
    arm.rotation.y = side * Math.PI / 2;
    arm.castShadow = arm.receiveShadow = true;
    loungeSofa.add(arm);
  });

  // Fine upholstery stitching and a low-profile curved base reveal finish the lounge sofa.
  const sofaStitchMat = new THREE.MeshStandardMaterial({ color: 0xb5c2ce, roughness: 0.88 });
  [-0.88, 0, 0.88].forEach((angle) => {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.012, 0.014), sofaStitchMat);
    seam.position.set(Math.sin(angle) * 0.82, 0.515, Math.cos(angle) * 0.82);
    seam.rotation.y = angle;
    loungeSofa.add(seam);
  });
  const sofaBaseReveal = new THREE.Mesh(
    new THREE.TorusGeometry(1.37, 0.022, 6, 40, Math.PI),
    loungeSofaBaseMat
  );
  sofaBaseReveal.rotation.x = Math.PI / 2;
  sofaBaseReveal.position.y = 0.075;
  loungeSofa.add(sofaBaseReveal);

  root.add(loungeSofa);

  // Low modern coffee table placed directly in front of the lounge sofa.
  const loungeCoffeeTable = new THREE.Group();
  loungeCoffeeTable.position.set(-0.3, 0.12, -3.05);
  const coffeeTopMat = new THREE.MeshPhysicalMaterial({ color: 0xd9efff, transparent: true, opacity: 0.48, roughness: 0.08, metalness: 0.06, clearcoat: 0.9, clearcoatRoughness: 0.08, depthWrite: false });
  const coffeeBaseMat = new THREE.MeshStandardMaterial({ color: 0x263748, roughness: 0.48, metalness: 0.48 });
  const coffeeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.12, 32), coffeeTopMat);
  coffeeTop.position.y = 0.48;
  coffeeTop.castShadow = coffeeTop.receiveShadow = true;
  loungeCoffeeTable.add(coffeeTop);
  const coffeePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.34, 16), coffeeBaseMat);
  coffeePedestal.position.y = 0.25;
  coffeePedestal.castShadow = coffeePedestal.receiveShadow = true;
  loungeCoffeeTable.add(coffeePedestal);
  const coffeeFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.07, 32), coffeeBaseMat);
  coffeeFoot.position.y = 0.075;
  coffeeFoot.castShadow = coffeeFoot.receiveShadow = true;
  loungeCoffeeTable.add(coffeeFoot);
  // A slim metal perimeter ring makes the transparent glass edge legible from above.
  const coffeeGlassRim = new THREE.Mesh(new THREE.TorusGeometry(0.685, 0.018, 6, 40), coffeeBaseMat);
  coffeeGlassRim.rotation.x = Math.PI / 2;
  coffeeGlassRim.position.y = 0.545;
  loungeCoffeeTable.add(coffeeGlassRim);
  // Small machined collar between the pedestal and the glass top.
  const coffeeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.045, 20), matWallCap);
  coffeeCollar.position.y = 0.425;
  loungeCoffeeTable.add(coffeeCollar);
  root.add(loungeCoffeeTable);
  // Cafe kitchen storage: two compact cabinet modules against the rear glass wall.
  [3.55, 5.05].forEach((bx, idx) => {
    const g = new THREE.Group(); g.position.set(bx, 0.12, -5.25);
    addBox(1.18, 2.05, 0.72, 0, 1.02, 0, matWhite, g, 0, 0, 0, true, true);
    addBox(1.02, 0.08, 0.76, 0, 2.08, 0, matWoodDark, g, 0, 0, 0, true);
    for (let shelf = 0; shelf < 3; shelf++) {
      addBox(0.98, 0.045, 0.58, 0, 0.55 + shelf * 0.48, 0.08, matWallCap, g, 0, 0, 0, false);
    }
    addBox(0.88, 0.06, 0.045, 0, 1.02, 0.39, matMetal, g, 0, 0, 0, false);
    addBox(0.88, 0.06, 0.045, 0, 1.86, 0.39, matMetal, g, 0, 0, 0, false);
    // Slim cabinet pulls make both kitchen storage modules read as finished joinery.
    addBox(0.035, 0.34, 0.035, -0.34, 1.02, 0.43, matMetal, g, 0, 0, 0, false);
    addBox(0.035, 0.34, 0.035, 0.34, 1.02, 0.43, matMetal, g, 0, 0, 0, false);
    addBox(0.035, 0.28, 0.035, -0.34, 1.84, 0.43, matMetal, g, 0, 0, 0, false);
    addBox(0.035, 0.28, 0.035, 0.34, 1.84, 0.43, matMetal, g, 0, 0, 0, false);
    // Fine vertical reveals and recessed toe-kick finish the cabinet joinery.
    addBox(0.025, 1.72, 0.018, -0.49, 1.02, 0.375, matMetal, g, 0, 0, 0, false);
    addBox(0.025, 1.72, 0.018, 0.49, 1.02, 0.375, matMetal, g, 0, 0, 0, false);
    addBox(0.98, 0.10, 0.06, 0, 0.10, 0.36, matMetal, g, 0, 0, 0, false);
    if (idx === 0) {
      addBox(0.56, 0.44, 0.36, 0, 1.32, 0.14, matGlass, g, 0, 0, 0, false);
    } else {
      addBox(0.58, 0.34, 0.36, 0, 1.34, 0.14, matMetal, g, 0, 0, 0, false);
    }
    root.add(g);
  });
  // Cafe service counter with a warm timber front and stone worktop.
  addBox(3.35, 0.92, 0.92, 4.15, 0.56, -3.45, matWoodDark, root, 0, 0, 0, true, true);
  addBox(3.48, 0.13, 1.02, 4.15, 1.08, -3.45, matWhite, root, 0, 0, 0, true, true);
  addBox(3.18, 0.055, 0.035, 4.15, 0.72, -2.975, matWarmLED, root, 0, 0, 0, false);
  // Slim vertical reveals and a recessed metal kick plate finish the counter front.
  [2.82, 3.48, 4.14, 4.80, 5.46].forEach((x) => {
    addBox(0.025, 0.70, 0.018, x, 0.57, -2.982, matMetal, root, 0, 0, 0, false);
  });
  addBox(3.18, 0.10, 0.07, 4.15, 0.12, -2.90, matMetal, root, 0, 0, 0, false);
  // Coffee machine, grinder and a small serving display (no computer equipment).
  addBox(0.48, 0.52, 0.42, 3.15, 1.40, -3.48, matMetal, root, 0, 0, 0, true, true);
  addBox(0.34, 0.20, 0.08, 3.15, 1.50, -3.245, matCyanGlow, root, 0, 0, 0, false);
  // Compact brew group, portafilter and steam wand make the espresso unit recognizable.
  addCyl(0.105, 0.105, 0.12, 12, 3.15, 1.12, -3.22, matMetal, root, false);
  addBox(0.22, 0.035, 0.035, 3.15, 1.08, -3.10, matMetal, root, 0, 0, 0, false);
  addBox(0.025, 0.32, 0.025, 3.38, 1.28, -3.32, matMetal, root, 0, 0, 0, false);
  addBox(0.12, 0.025, 0.025, 3.38, 1.12, -3.32, matMetal, root, 0, 0, 0, false);
  // Grinder hopper and adjustment collar.
  addCyl(0.12, 0.075, 0.18, 12, 4.15, 1.51, -3.48, matGlass, root, false);
  addCyl(0.14, 0.14, 0.045, 12, 4.15, 1.40, -3.48, matMetal, root, false);
  addCyl(0.13, 0.13, 0.24, 12, 4.15, 1.28, -3.48, matMetal);
  addBox(0.58, 0.36, 0.38, 5.05, 1.32, -3.48, matGlass, root, 0, 0, 0, false);
  // Wall-mounted open shelves with restrained lighting.
  [1.62, 2.22, 2.82].forEach((y, i) => {
    addBox(2.35, 0.075, 0.42, 4.35, y, -5.82, matWoodDark, root, 0, 0, 0, true, true);
    addBox(2.20, 0.025, 0.035, 4.35, y - 0.08, -5.58, matWarmLED, root, 0, 0, 0, false);
  });
  // Compact illuminated menu fascia above the cafe shelves.
  addBox(2.55, 0.48, 0.09, 4.35, 3.30, -5.83, matScreenFrame, root, 0, 0, 0, false);
  addBox(2.37, 0.31, 0.018, 4.35, 3.30, -5.775, matScreenUI, root, 0, 0, 0, false);
  addBox(1.90, 0.018, 0.012, 4.35, 3.36, -5.755, matCyanGlow, root, 0, 0, 0, false);
  [3.55, 4.15, 4.75].forEach((x) => {
    addBox(0.36, 0.018, 0.014, x, 3.24, -5.75, matWarmLED, root, 0, 0, 0, false);
  });
  // Three compact bar stools, evenly spaced along the guest side of the counter.
  [3.05, 4.15, 5.25].forEach((x) => {
    addCyl(0.27, 0.29, 0.14, 12, x, 0.78, -2.20, matSofa);
    addCyl(0.075, 0.075, 0.66, 10, x, 0.39, -2.20, matMetal, root, false);
    addCyl(0.22, 0.22, 0.07, 12, x, 0.08, -2.20, matMetal, root, false);
  });

  // Architectural finishing pass: clearer conference-room glazing, door hardware and floor transitions.
  // Slim mullions make the long glass partition read as a real framed wall.
  [-4.35, -2.95, -1.55, -0.15, 1.25].forEach((z) => {
    addBox(0.10, 3.28, 0.065, -3.00, 1.74, z, matMetal, root, 0, 0, 0, false);
  });
  addBox(0.16, 3.34, 0.11, -3.02, 1.76, -4.62, matMetal, root, 0, 0, 0, false);
  addBox(0.16, 3.34, 0.11, -3.02, 1.76, 1.70, matMetal, root, 0, 0, 0, false);
  // Visible vertical pull handles and hinge plates on the meeting-room entry.
  addBox(0.045, 0.18, 0.08, -5.08, 2.85, 1.58, matMetal, root, 0, 0, 0, false);
  addBox(0.045, 0.18, 0.08, -5.08, 0.72, 1.58, matMetal, root, 0, 0, 0, false);
  // Extended meeting-room carpet and subtle perimeter piping; no desks or tables.
  addBox(2.18, 0.035, 5.30, -4.72, 0.145, -1.45, matRug, root, 0, 0, 0, false);
  addBox(0.045, 0.025, 5.18, -5.80, 0.17, -1.45, matWallCap, root, 0, 0, 0, false);
  addBox(0.045, 0.025, 5.18, -3.64, 0.17, -1.45, matWallCap, root, 0, 0, 0, false);
  // Floor transition strips and perimeter skirting sharpen the architectural edges.
  addBox(0.10, 0.045, 8.85, 1.18, 0.19, 1.72, matWallCap, root, 0, 0, 0, false);
  addBox(0.08, 0.16, 8.65, 6.22, 0.22, -1.75, matMetal, root, 0, 0, 0, false);
  addBox(5.10, 0.10, 0.09, 0.10, 0.22, -6.05, matMetal, root, 0, 0, 0, false);
  addBox(5.10, 0.10, 0.09, 0.10, 0.22, 6.05, matMetal, root, 0, 0, 0, false);
  addBox(0.08, 0.05, 1.45, -1.96, 0.16, -3.75, matWoodDark, root, 0, 0, 0, false);
  // Lounge perimeter is left clear: no empty planter trough or greenery.

  // Finishing details across the complete office (no desks, computers or people).
  // Meeting room: slim top/bottom frame rails and a clear threshold.
  addBox(0.10, 0.10, 6.42, -3.04, 3.43, -1.45, matMetal, root, 0, 0, 0, false);
  addBox(0.10, 0.10, 6.42, -3.04, 0.16, -1.45, matMetal, root, 0, 0, 0, false);
  addBox(0.08, 0.08, 1.02, -4.65, 0.18, 1.70, matWallCap, root, 0, 0, 0, false);
  // Cafe: add compact cup/display props and front-panel divisions, not computer equipment.
  [3.45, 4.15, 4.85].forEach((x, i) => {
    addBox(0.035, 0.62, 0.035, x, 0.56, -2.975, matMetal, root, 0, 0, 0, false);
    addCyl(0.10, 0.12, 0.18, 10, x, 1.19, -3.48, i === 1 ? matWhite : matWallCap, root, false);
  });
  addBox(0.06, 0.58, 0.08, 2.50, 0.54, -3.45, matMetal, root, 0, 0, 0, false);
  addBox(0.06, 0.58, 0.08, 5.80, 0.54, -3.45, matMetal, root, 0, 0, 0, false);
  // Building perimeter: strengthen the cutaway plinth and glass-facade framing.
  addBox(12.30, 0.12, 0.16, 0, -0.20, -6.23, matMetal, root, 0, 0, 0, false);
  addBox(0.16, 0.12, 8.85, -6.40, -0.20, -1.70, matMetal, root, 0, 0, 0, false);
  addBox(0.16, 0.12, 4.90, 6.40, -0.20, -4.55, matMetal, root, 0, 0, 0, false);
  // Additional glass mullions align the open-roof perimeter without changing the footprint.
  [-4.70, -3.15, -1.60, -0.05, 1.50].forEach((z) => {
    addBox(0.12, 3.52, 0.055, -6.40, 1.84, z, matMetal, root, 0, 0, 0, false);
  });
  [-4.65, -3.10, -1.55].forEach((z) => {
    addBox(0.12, 3.52, 0.055, 6.40, 1.84, z, matMetal, root, 0, 0, 0, false);
  });

  // OFFICE WORKSTATION WING — STAGE 1
  // Preserve the original office; add a connected east/rear wing for the 14 employee workstations.
  const workstationWing = new THREE.Group();
  workstationWing.name = "14 AI Workstation Wing";
  root.add(workstationWing);
  const wingCenterX = 15.25, wingCenterZ = 8.90;
  addBox(17.80, 0.44, 12.50, wingCenterX, -0.26, wingCenterZ, matPlinth, workstationWing, 0, 0, 0, false);
  addBox(17.80, 0.16, 12.50, wingCenterX, 0.02, wingCenterZ, matConcrete, workstationWing, 0, 0, 0, false);
  // Full-height transparent perimeter glazing; the west-side passage stays open to the original office.
  glassFacadeX(6.35, 24.15, 2.65, 3.55);
  // Rear facade is split to create a dedicated access passage into the separate management suite.
  glassFacadeX(6.35, 10.45, 15.15, 3.55);
  glassFacadeX(12.35, 17.70, 15.15, 3.55);
  glassFacadeX(20.10, 24.15, 15.15, 3.55);
  glassFacadeZ(24.15, 2.65, 15.15, 3.55);
  glassFacadeZ(6.40, 6.25, 15.15, 3.55);
  addBox(17.80, 0.12, 0.16, wingCenterX, -0.20, 2.65, matMetal, workstationWing, 0, 0, 0, false);
  addBox(5.35, 0.12, 0.16, 9.675, -0.20, 15.15, matMetal, workstationWing, 0, 0, 0, false);
  addBox(4.05, 0.12, 0.16, 22.125, -0.20, 15.15, matMetal, workstationWing, 0, 0, 0, false);
  addBox(0.16, 0.12, 12.50, 24.15, -0.20, wingCenterZ, matMetal, workstationWing, 0, 0, 0, false);

  const workstationGroups = [
    { name: "Penelitian", center: 11.50, agents: [{ id: 3, x: -0.68, z: 7.35 }, { id: 4, x: 0.68, z: 7.35 }, { id: 5, x: 0, z: 10.55 }] },
    { name: "Penulisan", center: 14.85, agents: [{ id: 6, x: -0.68, z: 7.35 }, { id: 7, x: 0.68, z: 7.35 }, { id: 8, x: 0, z: 10.55 }] },
    { name: "Kreativitas", center: 18.20, agents: [{ id: 9, x: -0.68, z: 7.35 }, { id: 10, x: 0.68, z: 7.35 }, { id: 11, x: 0, z: 10.55 }] },
    { name: "Produksi", center: 21.55, agents: [{ id: 12, x: -0.68, z: 7.35 }, { id: 13, x: 0.68, z: 7.35 }, { id: 14, x: -0.68, z: 10.55 }, { id: 15, x: 0.68, z: 10.55 }] }
  ];
  const workstationProfiles = [
    { id: 2, role: "Manajer Operasional" },
    { id: 3, role: "Peneliti Tema" }, { id: 4, role: "Peneliti Informasi" }, { id: 5, role: "Pemeriksa Fakta" },
    { id: 6, role: "Penulis Cerita" }, { id: 7, role: "Penulis Naskah" }, { id: 8, role: "Sutradara" },
    { id: 9, role: "Desainer Visual" }, { id: 10, role: "Ilustrator" }, { id: 11, role: "Animator" },
    { id: 12, role: "Pengisi Suara AI" }, { id: 13, role: "Editor Video" }, { id: 14, role: "Pemeriksa Kualitas" }, { id: 15, role: "Spesialis Thumbnail & Judul" }
  ];
  // Identitas, gender, dan sifat personal untuk seluruh 15 AI.
  const AI_IDENTITY = {
    1:{name:"Hendra",gender:"Laki-laki",traits:{social:0.8,tidy:1.0}},
    2:{name:"Andi",gender:"Laki-laki",traits:{social:1.1,tidy:1.1}},
    3:{name:"Rina",gender:"Perempuan",traits:{social:1.4,tidy:0.9}},
    4:{name:"Nadia",gender:"Perempuan",traits:{social:1.0,tidy:1.2}},
    5:{name:"Mira",gender:"Perempuan",traits:{social:1.5,tidy:1.0}},
    6:{name:"Putri",gender:"Perempuan",traits:{social:1.3,tidy:1.1}},
    7:{name:"Ayu",gender:"Perempuan",traits:{social:0.7,tidy:1.0}},
    8:{name:"Budi",gender:"Laki-laki",traits:{social:0.6,tidy:1.0}},
    9:{name:"Rizky",gender:"Laki-laki",traits:{social:1.0,tidy:1.0}},
    10:{name:"Dimas",gender:"Laki-laki",traits:{social:1.5,tidy:0.9}},
    11:{name:"Fajar",gender:"Laki-laki",traits:{social:0.8,tidy:1.2}},
    12:{name:"Yoga",gender:"Laki-laki",traits:{social:0.9,tidy:1.0}},
    13:{name:"Arga",gender:"Laki-laki",traits:{social:1.0,tidy:1.0}},
    14:{name:"Dewi",gender:"Perempuan",traits:{social:0.8,tidy:1.3}},
    15:{name:"Sari",gender:"Perempuan",traits:{social:1.2,tidy:1.0}}
  };
  workstationProfiles.forEach(profile => Object.assign(profile, AI_IDENTITY[profile.id] || {}));
  const workstationInstances = [];
  workstationGroups.forEach((group) => {
    const groupZ = 8.90;
    // Low transparent glass partitions define each team without blocking the top-down view.
    const sideGlassMat = matGlass;
    const sideGeo = new THREE.BoxGeometry(0.055, 1.08, 5.80);
    const endGeo = new THREE.BoxGeometry(3.10, 1.08, 0.055);
    const leftSide = new THREE.Mesh(sideGeo, sideGlassMat);
    leftSide.position.set(group.center - 1.55, 0.64, groupZ);
    workstationWing.add(leftSide);
    const rightSide = new THREE.Mesh(sideGeo, sideGlassMat);
    rightSide.position.set(group.center + 1.55, 0.64, groupZ);
    workstationWing.add(rightSide);
    const frontSide = new THREE.Mesh(endGeo, sideGlassMat);
    frontSide.position.set(group.center, 0.64, 6.00);
    workstationWing.add(frontSide);
    const rearSide = new THREE.Mesh(endGeo, sideGlassMat);
    rearSide.position.set(group.center, 0.64, 11.80);
    workstationWing.add(rearSide);
    group.agents.forEach((agent) => workstationInstances.push({
      id: agent.id, x: group.center + agent.x, z: agent.z, group: group.name
    }));
  });

  // Repeated furniture uses InstancedMesh to keep draw calls low on Android devices.
  function addOfficeInstances(name, geometry, material, transforms, colorForItem) {
    if (!transforms.length) return null;
    const mesh = new THREE.InstancedMesh(geometry, material, transforms.length);
    mesh.name = name;
    const dummy = new THREE.Object3D();
    transforms.forEach((item, index) => {
      dummy.position.set(item.x, item.y, item.z);
      dummy.rotation.set(item.rx || 0, item.ry || 0, item.rz || 0);
      dummy.scale.set(item.sx || 1, item.sy || 1, item.sz || 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      if (colorForItem) mesh.setColorAt(index, new THREE.Color(colorForItem(item, index)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = !isMobile;
    mesh.receiveShadow = !isMobile;
    workstationWing.add(mesh);
    return mesh;
  }
  const deskTops = [], deskFrames = [], deskLegs = [], monitorFrames = [], monitorScreens = [], monitorStands = [], keyboards = [];
  const chairSeats = [], chairBacks = [], chairPosts = [], chairBases = [];
  workstationInstances.forEach((desk) => {
    const x = desk.x, z = desk.z;
    deskTops.push({ x, y: 0.99, z });
    deskFrames.push({ x, y: 0.935, z });
    [[-0.55,-0.29],[0.55,-0.29],[-0.55,0.29],[0.55,0.29]].forEach(([dx,dz]) => deskLegs.push({ x:x+dx, y:0.49, z:z+dz }));
    monitorFrames.push({ x, y: 1.34, z: z - 0.265 });
    monitorScreens.push({ x, y: 1.34, z: z - 0.229 });
    monitorStands.push({ x, y: 1.115, z: z - 0.265 });
    keyboards.push({ x, y: 1.045, z: z + 0.12 });
    chairSeats.push({ x, y: 0.59, z: z + 0.91 });
    chairBacks.push({ x, y: 0.96, z: z + 1.16 });
    chairPosts.push({ x, y: 0.31, z: z + 0.91 });
    chairBases.push({ x, y: 0.105, z: z + 0.91 });
  });
  const deskGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xd7efff, transparent: true, opacity: 0.56, roughness: 0.08, metalness: 0.04, clearcoat: 0.9, clearcoatRoughness: 0.08, depthWrite: false });
  const chairBackMat = new THREE.MeshStandardMaterial({ color: 0x526b82, roughness: 0.82 });
  addOfficeInstances("14 glass desk tops", new THREE.BoxGeometry(1.22, 0.075, 0.72), deskGlassMat, deskTops);
  addOfficeInstances("14 metal desk frames", new THREE.BoxGeometry(1.30, 0.055, 0.80), matMetal, deskFrames);
  addOfficeInstances("56 desk legs", new THREE.BoxGeometry(0.055, 0.82, 0.055), matMetal, deskLegs);
  addOfficeInstances("14 monitor frames", new THREE.BoxGeometry(0.78, 0.48, 0.055), matScreenFrame, monitorFrames);
  addOfficeInstances("14 monitor displays", new THREE.BoxGeometry(0.71, 0.40, 0.012), matScreenUI, monitorScreens);
  addOfficeInstances("14 monitor stands", new THREE.BoxGeometry(0.075, 0.22, 0.075), matMetal, monitorStands);
  addOfficeInstances("14 keyboards", new THREE.BoxGeometry(0.48, 0.025, 0.15), matScreenFrame, keyboards);
  addOfficeInstances("14 ergonomic chair seats", new THREE.BoxGeometry(0.60, 0.13, 0.56), matSofa, chairSeats);
  addOfficeInstances("14 ergonomic chair backs", new THREE.BoxGeometry(0.60, 0.68, 0.12), chairBackMat, chairBacks);
  addOfficeInstances("14 chair posts", new THREE.CylinderGeometry(0.075, 0.09, 0.43, 8), matMetal, chairPosts);
  addOfficeInstances("14 chair bases", new THREE.CylinderGeometry(0.29, 0.29, 0.07, 12), matMetal, chairBases);
  
  // DEDICATED MANAGEMENT SUITE — AI 02 (separate from the 13 employee desks, same office complex)
  const managementSuite = new THREE.Group();
  managementSuite.name = "Ruang Manajemen AI 02";
  root.add(managementSuite);
  addBox(6.85, 0.42, 7.05, 9.78, -0.25, 18.68, matPlinth, managementSuite, 0, 0, 0, false);
  addBox(6.85, 0.15, 7.05, 9.78, 0.02, 18.68, matConcrete, managementSuite, 0, 0, 0, false);
  // Glass walls and a real central entry door on the south side.
  glassFacadeX(6.35, 9.00, 15.15, 3.55);
  glassFacadeX(10.55, 13.20, 15.15, 3.55);
  glassFacadeX(6.35, 13.20, 22.20, 3.55);
  glassFacadeZ(6.35, 15.15, 22.20, 3.55);
  glassFacadeZ(13.20, 15.15, 22.20, 3.55);
  addBox(0.10, 3.55, 0.14, 9.00, 1.855, 15.15, matMetal, managementSuite, 0, 0, 0, false);
  addBox(0.10, 3.55, 0.14, 10.55, 1.855, 15.15, matMetal, managementSuite, 0, 0, 0, false);
  addBox(1.55, 0.10, 0.16, 9.775, 3.63, 15.15, matMetal, managementSuite, 0, 0, 0, false);
  addBox(1.55, 0.07, 0.18, 9.775, 0.12, 15.15, matMetal, managementSuite, 0, 0, 0, false);
  const managementEntryDoor = createHingedDoor("Pintu Ruang Manajer", 9.00, 0.10, 15.15, 1.55, 3.42, 1, -1.12);
  // Executive desk, dual displays and ergonomic manager chair.
  addBox(2.55, 0.10, 1.25, 9.78, 1.02, 18.20, deskGlassMat, managementSuite, 0, 0, 0, false);
  addBox(2.62, 0.055, 1.32, 9.78, 0.94, 18.20, matMetal, managementSuite, 0, 0, 0, false);
  [[-1.12,-0.48],[1.12,-0.48],[-1.12,0.48],[1.12,0.48]].forEach(([dx,dz]) => addBox(0.07,0.86,0.07,9.78+dx,0.49,18.20+dz,matMetal,managementSuite,0,0,0,false));
  [-0.62,0.62].forEach((dx) => {
    addBox(0.72,0.46,0.06,9.78+dx,1.36,17.78,matScreenFrame,managementSuite,0,0,0,false);
    addBox(0.64,0.37,0.014,9.78+dx,1.36,17.742,matScreenUI,managementSuite,0,0,0,false);
  });
  addBox(0.66,0.14,0.58,9.78,0.62,19.40,matSofa,managementSuite,0,0,0,false);
  addBox(0.66,0.62,0.14,9.78,0.91,19.66,chairBackMat,managementSuite,0,0,0,false);
  addCyl(0.08,0.08,0.42,8,9.78,0.30,19.40,matMetal,managementSuite,false);
  addCyl(0.28,0.28,0.07,12,9.78,0.08,19.40,matMetal,managementSuite,false);
  // Transparent typography helper: labels are text only, never mounted on dark boards.
  function createFloatingOfficeLabel(lines, planeWidth, planeHeight, fontSizes) {
    const canvas = document.createElement("canvas");
    canvas.width = 768; canvas.height = 192;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const first = lines[0] || "";
    const second = lines[1] || "";
    const drawOutlined = (text, y, font, color) => {
      ctx.font = font;
      ctx.lineJoin = "round";
      ctx.lineWidth = 12;
      ctx.strokeStyle = "rgba(255,255,255,0.96)";
      ctx.strokeText(text,384,y,720);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(15,35,58,0.88)";
      ctx.strokeText(text,384,y,720);
      ctx.fillStyle = color;
      ctx.fillText(text,384,y,720);
    };
    drawOutlined(first,62,"bold " + (fontSizes?.[0] || 46) + "px system-ui","#087ca8");
    if (second) {
      let size = fontSizes?.[1] || 34;
      ctx.font = "600 " + size + "px system-ui";
      while (ctx.measureText(second).width > 710 && size > 19) {
        size -= 1;
        ctx.font = "600 " + size + "px system-ui";
      }
      drawOutlined(second,137,"600 " + size + "px system-ui","#172b43");
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.minFilter = THREE.LinearFilter;
    const material = new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide,depthWrite:false,toneMapped:false});
    return new THREE.Mesh(new THREE.PlaneGeometry(planeWidth,planeHeight),material);
  }

  const managementLabel = createFloatingOfficeLabel(["RUANG MANAJEMEN","AI 02 • MANAJER OPERASIONAL"],3.45,0.86,[46,32]);
  managementLabel.position.set(9.78,3.63,15.28);
  managementSuite.add(managementLabel);
  window.officeManagementSuite = { agentId: 2, role: "Manajer Operasional", separateRoom: true, connectedToOffice: true };

  // DEDICATED BOSS SUITE — separate executive wing connected to the same office.
  const bossSuite = new THREE.Group();
  bossSuite.name = "Ruang Khusus Bos AI 01";
  root.add(bossSuite);
  addBox(11.50, 0.46, 10.35, 19.75, -0.27, 20.325, matPlinth, bossSuite, 0, 0, 0, false);
  addBox(11.50, 0.16, 10.35, 19.75, 0.02, 20.325, matConcrete, bossSuite, 0, 0, 0, false);
  glassFacadeX(14.00,17.70,15.15,3.75);
  glassFacadeX(20.10,25.50,15.15,3.75);
  glassFacadeX(14.00,25.50,25.50,3.75);
  glassFacadeZ(14.00,15.15,25.50,3.75);
  glassFacadeZ(25.50,15.15,25.50,3.75);
  // Wide executive glass entrance with a hinged, touch-operated door leaf.
  addBox(0.10,3.75,0.14,17.75,1.955,15.15,matFacadeGlass,bossSuite,0,0,0,false);
  addBox(0.10,3.75,0.14,20.05,1.955,15.15,matFacadeGlass,bossSuite,0,0,0,false);
  addBox(0.10,3.75,0.14,17.80,1.955,15.15,matMetal,bossSuite,0,0,0,false);
  addBox(0.10,3.75,0.14,20.00,1.955,15.15,matMetal,bossSuite,0,0,0,false);
  addBox(2.20,0.10,0.16,18.90,3.83,15.15,matMetal,bossSuite,0,0,0,false);
  addBox(2.20,0.07,0.18,18.90,0.13,15.15,matMetal,bossSuite,0,0,0,false);
  const bossEntryDoor = createHingedDoor("Pintu Ruang Bos AI",17.80,0.10,15.15,2.20,3.62,1,-1.12);
  addBox(3.70,0.10,0.10,15.85,0.13,15.15,matMetal,bossSuite,0,0,0,false);
  addBox(5.40,0.10,0.10,22.80,0.13,15.15,matMetal,bossSuite,0,0,0,false);
  // Glass executive desk, dual displays and director chair.
  addBox(3.85,0.12,1.62,19.75,1.05,18.00,deskGlassMat,bossSuite,0,0,0,false);
  addBox(3.92,0.06,1.70,19.75,0.96,18.00,matMetal,bossSuite,0,0,0,false);
  [[-1.68,-0.68],[1.68,-0.68],[-1.68,0.68],[1.68,0.68]].forEach(([dx,dz])=>addBox(0.08,0.88,0.08,19.75+dx,0.49,18.00+dz,matMetal,bossSuite,0,0,0,false));
  [-0.93,0.93].forEach((dx)=>{
    addBox(1.02,0.64,0.075,19.75+dx,1.53,17.38,matScreenFrame,bossSuite,0,0,0,false);
    addBox(0.92,0.53,0.016,19.75+dx,1.53,17.335,matScreenUI,bossSuite,0,0,0,false);
  });
  addBox(0.82,0.18,0.72,19.75,0.70,19.55,matSofa,bossSuite,0,0,0,false);
  addBox(0.82,0.82,0.16,19.75,1.10,19.86,chairBackMat,bossSuite,0,0,0,false);
  addCyl(0.10,0.10,0.46,10,19.75,0.34,19.55,matMetal,bossSuite,false);
  addCyl(0.34,0.34,0.08,14,19.75,0.08,19.55,matMetal,bossSuite,false);
  // Executive wall dashboard with three displays.
  [17.35,19.75,22.15].forEach((x)=>{
    addBox(1.92,1.12,0.10,x,2.02,24.92,matScreenFrame,bossSuite,0,0,0,false);
    addBox(1.76,0.94,0.016,x,2.02,24.855,matScreenUI,bossSuite,0,0,0,false);
  });
  addBox(5.25,0.045,0.10,19.75,3.30,24.72,matWarmLED,bossSuite,0,0,0,false);
  // Private lounge with modular seating and a glass coffee table.
  addBox(2.45,0.18,0.72,16.55,0.66,22.70,matSofa,bossSuite,0,0.10,0,false);
  addBox(0.22,0.68,0.78,15.42,0.91,22.70,matSofaDark,bossSuite,0,0,0,false);
  addBox(0.22,0.68,0.78,17.68,0.91,22.70,matSofaDark,bossSuite,0,0,0,false);
  addBox(1.45,0.10,0.88,19.75,0.58,22.62,deskGlassMat,bossSuite,0,0,0,false);
  addBox(1.48,0.055,0.92,19.75,0.49,22.62,matMetal,bossSuite,0,0,0,false);
  const bossLabel=createFloatingOfficeLabel(["RUANG KHUSUS BOS AI","AI 01 • DIREKTUR UTAMA"],4.0,0.90,[48,34]);
  bossLabel.position.set(19.75,3.83,15.27); bossSuite.add(bossLabel);
  window.officeBossSuite={agentId:1,role:"Bos AI",separateRoom:true,connectedToOffice:true,area:119.025};

  // LIGHTWEIGHT 3D ANIME OFFICE CHARACTERS — distinct faces, hair and outfit palettes.
  // Characters are seated at their assigned desks; animation and walking routes are a later stage.
  const characterPalette = [
    { skin:0xf2c6a5, hair:0x26364a, outfit:0x477caa, pants:0x27394f, accent:0xe6b85c },
    { skin:0xd9a27f, hair:0x392b28, outfit:0x8b6bb1, pants:0x34344c, accent:0xe9d5ff },
    { skin:0xf0c9a8, hair:0x6b4432, outfit:0x2d8b83, pants:0x263e4b, accent:0xf4c95d },
    { skin:0xc98f70, hair:0x20232c, outfit:0xb86c72, pants:0x443343, accent:0xffd4dc },
    { skin:0xf3d0b2, hair:0x8a5b32, outfit:0x52749b, pants:0x34445b, accent:0xf2c879 },
    { skin:0xd8a17e, hair:0x252b38, outfit:0x4c8c72, pants:0x293f3a, accent:0xd9f0df },
    { skin:0xf0c4a0, hair:0x49342c, outfit:0xc18a52, pants:0x4a3d35, accent:0xffe0a6 },
    { skin:0xb97d62, hair:0x171b24, outfit:0x5671b8, pants:0x2c3452, accent:0xcbd8ff },
    { skin:0xf4cfb3, hair:0xa06a3e, outfit:0x9b668d, pants:0x443447, accent:0xf7d7ee },
    { skin:0xd7a184, hair:0x302a28, outfit:0x3c829d, pants:0x293f50, accent:0xbdebf5 },
    { skin:0xf1c5a5, hair:0x5a3929, outfit:0x7e8b55, pants:0x3d4531, accent:0xe6edb8 },
    { skin:0xc88d70, hair:0x20202a, outfit:0x4b6e8f, pants:0x2d3c50, accent:0xd7e8ff },
    { skin:0xf0c8aa, hair:0x765037, outfit:0xb47755, pants:0x4b3933, accent:0xffdfc5 },
    { skin:0xd9a486, hair:0x292633, outfit:0x477c75, pants:0x2c4542, accent:0xc9eee8 }
  ];
  const characterMaterials = new Map();
  const characterGeometries = {
    head: new THREE.SphereGeometry(0.27, 48, 36),
    hair: new THREE.SphereGeometry(0.285, 40, 32),
    body: new THREE.SphereGeometry(1, 36, 28),
    eye: new THREE.SphereGeometry(0.043, 32, 24),
    pupil: new THREE.SphereGeometry(0.022, 28, 20),
    hand: new THREE.SphereGeometry(0.09, 18, 14),
    shoe: new THREE.SphereGeometry(1, 20, 16),
    limb: new THREE.CylinderGeometry(0.075, 0.085, 1, 14),
    neck: new THREE.CylinderGeometry(0.075, 0.085, 0.16, 18)
  };
  function characterMaterial(color, roughness = 0.48) {
    const key = String(color) + ":" + roughness;
    if (!characterMaterials.has(key)) characterMaterials.set(key, new THREE.MeshStandardMaterial({ color, roughness: Math.min(roughness,0.34), metalness:0.015 }));
    return characterMaterials.get(key);
  }
  function createAnimeOfficeCharacter(profile, x, z, paletteIndex, parent = root) {
    const basePalette = characterPalette[paletteIndex % characterPalette.length];
    const isBoss = profile.id === 1;
    const palette = isBoss ? {...basePalette, outfit:0x263b5c, pants:0x182a43, accent:0xd6ad62, hair:0x171b25} : basePalette;
    const styleIndex = paletteIndex % 6; // Aksesori berotasi merata di seluruh roster.
    const wearGlasses = [1,2,4,7,9,12,14].includes(profile.id);
    const eyeColors = [0x4b2b20,0x315b76,0x5a3827,0x41634b,0x65452f,0x3b4c69];
    const eyeColor = eyeColors[(profile.id * 5) % eyeColors.length];
    // Balanced roster: even-numbered staff are male; odd-numbered staff are female.
    const gender = profile.gender || (profile.id % 2 === 0 ? "Laki-laki" : "Perempuan");
    const isMale = gender === "Laki-laki";
    const faceStyle = profile.id % 5;
    const eyeShape = [1.00,0.94,1.07,0.98,1.04][faceStyle];
    const browWidth = [0.19,0.17,0.21,0.18,0.20][faceStyle];
    const cheekColors = [0xf19b9b,0xe98f91,0xf2a6a0,0xe99583,0xf3a1aa];
    const cheekColor = cheekColors[profile.id % cheekColors.length];
    const accessoryColors = [0xd6ad62,0x4d91c6,0x8a6ac8,0x3d9b83,0xc66b78,0x9a8054];
    const accessoryColor = accessoryColors[(profile.id * 2) % accessoryColors.length];
    const shoeColors = [0x253044,0x303847,0x4a3540,0x243c43,0x39334d];
    const shoeColor = shoeColors[profile.id % shoeColors.length];
    const group = new THREE.Group();
    group.name = "Karakter AI " + String(profile.id).padStart(2,"0") + " — " + gender + " — " + profile.role;
    group.userData.gender = gender;
    group.position.set(x, 0, z);
    const addPart = (geometry, color, px, py, pz, sx=1, sy=1, sz=1) => {
      const mesh = new THREE.Mesh(geometry, characterMaterial(color));
      mesh.position.set(px,py,pz); mesh.scale.set(sx,sy,sz);
      mesh.castShadow = !isMobile; mesh.receiveShadow = false;
      group.add(mesh); return mesh;
    };
    const liveLimbs = [], liveHands = [], liveEyes = [];
    const addLimb = (a,b,radius,color,parentJoint=null) => {
      // Setiap segmen punya pivot pada sendi asal; anak memakai koordinat lokal induknya.
      const start = new THREE.Vector3(a[0],a[1],a[2]), end = new THREE.Vector3(b[0],b[1],b[2]);
      const delta = new THREE.Vector3().subVectors(end,start);
      const joint = new THREE.Group();
      if(parentJoint){
        joint.position.copy(start).sub(new THREE.Vector3(parentJoint.position.x,parentJoint.position.y,parentJoint.position.z));
        parentJoint.add(joint);
      }else{
        joint.position.copy(start);
        group.add(joint);
      }
      const segment = new THREE.Mesh(characterGeometries.limb, characterMaterial(color));
      segment.position.y = delta.length() * 0.5;
      segment.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.clone().normalize());
      segment.scale.set(radius/0.08,delta.length(),radius/0.08);
      segment.castShadow = !isMobile;
      joint.add(segment);
      liveLimbs.push(joint);
      return joint;
    };
    // Chibi 3D reference look: oversized round head, large glossy eyes, rosy cheeks and polished office clothes.
    addPart(characterGeometries.body,palette.outfit,0,1.03,0.02,isMale?0.34:0.32,0.38,0.25);
    addPart(characterGeometries.neck,palette.skin,0,1.39,-0.01,1,1,1);
    const headMesh=addPart(characterGeometries.head,palette.skin,0,1.79,-0.04,isMale?1.72:1.76,1.68,1.48);
    group.userData.liveHead=headMesh;
    // Soft round hair cap with a large swept forelock, matching the supplied chibi references.
    const hairStyle=profile.id%7; // Tujuh variasi siluet rambut per gender.
    const hairCapScale = [1.78,1.66,1.86,1.72,1.92,1.68,1.82][hairStyle];
    addPart(characterGeometries.hair,palette.hair,0,2.08,0.015,hairCapScale,0.91+(hairStyle%3)*0.055,1.42+(hairStyle%2)*0.12);
    if(isMale){
      // Variasi rambut pria: belah samping, quiff, crop, dan volume atas.
      addPart(characterGeometries.body,palette.hair,0.02,2.18+(hairStyle%3)*0.025,-0.18,0.42+(hairStyle%2)*0.10,0.24+(hairStyle%3)*0.045,0.25);
      if(hairStyle===0||hairStyle===3||hairStyle===6){
        addPart(characterGeometries.body,palette.hair,-0.27,1.91,-0.02,0.30,0.38,0.29);
      }else if(hairStyle===1||hairStyle===4){
        addPart(characterGeometries.body,palette.hair,0.27,1.91,-0.02,0.30,0.38,0.29);
      }else{
        addPart(characterGeometries.body,palette.hair,0,1.91,0.035,0.34,0.30,0.27);
      }
      addPart(characterGeometries.body,palette.hair,-0.035+(hairStyle%3)*0.035,2.235,-0.235,0.30+(hairStyle%2)*0.09,0.16+(hairStyle%3)*0.035,0.13);
      if(hairStyle===1||hairStyle===4||hairStyle===6)addPart(characterGeometries.body,palette.hair,-0.06,2.30,0.04,0.28,0.20,0.24);
      if(hairStyle===2||hairStyle===5)addPart(characterGeometries.body,palette.hair,0.16,2.25,-0.12,0.18,0.24,0.17);
    }else{
      // Full, flowing hair silhouette with individual sculpted locks.
      // Variasi panjang dan bentuk rambut wanita agar siluetnya tidak seragam.
      const sideHairLength=[0.82,0.68,0.94,0.74,0.88,0.62,0.98][hairStyle];
      const sideHairWidth=[0.27,0.23,0.29,0.25,0.28,0.22,0.30][hairStyle];
      [-1,1].forEach(side=>{
        addPart(characterGeometries.body,palette.hair,side*0.29,1.77+(hairStyle%3)*0.035,0.02,sideHairWidth,sideHairLength,0.29);
        addPart(characterGeometries.body,palette.hair,side*0.20,1.60-(hairStyle%2)*0.07,-0.005,0.16,sideHairLength*0.64,0.20);
      });
      addPart(characterGeometries.body,palette.hair,hairStyle%2===0?-0.12:0.12,2.15+(hairStyle%3)*0.025,-0.19,0.42+(hairStyle%2)*0.12,0.22+(hairStyle%3)*0.035,0.22);
      if(hairStyle===1||hairStyle===4||hairStyle===6){
        addPart(characterGeometries.body,palette.hair,-0.34,1.94,0.10,0.17,0.42,0.18);
      }
      addPart(characterGeometries.body,palette.hair,-0.13,2.22,-0.24,0.31,0.20,0.12);
      addPart(characterGeometries.body,palette.hair,0.12,2.18,-0.23,0.30,0.18,0.12);
      if(hairStyle===2||hairStyle===4)addPart(characterGeometries.body,palette.hair,0.04,2.35,0.08,0.27,0.29,0.27);
    }
    // Layered sculpted strands: swept quiff for men and flowing waves for women.
    for(let strand=0;strand<(isMale?5:7);strand++){
      const side=isMale?(strand-2):(strand%2===0?-1:1);
      if(isMale){
        const lock=addPart(characterGeometries.body,palette.hair,side*0.105,2.16+((profile.id+strand)%3)*0.035,-0.205-(strand%2)*0.018,0.095,0.24+(strand%2)*0.035,0.105);
        lock.rotation.z=side*0.24;
      }else{
        const row=Math.floor(strand/2);
        const lock=addPart(characterGeometries.body,palette.hair,side*(0.275+row*0.018),1.88-row*0.16,-0.045+row*0.018,0.115,0.34,0.13);
        lock.rotation.z=side*0.16;
      }
    }
    if(!isMale){
      [-1,1].forEach(side=>{
        addPart(characterGeometries.pupil,0xf5f0e8,side*0.315,1.60,-0.13,0.78,0.78,0.78);
        const highlight=addPart(characterGeometries.body,0x80605d,side*0.34,1.98,-0.16,0.018,0.20,0.025);
        highlight.rotation.z=side*0.18;
      });
    }
    // Large brown irises and bright catchlights.
    [-0.145,0.145].forEach((ex)=>{
      liveEyes.push(addPart(characterGeometries.eye,0xfffbf6,ex*1.13,1.81,-0.405,1.58*eyeShape,1.62*(2-eyeShape),0.94));
      addPart(characterGeometries.pupil,eyeColor,ex*1.13,1.81,-0.445,1.55*eyeShape,1.58*(2-eyeShape),0.96);
      addPart(characterGeometries.pupil,0xc88732,ex*1.13,1.77,-0.466,1.08,0.78,0.52);
      addPart(characterGeometries.pupil,0x151b2a,ex*1.13,1.825,-0.478,0.92,1.02,0.56);
      addPart(characterGeometries.pupil,0xffffff,ex*1.13-0.035,1.875,-0.495,0.40,0.40,0.40);
      addPart(characterGeometries.body,palette.hair,ex*1.13,2.045,-0.405,0.38,0.05,0.045);
      // Large glossy black round frames, matching the supplied character reference.
      if(wearGlasses){
        const rim=new THREE.Mesh(new THREE.TorusGeometry(0.145,styleIndex%2===0?0.018:0.012,12,40),characterMaterial(styleIndex%3===0?0x5a382b:0x171d29,0.22));
        rim.position.set(ex*1.13,1.81,-0.505); rim.scale.set(styleIndex%2===0?1.30:1.18,1.18,1); group.add(rim);
        const arm=addPart(characterGeometries.body,0x171d29,ex*0.285,1.82,-0.34,0.035,0.025,0.19);
        arm.rotation.x=-0.20;
      }
      if(!isMale){
        for(let lash=0;lash<3;lash++){
          const eyelash=addPart(characterGeometries.body,0x211c22,ex*1.13+Math.sign(ex)*(0.095+lash*0.025),1.925+lash*0.012,-0.492,0.012,0.055,0.012);
          eyelash.rotation.z=-Math.sign(ex)*0.48;
        }
      }
    });
    addPart(characterGeometries.body,0x171d29,0,1.82,-0.51,0.075,0.018,0.018);
    // Refined chibi face: ears, shaped brows, soft nose, smile and layered cheek shading.
    addPart(characterGeometries.body,palette.skin,-0.292,1.70,-0.015,0.22,0.30,0.20);
    addPart(characterGeometries.body,palette.skin,0.292,1.70,-0.015,0.22,0.30,0.20);
    addPart(characterGeometries.body,0xe99583,-0.302,1.68,-0.135,0.10,0.13,0.07);
    addPart(characterGeometries.body,0xe99583,0.302,1.68,-0.135,0.10,0.13,0.07);
    addPart(characterGeometries.body,0xefa58f,0,1.665,-0.475,0.085,0.075,0.085);
    addPart(characterGeometries.body,cheekColor,-0.285,1.67,-0.405,0.18,0.105,0.04);
    addPart(characterGeometries.body,cheekColor,0.285,1.67,-0.405,0.18,0.105,0.04);
    [-1,1].forEach(side=>{
      const brow=addPart(characterGeometries.body,palette.hair,side*0.17,2.015+(faceStyle-2)*0.006,-0.435,browWidth,0.032+(faceStyle%2)*0.006,0.03);
      brow.rotation.z=side*0.10;
    });
    const smile=new THREE.Mesh(new THREE.TorusGeometry(0.058+(faceStyle%3)*0.006,0.009,10,32,Math.PI),characterMaterial(0x9a514d,0.42));
    smile.position.set(0,1.57,-0.47); smile.rotation.z=Math.PI; group.add(smile);
    addPart(characterGeometries.body,0xffd5cb,0,1.555,-0.465,0.052,0.014,0.014);
    // Lengan, tangan, paha, betis, dan sepatu disusun sebagai rantai sendi.
    [-1,1].forEach((side) => {
      const arm=addLimb([side*(isMale?0.24:0.22),1.29,0.00],[side*0.29,1.08,-0.36],0.105,palette.outfit);
      const hand=addPart(characterGeometries.hand,palette.skin,side*0.29,1.055,-0.38,0.78,0.78,0.78);
      group.remove(hand);
      hand.position.set(side*(0.29-(isMale?0.24:0.22)),1.055-1.29,-0.38);
      arm.add(hand);
      liveHands.push(hand);

      const thigh=addLimb([side*0.14,0.82,0.10],[side*0.16,0.53,-0.34],0.12,palette.pants);
      const shin=addLimb([side*0.16,0.53,-0.34],[side*0.16,0.22,-0.34],0.095,palette.pants,thigh);
      const shoe=addPart(characterGeometries.shoe,shoeColor,side*0.16,0.15,-0.43,0.16,0.09,0.24);
      group.remove(shoe);
      shoe.position.set(0,-0.38,-0.09);
      shin.add(shoe);
    });
    // Tailored outfit details make both character designs read clearly at a glance.
    if(isMale){
      // White shirt, jacket lapels and a clear red tie like the male reference.
      addPart(characterGeometries.body,0xf8f7f4,0,1.20,-0.235,0.17,0.24,0.035);
      const tieColors=[0xc94b39,0x245a9b,0x6b3c83,0x2c765e,0x9a6a2d,0x343b4d];
      addPart(characterGeometries.body,tieColors[(profile.id*5)%tieColors.length],0,1.20,-0.285,0.055,0.20,0.035);
      addPart(characterGeometries.body,0xf8f7f4,-0.075,1.39,-0.27,0.08,0.10,0.035);
      addPart(characterGeometries.body,0xf8f7f4,0.075,1.39,-0.27,0.08,0.10,0.035);
      [-1,1].forEach(side=>{
        const lapel=addPart(characterGeometries.body,palette.outfit,side*0.105,1.285,-0.265,0.075,0.22,0.045);
        lapel.rotation.z=side*0.20;
      });
    }else{
      addPart(characterGeometries.body,0xf8f7f4,0,1.22,-0.235,0.18,0.23,0.035);
      addPart(characterGeometries.body,palette.accent,0,1.31,-0.285,styleIndex%2===0?0.035:0.055,0.14,0.03);
      addPart(characterGeometries.body,0xf8f7f4,-0.12,1.30,-0.27,0.075,0.15,0.035);
      addPart(characterGeometries.body,0xf8f7f4,0.12,1.30,-0.27,0.075,0.15,0.035);
      // Tailored fitted blazer fronts and a pencil-skirt silhouette.
      addPart(characterGeometries.body,palette.outfit,-0.19,1.17,-0.19,0.17,0.29,0.105);
      addPart(characterGeometries.body,palette.outfit,0.19,1.17,-0.19,0.17,0.29,0.105);
      const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.205,0.245,0.40,24,1,false),characterMaterial(palette.pants,0.58));
      skirt.position.set(0,0.77,0.02); skirt.castShadow=!isMobile; group.add(skirt);
      addPart(characterGeometries.body,0x202735,0,0.99,-0.255,0.19,0.025,0.025);
      // Small blue staff lanyard and ID badge.
      const cord=new THREE.Mesh(new THREE.TorusGeometry(0.065,0.008,6,24,Math.PI),characterMaterial(0x2774c8,0.5));
      cord.position.set(0,1.35,-0.31); cord.rotation.x=Math.PI; group.add(cord);
      addPart(characterGeometries.body,0xeaf3ff,0,1.12,-0.31,0.075,0.085,0.025);
      addPart(characterGeometries.body,accessoryColor,0,1.13,-0.342,0.026,0.034,0.012);
    }
    // Personal accessories and silhouettes: ponytail, bun, side clip, earrings, watch or pocket pin.
    if(!isMale){
      if(styleIndex===0 || styleIndex===3){
        const pony=addPart(characterGeometries.body,palette.hair,0.24,2.02,0.17,0.16,0.30,0.18);
        pony.rotation.z=-0.35;
      } else if(styleIndex===1 || styleIndex===4){
        addPart(characterGeometries.body,palette.hair,0,2.31,0.015,0.19,0.16,0.19);
      }
      if(styleIndex===2 || styleIndex===5){
        [-1,1].forEach(side=>addPart(characterGeometries.pupil,0xe8c987,side*0.32,1.66,-0.10,0.32,0.32,0.32));
      }
      if(styleIndex===1 || styleIndex===4){
        addPart(characterGeometries.body,0x202735,0.29,1.05,-0.28,0.035,0.10,0.025);
      }
    } else {
      if(styleIndex===1 || styleIndex===4){
        addPart(characterGeometries.body,palette.hair,0,2.30,-0.10,0.27,0.12,0.20);
      }
      if(styleIndex===0 || styleIndex===3){
        addPart(characterGeometries.pupil,accessoryColor,0.205,1.28,-0.29,0.30,0.30,0.30);
      }
      if(styleIndex===2 || styleIndex===5){
        addPart(characterGeometries.body,accessoryColor,-0.19,1.08,-0.27,0.035,0.035,0.025);
      }
    }
    if(isBoss){
      // Distinct executive finish: gold lapel pin and dark navy suit details.
      addPart(characterGeometries.pupil,0xd6ad62,-0.19,1.27,-0.30,0.34,0.34,0.34);
    }
    group.userData.styleIndex=styleIndex;
    group.userData.faceStyle=faceStyle;
    group.userData.eyeColor=eyeColor;
    group.userData.accessoryColor=accessoryColor;
    group.userData.wearGlasses=wearGlasses;
    group.userData.liveLimbs=liveLimbs; group.userData.liveHands=liveHands; group.userData.liveEyes=liveEyes;
    parent.add(group);
    return group;
  }
  // ANIMASI KARAKTER — indeks mengikuti urutan addLimb() yang sebenarnya:
  // [0] lengan kiri, [1-2] kaki kiri, [3] lengan kanan, [4-5] kaki kanan.
  function animateCharacter(H, t, mode = "idle") {
    if (!H || !H.userData) return;
    const limbs = H.userData.liveLimbs || [];
    const hands = H.userData.liveHands || [];
    const eyes = H.userData.liveEyes || [];
    const phase = t * 7.0 + (H.userData.animationPhase || 0);
    const walking = mode === "walk";
    const talking = mode === "chat";
    const step = Math.sin(phase);
    const stride = walking ? step * 0.46 : 0;
    const armSwing = walking ? -step * 0.34 : 0;
    const typing = Math.sin(t * 9.0 + (H.userData.animationPhase || 0));
    // Kedua lengan: ayunan berlawanan ketika berjalan, gestur saat berbicara,
    // dan gerakan kecil bergantian saat bekerja di meja.
    if (limbs[0]) limbs[0].rotation.x = walking ? armSwing : (talking ? -0.18 + Math.sin(t * 7.5) * 0.12 : typing * 0.035);
    if (limbs[3]) limbs[3].rotation.x = walking ? -armSwing : (talking ? -0.42 + Math.sin(t * 8.0) * 0.12 : -typing * 0.035);
    // Kaki bergerak dari pangkal paha dan lutut, bukan berputar di tengah silinder.
    if (limbs[1]) limbs[1].rotation.x = walking ? stride : 0;
    if (limbs[2]) limbs[2].rotation.x = walking ? Math.max(0, -step) * 0.58 : 0;
    if (limbs[4]) limbs[4].rotation.x = walking ? -stride : 0;
    if (limbs[5]) limbs[5].rotation.x = walking ? Math.max(0, step) * 0.58 : 0;
    // Tangan ikut bergerak bersama pivot lengan; hanya ada lentur pergelangan kecil.
    hands.forEach((hand, i) => {
      hand.rotation.x = walking ? Math.sin(phase + i * Math.PI) * 0.10 : (talking && i === 1 ? Math.sin(t * 8) * 0.12 : Math.sin(t * 8.5 + i * Math.PI) * 0.025);
    });
    if (H.userData.liveHead) {
      H.userData.liveHead.rotation.y = Math.sin(t * 0.9 + (H.userData.animationPhase || 0)) * (talking ? 0.19 : 0.11);
      H.userData.liveHead.rotation.x = Math.sin(t * 0.65 + (H.userData.animationPhase || 0)) * 0.045;
    }
    const blink = Math.pow(Math.max(0, Math.cos(t * 0.73 + (H.userData.animationPhase || 0) * 2.1)), 34);
    eyes.forEach(eye => { eye.scale.y = 1 - blink * 0.88; });
  }
  const officeCharacterRecords = [];
  workstationInstances.forEach((desk, index) => {
    const profile = workstationProfiles.find((item) => item.id === desk.id);
    if (!profile) return;
    const character = createAnimeOfficeCharacter(profile,desk.x,desk.z+0.91,index);
    officeCharacterRecords.push({id:profile.id,name:profile.name,role:profile.role,gender:character.userData.gender,traits:profile.traits,group:character,location:desk.group});
  });
  const managerProfile = workstationProfiles.find((item) => item.id === 2);
  if (managerProfile) {
    const managerCharacter = createAnimeOfficeCharacter(managerProfile,9.78,19.40,13,managementSuite);
    officeCharacterRecords.push({id:2,name:managerProfile.name,role:managerProfile.role,gender:managerCharacter.userData.gender,traits:managerProfile.traits,group:managerCharacter,location:"Ruang Manajemen"});
  }
  const bossProfile={id:1,role:"Bos AI",...AI_IDENTITY[1]};
  const bossCharacter=createAnimeOfficeCharacter(bossProfile,19.75,19.55,2,bossSuite);
  bossCharacter.name="Karakter Bos AI 01 — Laki-laki";
  officeCharacterRecords.push({id:1,name:bossProfile.name,role:"Bos AI",gender:bossCharacter.userData.gender,traits:bossProfile.traits,group:bossCharacter,location:"Ruang Khusus Bos"});
  // LIVE AI LIFE SYSTEM — subtle idle motion and expressive reaction bubbles for all 15 AI.
  const aiEmotionSet = [
    {key:"bicara",emoji:"💬",label:"Berbicara"},
    {key:"senang",emoji:"😊",label:"Senang"},
    {key:"gembira",emoji:"😄",label:"Gembira"},
    {key:"ketawa",emoji:"😂",label:"Tertawa"},
    {key:"berpikir",emoji:"🤔",label:"Berpikir"},
    {key:"fokus",emoji:"🎯",label:"Fokus"},
    {key:"ngantuk",emoji:"😴",label:"Mengantuk"},
    {key:"capek",emoji:"😮‍💨",label:"Lelah"},
    {key:"sedih",emoji:"😢",label:"Sedih"},
    {key:"marah",emoji:"😠",label:"Kesal"},
    {key:"terkejut",emoji:"😲",label:"Terkejut"},
    {key:"semangat",emoji:"✨",label:"Semangat"}
  ];
  const aiEmotionTextures = new Map();
  aiEmotionSet.forEach((emotion) => {
    const canvas = document.createElement("canvas"); canvas.width=256; canvas.height=128;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="rgba(255,255,255,0.96)"; ctx.beginPath(); ctx.roundRect(8,8,240,112,30); ctx.fill();
    ctx.strokeStyle="#7dd3fc"; ctx.lineWidth=6; ctx.stroke();
    ctx.font="64px system-ui, Apple Color Emoji, Segoe UI Emoji"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(emotion.emoji,70,66);
    ctx.fillStyle="#17324f"; ctx.font="bold 25px system-ui"; ctx.fillText(emotion.label,166,67);
    const texture=new THREE.CanvasTexture(canvas); texture.encoding=THREE.sRGBEncoding;
    aiEmotionTextures.set(emotion.key,texture);
  });
  officeCharacterRecords.forEach((record,index) => {
    const group=record.group;
    const bubble=new THREE.Sprite(new THREE.SpriteMaterial({map:aiEmotionTextures.get("fokus"),transparent:true,depthWrite:false}));
    bubble.scale.set(1.12,0.56,1); bubble.position.set(0,3.02,-0.16); bubble.visible=false; group.add(bubble);
    group.userData.liveAI={phase:index*1.73,bubble,nextMoodAt:performance.now()+1800+index*520,moodIndex:index%aiEmotionSet.length,emotion:"fokus",talkUntil:0};
    group.userData.baseY=group.position.y;
    record.live=true;
  });

  // AUTONOMOUS OFFICE ROUTINE — staggered work, walking, lounge and cafe breaks.
  const activityBubbles=[{key:"jalan",emoji:"🚶",label:"Berjalan"},{key:"istirahat",emoji:"😌",label:"Istirahat"},{key:"santai",emoji:"☕",label:"Santai"},{key:"kerja",emoji:"💻",label:"Kembali kerja"}];
  activityBubbles.forEach(e=>{const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d");x.fillStyle="rgba(255,255,255,.97)";x.beginPath();x.roundRect(8,8,240,112,30);x.fill();x.strokeStyle="#7dd3fc";x.lineWidth=6;x.stroke();x.font="64px system-ui, Apple Color Emoji, Segoe UI Emoji";x.textAlign="center";x.textBaseline="middle";x.fillText(e.emoji,70,66);x.fillStyle="#17324f";x.font="bold 25px system-ui";x.fillText(e.label,166,67);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;aiEmotionTextures.set(e.key,t);});
  const activityPlans=new Map();
  const activitySpots={lounge:[{x:-1.25,z:-3.05},{x:-0.25,z:-2.65},{x:0.75,z:-3.10},{x:-1.15,z:-4.35},{x:0.55,z:-4.35}],cafe:[{x:3.45,z:-3.15},{x:4.35,z:-2.85},{x:4.95,z:-3.75},{x:3.55,z:-4.35}]};
  function routeToSharedArea(record,place,index){
    const p=record.group.position,home={x:p.x,z:p.z};let exit=[];
    if(record.id===1)exit=[{x:19.75,z:15.75},{x:19.75,z:13.25},{x:7.15,z:13.25}];
    else if(record.id===2)exit=[{x:9.78,z:15.75},{x:9.78,z:13.25},{x:7.15,z:13.25}];
    else exit=[{x:Math.max(7.05,Math.min(8.2,home.x)),z:home.z},{x:7.1,z:5}];
    const common=[{x:6.65,z:4.25},{x:5,z:2.75},{x:3.15,z:1},{x:1.65,z:-1.25}];
    const spot=activitySpots[place][index%activitySpots[place].length];
    return {home,path:[...exit,...common,...(place==="lounge"?[{x:.55,z:-2.25},spot]:[{x:3.1,z:-2.35},spot])]};
  }
  function activityMood(record,key){const live=record.group.userData.liveAI,e=activityBubbles.find(v=>v.key===key);if(!live||!e)return;live.emotion=key;live.bubble.material.map=aiEmotionTextures.get(key);live.bubble.material.needsUpdate=true;live.bubble.visible=true;live.talkUntil=performance.now()+2600;}
  function startActivityWalk(record,path,after){const p=activityPlans.get(record.id);p.path=path;p.pathIndex=0;p.afterState=after;p.state="walking";activityMood(record,"jalan");}
  function homeRoute(plan){return [...plan.path.slice(0,-1).reverse(),plan.home];}
  officeCharacterRecords.forEach((record,i)=>{const p=record.group.position;activityPlans.set(record.id,{home:{x:p.x,z:p.z},path:[],pathIndex:0,state:"working",afterState:"resting",nextAt:performance.now()+18000+i*3100,until:0,spotIndex:i%5,destination:i%3===0?"cafe":"lounge"});});
  function tickActivity(record,now){
    const p=activityPlans.get(record.id);if(!p)return;
    if(p.state==="working"&&now>=p.nextAt){p.destination=record.id%4===0?"cafe":"lounge";p.spotIndex=(record.id*3+Math.floor(now/1000))%activitySpots[p.destination].length;const r=routeToSharedArea(record,p.destination,p.spotIndex);p.home=r.home;startActivityWalk(record,r.path,"resting");}
    else if(p.state==="resting"&&now>=p.until)startActivityWalk(record,homeRoute(p),"returning");
    else if(p.state==="returning"&&now>=p.until){p.state="working";p.nextAt=now+42000+(record.id*791)%26000;activityMood(record,"kerja");}
  }
  // SIMULASI KEHIDUPAN 15 AI: kebutuhan, memori, kebiasaan, dan aktivitas.
  const AI_NEEDS=["hunger","energy","hygiene","happiness","social"];
  const AI_NEED_DECAY={hunger:0.018,energy:0.014,hygiene:0.009,happiness:0.008,social:0.014};
  const AI_NEED_LIMIT=64;
  const AI_MEMORY_KEY="kantor-ai-3d-memory-v2";
  let aiSavedMemory={};
  try{aiSavedMemory=JSON.parse(localStorage.getItem(AI_MEMORY_KEY)||"{}")||{};}catch(e){aiSavedMemory={};}
  const aiLife=new Map();
  officeCharacterRecords.forEach(record=>{
    const saved=aiSavedMemory[record.id]||{};
    const needs={};
    AI_NEEDS.forEach(k=>needs[k]=Number.isFinite(saved.needs?.[k])?Math.max(0,Math.min(100,saved.needs[k])):72+Math.random()*22);
    aiLife.set(record.id,{needs,memory:saved.memory||{places:{},friends:{},log:[]},lastPlace:saved.lastPlace||null,chatCooldown:8+record.id*2,workSeconds:Number.isFinite(saved.workSeconds)?Math.max(0,saved.workSeconds):0});
  });
  function aiRemember(record,place,reward,description){
    const life=aiLife.get(record.id);if(!life)return;
    const entry=life.memory.places[place]||(life.memory.places[place]={visits:0,score:0.5});
    entry.visits++;entry.score=entry.score*0.7+Math.max(0,Math.min(1,reward))*0.3;
    life.lastPlace=place;life.memory.log.unshift(description+" — "+new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}));
    life.memory.log=life.memory.log.slice(0,12);
  }
  function saveAILife(){
    const data={};aiLife.forEach((life,id)=>{data[id]={needs:life.needs,memory:life.memory,lastPlace:life.lastPlace,workSeconds:life.workSeconds};});
    try{localStorage.setItem(AI_MEMORY_KEY,JSON.stringify(data));}catch(e){}
  }
  let aiLifeSaveAt=performance.now()+10000;
  function updateAILife(dt,now){
    aiLife.forEach((life,id)=>{
      const plan=activityPlans.get(id),record=officeCharacterRecords.find(r=>r.id===id);if(!plan||!record)return;
      const n=life.needs;
      n.hunger=Math.max(0,n.hunger-AI_NEED_DECAY.hunger*dt);
      n.energy=Math.max(0,n.energy-AI_NEED_DECAY.energy*dt*(plan.state==="walking"?1.55:1));
      n.hygiene=Math.max(0,n.hygiene-AI_NEED_DECAY.hygiene*dt*(record.traits?.tidy||1));
      n.happiness=Math.max(0,n.happiness-AI_NEED_DECAY.happiness*dt*(n.social<28?1.8:1));
      n.social=Math.max(0,n.social-AI_NEED_DECAY.social*dt*(record.traits?.social||1));
      if(plan.state==="working")life.workSeconds+=dt;
      if(plan.state==="resting"){
        if(plan.destination==="cafe"){n.hunger=Math.min(100,n.hunger+0.62*dt);n.social=Math.min(100,n.social+0.12*dt);}
        else{n.energy=Math.min(100,n.energy+0.52*dt);n.happiness=Math.min(100,n.happiness+0.18*dt);n.hygiene=Math.min(100,n.hygiene+0.12*dt);}
      }
      if(plan.state==="working"&&now>=plan.nextAt){
        const low=AI_NEEDS.reduce((best,k)=>n[k]<n[best]?k:best,AI_NEEDS[0]);
        if(n[low]<AI_NEED_LIMIT){
          plan.destination=(low==="hunger"||low==="social")?"cafe":"lounge";
          plan.spotIndex=(id*3+Math.floor(now/1000))%activitySpots[plan.destination].length;
          const route=routeToSharedArea(record,plan.destination,plan.spotIndex);
          plan.home=route.home;startActivityWalk(record,route.path,"resting");
          activityMood(record,low==="hunger"?"santai":"istirahat");
          life.memory.log.unshift("Memilih "+(plan.destination==="cafe"?"kafe":"lounge")+" karena "+({hunger:"lapar",energy:"energi menurun",hygiene:"perlu jeda",happiness:"butuh suasana segar",social:"ingin berinteraksi"}[low]));
          life.memory.log=life.memory.log.slice(0,12);
        }
      }
      life.chatCooldown=Math.max(0,life.chatCooldown-dt);
      if(now>=aiLifeSaveAt){/* saved once below */}
    });
    updateAISocial(now);
    if(now>=aiLifeSaveAt){saveAILife();aiLifeSaveAt=now+10000;}
  }
  // A* pada graf jalur kantor: memilih rute berbiaya terendah dengan heuristik jarak.
  function findOfficeRouteAStar(start,destination){
    const open=[{key:start,g:0,f:Math.hypot(officeRouteGraph[start].x-officeRouteGraph[destination].x,officeRouteGraph[start].z-officeRouteGraph[destination].z)}];
    const came=new Map(),cost=new Map([[start,0]]),closed=new Set();
    while(open.length){
      open.sort((a,b)=>a.f-b.f);const current=open.shift().key;
      if(current===destination){const route=[current];while(came.has(route[0]))route.unshift(came.get(route[0]));return route;}
      if(closed.has(current))continue;closed.add(current);
      officeRouteGraph[current].links.forEach(next=>{
        if(closed.has(next))return;
        const a=officeRouteGraph[current],b=officeRouteGraph[next],g=cost.get(current)+Math.hypot(a.x-b.x,a.z-b.z);
        if(g<(cost.get(next)??Infinity)){cost.set(next,g);came.set(next,current);const goal=officeRouteGraph[destination];open.push({key:next,g,f:g+Math.hypot(b.x-goal.x,b.z-goal.z)});}
      });
    }
    return [];
  }
  // Rekam nama dan identitas lengkap pada objek 3D agar dapat dipakai dashboard.
  officeCharacterRecords.forEach(record=>{record.group.userData.aiName=record.name;record.group.userData.aiRole=record.role;record.group.userData.needs=aiLife.get(record.id).needs;});
  const AI_ACTIONS={
    hunger:{label:"Makan di kafe",place:"cafe",effects:{hunger:0.62,social:0.12}},
    energy:{label:"Istirahat di lounge",place:"lounge",effects:{energy:0.52,happiness:0.18}},
    hygiene:{label:"Menyegarkan diri",place:"lounge",effects:{hygiene:0.12,happiness:0.08}},
    happiness:{label:"Bersantai",place:"lounge",effects:{happiness:0.18,energy:0.12}},
    social:{label:"Bersosialisasi",place:"cafe",effects:{social:0.22,happiness:0.10}},
    work:{label:"Bekerja",place:"desk",effects:{happiness:0.01,energy:-0.02,hunger:-0.015}}
  };
  let aiSocialCheckAt=performance.now()+1200;
  function updateAISocial(now){
    if(now<aiSocialCheckAt)return;aiSocialCheckAt=now+1200;
    for(let i=0;i<officeCharacterRecords.length;i++)for(let j=i+1;j<officeCharacterRecords.length;j++){
      const a=officeCharacterRecords[i],b=officeCharacterRecords[j],la=aiLife.get(a.id),lb=aiLife.get(b.id);
      if(!la||!lb||la.chatCooldown>0||lb.chatCooldown>0)continue;
      if(Math.hypot(a.group.position.x-b.group.position.x,a.group.position.z-b.group.position.z)>1.15)continue;
      la.needs.social=Math.min(100,la.needs.social+2.2);lb.needs.social=Math.min(100,lb.needs.social+2.2);
      la.needs.happiness=Math.min(100,la.needs.happiness+0.8);lb.needs.happiness=Math.min(100,lb.needs.happiness+0.8);
      la.memory.friends[b.name]=(la.memory.friends[b.name]||0)+1;lb.memory.friends[a.name]=(lb.memory.friends[a.name]||0)+1;
      la.memory.log.unshift("Berbincang dengan "+b.name);lb.memory.log.unshift("Berbincang dengan "+a.name);
      la.memory.log=la.memory.log.slice(0,12);lb.memory.log=lb.memory.log.slice(0,12);
      la.chatCooldown=18;lb.chatCooldown=18;
      activityMood(a,"jalan");activityMood(b,"jalan");
    }
  }
  window.addEventListener("beforeunload",saveAILife);
  window.officeAILife={
    enabled:true,count:officeCharacterRecords.length,needs:AI_NEEDS.slice(),actions:AI_ACTIONS,
    getStates:()=>officeCharacterRecords.map(r=>({id:r.id,name:r.name,role:r.role,gender:r.gender,state:activityPlans.get(r.id)?.state||"working",needs:{...aiLife.get(r.id).needs},memory:aiLife.get(r.id).memory})),
    getMemory:id=>aiLife.get(Number(id))?.memory||null,
    resetMemory:()=>{aiLife.forEach(l=>{l.memory={places:{},friends:{},log:[]};l.needs={hunger:80,energy:80,hygiene:80,happiness:80,social:80};});saveAILife();return true;}
  };
  window.officeActivitySystem={enabled:true,count:officeCharacterRecords.length,getStates:()=>officeCharacterRecords.map(r=>({id:r.id,state:activityPlans.get(r.id)?.state||"working"})),sendToBreak:(id,place="lounge")=>{const r=officeCharacterRecords.find(v=>v.id===Number(id)),p=activityPlans.get(Number(id));if(!r||!p||!activitySpots[place])return false;p.destination=place;p.spotIndex=Number(id)%activitySpots[place].length;const route=routeToSharedArea(r,place,p.spotIndex);p.home=route.home;startActivityWalk(r,route.path,"resting");return true;}};
  window.officeLiveAI={enabled:true,count:officeCharacterRecords.length,emotions:aiEmotionSet.map(e=>e.key).concat(activityBubbles.map(e=>e.key)),mode:"autonomous-work-walk-break-cafe-routine"};

  window.officeCharacters = {
    count: officeCharacterRecords.length,
    style: "3D chibi anime sesuai referensi — kepala bulat besar, mata glossy, kacamata hitam bulat, rambut berlapis, pakaian kantor formal",
    renderQuality: "HD mobile-optimized high geometry",
    bossPendingDedicatedRoom: false,
    genderCounts: { male: officeCharacterRecords.filter((item) => item.gender === "Laki-laki").length, female: officeCharacterRecords.filter((item) => item.gender === "Perempuan").length },
    characters: officeCharacterRecords.map((item) => ({id:item.id,name:item.name,role:item.role,gender:item.gender,location:item.location,needs:aiLife.get(item.id)?.needs,memory:aiLife.get(item.id)?.memory}))
  };



  // Group titles are clean floating typography with transparent backgrounds.
  workstationGroups.forEach((group) => {
    const ids = group.agents.map((agent) => "AI " + String(agent.id).padStart(2,"0")).join("  ·  ");
    const label = createFloatingOfficeLabel(["AREA " + group.name.toUpperCase(),ids],2.55,0.62,[38,27]);
    label.position.set(group.center,1.40,5.98);
    workstationWing.add(label);
  });

  // Every AI receives a clear floating name/role label above the character.
  officeCharacterRecords.forEach((record) => {
    const label = createFloatingOfficeLabel(
      ["AI " + String(record.id).padStart(2,"0") + " · " + record.name,record.role],
      1.62,0.43,[34,25]
    );
    label.position.set(0,2.42,-0.18);
    record.group.add(label);
    record.nameLabel = label;
  });
  window.officeWorkstations = {
    count: workstationInstances.length,
    groups: workstationGroups.map((group) => ({ name: group.name, agents: group.agents.map((agent) => agent.id) })),
    profiles: workstationProfiles.map((profile) => ({ id: profile.id, role: profile.role }))
  };
  // END OFFICE WORKSTATION WING — STAGE 1

  // Lighting Mode Presets
  let holoOn = true;
  function setMode(mode) {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    const dark = mode !== 'day';
    document.body.classList.toggle('dark-ui', dark);
    if (mode === 'day') {
      scene.background.set(0xede7dc); hemiLight.intensity = 0.66; dirLight.color.set(0xfff5e4); dirLight.intensity = 0.78;
      fillLight.intensity = 0.28; lampLights.forEach((l) => l.intensity = isMobile ? 0 : 0.25); matWarmLED.emissiveIntensity = 0.62;
      holoLight.intensity = holoOn && !isMobile ? 0.95 : 0; matScreenUI.emissiveIntensity = 0.25;
    } else if (mode === 'dusk') {
      scene.background.set(0x334155); hemiLight.intensity = 0.35; dirLight.color.set(0xfdba74); dirLight.intensity = 0.6;
      fillLight.intensity = 0.15; lampLights.forEach((l) => l.intensity = isMobile ? 0 : 0.9); matWarmLED.emissiveIntensity = 1.4;
      holoLight.intensity = holoOn && !isMobile ? 1.8 : 0; matScreenUI.emissiveIntensity = 0.55;
    } else {
      scene.background.set(0x0f172a); hemiLight.intensity = 0.2; dirLight.color.set(0x93c5fd); dirLight.intensity = 0.3;
      fillLight.intensity = 0.1; lampLights.forEach((l) => l.intensity = isMobile ? 0 : 1.35); matWarmLED.emissiveIntensity = 1.8;
      holoLight.intensity = holoOn && !isMobile ? 2.4 : 0; matScreenUI.emissiveIntensity = 0.7;
    }
  }
  document.querySelectorAll('.mode-btn').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  const holoBtn = document.getElementById('toggle-holo');
  holoBtn.addEventListener('click', () => {
    holoOn = !holoOn;
    holoOverlay.visible = holoOn;
    holoBtn.textContent = holoOn ? 'Hologram: ON' : 'Hologram: OFF';
    holoBtn.classList.toggle('active-cyan', holoOn);
    holoLight.intensity = holoOn && !isMobile ? (document.body.classList.contains('dark-ui') ? 2.0 : 0.95) : 0;
  });

  // Orbit Camera Controls
  const getRespR = (b) => { const a = window.innerWidth / window.innerHeight; return a < 0.75 ? b * 1.2 : a < 1 ? b * 1.1 : b; };
  const views = {
    all: { t: new THREE.Vector3(9.0,0.9,5.1), th: Math.PI/4, ph: 0.62, r: 62 },
    meeting: { t: new THREE.Vector3(-4.6,1.1,-0.3), th: -0.65, ph: 1.02, r: 10.5 },
    lounge: { t: new THREE.Vector3(-0.3,1.1,-3.9), th: 0.45, ph: 1.08, r: 10.2 },
    cafe: { t: new THREE.Vector3(4.1,1.1,-3.4), th: 0.85, ph: 1.02, r: 11.2 },
    workstations: { t: new THREE.Vector3(17.2,1.05,9.1), th: 0.72, ph: 0.92, r: 23.5 },
    management: { t: new THREE.Vector3(9.8,1.05,18.6), th: 0.72, ph: 0.92, r: 10.5 },
    boss: { t: new THREE.Vector3(19.75,1.05,20.3), th: 0.72, ph: 0.94, r: 13.2 }
  };
  const st = { th: views.all.th, ph: views.all.ph, r: getRespR(views.all.r), t: views.all.t.clone(), gTh: views.all.th, gPh: views.all.ph, gR: getRespR(views.all.r), gT: views.all.t.clone(), rot: false, drag: false, lx: 0, ly: 0, pinch: 0 };
  const dom = renderer.domElement;
  let pointerStartX = 0, pointerStartY = 0, pointerMoved = false;
  const doorRaycaster = new THREE.Raycaster();
  const doorPointer = new THREE.Vector2();
  dom.addEventListener('pointerdown', (e) => {
    st.drag = true; st.lx = e.clientX; st.ly = e.clientY;
    pointerStartX = e.clientX; pointerStartY = e.clientY; pointerMoved = false;
    dom.setPointerCapture(e.pointerId);
  });
  dom.addEventListener('pointermove', (e) => {
    if (!st.drag) return;
    if (Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY) > 8) pointerMoved = true;
    st.gTh -= (e.clientX - st.lx) * 0.0075;
    st.gPh = Math.max(0.28, Math.min(1.42, st.gPh - (e.clientY - st.ly) * 0.0065));
    st.lx = e.clientX; st.ly = e.clientY;
  });
  dom.addEventListener('pointerup', (e) => {
    const isTap = !pointerMoved && Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY) <= 8;
    st.drag = false;
    if (isTap) {
      const rect = dom.getBoundingClientRect();
      doorPointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      doorRaycaster.setFromCamera(doorPointer, camera);
      const hit = doorRaycaster.intersectObjects(doorControllers.map((door) => door.hitArea), false)[0];
      if (hit && hit.object.userData.doorController) {
        const door = hit.object.userData.doorController;
        toggleDoorController(door);
      }
    }
    try { dom.releasePointerCapture(e.pointerId); } catch (_) {}
  });
  // Recover cleanly if Android/Chrome interrupts a drag or loses pointer capture.
  const endCameraGesture = () => { st.drag = false; st.pinch = 0; };
  dom.addEventListener('pointercancel', endCameraGesture);
  dom.addEventListener('lostpointercapture', endCameraGesture);
  dom.addEventListener('wheel', (e) => { e.preventDefault(); st.gR = Math.max(0.4, Math.min(100, st.gR + e.deltaY * 0.015)); }, { passive: false });
  dom.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { st.drag = false; st.pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true });
  dom.addEventListener('touchmove', (e) => { if (e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (st.pinch > 0) st.gR = Math.max(0.4, Math.min(100, st.gR - (d - st.pinch) * 0.045)); st.pinch = d; } }, { passive: true });
  dom.addEventListener('touchend', (e) => { if (e.touches.length < 2) st.pinch = 0; }, { passive: true });
  dom.addEventListener('touchcancel', endCameraGesture, { passive: true });

  document.querySelectorAll('.zone-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const v = views[b.dataset.zone]; if (!v) return;
      document.querySelectorAll('.zone-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      st.gTh = v.th; st.gPh = v.ph; st.gR = b.dataset.zone === 'all' ? getRespR(v.r) : v.r; st.gT.copy(v.t);
    });
  });
  document.getElementById('toggle-rotate').addEventListener('click', (e) => { st.rot = !st.rot; e.currentTarget.classList.toggle('active-cyan', st.rot); });
  document.getElementById('reset-cam').addEventListener('click', () => document.querySelector('[data-zone="all"]').click());
  window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 0.8 : 1.5)); renderer.setSize(window.innerWidth, window.innerHeight); });

  let lastFrame = 0;
  let lastDisplayPaint = -1000;
  let pageVisible = !document.hidden;
  let animationFrameId = 0;
  document.addEventListener('visibilitychange', () => {
    pageVisible = !document.hidden;
    if (pageVisible && !animationFrameId) animationFrameId = requestAnimationFrame(animate);
  });
  function animate(now) {
    if (!pageVisible) { animationFrameId = 0; return; }
    animationFrameId = requestAnimationFrame(animate);
    if (now - lastFrame < (isMobile ? 25 : 24)) return;
    lastFrame = now;
    if (st.rot && !st.drag) st.gTh += 0.0028;
    // Update registered AI navigation at a capped, lightweight movement rate.
    const agentDelta = Math.min((now - (animate.lastAgentTime || now)) / 1000, 0.05);
    updateAILife(agentDelta, now);
    animate.lastAgentTime = now;
    officeAgents.forEach((agent, id) => {
      if (agent.state === "walking" && agent.routeIndex < agent.route.length) {
        const node = officeRouteGraph[agent.route[agent.routeIndex]];
        const pos = agent.object.position;
        const dx = node.x - pos.x, dz = node.z - pos.z;
        const distance = Math.hypot(dx, dz);
        const step = agent.speed * agentDelta;
        if (distance <= Math.max(step, 0.09)) {
          pos.x = node.x; pos.z = node.z;
          agent.routeIndex += 1;
          if (agent.routeIndex >= agent.route.length) agent.state = "idle";
        } else if (distance > 0.0001) {
          pos.x += (dx / distance) * step;
          pos.z += (dz / distance) * step;
          if (agent.object.rotation) agent.object.rotation.y = Math.atan2(-dx, -dz);
        }
      }
      updateOfficeAgentPosition(id, agent.object.position.x, agent.object.position.z);
    });
    // Gentle breathing, head movement and staggered emotion/talking reactions for every AI.
    const liveClock=now/1000;
    officeCharacterRecords.forEach((record,index)=>{
      const group=record.group, live=group.userData.liveAI;
      if(!live) return;
      const activityPlan=activityPlans.get(record.id);
      if(activityPlan){
        tickActivity(record,now);
        if(activityPlan.state==="walking"){
          const target=activityPlan.path[activityPlan.pathIndex];
          if(target){const dx=target.x-group.position.x,dz=target.z-group.position.z,dist=Math.hypot(dx,dz),step=1.48*agentDelta;
            if(dist<=Math.max(step,.075)){group.position.x=target.x;group.position.z=target.z;activityPlan.pathIndex++;
              if(activityPlan.pathIndex>=activityPlan.path.length){activityPlan.state=activityPlan.afterState;activityPlan.until=now+(activityPlan.afterState==="resting"?18000+(record.id*1700)%16000:900);if(activityPlan.state==="resting"){activityMood(record,activityPlan.destination==="cafe"?"santai":"istirahat");aiRemember(record,activityPlan.destination,0.75,"Mengunjungi "+(activityPlan.destination==="cafe"?"kafe":"lounge"));}}
            }else if(dist>.0001){group.position.x+=(dx/dist)*step;group.position.z+=(dz/dist)*step;group.rotation.y=Math.atan2(-dx,-dz);}
          }
        }
        group.userData.liveAI.activity=activityPlan.state;
      }
      const phase=liveClock*1.45+live.phase;
      group.position.y=group.userData.baseY+Math.sin(phase)*0.018;
      group.rotation.z=Math.sin(liveClock*0.72+live.phase)*0.018;
      const activityState=activityPlans.get(record.id)?.state||"working";
      group.userData.animationPhase=live.phase;
      animateCharacter(group,liveClock,activityState==="walking"?"walk":(now<live.talkUntil?"chat":"work"));
      if(activityState==="walking"){
        group.position.y=group.userData.baseY+Math.abs(Math.sin(liveClock*8+live.phase))*.035;
      }
      if(now>=live.nextMoodAt){
        live.moodIndex=(live.moodIndex+1+Math.floor(Math.random()*3))%aiEmotionSet.length;
        const mood=aiEmotionSet[live.moodIndex];
        live.emotion=mood.key; live.bubble.material.map=aiEmotionTextures.get(mood.key); live.bubble.material.needsUpdate=true;
        live.bubble.visible=true; live.talkUntil=now+1800+Math.random()*1500;
        live.nextMoodAt=now+5200+Math.random()*6500;
      }
      live.bubble.visible=now<live.talkUntil;
      live.bubble.position.y=3.02+Math.sin(phase*1.8)*0.045;
      live.bubble.material.rotation=Math.sin(phase*0.8)*0.035;
    });
    // AI proximity opens doors; manual taps/buttons remain open briefly and reliably.
    doorControllers.forEach((door) => {
      let someoneAtDoor = false;
      officeDoorAgents.forEach((agent) => {
        const distance = Math.hypot(agent.x - door.doorwayX, agent.z - door.doorwayZ);
        if (distance <= (door.agentPresence ? door.autoCloseRadius : door.autoOpenRadius)) someoneAtDoor = true;
      });
      door.agentPresence = someoneAtDoor;
      if (someoneAtDoor) door.target = door.openAngle;
      else if (now >= door.manualOverrideUntil) door.target = 0;
      // Smooth, lightweight hinge interpolation; no physics engine is needed.
      const delta = door.target - door.pivot.rotation.y;
      if (Math.abs(delta) > 0.001) door.pivot.rotation.y += delta * 0.16;
      else door.pivot.rotation.y = door.target;
    });
    // All holograms animate on Android too; effects use lightweight geometry, no heavy bloom/post-processing.
    const displayTime = now * 0.001;
    if (now - lastDisplayPaint > (isMobile ? 420 : 150)) { drawLoungeDisplay(displayTime); lastDisplayPaint = now; }
    const time = now * 0.001;
    holoModel.rotation.y = time * 0.24;
    holoModel.position.y = 1.48 + Math.sin(time * 1.25) * 0.055;
    core.rotation.x = time * 0.38;
    core.rotation.y = time * 0.62;
    orbitRingA.rotation.y = time * 0.42;
    orbitRingB.rotation.x = 1.1 + Math.sin(time * 0.7) * 0.12;
    holoBeam.scale.x = 1 + Math.sin(time * 1.7) * 0.035;
    holoBeam.scale.z = 1 + Math.sin(time * 1.7) * 0.035;
    holoNodes.forEach((node, i) => {
      const angle = time * (0.7 + i * 0.12) + i * Math.PI * 2 / 3;
      node.position.set(Math.cos(angle) * (0.72 + i * 0.06), Math.sin(time * 1.4 + i) * 0.38, Math.sin(angle) * (0.72 + i * 0.06));
    });
    const pulse = 0.72 + (Math.sin(time * 2.1) + 1) * 0.17;
    matCyanGlow.emissiveIntensity = pulse;
    loungeDisplayGlow.opacity = 0.68 + pulse * 0.22;
    confHoloGroup.position.y = 1.9 + Math.sin(time * 1.15 + 1.2) * 0.045;
    confHoloGroup.rotation.y = -Math.PI / 2 + Math.sin(time * 0.55) * 0.012;
    confHoloFrameMat.opacity = 0.42 + pulse * 0.25;
    if (!isMobile) holoLight.intensity = holoOn ? (document.body.classList.contains('dark-ui') ? 2.0 : 0.95) * pulse : 0;
    baseRing.scale.setScalar(1 + Math.sin(time * 1.6) * 0.025);
    st.th += (st.gTh - st.th) * 0.09; st.ph += (st.gPh - st.ph) * 0.09; st.r += (st.gR - st.r) * 0.09; st.t.lerp(st.gT, 0.09);
    camera.position.set(st.t.x + st.r * Math.sin(st.ph) * Math.sin(st.th), st.t.y + st.r * Math.cos(st.ph), st.t.z + st.r * Math.sin(st.ph) * Math.cos(st.th));
    camera.lookAt(st.t);
    renderer.render(scene, camera);
  }
  animationFrameId = requestAnimationFrame(animate);
  } catch (error) {
    const status = document.getElementById('runtime-status');
    if (status) {
      status.textContent = 'Kesalahan mesin 3D: ' + (error && error.message ? error.message : String(error));
      status.style.display = 'block';
    }
    console.error('Kantor 3D initialization failed:', error);
  }
})();
