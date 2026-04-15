// ═══════════════════════════════════════════════════════════
// 🎮 MATH QUEST — THREE.JS 3D BACKGROUND
// ═══════════════════════════════════════════════════════════
// Animated floating math-themed shapes behind the game UI.

const ThreeBg = (() => {
  let scene, camera, renderer;
  let shapes = [];
  let particles = [];
  let clock;
  let animationId;

  // ── Level color themes ──
  // Soothing, softer twilight colors that still allow glows and red flashes to pop
  const levelThemes = [
    { bg: 0x1b203d, accent: 0x4fc3f7, glow: 0x81d4fa },   // Level 1-2: Soothing Twilight Blue
    { bg: 0x16302b, accent: 0x69f0ae, glow: 0xb9f6ca },   // Level 3-4: Soft Deep Pine
    { bg: 0x281938, accent: 0xb388ff, glow: 0xd1c4e9 },   // Level 5-6: Muted Lavender Night
    { bg: 0x3a1e23, accent: 0xff8a80, glow: 0xffbcbf },   // Level 7-8: Dusty Warm Rose
    { bg: 0x2d2613, accent: 0xffd54f, glow: 0xffe082 },   // Level 9-10: Soft Amber Dusk
    { bg: 0x232938, accent: 0x82b1ff, glow: 0x80d8ff },   // Level 11+: Ocean Steel
  ];

  let currentTheme = levelThemes[0];
  let targetBgColor = new THREE.Color(currentTheme.bg);
  let currentBgColor = new THREE.Color(currentTheme.bg);

  // ── Reactive state ──
  let correctBoost = 0;
  let wrongFlash = 0;
  let levelUpBurst = false;

  // ── Shape geometries ──
  const geometryTypes = [
    () => new THREE.IcosahedronGeometry(0.8, 0),
    () => new THREE.BoxGeometry(1, 1, 1),
    () => new THREE.OctahedronGeometry(0.8, 0),
    () => new THREE.TorusKnotGeometry(0.5, 0.2, 64, 8),
    () => new THREE.DodecahedronGeometry(0.7, 0),
    () => new THREE.TetrahedronGeometry(0.8, 0),
    () => new THREE.TorusGeometry(0.6, 0.2, 8, 16),
    () => new THREE.ConeGeometry(0.5, 1.2, 6),
  ];

  function init() {
    // Scene
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(currentTheme.bg, 0.06);

    // Camera
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 18);

    // Renderer
    const canvas = document.getElementById("threeBg");
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(currentTheme.bg);

    // Clock
    clock = new THREE.Clock();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(currentTheme.accent, 1.2, 30);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);

    // Create floating shapes
    createShapes();

    // Create star field
    createStarField();

    // Events
    window.addEventListener("resize", onResize);

    // Start animation
    animate();
  }

  function createShapes() {
    const count = 18;

    for (let i = 0; i < count; i++) {
      const geoFn = geometryTypes[Math.floor(Math.random() * geometryTypes.length)];
      const geometry = geoFn();

      // Mix of wireframe and solid shapes
      const isWireframe = Math.random() > 0.4;
      const material = new THREE.MeshStandardMaterial({
        color: currentTheme.accent,
        wireframe: isWireframe,
        transparent: true,
        opacity: isWireframe ? 0.25 : 0.12,
        emissive: currentTheme.glow,
        emissiveIntensity: 0.15,
        metalness: 0.3,
        roughness: 0.7,
      });

      const mesh = new THREE.Mesh(geometry, material);

      // Spread shapes across the view
      mesh.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15 - 3
      );

      // Random initial rotation
      mesh.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      );

      // Random scale
      const s = 0.4 + Math.random() * 1.2;
      mesh.scale.set(s, s, s);

      // Store animation data
      mesh.userData = {
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.008,
          y: (Math.random() - 0.5) * 0.008,
          z: (Math.random() - 0.5) * 0.005,
        },
        floatOffset: Math.random() * Math.PI * 2,
        floatSpeed: 0.3 + Math.random() * 0.5,
        floatAmp: 0.3 + Math.random() * 0.8,
        baseY: mesh.position.y,
        baseOpacity: material.opacity,
        isWireframe,
      };

      scene.add(mesh);
      shapes.push(mesh);
    }
  }

  function createStarField() {
    const starsGeo = new THREE.BufferGeometry();
    const starCount = 200;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 60;
      positions[i + 1] = (Math.random() - 0.5) * 40;
      positions[i + 2] = (Math.random() - 0.5) * 30 - 10;
    }

    starsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const starsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      transparent: true,
      opacity: 0.5,
    });

    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);
  }

  function animate() {
    animationId = requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();
    const delta = clock.getDelta();

    // ── Smooth background color transition ──
    currentBgColor.lerp(targetBgColor, 0.02);
    renderer.setClearColor(currentBgColor);
    scene.fog.color.copy(currentBgColor);

    // ── Animate shapes ──
    shapes.forEach((mesh, i) => {
      const ud = mesh.userData;

      // Rotation
      const speedMult = 1 + correctBoost * 3;
      mesh.rotation.x += ud.rotSpeed.x * speedMult;
      mesh.rotation.y += ud.rotSpeed.y * speedMult;
      mesh.rotation.z += ud.rotSpeed.z * speedMult;

      // Float up/down
      mesh.position.y = ud.baseY + Math.sin(elapsed * ud.floatSpeed + ud.floatOffset) * ud.floatAmp;

      // Wrong flash — tint red
      if (wrongFlash > 0) {
        mesh.material.emissive.setHex(0xff0000);
        mesh.material.emissiveIntensity = wrongFlash * 0.8;
        // Jitter
        mesh.position.x += (Math.random() - 0.5) * wrongFlash * 0.15;
        mesh.position.y += (Math.random() - 0.5) * wrongFlash * 0.15;
      } else {
        mesh.material.emissive.setHex(currentTheme.glow);
        mesh.material.emissiveIntensity = 0.15 + correctBoost * 0.4;
      }

      // Correct boost — pulse opacity
      if (correctBoost > 0) {
        mesh.material.opacity = ud.baseOpacity + correctBoost * 0.25;
      } else {
        mesh.material.opacity = ud.baseOpacity;
      }
    });

    // ── Decay reactive states ──
    if (correctBoost > 0) correctBoost *= 0.95;
    if (correctBoost < 0.01) correctBoost = 0;

    if (wrongFlash > 0) wrongFlash *= 0.9;
    if (wrongFlash < 0.01) wrongFlash = 0;

    // ── Level up particle burst ──
    if (levelUpBurst) {
      spawnBurstParticles();
      levelUpBurst = false;
    }

    // ── Animate burst particles ──
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= 0.015;

      p.mesh.position.add(p.velocity);
      p.velocity.multiplyScalar(0.97);
      p.mesh.rotation.x += 0.05;
      p.mesh.rotation.y += 0.05;
      p.mesh.material.opacity = p.life * 0.6;
      p.mesh.scale.multiplyScalar(0.985);

      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        particles.splice(i, 1);
      }
    }

    // ── Slight camera sway ──
    camera.position.x = Math.sin(elapsed * 0.15) * 0.5;
    camera.position.y = Math.cos(elapsed * 0.1) * 0.3;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  function spawnBurstParticles() {
    const count = 25;

    for (let i = 0; i < count; i++) {
      const geoFn = geometryTypes[Math.floor(Math.random() * geometryTypes.length)];
      const geo = geoFn();

      const mat = new THREE.MeshStandardMaterial({
        color: currentTheme.accent,
        emissive: currentTheme.glow,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.6,
        wireframe: Math.random() > 0.5,
      });

      const mesh = new THREE.Mesh(geo, mat);
      const s = 0.15 + Math.random() * 0.4;
      mesh.scale.set(s, s, s);
      mesh.position.set(0, 0, 5);

      scene.add(mesh);

      particles.push({
        mesh,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.3
        ),
        life: 1.0,
      });
    }
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // ── Public API ──
  return {
    init,

    triggerCorrectEffect() {
      correctBoost = 1;
    },

    triggerWrongEffect() {
      wrongFlash = 1;
    },

    triggerLevelUpEffect() {
      levelUpBurst = true;
      correctBoost = 1;
    },

    updateThemeColor(level) {
      const index = Math.min(Math.floor((level - 1) / 2), levelThemes.length - 1);
      currentTheme = levelThemes[index];
      targetBgColor = new THREE.Color(currentTheme.bg);

      // Update accent color on existing shapes
      shapes.forEach((mesh) => {
        mesh.material.color.setHex(currentTheme.accent);
        mesh.material.emissive.setHex(currentTheme.glow);
      });

      // Update point light
      const pointLight = scene.children.find(c => c.isPointLight);
      if (pointLight) pointLight.color.setHex(currentTheme.accent);
    },
  };
})();