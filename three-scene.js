// three-scene.js
// Premium 3D Hero Scene for Mohamed Benrbeh Portfolio
// Uses Three.js r134 loaded via CDN as window.THREE

(function () {
  'use strict';

  // =========================================
  // SCENE SETUP
  // =========================================

  function initThreeScene() {
    const container = document.getElementById('three-canvas-container');
    if (!container || !window.THREE) return;

    const THREE = window.THREE;
    const W = container.clientWidth || window.innerWidth * 0.5;
    const H = container.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = null; // transparent — CSS bg shows through

    // Camera — centered perspective with clear view of avatar
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 1000);
    camera.position.set(0, 1.2, 5.2);

    // Renderer with alpha channel
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // =========================================
    // LIGHTING
    // =========================================

    // Soft ambient
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambientLight);

    // Electric Violet key light
    const violetLight = new THREE.PointLight(0x8B5CF6, 3.5, 18);
    violetLight.position.set(-3.5, 3.5, 3);
    violetLight.castShadow = true;
    violetLight.shadow.mapSize.width = 512;
    violetLight.shadow.mapSize.height = 512;
    scene.add(violetLight);

    // Cyber Cyan rim light
    const cyanLight = new THREE.PointLight(0x00E5FF, 2.5, 18);
    cyanLight.position.set(3.5, -1, 2.5);
    scene.add(cyanLight);

    // Soft white fill from above
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(0, 6, 5);
    scene.add(fillLight);

    // Warm backlight (adds depth behind avatar)
    const backLight = new THREE.PointLight(0x4433FF, 1.2, 12);
    backLight.position.set(0, 0, -4);
    scene.add(backLight);

    // =========================================
    // SHARED MATERIALS
    // =========================================

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a2e,
      metalness: 0.3,
      roughness: 0.6,
      emissive: 0x08081a,
      emissiveIntensity: 1,
    });

    const suitMat = new THREE.MeshStandardMaterial({
      color: 0x0f0f20,
      metalness: 0.08,
      roughness: 0.85,
    });

    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x8B5CF6,
      emissive: 0x8B5CF6,
      emissiveIntensity: 0.7,
      metalness: 0.5,
      roughness: 0.2,
    });

    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0x00E5FF,
      emissive: 0x00E5FF,
      emissiveIntensity: 0.6,
      metalness: 0.5,
      roughness: 0.15,
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc8956c,
      roughness: 0.75,
      metalness: 0.0,
    });

    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0xe8e8f8,
      roughness: 0.9,
      metalness: 0.0,
    });

    const tieMat = new THREE.MeshStandardMaterial({
      color: 0x6B1A3A,
      roughness: 0.65,
      metalness: 0.08,
    });

    const lapelMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a1c,
      roughness: 0.9,
      metalness: 0.0,
    });

    const buttonMat = new THREE.MeshStandardMaterial({
      color: 0x1e1e3f,
      metalness: 0.85,
      roughness: 0.15,
    });

    const braceletMat = new THREE.MeshStandardMaterial({
      color: 0x8B5CF6,
      emissive: 0x8B5CF6,
      emissiveIntensity: 0.4,
      metalness: 0.95,
      roughness: 0.08,
    });

    // =========================================
    // AVATAR GROUP (Discreet cyber aura in background)
    // =========================================

    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);
    avatarGroup.position.set(0, 0, 0);
    avatarGroup.visible = false; // Hide stylized geometry, keep background particles, grid, and lighting rings

    // ---- HEAD ----
    const headGeo = new THREE.SphereGeometry(0.42, 48, 48);
    const headMesh = new THREE.Mesh(headGeo, bodyMat);
    headMesh.position.set(0, 2.4, 0);
    headMesh.castShadow = true;
    avatarGroup.add(headMesh);

    // Facial glow halo
    const faceRingGeo = new THREE.TorusGeometry(0.46, 0.018, 8, 80);
    const faceRing = new THREE.Mesh(faceRingGeo, glowMat);
    faceRing.position.copy(headMesh.position);
    faceRing.rotation.y = Math.PI * 0.1;
    avatarGroup.add(faceRing);

    // Second, larger aura ring (outer)
    const auraRingGeo = new THREE.TorusGeometry(0.56, 0.008, 8, 80);
    const auraRingMat = new THREE.MeshStandardMaterial({
      color: 0x00E5FF, emissive: 0x00E5FF, emissiveIntensity: 0.3, transparent: true, opacity: 0.5,
    });
    const auraRing = new THREE.Mesh(auraRingGeo, auraRingMat);
    auraRing.position.copy(headMesh.position);
    auraRing.rotation.y = -Math.PI * 0.15;
    avatarGroup.add(auraRing);

    // Glasses — left lens
    const glassGeo = new THREE.TorusGeometry(0.115, 0.013, 8, 36);
    const glass1 = new THREE.Mesh(glassGeo, cyanMat);
    glass1.position.set(-0.14, 2.42, 0.4);
    glass1.rotation.y = Math.PI * 0.06;
    avatarGroup.add(glass1);

    // Glasses — right lens
    const glass2 = new THREE.Mesh(glassGeo, cyanMat);
    glass2.position.set(0.14, 2.42, 0.4);
    glass2.rotation.y = -Math.PI * 0.06;
    avatarGroup.add(glass2);

    // Glasses bridge
    const bridgeGeo = new THREE.BoxGeometry(0.065, 0.014, 0.014);
    const bridge = new THREE.Mesh(bridgeGeo, cyanMat);
    bridge.position.set(0, 2.42, 0.408);
    avatarGroup.add(bridge);

    // Glasses side arms
    const armGlassGeo = new THREE.BoxGeometry(0.22, 0.012, 0.012);
    const armGlassL = new THREE.Mesh(armGlassGeo, cyanMat);
    armGlassL.position.set(-0.29, 2.42, 0.37);
    armGlassL.rotation.y = -0.4;
    avatarGroup.add(armGlassL);
    const armGlassR = armGlassL.clone();
    armGlassR.position.set(0.29, 2.42, 0.37);
    armGlassR.rotation.y = 0.4;
    avatarGroup.add(armGlassR);

    // Subtle ear geometry
    const earGeo = new THREE.SphereGeometry(0.07, 12, 12);
    const earL = new THREE.Mesh(earGeo, bodyMat);
    earL.position.set(-0.42, 2.38, 0);
    earL.scale.set(0.5, 0.75, 0.5);
    avatarGroup.add(earL);
    const earR = earL.clone();
    earR.position.set(0.42, 2.38, 0);
    avatarGroup.add(earR);

    // ---- NECK ----
    const neckGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.32, 20);
    const neck = new THREE.Mesh(neckGeo, bodyMat);
    neck.position.set(0, 1.94, 0);
    avatarGroup.add(neck);

    // ---- COLLAR / SHIRT (visible above jacket) ----
    const collarGeo = new THREE.CylinderGeometry(0.17, 0.19, 0.12, 20);
    const collar = new THREE.Mesh(collarGeo, shirtMat);
    collar.position.set(0, 1.78, 0);
    avatarGroup.add(collar);

    // ---- TORSO / SUIT JACKET ----
    const torsoGeo = new THREE.BoxGeometry(1.1, 1.65, 0.62);
    const torso = new THREE.Mesh(torsoGeo, suitMat);
    torso.position.set(0, 0.88, 0);
    torso.castShadow = true;
    avatarGroup.add(torso);

    // Jacket chest piece (front face slightly forward)
    const chestGeo = new THREE.BoxGeometry(1.08, 1.6, 0.05);
    const chest = new THREE.Mesh(chestGeo, suitMat);
    chest.position.set(0, 0.88, 0.335);
    avatarGroup.add(chest);

    // Shirt visible strip (between lapels)
    const shirtGeo = new THREE.BoxGeometry(0.24, 0.95, 0.05);
    const shirt = new THREE.Mesh(shirtGeo, shirtMat);
    shirt.position.set(0, 1.08, 0.36);
    avatarGroup.add(shirt);

    // Tie
    const tieGeo = new THREE.BoxGeometry(0.085, 0.72, 0.04);
    const tie = new THREE.Mesh(tieGeo, tieMat);
    tie.position.set(0, 1.02, 0.395);
    avatarGroup.add(tie);
    // Tie knot
    const tieKnotGeo = new THREE.BoxGeometry(0.11, 0.07, 0.05);
    const tieKnot = new THREE.Mesh(tieKnotGeo, tieMat);
    tieKnot.position.set(0, 1.42, 0.385);
    avatarGroup.add(tieKnot);

    // Left lapel
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.05), lapelMat);
    lapelL.position.set(-0.19, 1.22, 0.35);
    lapelL.rotation.z = 0.28;
    avatarGroup.add(lapelL);

    // Right lapel
    const lapelR = lapelL.clone();
    lapelR.position.set(0.19, 1.22, 0.35);
    lapelR.rotation.z = -0.28;
    avatarGroup.add(lapelR);

    // Pocket square (tiny cyan accent)
    const pocketGeo = new THREE.BoxGeometry(0.1, 0.07, 0.03);
    const pocketMat = new THREE.MeshStandardMaterial({ color: 0x00E5FF, emissive: 0x00E5FF, emissiveIntensity: 0.3 });
    const pocket = new THREE.Mesh(pocketGeo, pocketMat);
    pocket.position.set(-0.38, 1.3, 0.35);
    pocket.rotation.z = 0.1;
    avatarGroup.add(pocket);

    // Jacket buttons (3)
    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), buttonMat);
      btn.position.set(0, 1.5 - i * 0.22, 0.345);
      avatarGroup.add(btn);
    }

    // ---- SHOULDERS ----
    const shoulderGeo = new THREE.SphereGeometry(0.3, 20, 20);

    const shoulderL = new THREE.Mesh(shoulderGeo, suitMat);
    shoulderL.position.set(-0.68, 1.56, 0);
    shoulderL.scale.set(1, 0.75, 0.9);
    shoulderL.castShadow = true;
    avatarGroup.add(shoulderL);

    const shoulderR = shoulderL.clone();
    shoulderR.position.set(0.68, 1.56, 0);
    avatarGroup.add(shoulderR);

    // ---- UPPER ARMS ----
    const upperArmGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.82, 18);

    const armL = new THREE.Mesh(upperArmGeo, suitMat);
    armL.position.set(-0.76, 1.08, 0);
    armL.rotation.z = 0.15;
    armL.castShadow = true;
    avatarGroup.add(armL);

    const armR = new THREE.Mesh(upperArmGeo, suitMat);
    armR.position.set(0.76, 1.08, 0);
    armR.rotation.z = -0.15;
    armR.castShadow = true;
    avatarGroup.add(armR);

    // ---- FOREARMS ----
    const forearmGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.78, 16);

    const forearmL = new THREE.Mesh(forearmGeo, suitMat);
    forearmL.position.set(-0.9, 0.52, 0.12);
    forearmL.rotation.z = 0.5;
    forearmL.rotation.x = 0.28;
    avatarGroup.add(forearmL);

    const forearmR = new THREE.Mesh(forearmGeo, suitMat);
    forearmR.position.set(0.9, 0.48, 0.16);
    forearmR.rotation.z = -0.42;
    forearmR.rotation.x = 0.38;
    avatarGroup.add(forearmR);

    // Cuff details
    const cuffGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xe8e8f8, roughness: 0.9 });
    const cuffL = new THREE.Mesh(cuffGeo, cuffMat);
    cuffL.position.set(-1.0, 0.25, 0.18);
    cuffL.rotation.z = 0.5;
    cuffL.rotation.x = 0.28;
    avatarGroup.add(cuffL);
    const cuffR = cuffL.clone();
    cuffR.position.set(1.0, 0.22, 0.24);
    cuffR.rotation.z = -0.42;
    cuffR.rotation.x = 0.38;
    avatarGroup.add(cuffR);

    // ---- HANDS ----
    const handGeo = new THREE.BoxGeometry(0.17, 0.21, 0.09);
    const handL = new THREE.Mesh(handGeo, skinMat);
    handL.position.set(-1.12, 0.17, 0.22);
    handL.rotation.z = 0.5;
    handL.rotation.x = 0.28;
    avatarGroup.add(handL);

    const handR = new THREE.Mesh(handGeo, skinMat);
    handR.position.set(1.12, 0.14, 0.27);
    handR.rotation.z = -0.42;
    handR.rotation.x = 0.38;
    avatarGroup.add(handR);

    // Glowing bracelet (right wrist)
    const bracelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.016, 10, 28),
      braceletMat
    );
    bracelet.position.set(1.08, 0.26, 0.26);
    bracelet.rotation.z = -Math.PI * 0.4;
    bracelet.rotation.x = 0.38;
    avatarGroup.add(bracelet);

    // ---- LOWER BODY / HIPS (partially off-frame) ----
    const hipsGeo = new THREE.BoxGeometry(1.02, 0.42, 0.56);
    const hips = new THREE.Mesh(hipsGeo, suitMat);
    hips.position.set(0, 0.04, 0);
    hips.castShadow = true;
    avatarGroup.add(hips);

    // Belt (subtle horizontal stripe)
    const beltGeo = new THREE.BoxGeometry(1.04, 0.08, 0.6);
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x1a1a30, metalness: 0.3, roughness: 0.5 });
    const belt = new THREE.Mesh(beltGeo, beltMat);
    belt.position.set(0, 0.26, 0);
    avatarGroup.add(belt);

    // Belt buckle
    const buckleGeo = new THREE.BoxGeometry(0.12, 0.07, 0.04);
    const buckleMat = new THREE.MeshStandardMaterial({ color: 0x8B5CF6, metalness: 0.95, roughness: 0.05, emissive: 0x8B5CF6, emissiveIntensity: 0.2 });
    const buckle = new THREE.Mesh(buckleGeo, buckleMat);
    buckle.position.set(0, 0.26, 0.32);
    avatarGroup.add(buckle);

    // =========================================
    // FLOATING TECH ACCENT SHAPES
    // =========================================

    const floatingGroup = new THREE.Group();
    scene.add(floatingGroup);

    const techColors = [0x8B5CF6, 0x00E5FF, 0x6D28D9, 0x0891B2, 0xA78BFA, 0x22D3EE];
    const floatingObjects = [];

    const shapeGeos = [
      new THREE.OctahedronGeometry(0.09, 0),
      new THREE.TetrahedronGeometry(0.11, 0),
      new THREE.BoxGeometry(0.1, 0.1, 0.1),
      new THREE.IcosahedronGeometry(0.09, 0),
      new THREE.OctahedronGeometry(0.065, 0),
      new THREE.DodecahedronGeometry(0.08, 0),
    ];

    for (let i = 0; i < 18; i++) {
      const geo = shapeGeos[i % shapeGeos.length];
      const color = techColors[i % techColors.length];
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.45 + Math.random() * 0.45,
        metalness: 0.85,
        roughness: 0.15,
        transparent: true,
        opacity: 0.72 + Math.random() * 0.28,
      });
      const mesh = new THREE.Mesh(geo, mat);

      const angle = (i / 18) * Math.PI * 2;
      const radius = 1.6 + Math.random() * 1.6;
      mesh.position.set(
        Math.cos(angle) * radius * 0.85 + (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 1.2 - 0.5
      );
      mesh.userData = {
        baseY: mesh.position.y,
        baseX: mesh.position.x,
        speed: 0.3 + Math.random() * 0.75,
        amplitude: 0.1 + Math.random() * 0.32,
        rotSpeed: (Math.random() - 0.5) * 0.028,
        phase: Math.random() * Math.PI * 2,
        isShape: true,
      };
      floatingGroup.add(mesh);
      floatingObjects.push(mesh);
    }

    // =========================================
    // AMBIENT PARTICLE SYSTEM
    // =========================================

    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColorsArr = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;

      // Violet or Cyan
      if (Math.random() > 0.5) {
        particleColorsArr[i * 3]     = 0.545;
        particleColorsArr[i * 3 + 1] = 0.361;
        particleColorsArr[i * 3 + 2] = 0.965;
      } else {
        particleColorsArr[i * 3]     = 0.0;
        particleColorsArr[i * 3 + 1] = 0.898;
        particleColorsArr[i * 3 + 2] = 1.0;
      }
      particleSizes[i] = 0.015 + Math.random() * 0.03;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color',    new THREE.BufferAttribute(particleColorsArr, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // =========================================
    // BACKGROUND TECH GRID
    // =========================================

    const gridHelper = new THREE.GridHelper(24, 36, 0x8B5CF6, 0x0D0D2A);
    gridHelper.position.y = -2.8;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.14;
    scene.add(gridHelper);

    // =========================================
    // DECORATIVE ORBITAL RINGS (behind avatar)
    // =========================================

    const ringData = [
      { r: 1.3, tube: 0.009, color: 0x8B5CF6, opacity: 0.18, rotSpeed: 0.0022 },
      { r: 1.9, tube: 0.007, color: 0x00E5FF, opacity: 0.13, rotSpeed: -0.0015 },
      { r: 2.5, tube: 0.005, color: 0x8B5CF6, opacity: 0.09, rotSpeed: 0.001 },
    ];

    const orbitalRings = [];
    ringData.forEach(function (rd) {
      const rGeo = new THREE.TorusGeometry(rd.r, rd.tube, 8, 140);
      const rMat = new THREE.MeshBasicMaterial({
        color: rd.color,
        transparent: true,
        opacity: rd.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.position.set(0.3, 0.9, -0.6);
      ring.rotation.x = Math.PI * 0.22;
      ring.userData = { rotSpeed: rd.rotSpeed };
      scene.add(ring);
      orbitalRings.push(ring);
    });

    // =========================================
    // ENERGY BEAM — vertical cyan streak
    // =========================================

    const beamGeo = new THREE.CylinderGeometry(0.015, 0.015, 5, 8);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.09,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(-2.5, 0, -1);
    scene.add(beam);

    const beam2Geo = new THREE.CylinderGeometry(0.012, 0.012, 4, 8);
    const beam2Mat = new THREE.MeshBasicMaterial({
      color: 0x8B5CF6,
      transparent: true,
      opacity: 0.08,
    });
    const beam2 = new THREE.Mesh(beam2Geo, beam2Mat);
    beam2.position.set(2.8, 0.5, -1.5);
    scene.add(beam2);

    // =========================================
    // MOUSE INTERACTION STATE
    // =========================================

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    document.addEventListener('mousemove', function (e) {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Touch support
    document.addEventListener('touchmove', function (e) {
      if (e.touches.length > 0) {
        targetMouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = -(e.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    }, { passive: true });

    // =========================================
    // SCROLL INTERACTION
    // =========================================

    let scrollProgress = 0;

    window.addEventListener('scroll', function () {
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        scrollProgress = Math.min(1, window.scrollY / maxScroll);
      }
    });

    // =========================================
    // AVATAR SCROLL-STATE KEYFRAMES & STORY DESCRIPTIONS
    // =========================================

    const avatarStates = {
      s0: {
        headRY: 0, headRX: 0,
        armLRZ: 0.25, armRRZ: -0.25,
        forearmLRZ: 0.5, forearmRRZ: -0.5,
        groupRY: 0, groupY: -0.5,
        stage: 'STAGE 01 / 06',
        title: 'Direct Connection',
        desc: 'Mohamed Benrbeh introduces his digital realm. Scroll down to guide his presentation.',
        tag: '👋 Welcoming Visitors'
      },
      s1: {
        headRY: -0.32, headRX: -0.08,
        armLRZ: -0.75, armRRZ: -0.2,
        forearmLRZ: -0.3, forearmRRZ: -0.4,
        groupRY: 0.18, groupY: -0.48,
        stage: 'STAGE 02 / 06',
        title: 'Presenting Core Vision',
        desc: 'Left hand elevated in open greeting, focusing attention on technical capabilities.',
        tag: '✨ Introducing Philosophy'
      },
      s2: {
        headRY: -0.25, headRX: 0.05,
        armLRZ: -1.15, armRRZ: -0.15,
        forearmLRZ: -0.6, forearmRRZ: -0.3,
        groupRY: 0.25, groupY: -0.46,
        stage: 'STAGE 03 / 06',
        title: 'Unveiling Skills Arsenal',
        desc: 'Hand gesturing forward toward frontend, backend, and BI competencies.',
        tag: '🛠️ Guiding to Skills'
      },
      s3: {
        headRY: 0.28, headRX: 0.08,
        armLRZ: 0.15, armRRZ: -1.1,
        forearmLRZ: 0.4, forearmRRZ: -0.65,
        groupRY: -0.22, groupY: -0.46,
        stage: 'STAGE 04 / 06',
        title: 'Showcasing Projects Gallery',
        desc: 'Right hand pointing toward featured systems: MAS Group, Galerie Art Déco & AI Classifier.',
        tag: '🚀 Spotlight on Projects'
      },
      s4: {
        headRY: -0.15, headRX: 0.02,
        armLRZ: -0.85, armRRZ: -0.75,
        forearmLRZ: -0.4, forearmRRZ: -0.4,
        groupRY: 0.1, groupY: -0.48,
        stage: 'STAGE 05 / 06',
        title: 'Navigating The Journey',
        desc: 'Both hands orchestrating the academic BI pathway and technology leadership.',
        tag: '🎓 Academic & Leadership Path'
      },
      s5: {
        headRY: 0, headRX: -0.06,
        armLRZ: 0.2, armRRZ: -0.2,
        forearmLRZ: 0.6, forearmRRZ: -0.6,
        groupRY: 0, groupY: -0.5,
        stage: 'STAGE 06 / 06',
        title: 'Let’s Build Together',
        desc: 'Confident posture ready to discuss new software solutions and collaborations.',
        tag: '💼 Open for Opportunities'
      },
    };

    const stateKeys = ['s0', 's1', 's2', 's3', 's4', 's5'];

    // DOM UI elements for the live scroll story card
    const storyStageNum = document.getElementById('storyStageNum');
    const storyTitle    = document.getElementById('storyTitle');
    const storyDesc     = document.getElementById('storyDesc');
    const storyPoseTag  = document.getElementById('storyPoseTag');
    let lastReportedIndex = -1;

    function lerp(a, b, t) { return a + (b - a) * t; }

    // =========================================
    // INTRO ANIMATION STATE
    // =========================================

    let introProgress = 0; // goes 0→1 over ~2 seconds
    const INTRO_DURATION = 120; // frames

    // =========================================
    // ANIMATION LOOP
    // =========================================

    let time = 0;
    let frameCount = 0;

    function animate() {
      requestAnimationFrame(animate);
      time += 0.01;
      frameCount++;

      // Intro fade-in / scale-up
      if (introProgress < 1) {
        introProgress = Math.min(1, frameCount / INTRO_DURATION);
        const eased = 1 - Math.pow(1 - introProgress, 3);
        avatarGroup.scale.setScalar(eased);
        avatarGroup.position.y = lerp(-1.5, 0, eased);
      }

      // Smooth mouse follow
      mouseX = lerp(mouseX, targetMouseX, 0.05);
      mouseY = lerp(mouseY, targetMouseY, 0.05);

      // Idle breathing (Y bob)
      if (introProgress >= 1) {
        avatarGroup.position.y = Math.sin(time * 0.75) * 0.03;
      }

      // Subtle idle sway (X)
      avatarGroup.position.x = Math.sin(time * 0.4) * 0.012;

      // Mouse → head / face ring
      headMesh.rotation.y  = mouseX * 0.32;
      headMesh.rotation.x  = mouseY * 0.16;
      faceRing.rotation.y  = headMesh.rotation.y;
      faceRing.rotation.x  = headMesh.rotation.x;
      auraRing.rotation.y  = headMesh.rotation.y - 0.1;
      auraRing.rotation.x  = headMesh.rotation.x + 0.05;
      glass1.rotation.y    = headMesh.rotation.y + 0.06;
      glass2.rotation.y    = headMesh.rotation.y - 0.06;

      // Face ring slow spin
      faceRing.rotation.z  += 0.003;
      auraRing.rotation.z  -= 0.002;

      // ---- Scroll-driven state blending ----
      const stateCount = 5;
      const stateProgress = scrollProgress * stateCount;
      const stateIndex = Math.min(Math.floor(stateProgress), stateCount - 1);
      const stateFraction = stateProgress - stateIndex;

      const curState  = avatarStates[stateKeys[stateIndex]];
      const nextState = avatarStates[stateKeys[Math.min(stateIndex + 1, 5)]];

      if (curState && nextState) {
        armL.rotation.z = lerp(curState.armLRZ, nextState.armLRZ, stateFraction);
        armR.rotation.z = lerp(curState.armRRZ, nextState.armRRZ, stateFraction);
        
        forearmL.rotation.z = lerp(curState.forearmLRZ, nextState.forearmLRZ, stateFraction);
        forearmR.rotation.z = lerp(curState.forearmRRZ, nextState.forearmRRZ, stateFraction);
        
        avatarGroup.rotation.y =
          lerp(curState.groupRY, nextState.groupRY, stateFraction) + mouseX * 0.12;

        // Update live interactive story description card
        if (stateIndex !== lastReportedIndex && storyTitle && storyDesc && storyStageNum && storyPoseTag) {
          lastReportedIndex = stateIndex;
          storyStageNum.textContent = curState.stage;
          storyTitle.textContent = curState.title;
          storyDesc.textContent = curState.desc;
          storyPoseTag.textContent = curState.tag;

          // Subtle interactive photo perspective shift on scroll
          const heroImg = document.getElementById('heroCharacterImg');
          if (heroImg) {
            if (stateIndex >= 3) {
              heroImg.src = 'assets/images/portrait-arms-crossed.jpg';
            } else {
              heroImg.src = 'assets/images/profile.jpg';
            }
          }
        }
      }

      // ---- Camera subtle float ----
      camera.position.x = mouseX * 0.22;
      camera.position.y = 1.2 + mouseY * 0.15;
      camera.lookAt(0, 1.2, 0);

      // ---- Floating tech shapes ----
      floatingObjects.forEach(function (obj) {
        if (obj.userData && obj.userData.isShape) {
          obj.position.y =
            obj.userData.baseY +
            Math.sin(time * obj.userData.speed + obj.userData.phase) *
            obj.userData.amplitude;
          obj.rotation.x += Math.abs(obj.userData.rotSpeed);
          obj.rotation.y += obj.userData.rotSpeed * 1.4;
          obj.rotation.z += obj.userData.rotSpeed * 0.7;
        }
      });

      // ---- Orbital rings ----
      orbitalRings.forEach(function (ring) {
        ring.rotation.z += ring.userData.rotSpeed;
        ring.rotation.y += ring.userData.rotSpeed * 0.3;
      });

      // ---- Particles slow drift ----
      particles.rotation.y += 0.00045;
      particles.rotation.x += 0.00018;

      // ---- Grid pulse ----
      gridHelper.material.opacity = 0.08 + Math.sin(time * 0.5) * 0.06;

      // ---- Beam flicker ----
      beamMat.opacity  = 0.06 + Math.sin(time * 1.3) * 0.04;
      beam2Mat.opacity = 0.05 + Math.sin(time * 0.9 + 1) * 0.04;

      // ---- Dynamic light pulse ----
      violetLight.intensity = 3.0 + Math.sin(time * 1.1) * 0.6;
      cyanLight.intensity   = 2.2 + Math.sin(time * 0.75 + 1) * 0.5;
      backLight.intensity   = 1.0 + Math.sin(time * 0.5 + 2) * 0.3;

      // ---- Bracelet glow pulse ----
      braceletMat.emissiveIntensity = 0.3 + Math.sin(time * 1.5) * 0.2;

      renderer.render(scene, camera);
    }

    animate();

    // =========================================
    // RESIZE HANDLER
    // =========================================

    window.addEventListener('resize', function () {
      const W2 = container.clientWidth  || window.innerWidth * 0.5;
      const H2 = container.clientHeight || window.innerHeight;
      camera.aspect = W2 / H2;
      camera.updateProjectionMatrix();
      renderer.setSize(W2, H2);
    });
  }

  // =========================================
  // BOOT: wait for DOM + Three.js
  // =========================================

  function tryInit(attempts) {
    if (window.THREE) {
      initThreeScene();
    } else if (attempts > 0) {
      setTimeout(function () { tryInit(attempts - 1); }, 150);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(function () { tryInit(20); }, 200);
    });
  } else {
    setTimeout(function () { tryInit(20); }, 200);
  }

})();
