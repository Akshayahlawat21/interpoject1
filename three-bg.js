// ═══════════════════════════════════════════════════════════
// 🎮 MATH QUEST — THREE.JS NATURE BACKGROUND (KID THEME)
// ═══════════════════════════════════════════════════════════

const ThreeBg = (() => {
  let scene, camera, renderer;
  let clouds = [];
  let boySprite, girlSprite;
  let clock;
  let animationId;
  let particles = [];
  const skyColor = new THREE.Color(0xaee2ff);

  function init() {
    scene = new THREE.Scene();
    scene.background = skyColor;
    scene.fog = new THREE.Fog(0xaee2ff, 15, 30);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 10);

    const canvas = document.getElementById("threeBg");
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    clock = new THREE.Clock();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffee, 0.6);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    createClouds();
    loadCharacters();

    window.addEventListener("resize", onResize);
    animate();
  }

  function createClouds() {
    const cloudGeo = new THREE.DodecahedronGeometry(1.2, 1);
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });

    for (let i = 0; i < 20; i++) {
        const cloud = new THREE.Group();
        for(let j=0; j<6; j++) {
           const puff = new THREE.Mesh(cloudGeo, cloudMat);
           puff.position.set((Math.random()-0.5)*2.5, (Math.random()-0.5)*1.2, (Math.random()-0.5)*1.5);
           const s = 0.6 + Math.random() * 0.8;
           puff.scale.set(s,s,s);
           cloud.add(puff);
        }

        cloud.position.set(
            (Math.random() - 0.5) * 40,
            Math.random() * 6 + 1,
            (Math.random() - 0.5) * 15 - 5
        );
        cloud.userData = { speed: 0.005 + Math.random() * 0.015, bob: Math.random() * Math.PI * 2 };
        scene.add(cloud);
        clouds.push(cloud);
    }
  }

  function getChromaShaderMaterial(texture) {
      return new THREE.ShaderMaterial({
          uniforms: {
              map: { value: texture }
          },
          vertexShader: `
             varying vec2 vUv;
             void main() {
                 vUv = uv;
                 gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
             }
          `,
          fragmentShader: `
             uniform sampler2D map;
             varying vec2 vUv;
             void main() {
                 vec4 color = texture2D(map, vUv);
                 // Increased threshold to ensure clean edges on standard white backgrounds
                 if (color.r > 0.85 && color.g > 0.85 && color.b > 0.85) {
                     discard;
                 }
                 gl_FragColor = color;
             }
          `,
          transparent: true,
          side: THREE.DoubleSide
      });
  }

  function loadCharacters() {
       const loader = new THREE.TextureLoader();
       
       loader.load('images/boy.png', (tex) => {
           const mat = getChromaShaderMaterial(tex);
           const geo = new THREE.PlaneGeometry(8, 8); // Size scale
           boySprite = new THREE.Mesh(geo, mat);
           // Position on the left side of the screen
           boySprite.position.set(-8, -4, 2);
           scene.add(boySprite);
       });

       loader.load('images/girl.png', (tex) => {
           const mat = getChromaShaderMaterial(tex);
           const geo = new THREE.PlaneGeometry(8, 8);
           // Position on the right side of the screen
           girlSprite = new THREE.Mesh(geo, mat);
           girlSprite.position.set(8, -4, 2);
           scene.add(girlSprite);
       });
   }
   
  function animate() {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Animate clouds
      clouds.forEach(c => {
         c.position.x -= c.userData.speed;
         if (c.position.x < -25) c.position.x = 25;
         c.position.y += Math.sin(elapsed * 2 + c.userData.bob) * 0.003;
      });

      // Character animations
      if (boySprite) {
          // Boy playfully swaying
          boySprite.rotation.z = Math.sin(elapsed * 1.5) * 0.03;
          boySprite.position.y = -3 + Math.sin(elapsed * 2) * 0.15;
      }
      if (girlSprite) {
          // Girl jumping excitedly
          girlSprite.rotation.z = Math.cos(elapsed * 2) * 0.05;
          girlSprite.position.y = -3 + Math.abs(Math.sin(elapsed * 4)) * 0.6;
      }

      // ── Animate burst particles ──
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 0.015;
        p.mesh.position.add(p.velocity);
        p.velocity.y -= 0.008; // gravity
        p.mesh.rotation.z += 0.1;
        p.mesh.scale.multiplyScalar(0.96);
        if (p.life <= 0) {
          scene.remove(p.mesh);
          particles.splice(i, 1);
        }
      }

      // Gentle camera sway
      camera.position.x = Math.sin(elapsed * 0.2) * 0.4;
      camera.position.y = Math.cos(elapsed * 0.15) * 0.2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
  }
  
  function onResize() {
    // Dynamic FOV for mobile/responsive to keep characters visible
    const isMobile = window.innerWidth < 660; // Better breakpoint detection
    camera.fov = isMobile ? 85 : 60;
    
    // Reposition characters slightly on resize
    if(boySprite && girlSprite) {
        let xOffset = isMobile ? 5 : 8;
        let yOffset = isMobile ? -5 : -4;
        let scale = isMobile ? 0.7 : 1.0;

        boySprite.position.set(-xOffset, yOffset, 2);
        girlSprite.position.set(xOffset, yOffset, 2);
        
        boySprite.scale.set(scale, scale, scale);
        girlSprite.scale.set(scale, scale, scale);
    }

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Draw a 5-point star
  function createStarShape() {
      const shape = new THREE.Shape();
      const outer = 1;
      const inner = 0.4;
      for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outer : inner;
          const a = (i / 10) * Math.PI * 2 - Math.PI/2;
          if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      return shape;
  }

  return {
    init,
    triggerCorrectEffect() {
       for(let i=0; i<20; i++) {
           const geo = new THREE.ShapeGeometry(createStarShape());
           const mat = new THREE.MeshBasicMaterial({ color: 0xffea00, side: THREE.DoubleSide });
           const mesh = new THREE.Mesh(geo, mat);
           mesh.scale.set(0.15, 0.15, 0.15);
           mesh.position.set((Math.random()-0.5)*5, (Math.random()-0.5)*5, 5);
           scene.add(mesh);
           particles.push({
               mesh,
               velocity: new THREE.Vector3((Math.random()-0.5)*0.3, Math.random()*0.4, (Math.random()-0.5)*0.3),
               life: 1.0
           });
       }
    },
    triggerWrongEffect() { 
       // Optionally screen shake is handled in CSS/JS
    },
    triggerLevelUpEffect() { 
        this.triggerCorrectEffect(); 
    },
    updateThemeColor() { 
        // No-op for nature theme
    }
  };
})();