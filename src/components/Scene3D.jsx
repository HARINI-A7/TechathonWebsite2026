import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function buildGhost3D() {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xff1e7a,
    emissive: 0x3b001c,
    roughness: 0.25,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15,
  });

  // Head dome
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 28, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    bodyMat
  );
  head.position.y = 0.25;
  group.add(head);

  // Torso cylinder
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.98, 0.9, 28, 1, false),
    bodyMat
  );
  torso.position.y = -0.2;
  group.add(torso);

  // 5 rounded skirt lobes
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), bodyMat);
    lobe.position.set(Math.cos(angle) * 0.62, -0.68, Math.sin(angle) * 0.62);
    group.add(lobe);
  }
  const centerLobe = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 14), bodyMat);
  centerLobe.position.set(0, -0.7, 0);
  group.add(centerLobe);

  // Eyes (white sclera + mouse-tracking 3D pupils)
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xfff7ed,
    roughness: 0.2,
  });
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.15,
  });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  function makeEye(xPos) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(xPos, 0.22, 0.82);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), scleraMat);
    sclera.scale.set(0.9, 1.15, 0.65);
    eyeGroup.add(sclera);

    const pupilPivot = new THREE.Group();
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), pupilMat);
    pupil.position.z = 0.14;
    pupilPivot.add(pupil);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), glintMat);
    glint.position.set(0.04, 0.05, 0.24);
    pupilPivot.add(glint);

    eyeGroup.add(pupilPivot);
    return { eyeGroup, pupilPivot };
  }

  const leftEye = makeEye(-0.32);
  const rightEye = makeEye(0.32);
  group.add(leftEye.eyeGroup, rightEye.eyeGroup);

  group.userData = {
    leftPupil: leftEye.pupilPivot,
    rightPupil: rightEye.pupilPivot,
  };
  return group;
}

function buildStar3D() {
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  const outerR = 1.15;
  const innerR = 0.52;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeGeom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 2,
  });
  extrudeGeom.center();

  const starMat = new THREE.MeshStandardMaterial({
    color: 0xffd43b,
    emissive: 0x3d2600,
    roughness: 0.26,
    metalness: 0.65,
  });
  const starMesh = new THREE.Mesh(extrudeGeom, starMat);
  group.add(starMesh);

  // Eyes
  const eyeSocketMat = new THREE.MeshStandardMaterial({ color: 0xfff7ed, roughness: 0.2 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x1a0800, roughness: 0.2 });

  function makeStarEye(xPos) {
    const socket = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.2, 6, 12), eyeSocketMat);
    socket.position.set(xPos, 0.08, 0.27);
    socket.scale.set(1, 1, 0.5);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), pupilMat);
    pupil.position.set(xPos, 0.08, 0.32);
    group.add(socket, pupil);
    return pupil;
  }

  const leftPupil = makeStarEye(-0.22);
  const rightPupil = makeStarEye(0.22);
  group.userData = { leftPupil, rightPupil };

  return group;
}

function buildPolyhedron3D() {
  const group = new THREE.Group();
  const geom = new THREE.IcosahedronGeometry(1.05, 0);

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x0c4a6e,
    emissive: 0x082f49,
    roughness: 0.4,
    metalness: 0.6,
    transparent: true,
    opacity: 0.78,
  });
  group.add(new THREE.Mesh(geom, coreMat));

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geom),
    new THREE.LineBasicMaterial({ color: 0x38bdf8 })
  );
  group.add(edges);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.02, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 })
  );
  innerRing.rotation.x = Math.PI / 3;
  group.add(innerRing);

  return group;
}

function buildQuestionBlock3D() {
  const group = new THREE.Group();

  const blockMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0x2e1000,
    roughness: 0.35,
    metalness: 0.45,
  });
  const cube = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.35), blockMat);
  group.add(cube);

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x7c2d12,
    roughness: 0.5,
    metalness: 0.4,
  });
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.37, 1.37, 1.37)),
    new THREE.LineBasicMaterial({ color: 0xffb74d })
  );
  group.add(edges);

  // Corner rivets on front face
  const rivetGeom = new THREE.CylinderGeometry(0.06, 0.06, 0.08, 10);
  rivetGeom.rotateX(Math.PI / 2);
  [
    [-0.5, 0.5],
    [0.5, 0.5],
    [-0.5, -0.5],
    [0.5, -0.5],
  ].forEach(([rx, ry]) => {
    const rivet = new THREE.Mesh(rivetGeom, frameMat);
    rivet.position.set(rx, ry, 0.68);
    group.add(rivet);
  });

  // Raised 3D '?' mark on front face
  const qMat = new THREE.MeshStandardMaterial({
    color: 0xfff7ed,
    emissive: 0x331500,
    roughness: 0.2,
  });
  const parts = [
    { w: 0.48, h: 0.14, x: 0, y: 0.34 },
    { w: 0.14, h: 0.22, x: 0.17, y: 0.18 },
    { w: 0.26, h: 0.14, x: 0.06, y: 0.04 },
    { w: 0.14, h: 0.18, x: 0, y: -0.09 },
    { w: 0.14, h: 0.14, x: 0, y: -0.34 },
  ];
  parts.forEach((p) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, 0.09), qMat);
    m.position.set(p.x, p.y, 0.7);
    group.add(m);
  });

  return group;
}

function buildCoin3D(scale = 1) {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffb74d,
    emissive: 0x3b1800,
    roughness: 0.2,
    metalness: 0.85,
  });

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 28), goldMat);
  disc.rotation.x = Math.PI / 2;
  group.add(disc);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 12, 28), goldMat);
  group.add(rim);

  const slot = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.5, 0.16),
    new THREE.MeshStandardMaterial({ color: 0xff4d00, emissive: 0x551100 })
  );
  group.add(slot);

  group.scale.setScalar(scale);
  return group;
}

function buildAICore3D() {
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.45, 0),
    new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.7,
    })
  );
  group.add(core);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.025, 10, 40), ringMat);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.02, 10, 40), ringMat);
  ring2.rotation.x = Math.PI / 2.2;
  ring2.rotation.y = Math.PI / 4;
  group.add(ring1, ring2);
  group.userData = { ring1, ring2 };
  return group;
}

function buildGamepad3D() {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1a120d,
    roughness: 0.35,
    metalness: 0.65,
  });

  const center = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.25), bodyMat);
  group.add(center);

  const leftGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.6, 16), bodyMat);
  leftGrip.position.set(-0.55, -0.18, 0);
  leftGrip.rotation.z = 0.28;
  const rightGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.6, 16), bodyMat);
  rightGrip.position.set(0.55, -0.18, 0);
  rightGrip.rotation.z = -0.28;
  group.add(leftGrip, rightGrip);

  const btnMat = new THREE.MeshStandardMaterial({
    color: 0xff4d00,
    emissive: 0xff4d00,
    emissiveIntensity: 0.5,
  });
  const btnPositions = [
    [0.32, 0.08],
    [0.44, 0],
    [0.32, -0.08],
    [0.2, 0],
  ];
  btnPositions.forEach(([bx, by]) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), btnMat);
    btn.position.set(bx, by, 0.14);
    group.add(btn);
  });

  const dpad = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.08, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xff9500 })
  );
  dpad.position.set(-0.32, 0, 0.14);
  const dpadV = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.24, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xff9500 })
  );
  dpadV.position.set(-0.32, 0, 0.14);
  group.add(dpad, dpadV);

  return group;
}

export default function Scene3D({ mouse }) {
  const mountRef = useRef(null);
  const mouseRef = useRef(mouse);
  mouseRef.current = mouse;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.036);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050507, 1);
    container.appendChild(renderer.domElement);

    // 3D Lighting
    scene.add(new THREE.AmbientLight(0xffe4cc, 0.55));

    const keyLight = new THREE.DirectionalLight(0xff9500, 1.8);
    keyLight.position.set(6, 8, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff4d00, 1.5);
    rimLight.position.set(-8, -4, 4);
    scene.add(rimLight);

    const cursorLight = new THREE.PointLight(0xff4d00, 3.2, 16);
    cursorLight.position.set(0, 0, 4);
    scene.add(cursorLight);

    // 3D Perspective Cyber Floor Grid (Subtle Indigo/Slate)
    const grid = new THREE.GridHelper(48, 36, 0x3b82f6, 0x1e1b4b);
    grid.position.set(0, -5.2, -6);
    grid.material.transparent = true;
    grid.material.opacity = 0.16;
    scene.add(grid);

    // 3D Depth Starfield Particles
    const starCount = 380;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xff4d00),
      new THREE.Color(0x22d3ee),
      new THREE.Color(0xf472b6),
      new THREE.Color(0xffd43b),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = -Math.random() * 26 + 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeom, starMat);
    scene.add(stars);

    // Responsive horizontal spread so 3D characters frame the outer edges
    // rather than crowding the center hero text
    // Responsive layout for both desktop and portrait smartphones
    function getLayout() {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const isMobile = w < 640;
      const aspect = w / h;
      const spread = isMobile ? 2.45 : Math.max(5.6, aspect * 3.85);
      return { isMobile, spread };
    }
    let layout = getLayout();
    camera.position.z = layout.isMobile ? 13.0 : 10.5;

    // 3D Character Models spaced cleanly around the outer edges with breathing room
    const ghost = buildGhost3D();
    scene.add(ghost);

    const star = buildStar3D();
    scene.add(star);

    const poly = buildPolyhedron3D();
    scene.add(poly);

    const qBlock = buildQuestionBlock3D();
    scene.add(qBlock);

    const coinTop = buildCoin3D(0.95);
    scene.add(coinTop);

    const coinBottom = buildCoin3D(0.78);
    scene.add(coinBottom);

    const aiCore = buildAICore3D();
    scene.add(aiCore);

    const gamepad = buildGamepad3D();
    scene.add(gamepad);

    function applyPositions({ isMobile, spread }) {
      if (isMobile) {
        ghost.scale.setScalar(0.62);
        star.scale.setScalar(0.62);
        poly.scale.setScalar(0.62);
        qBlock.scale.setScalar(0.62);
        ghost.position.set(-spread * 0.92, 4.1, -1.5);
        star.position.set(spread * 0.92, 4.2, -1.8);
        poly.position.set(-spread * 0.95, -4.3, -2.0);
        qBlock.position.set(spread * 0.92, -4.1, -1.6);
        coinTop.visible = false;
        coinBottom.visible = false;
        aiCore.visible = false;
        gamepad.visible = false;
      } else {
        ghost.scale.setScalar(1.18);
        star.scale.setScalar(1.16);
        poly.scale.setScalar(1.04);
        qBlock.scale.setScalar(1.06);
        ghost.position.set(-spread * 0.9, 0.15, -0.4);
        star.position.set(spread * 0.92, 0.75, -1.0);
        poly.position.set(-spread * 0.96, -2.85, -1.8);
        qBlock.position.set(spread * 0.84, -2.25, -1.2);
        coinTop.visible = true;
        coinBottom.visible = true;
        aiCore.visible = true;
        gamepad.visible = true;
        coinTop.position.set(-spread * 0.66, 1.95, -2.5);
        coinBottom.position.set(spread * 1.0, -3.55, -0.4);
        aiCore.position.set(-spread * 0.72, -1.6, -4.2);
        gamepad.position.set(spread * 0.76, 3.25, -3.8);
      }
    }
    applyPositions(layout);

    let rafId = null;
    const clock = new THREE.Clock();

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { normX, normY } = mouseRef.current;

      // 3D Camera parallax for true depth perception
      camera.position.x += (normX * 1.1 - camera.position.x) * 0.05;
      camera.position.y += (-normY * 0.75 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -2);

      // Cursor point light follows mouse in 3D space
      cursorLight.position.x = normX * 7;
      cursorLight.position.y = -normY * 4.5;

      // Drift 3D stars slowly toward camera
      const posAttr = starGeom.attributes.position;
      for (let i = 0; i < starCount; i++) {
        let z = posAttr.getZ(i) + 0.025;
        if (z > 4) z = -24;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;
      stars.rotation.y = normX * 0.06;
      stars.rotation.x = normY * 0.04;

      // Ghost: float + turn slightly toward mouse + 3D eye-tracking pupils
      const baseGhostY = layout.isMobile ? 4.1 : 0.75;
      ghost.position.y = baseGhostY + Math.sin(t * 1.8) * 0.22;
      ghost.rotation.y += (normX * 0.48 - ghost.rotation.y) * 0.08;
      ghost.rotation.x += (normY * 0.22 - ghost.rotation.x) * 0.08;

      const targetPupilX = Math.max(-0.075, Math.min(0.075, normX * 0.09 + 0.02));
      const targetPupilY = Math.max(-0.075, Math.min(0.075, -normY * 0.09));
      const { leftPupil, rightPupil } = ghost.userData;
      leftPupil.position.x += (targetPupilX - leftPupil.position.x) * 0.16;
      leftPupil.position.y += (targetPupilY - leftPupil.position.y) * 0.16;
      rightPupil.position.x += (targetPupilX - rightPupil.position.x) * 0.16;
      rightPupil.position.y += (targetPupilY - rightPupil.position.y) * 0.16;

      // Star: float + tilt toward mouse + eyes track cursor
      const baseStarY = layout.isMobile ? 4.2 : 1.05;
      star.position.y = baseStarY + Math.cos(t * 1.6) * 0.22;
      star.rotation.y += (normX * 0.45 - 0.15 - star.rotation.y) * 0.07;
      star.rotation.x += (normY * 0.25 - star.rotation.x) * 0.07;
      star.rotation.z = Math.sin(t * 1.2) * 0.08;
      star.userData.leftPupil.position.x = -0.22 + normX * 0.04;
      star.userData.leftPupil.position.y = 0.08 - normY * 0.04;
      star.userData.rightPupil.position.x = 0.22 + normX * 0.04;
      star.userData.rightPupil.position.y = 0.08 - normY * 0.04;

      // Polyhedron: continuous 3D spin + mouse tilt
      const basePolyY = layout.isMobile ? -4.3 : -3.35;
      poly.rotation.x = t * 0.45 + normY * 0.5;
      poly.rotation.y = t * 0.65 + normX * 0.6;
      poly.position.y = basePolyY + Math.sin(t * 1.4 + 1) * 0.18;

      // Question block: 3D bob + mouse tilt
      const baseQY = layout.isMobile ? -4.1 : -1.85;
      qBlock.position.y = baseQY + Math.sin(t * 1.5 + 2) * 0.18;
      qBlock.rotation.y += (normX * 0.45 - 0.2 - qBlock.rotation.y) * 0.07;
      qBlock.rotation.x += (normY * 0.3 + 0.12 - qBlock.rotation.x) * 0.07;

      // Coins: 3D spin
      coinTop.rotation.y = t * 2.2 + normX * 0.6;
      coinTop.position.y = 3.2 + Math.sin(t * 2) * 0.16;
      coinBottom.rotation.y = -t * 2.4 + normX * 0.6;
      coinBottom.position.y = -3.65 + Math.cos(t * 2) * 0.14;

      // AI Core: gyroscopic 3D rings
      aiCore.userData.ring1.rotation.x = t * 1.3 + normY * 0.5;
      aiCore.userData.ring1.rotation.y = t * 0.9 + normX * 0.5;
      aiCore.userData.ring2.rotation.z = t * 1.1;

      // Gamepad: float + tilt toward mouse
      gamepad.position.y = 3.25 + Math.sin(t * 1.7 + 0.5) * 0.18;
      gamepad.rotation.y += (normX * 0.5 - gamepad.rotation.y) * 0.07;
      gamepad.rotation.x += (normY * 0.35 + 0.2 - gamepad.rotation.x) * 0.07;

      renderer.render(scene, camera);
    }

    animate();

    function handleResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      layout = getLayout();
      camera.position.z = layout.isMobile ? 13.0 : 10.5;
      applyPositions(layout);
    }
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={mountRef}
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-black/60"
        aria-hidden="true"
      />
    </>
  );
}
