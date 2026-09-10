import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Background3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Device performance profile
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 350 : 850;
    const networkNodeCount = isMobile ? 22 : 45;
    const spireCount = isMobile ? 8 : 18;

    // --- 1. Scene & Camera Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#030712', 0.028);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // --- 2. Procedural HUD & Digital Texture Generators ---
    const disposables: { dispose: () => void }[] = [];

    // Generator: Soft Cyber Particle Glow Texture
    const createGlowTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(56, 189, 248, 0.85)');
        gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.35)');
        gradient.addColorStop(0.8, 'rgba(14, 165, 233, 0.08)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 128, 128);
      }
      const tex = new THREE.CanvasTexture(canvas);
      disposables.push(tex);
      return tex;
    };

    // Generator: Circular Cyber HUD Dial Texture
    const createHUDDialTexture = (variant: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 512, 512);
        const center = 256;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;

        if (variant === 0) {
          // Circular Calibrated Ring with Degree Ticks
          ctx.beginPath();
          ctx.arc(center, center, 230, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = 1;
          for (let i = 0; i < 72; i++) {
            const angle = (i * Math.PI * 2) / 72;
            const isMajor = i % 6 === 0;
            const r1 = isMajor ? 215 : 222;
            const r2 = 230;
            ctx.beginPath();
            ctx.moveTo(center + Math.cos(angle) * r1, center + Math.sin(angle) * r1);
            ctx.lineTo(center + Math.cos(angle) * r2, center + Math.sin(angle) * r2);
            ctx.stroke();
          }

          // Segmented Inner Arcs
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#c084fc';
          ctx.beginPath();
          ctx.arc(center, center, 195, 0, Math.PI * 0.4);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(center, center, 195, Math.PI * 0.7, Math.PI * 1.3);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(center, center, 195, Math.PI * 1.5, Math.PI * 1.9);
          ctx.stroke();
        } else if (variant === 1) {
          // Digital Data Rings with Telemetry Notches
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(center, center, 240, Math.PI * 0.1, Math.PI * 0.6);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(center, center, 240, Math.PI * 0.8, Math.PI * 1.6);
          ctx.stroke();

          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(center, center, 170, 0, Math.PI * 2);
          ctx.stroke();

          // Hex/Target Markers
          for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI * 2) / 8;
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(
              center + Math.cos(angle) * 170,
              center + Math.sin(angle) * 170,
              4,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        } else {
          // Concentric Targeting Radar Ring
          ctx.strokeStyle = '#e879f9';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(center, center, 235, 0, Math.PI * 2);
          ctx.stroke();

          ctx.setLineDash([8, 12]);
          ctx.beginPath();
          ctx.arc(center, center, 210, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(center - 245, center);
          ctx.lineTo(center - 190, center);
          ctx.moveTo(center + 190, center);
          ctx.lineTo(center + 245, center);
          ctx.moveTo(center, center - 245);
          ctx.lineTo(center, center - 190);
          ctx.moveTo(center, center + 190);
          ctx.lineTo(center, center + 245);
          ctx.stroke();
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      disposables.push(tex);
      return tex;
    };

    // Generator: Floating Holographic Data Card Texture
    const createDataCardTexture = (index: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'rgba(6, 18, 36, 0.4)';
        ctx.fillRect(0, 0, 256, 128);

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.strokeRect(4, 4, 248, 120);

        // Corner accents
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(4, 4, 16, 3);
        ctx.fillRect(4, 4, 3, 16);
        ctx.fillRect(236, 4, 16, 3);
        ctx.fillRect(249, 4, 3, 16);

        // Abstract data lines / waveform indicators
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(16, 20, 80, 6);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(16, 34, 140, 4);
        ctx.fillRect(16, 44, 110, 4);
        ctx.fillRect(16, 54, 160, 4);

        // Telemetry status bars
        for (let i = 0; i < 14; i++) {
          const h = Math.sin(index + i * 0.8) * 16 + 22;
          ctx.fillStyle = i % 3 === 0 ? '#c084fc' : '#38bdf8';
          ctx.fillRect(16 + i * 15, 100 - h, 9, h);
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      disposables.push(tex);
      return tex;
    };

    // Generator: Futuristic Cyber Typography Texture with Stencil Cuts, Glow & Scanlines
    const createCyberTypographyTexture = (
      primaryText: string,
      tagText: string,
      accentColor: string,
      glowColor: string
    ) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1536;
      canvas.height = 384;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 1536, 384);
        const w = 1536;
        const h = 384;
        const cx = w / 2;
        const cy = h / 2 + 10;

        // 1. Subtle Digital Grid / Scanline Backdrop
        ctx.fillStyle = 'rgba(6, 18, 36, 0.2)';
        ctx.fillRect(40, 30, w - 80, h - 60);

        // Scanlines
        ctx.fillStyle = 'rgba(56, 189, 248, 0.05)';
        for (let y = 30; y < h - 30; y += 4) {
          ctx.fillRect(40, y, w - 80, 1.5);
        }

        // 2. Futuristic Bounding Frame & Brackets
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;

        // Top-left bracket
        ctx.beginPath();
        ctx.moveTo(70, 70);
        ctx.lineTo(40, 70);
        ctx.lineTo(40, 110);
        ctx.stroke();

        // Top-right bracket
        ctx.beginPath();
        ctx.moveTo(w - 70, 70);
        ctx.lineTo(w - 40, 70);
        ctx.lineTo(w - 40, 110);
        ctx.stroke();

        // Bottom-left bracket
        ctx.beginPath();
        ctx.moveTo(70, h - 70);
        ctx.lineTo(40, h - 70);
        ctx.lineTo(40, h - 110);
        ctx.stroke();

        // Bottom-right bracket
        ctx.beginPath();
        ctx.moveTo(w - 70, h - 70);
        ctx.lineTo(w - 40, h - 70);
        ctx.lineTo(w - 40, h - 110);
        ctx.stroke();

        // Corner tick markers
        ctx.fillStyle = glowColor;
        ctx.fillRect(40, 70, 6, 6);
        ctx.fillRect(w - 46, 70, 6, 6);
        ctx.fillRect(40, h - 76, 6, 6);
        ctx.fillRect(w - 46, h - 76, 6, 6);

        // 3. Telemetry Sub-Tag Labels
        ctx.font = '600 22px "Courier New", monospace';
        ctx.fillStyle = accentColor;
        ctx.textAlign = 'left';
        ctx.fillText(`// ${tagText}`, 70, 65);

        ctx.textAlign = 'right';
        ctx.fillText('SYS.ENCRYPT // 0x7E4', w - 70, 65);

        // Telemetry bottom bar
        ctx.font = '500 18px "Courier New", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.textAlign = 'center';
        ctx.fillText('● PROTOCOL LINKED  [ 48.8566° N, 2.3522° E ]  LATENCY: 0.12ms', cx, h - 55);

        // 4. Primary Cyber Typography with Chromatic Glow Pass
        const fontSize = 110;
        ctx.font = `900 ${fontSize}px "Helvetica Neue", "Arial Black", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Chromatic Aberration: Red/Magenta shift Left
        ctx.shadowColor = '#ec4899';
        ctx.shadowBlur = 18;
        ctx.fillStyle = 'rgba(236, 72, 153, 0.45)';
        ctx.fillText(primaryText, cx - 4, cy);

        // Chromatic Aberration: Cyan/Blue shift Right
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 22;
        ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
        ctx.fillText(primaryText, cx + 4, cy);

        // Primary Core Glow (Sharp White / Cyan)
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 28;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(primaryText, cx, cy);

        // 5. Stencil / Cyber Horizontal Slicing Cuts across the letters
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(3, 7, 18, 0.9)';
        ctx.fillRect(100, cy - 8, w - 200, 3);
        ctx.fillRect(160, cy + 18, w - 320, 2.5);

        // Fine accent center tick
        ctx.fillStyle = glowColor;
        ctx.fillRect(cx - 30, cy + 50, 60, 3);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      disposables.push(tex);
      return tex;
    };

    const particleTexture = createGlowTexture();
    const hudTex1 = createHUDDialTexture(0);
    const hudTex2 = createHUDDialTexture(1);
    const hudTex3 = createHUDDialTexture(2);

    // Textures for 3D Cyber Typography Animation
    const texAnonymous = createCyberTypographyTexture(
      'ANONYMOUS',
      'SYS.ENTITY // CLASSIFIED',
      '#38bdf8',
      '#00f0ff'
    );
    const texShihabPR = createCyberTypographyTexture(
      'SHIHAB PR',
      'CORE ARCHITECT // IDENT',
      '#c084fc',
      '#e879f9'
    );

    // --- 3. Dynamic Cinematic Lighting ---
    const ambientLight = new THREE.AmbientLight('#0f172a', 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#e0f2fe', 2.2);
    keyLight.position.set(12, 18, 12);
    scene.add(keyLight);

    // Glowing Neon Point Lights (Core and Atmospheric Accents)
    const cyanLight = new THREE.PointLight('#00f0ff', 4.5, 30, 2);
    cyanLight.position.set(4, 2, 4);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight('#9333ea', 4.0, 30, 2);
    violetLight.position.set(-6, -3, 3);
    scene.add(violetLight);

    const magentaLight = new THREE.PointLight('#ec4899', 2.8, 22, 2);
    magentaLight.position.set(0, 5, 2);
    scene.add(magentaLight);

    const cursorLight = new THREE.PointLight('#38bdf8', 2.5, 24, 2);
    cursorLight.position.set(0, 0, 8);
    scene.add(cursorLight);

    // --- 4. The 3D AI CORE Centerpiece ---
    // Framed to the right on desktop, centered on mobile
    const aiCoreGroup = new THREE.Group();
    aiCoreGroup.position.set(isMobile ? 0 : 3.8, isMobile ? 1.4 : 0.1, 0);
    scene.add(aiCoreGroup);

    // Layer 4.1: Inner Pulsing Energy Singularity (Hyper Core)
    const innerCoreGeo = new THREE.IcosahedronGeometry(0.85, 2);
    disposables.push(innerCoreGeo);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: '#0284c7',
      emissive: '#06b6d4',
      emissiveIntensity: 2.2,
      roughness: 0.15,
      metalness: 0.9,
      wireframe: false,
    });
    disposables.push(innerCoreMat);
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    aiCoreGroup.add(innerCoreMesh);

    // Inner Energy Wireframe Shell
    const innerWireGeo = new THREE.IcosahedronGeometry(1.0, 1);
    disposables.push(innerWireGeo);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    disposables.push(innerWireMat);
    const innerWireMesh = new THREE.Mesh(innerWireGeo, innerWireMat);
    aiCoreGroup.add(innerWireMesh);

    // Layer 4.2: Mechanical Torus Knot Energy Conduit
    const conduitGeo = new THREE.TorusKnotGeometry(1.35, 0.22, 120, 16, 2, 3);
    disposables.push(conduitGeo);
    const conduitMat = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      emissive: '#4f46e5',
      emissiveIntensity: 1.6,
      roughness: 0.25,
      metalness: 0.85,
    });
    disposables.push(conduitMat);
    const conduitMesh = new THREE.Mesh(conduitGeo, conduitMat);
    aiCoreGroup.add(conduitMesh);

    // Layer 4.3: Refractive Transparent Glass Armor Facets (Octahedron Cage)
    const glassArmorGeo = new THREE.OctahedronGeometry(2.3, 0);
    disposables.push(glassArmorGeo);
    const glassArmorMat = new THREE.MeshPhysicalMaterial({
      color: '#c7d2fe',
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.9,
      thickness: 1.5,
      transparent: true,
      opacity: 0.7,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    disposables.push(glassArmorMat);
    const glassArmorMesh = new THREE.Mesh(glassArmorGeo, glassArmorMat);
    aiCoreGroup.add(glassArmorMesh);

    // Dual Outer Cyber Frame
    const outerFrameGeo = new THREE.DodecahedronGeometry(2.6, 0);
    disposables.push(outerFrameGeo);
    const outerFrameMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    disposables.push(outerFrameMat);
    const outerFrameMesh = new THREE.Mesh(outerFrameGeo, outerFrameMat);
    aiCoreGroup.add(outerFrameMesh);

    // Layer 4.4: Rotating Futuristic Circular HUD Dials
    const createHUDPlane = (
      texture: THREE.Texture,
      radius: number,
      rotX: number,
      rotY: number
    ) => {
      const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
      disposables.push(geo);
      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      disposables.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = rotX;
      mesh.rotation.y = rotY;
      aiCoreGroup.add(mesh);
      return mesh;
    };

    const hudRing1 = createHUDPlane(hudTex1, 3.4, 0, 0);
    const hudRing2 = createHUDPlane(hudTex2, 3.8, Math.PI / 2.8, Math.PI / 5);
    const hudRing3 = createHUDPlane(hudTex3, 4.2, -Math.PI / 3.2, -Math.PI / 4);

    // Laser Rings
    const ringTorusGeo = new THREE.TorusGeometry(3.0, 0.025, 16, 96);
    disposables.push(ringTorusGeo);
    const ringTorusMat = new THREE.MeshBasicMaterial({
      color: '#00f0ff',
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    disposables.push(ringTorusMat);
    const ringTorusMesh = new THREE.Mesh(ringTorusGeo, ringTorusMat);
    aiCoreGroup.add(ringTorusMesh);

    // Layer 4.5: Orbiting Satellite Data Nodes with Energy Beams
    const satelliteCount = isMobile ? 4 : 7;
    const satellites: {
      mesh: THREE.Mesh;
      orbitRadius: number;
      orbitSpeed: number;
      orbitAngle: number;
      orbitInclination: number;
    }[] = [];

    const satelliteGeo = new THREE.OctahedronGeometry(0.22, 0);
    disposables.push(satelliteGeo);
    const satelliteMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#06b6d4',
      emissiveIntensity: 2.0,
      metalness: 0.9,
      roughness: 0.1,
    });
    disposables.push(satelliteMat);

    for (let i = 0; i < satelliteCount; i++) {
      const satMesh = new THREE.Mesh(satelliteGeo, satelliteMat);
      aiCoreGroup.add(satMesh);
      satellites.push({
        mesh: satMesh,
        orbitRadius: 3.2 + (i % 3) * 0.7,
        orbitSpeed: 0.4 + (i * 0.15),
        orbitAngle: (i / satelliteCount) * Math.PI * 2,
        orbitInclination: (i * Math.PI) / 4,
      });
    }

    // Dynamic Laser Energy Lines linking Satellites to Core
    const beamPositions = new Float32Array(satelliteCount * 6);
    const beamGeo = new THREE.BufferGeometry();
    beamGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(beamPositions, 3)
    );
    disposables.push(beamGeo);

    const beamMat = new THREE.LineBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(beamMat);
    const beamLines = new THREE.LineSegments(beamGeo, beamMat);
    aiCoreGroup.add(beamLines);

    // Scanning Radar Pulse Wave expanding outward
    const scannerGeo = new THREE.RingGeometry(0.1, 4.8, 64);
    disposables.push(scannerGeo);
    const scannerMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(scannerMat);
    const scannerMesh = new THREE.Mesh(scannerGeo, scannerMat);
    scannerMesh.rotation.x = Math.PI / 2;
    aiCoreGroup.add(scannerMesh);

    // --- 5. Holographic Data Cards in Midground ---
    const dataCardCount = isMobile ? 3 : 6;
    const dataCards: {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
      rotSpeed: number;
      floatOffset: number;
    }[] = [];

    const cardGeo = new THREE.PlaneGeometry(1.6, 0.8);
    disposables.push(cardGeo);

    for (let i = 0; i < dataCardCount; i++) {
      const cardTex = createDataCardTexture(i);
      const cardMat = new THREE.MeshBasicMaterial({
        map: cardTex,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      disposables.push(cardMat);
      const cardMesh = new THREE.Mesh(cardGeo, cardMat);

      const angle = (i / dataCardCount) * Math.PI * 2;
      const radius = 5.2 + Math.random() * 2.5;
      const x = Math.cos(angle) * radius + (isMobile ? 0 : 3.0);
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4 - 1;

      cardMesh.position.set(x, y, z);
      cardMesh.rotation.y = -angle + Math.PI / 2;
      cardMesh.rotation.x = (Math.random() - 0.5) * 0.4;
      scene.add(cardMesh);

      dataCards.push({
        mesh: cardMesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        floatOffset: i * 1.5,
      });
    }

    // --- 5.5. 3D Animated Futuristic Background Typography ("ANONYMOUS" & "SHIHAB PR") ---
    const typographyGeo = new THREE.PlaneGeometry(6.8, 1.7);
    disposables.push(typographyGeo);

    const typographyMat = new THREE.MeshBasicMaterial({
      map: texAnonymous,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(typographyMat);

    const typographyMesh = new THREE.Mesh(typographyGeo, typographyMat);
    typographyMesh.position.set(0, 0, -30);
    scene.add(typographyMesh);

    // 5 Distinct 3D Spawn Trajectories across the spatial depth
    const typographyTrajectories = [
      // 0: Deep Left Background
      {
        start: new THREE.Vector3(-10.0, 3.2, -26.0),
        peak: new THREE.Vector3(-4.4, 1.4, -7.8),
        exit: new THREE.Vector3(-2.2, -0.6, -28.0),
        rotStart: new THREE.Euler(0.1, 0.26, -0.04),
        rotPeak: new THREE.Euler(0.04, 0.12, -0.02),
        rotExit: new THREE.Euler(0.02, 0.04, 0),
      },
      // 1: Deep Right Background
      {
        start: new THREE.Vector3(9.5, -3.2, -25.0),
        peak: new THREE.Vector3(4.8, -1.0, -7.2),
        exit: new THREE.Vector3(2.4, 1.8, -27.0),
        rotStart: new THREE.Euler(-0.1, -0.26, 0.04),
        rotPeak: new THREE.Euler(-0.04, -0.14, 0.02),
        rotExit: new THREE.Euler(0.04, -0.04, 0),
      },
      // 2: Upper Atmosphere Background
      {
        start: new THREE.Vector3(-2.2, 7.8, -23.0),
        peak: new THREE.Vector3(0.4, 3.6, -8.6),
        exit: new THREE.Vector3(3.2, 6.8, -26.0),
        rotStart: new THREE.Euler(-0.22, 0.08, 0.02),
        rotPeak: new THREE.Euler(-0.1, 0.03, 0.01),
        rotExit: new THREE.Euler(-0.18, -0.06, 0),
      },
      // 3: Lower Horizon Matrix
      {
        start: new THREE.Vector3(3.6, -6.8, -22.0),
        peak: new THREE.Vector3(-1.6, -3.2, -8.2),
        exit: new THREE.Vector3(-5.2, -6.0, -25.0),
        rotStart: new THREE.Euler(0.24, -0.08, -0.02),
        rotPeak: new THREE.Euler(0.12, -0.04, -0.01),
        rotExit: new THREE.Euler(0.2, 0.06, 0),
      },
      // 4: Behind/Around the 3D AI Core
      {
        start: new THREE.Vector3(7.2, 1.4, -22.0),
        peak: new THREE.Vector3(3.4, 0.5, -6.2),
        exit: new THREE.Vector3(0.6, -2.4, -26.0),
        rotStart: new THREE.Euler(0.06, -0.22, 0.02),
        rotPeak: new THREE.Euler(0.02, -0.1, 0.01),
        rotExit: new THREE.Euler(-0.04, 0.08, -0.02),
      },
    ];

    let currentTypoWord = 0; // 0: ANONYMOUS, 1: SHIHAB PR
    let currentTrajectoryIndex = 0;
    let typoCycleTimer = 0;
    const typoCycleDuration = 8.2; // seconds per full emergence -> float -> dissolve cycle

    // --- 6. Cyber Horizon Matrix (Dual Horizon Grid) ---
    // Floor Grid extending into infinity
    const floorGridGeo = new THREE.PlaneGeometry(70, 70, 45, 45);
    disposables.push(floorGridGeo);
    const floorGridMat = new THREE.MeshBasicMaterial({
      color: '#0284c7',
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    disposables.push(floorGridMat);
    const floorGrid = new THREE.Mesh(floorGridGeo, floorGridMat);
    floorGrid.rotation.x = -Math.PI / 2;
    floorGrid.position.set(0, -6.8, -12);
    scene.add(floorGrid);

    // Ceiling Matrix Grid
    const ceilingGridGeo = new THREE.PlaneGeometry(70, 70, 35, 35);
    disposables.push(ceilingGridGeo);
    const ceilingGridMat = new THREE.MeshBasicMaterial({
      color: '#6366f1',
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    disposables.push(ceilingGridMat);
    const ceilingGrid = new THREE.Mesh(ceilingGridGeo, ceilingGridMat);
    ceilingGrid.rotation.x = Math.PI / 2;
    ceilingGrid.position.set(0, 8.5, -12);
    scene.add(ceilingGrid);

    // --- 7. Distant Cyber Monoliths / Tech Spires ---
    const spiresGroup = new THREE.Group();
    scene.add(spiresGroup);

    const spireBoxGeo = new THREE.BoxGeometry(0.8, 12, 0.8);
    disposables.push(spireBoxGeo);
    const spireMat = new THREE.MeshStandardMaterial({
      color: '#06101e',
      roughness: 0.3,
      metalness: 0.8,
    });
    disposables.push(spireMat);

    const spireWireMat = new THREE.MeshBasicMaterial({
      color: '#0284c7',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    disposables.push(spireWireMat);

    for (let i = 0; i < spireCount; i++) {
      const spire = new THREE.Mesh(spireBoxGeo, spireMat);
      const wire = new THREE.Mesh(spireBoxGeo, spireWireMat);
      wire.scale.setScalar(1.02);
      spire.add(wire);

      const angle = (i / spireCount) * Math.PI * 2;
      const dist = 14 + Math.random() * 10;
      const x = Math.sin(angle) * dist;
      const z = -Math.cos(angle) * dist - 8;
      const y = -2 + (Math.random() - 0.5) * 4;
      const scaleH = 0.5 + Math.random() * 1.5;

      spire.position.set(x, y, z);
      spire.scale.set(1, scaleH, 1);
      spiresGroup.add(spire);
    }

    // --- 8. Neural Cyber Network Constellation ---
    const nodeCoords = new Float32Array(networkNodeCount * 3);
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < networkNodeCount; i++) {
      const i3 = i * 3;
      nodeCoords[i3] = (Math.random() - 0.5) * 26;
      nodeCoords[i3 + 1] = (Math.random() - 0.5) * 16;
      nodeCoords[i3 + 2] = (Math.random() - 0.5) * 14 - 2;

      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    const networkGeo = new THREE.BufferGeometry();
    networkGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(nodeCoords, 3)
    );
    disposables.push(networkGeo);

    const networkNodeMat = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTexture,
      color: '#38bdf8',
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(networkNodeMat);

    const networkPoints = new THREE.Points(networkGeo, networkNodeMat);
    scene.add(networkPoints);

    // Network connection lines (Max connections buffer)
    const maxLineSegments = networkNodeCount * 4;
    const netLinePositions = new Float32Array(maxLineSegments * 6);
    const netLineGeo = new THREE.BufferGeometry();
    netLineGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(netLinePositions, 3)
    );
    disposables.push(netLineGeo);

    const netLineMat = new THREE.LineBasicMaterial({
      color: '#0284c7',
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(netLineMat);
    const netLines = new THREE.LineSegments(netLineGeo, netLineMat);
    scene.add(netLines);

    // --- 9. Volumetric Cyber Dust & Spark Field ---
    const dustGeo = new THREE.BufferGeometry();
    const dustCoords = new Float32Array(particleCount * 3);
    const dustColors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color('#38bdf8');
    const colorViolet = new THREE.Color('#c084fc');
    const colorWhite = new THREE.Color('#ffffff');
    const colorMagenta = new THREE.Color('#f472b6');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      dustCoords[i3] = (Math.random() - 0.5) * 36;
      dustCoords[i3 + 1] = (Math.random() - 0.5) * 24;
      dustCoords[i3 + 2] = (Math.random() - 0.5) * 22;

      const r = Math.random();
      const pCol =
        r < 0.45
          ? colorCyan
          : r < 0.75
          ? colorViolet
          : r < 0.9
          ? colorMagenta
          : colorWhite;
      dustColors[i3] = pCol.r;
      dustColors[i3 + 1] = pCol.g;
      dustColors[i3 + 2] = pCol.b;
    }

    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustCoords, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
    disposables.push(dustGeo);

    const dustMat = new THREE.PointsMaterial({
      size: isMobile ? 0.35 : 0.45,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(dustMat);

    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);

    // --- 10. Interactive Mouse & Mobile Touch Physics ---
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    const touchVelocity = { x: 0, y: 0 };
    let lastTouch = { x: 0, y: 0 };
    let isTouching = false;
    let isPageVisible = true;

    const onMouseMove = (e: MouseEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouching = true;
        lastTouch.x = e.touches[0].clientX;
        lastTouch.y = e.touches[0].clientY;
        targetPointer.x = (lastTouch.x / window.innerWidth) * 2 - 1;
        targetPointer.y = -(lastTouch.y / window.innerHeight) * 2 + 1;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const deltaX = touch.clientX - lastTouch.x;
        const deltaY = touch.clientY - lastTouch.y;

        touchVelocity.x = deltaX / window.innerWidth;
        touchVelocity.y = -deltaY / window.innerHeight;

        lastTouch.x = touch.clientX;
        lastTouch.y = touch.clientY;

        targetPointer.x = Math.max(
          -1.6,
          Math.min(1.6, targetPointer.x + touchVelocity.x * 2.4)
        );
        targetPointer.y = Math.max(
          -1.6,
          Math.min(1.6, targetPointer.y + touchVelocity.y * 2.4)
        );
      }
    };

    const onTouchEnd = () => {
      isTouching = false;
    };

    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    document.addEventListener('visibilitychange', onVisibilityChange);

    // --- 11. Resize Handler ---
    const onResize = () => {
      if (!container) return;
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, width < 768 ? 1.5 : 2)
      );

      if (width < 768) {
        aiCoreGroup.position.set(0, 1.35, -1.2);
        aiCoreGroup.scale.setScalar(0.72);
      } else {
        aiCoreGroup.position.set(3.8, 0.1, 0);
        aiCoreGroup.scale.setScalar(1.0);
      }
    };

    onResize();
    window.addEventListener('resize', onResize);

    // --- 12. Main Real-Time Cyber Animation Loop ---
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let scanRadius = 0.1;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isPageVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Inertia & Momentum Physics for Touch Drag
      if (!isTouching) {
        touchVelocity.x *= 0.94;
        touchVelocity.y *= 0.94;
        targetPointer.x += touchVelocity.x;
        targetPointer.y += touchVelocity.y;
        targetPointer.x *= 0.993;
        targetPointer.y *= 0.993;
      }

      // Smooth Easing Interpolation (Lerp)
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.048;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.048;

      // 1. Camera Parallax Movement & LookAt
      camera.position.x = currentPointer.x * 2.8;
      camera.position.y = currentPointer.y * 2.0;
      camera.lookAt(currentPointer.x * 0.5, currentPointer.y * 0.35, 0);

      // 2. Cursor Follow Point Light
      cursorLight.position.x = currentPointer.x * 10;
      cursorLight.position.y = currentPointer.y * 7;

      // 3. Orbiting Neon Atmosphere Lights
      cyanLight.position.x = Math.sin(elapsedTime * 0.7) * 8 + 2;
      cyanLight.position.y = Math.cos(elapsedTime * 0.5) * 5;
      cyanLight.position.z = Math.sin(elapsedTime * 0.6) * 4 + 3;

      violetLight.position.x = -Math.cos(elapsedTime * 0.6) * 7 - 2;
      violetLight.position.y = Math.sin(elapsedTime * 0.8) * 4;
      violetLight.position.z = Math.cos(elapsedTime * 0.5) * 4 + 2;

      // 4. AI Core Rotation & Levitating Pulse Physics
      const levitate = Math.sin(elapsedTime * 1.4) * 0.18;
      aiCoreGroup.position.y = (isMobile ? 1.35 : 0.1) + levitate + currentPointer.y * 0.3;
      aiCoreGroup.rotation.y = elapsedTime * 0.22 + currentPointer.x * 0.75;
      aiCoreGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.1 + currentPointer.y * 0.5;

      // Inner Core Breathing Emissive Glow
      const corePulse = (Math.sin(elapsedTime * 3.5) + 1.0) * 0.5;
      innerCoreMat.emissiveIntensity = 1.8 + corePulse * 1.5;
      innerCoreMesh.rotation.y = -elapsedTime * 0.8;
      innerCoreMesh.rotation.z = elapsedTime * 0.5;
      innerWireMesh.rotation.y = elapsedTime * 0.6;
      innerWireMesh.rotation.x = elapsedTime * 0.4;

      // Mechanical Conduit Rotation
      conduitMesh.rotation.x = elapsedTime * 0.35;
      conduitMesh.rotation.y = elapsedTime * 0.25;

      // Outer Glass Armor Facets & Dodecahedron Frame
      glassArmorMesh.rotation.y = elapsedTime * 0.18;
      glassArmorMesh.rotation.z = Math.sin(elapsedTime * 0.25) * 0.2;
      outerFrameMesh.rotation.y = -elapsedTime * 0.12;
      outerFrameMesh.rotation.x = Math.cos(elapsedTime * 0.2) * 0.15;

      // Holographic Circular HUD Dials Counter-Rotations
      hudRing1.rotation.z = elapsedTime * 0.3;
      hudRing2.rotation.z = -elapsedTime * 0.45;
      hudRing3.rotation.z = elapsedTime * 0.25;
      ringTorusMesh.rotation.x = elapsedTime * 0.3;
      ringTorusMesh.rotation.y = elapsedTime * 0.2;

      // Satellites Orbital Trajectory & Laser Beams Update
      const beamPosArray = beamGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        sat.orbitAngle += sat.orbitSpeed * 0.02;
        const x = Math.cos(sat.orbitAngle) * sat.orbitRadius;
        const y = Math.sin(sat.orbitAngle * 1.3) * 1.2;
        const z = Math.sin(sat.orbitAngle) * sat.orbitRadius;

        // Apply orbit inclination tilt
        const rotZ = Math.cos(sat.orbitInclination) * z - Math.sin(sat.orbitInclination) * y;
        const rotY = Math.sin(sat.orbitInclination) * z + Math.cos(sat.orbitInclination) * y;

        sat.mesh.position.set(x, rotY, rotZ);
        sat.mesh.rotation.x += 0.03;
        sat.mesh.rotation.y += 0.04;

        // Update Laser Energy Line from Core (0,0,0) to Satellite
        const idx = i * 6;
        beamPosArray[idx] = 0;
        beamPosArray[idx + 1] = 0;
        beamPosArray[idx + 2] = 0;
        beamPosArray[idx + 3] = x;
        beamPosArray[idx + 4] = rotY;
        beamPosArray[idx + 5] = rotZ;
      }
      beamGeo.attributes.position.needsUpdate = true;

      // Animated Scanner Radar Ring Pulse
      scanRadius += 0.045;
      if (scanRadius > 4.6) scanRadius = 0.2;
      scannerMesh.scale.setScalar(scanRadius);
      const scannerFade = 1.0 - scanRadius / 4.6;
      scannerMat.opacity = scannerFade * 0.4;

      // 5. Floating Holographic Data Cards Motion
      for (let i = 0; i < dataCards.length; i++) {
        const card = dataCards[i];
        const floatY = Math.sin(elapsedTime * 0.9 + card.floatOffset) * 0.35;
        card.mesh.position.y = card.baseY + floatY + currentPointer.y * 0.4;
        card.mesh.position.x = card.baseX + currentPointer.x * 0.5;
        card.mesh.rotation.y += card.rotSpeed;
      }

      // 6. Horizon Grid Traveling Waves
      floorGrid.position.z = -12 + ((elapsedTime * 1.8) % 1.55);
      ceilingGrid.position.z = -12 + ((elapsedTime * 1.4) % 2.0);

      // 7. Cyber Monoliths Parallax
      spiresGroup.rotation.y = elapsedTime * 0.015 + currentPointer.x * 0.08;

      // 8. Cyber Constellation Network Simulation
      const nPos = networkGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < networkNodeCount; i++) {
        const i3 = i * 3;
        nPos[i3] += nodeVelocities[i].x;
        nPos[i3 + 1] += nodeVelocities[i].y;
        nPos[i3 + 2] += nodeVelocities[i].z;

        // Bounce within bounding volume
        if (Math.abs(nPos[i3]) > 13) nodeVelocities[i].x *= -1;
        if (Math.abs(nPos[i3 + 1]) > 8) nodeVelocities[i].y *= -1;
        if (Math.abs(nPos[i3 + 2]) > 8) nodeVelocities[i].z *= -1;
      }
      networkGeo.attributes.position.needsUpdate = true;

      // Connect near nodes with network lines
      const lPos = netLineGeo.attributes.position.array as Float32Array;
      let lineIndex = 0;
      const maxDistance = 5.2;

      for (let i = 0; i < networkNodeCount && lineIndex < maxLineSegments * 6; i++) {
        const i3 = i * 3;
        for (let j = i + 1; j < networkNodeCount && lineIndex < maxLineSegments * 6; j++) {
          const j3 = j * 3;
          const dx = nPos[i3] - nPos[j3];
          const dy = nPos[i3 + 1] - nPos[j3 + 1];
          const dz = nPos[i3 + 2] - nPos[j3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistance * maxDistance) {
            lPos[lineIndex++] = nPos[i3];
            lPos[lineIndex++] = nPos[i3 + 1];
            lPos[lineIndex++] = nPos[i3 + 2];
            lPos[lineIndex++] = nPos[j3];
            lPos[lineIndex++] = nPos[j3 + 1];
            lPos[lineIndex++] = nPos[j3 + 2];
          }
        }
      }

      // Zero out remaining line buffer vertices
      while (lineIndex < maxLineSegments * 6) {
        lPos[lineIndex++] = 0;
      }
      netLineGeo.attributes.position.needsUpdate = true;

      // 9. Volumetric Dust Particles Drift
      dustParticles.rotation.y = elapsedTime * 0.02 + currentPointer.x * 0.12;
      dustParticles.rotation.x = Math.sin(elapsedTime * 0.025) * 0.05 + currentPointer.y * 0.08;

      // 10. 3D Background Typography Emergence, Float & Dissolve Animation Loop
      const dt = Math.min(0.05, 1 / 60);
      typoCycleTimer += dt;

      if (typoCycleTimer >= typoCycleDuration) {
        typoCycleTimer = 0;
        currentTypoWord = (currentTypoWord + 1) % 2;
        currentTrajectoryIndex =
          (currentTrajectoryIndex + 1 + Math.floor(Math.random() * 3)) %
          typographyTrajectories.length;
        typographyMat.map =
          currentTypoWord === 0 ? texAnonymous : texShihabPR;
        typographyMat.needsUpdate = true;
      }

      const cycleProgress = typoCycleTimer / typoCycleDuration; // 0.0 -> 1.0
      const trajectory = typographyTrajectories[currentTrajectoryIndex];

      let typoX = 0;
      let typoY = 0;
      let typoZ = -30;
      let typoRotX = 0;
      let typoRotY = 0;
      let typoRotZ = 0;
      let typoOpacity = 0;
      const baseMaxOpacity = 0.82;

      if (cycleProgress < 0.35) {
        // --- PHASE 1: Emergence from Deep 3D Space (0.0 -> 0.35) ---
        const t = cycleProgress / 0.35; // 0 -> 1
        const easeOut = 1 - Math.pow(1 - t, 3); // Cubic Ease-out

        typoX = trajectory.start.x + (trajectory.peak.x - trajectory.start.x) * easeOut;
        typoY = trajectory.start.y + (trajectory.peak.y - trajectory.start.y) * easeOut;
        typoZ = trajectory.start.z + (trajectory.peak.z - trajectory.start.z) * easeOut;

        typoRotX = trajectory.rotStart.x + (trajectory.rotPeak.x - trajectory.rotStart.x) * easeOut;
        typoRotY = trajectory.rotStart.y + (trajectory.rotPeak.y - trajectory.rotStart.y) * easeOut;
        typoRotZ = trajectory.rotStart.z + (trajectory.rotPeak.z - trajectory.rotStart.z) * easeOut;

        // Subtle digital scan shimmer on emergence
        const shimmer = 0.85 + Math.sin(elapsedTime * 20.0) * 0.15;
        typoOpacity = easeOut * baseMaxOpacity * shimmer;
      } else if (cycleProgress < 0.65) {
        // --- PHASE 2: Subtly Floating in 3D Space (0.35 -> 0.65) ---
        const t = (cycleProgress - 0.35) / 0.3; // 0 -> 1
        const floatWaveY = Math.sin(t * Math.PI * 2) * 0.28;
        const floatWaveX = Math.cos(t * Math.PI * 2) * 0.18;
        const floatTilt = Math.sin(t * Math.PI * 2) * 0.03;

        typoX = trajectory.peak.x + floatWaveX;
        typoY = trajectory.peak.y + floatWaveY;
        typoZ = trajectory.peak.z + Math.sin(t * Math.PI) * 0.5;

        typoRotX = trajectory.rotPeak.x + floatTilt;
        typoRotY = trajectory.rotPeak.y + floatTilt * 0.8;
        typoRotZ = trajectory.rotPeak.z;

        // Steady glowing presence with gentle cyber pulse
        const cyberPulse = 0.92 + Math.sin(elapsedTime * 8.0) * 0.08;
        typoOpacity = baseMaxOpacity * cyberPulse;
      } else {
        // --- PHASE 3: Dissolve, Blur & Fade into Horizon (0.65 -> 1.0) ---
        const t = (cycleProgress - 0.65) / 0.35; // 0 -> 1
        const easeIn = t * t * t; // Cubic Ease-in

        typoX = trajectory.peak.x + (trajectory.exit.x - trajectory.peak.x) * easeIn;
        typoY = trajectory.peak.y + (trajectory.exit.y - trajectory.peak.y) * easeIn;
        typoZ = trajectory.peak.z + (trajectory.exit.z - trajectory.peak.z) * easeIn;

        typoRotX = trajectory.rotPeak.x + (trajectory.rotExit.x - trajectory.rotPeak.x) * easeIn;
        typoRotY = trajectory.rotPeak.y + (trajectory.rotExit.y - trajectory.rotPeak.y) * easeIn;
        typoRotZ = trajectory.rotPeak.z + (trajectory.rotExit.z - trajectory.rotPeak.z) * easeIn;

        // Smooth dissolution
        typoOpacity = (1.0 - easeIn) * baseMaxOpacity;
      }

      // Parallax Reaction to Mouse & Mobile Touch
      typographyMesh.position.x = typoX + currentPointer.x * 0.85;
      typographyMesh.position.y = typoY + currentPointer.y * 0.65;
      typographyMesh.position.z = typoZ;

      typographyMesh.rotation.x = typoRotX + currentPointer.y * 0.05;
      typographyMesh.rotation.y = typoRotY + currentPointer.x * 0.08;
      typographyMesh.rotation.z = typoRotZ;

      // Responsive mobile scale
      const typoScale = isMobile ? 0.68 : 1.0;
      typographyMesh.scale.setScalar(typoScale);

      typographyMat.opacity = Math.max(0, Math.min(1, typoOpacity));

      renderer.render(scene, camera);
    };

    animate();

    // --- 13. Comprehensive Resource Cleanup ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      disposables.forEach((item) => {
        try {
          item.dispose();
        } catch {
          // Safe ignore
        }
      });

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      id="background-3d-wrapper"
      className="fixed inset-0 pointer-events-none"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        id="webgl-container"
        className="absolute inset-0 w-full h-full"
      />

      {/* Atmospheric Contrast Overlay to ensure all white typography & buttons remain ultra-crisp */}
      <div
        id="bg-ambient-overlay"
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/85 via-black/45 to-black/15 md:from-black/80 md:via-black/40 md:to-transparent"
        style={{ zIndex: 1 }}
      />
      <div
        id="bg-radial-vignette"
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            'radial-gradient(ellipse at center, rgba(3,7,18,0) 35%, rgba(3,7,18,0.7) 100%)',
        }}
      />
    </div>
  );
}
