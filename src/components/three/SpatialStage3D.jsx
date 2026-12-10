import { useEffect, useRef } from "react";
import * as THREE from "three";

const ARCHETYPE_CONFIG = {
  neuralCore: { knotScale: 1.0, shellScale: 1.0, ringTilt: 0.45, spinBoost: 1.0, spread: 1.0 },
  opticalFrustum: { knotScale: 0.72, shellScale: 1.18, ringTilt: 1.12, spinBoost: 1.35, spread: 1.25 },
  knowledgeLattice: { knotScale: 0.85, shellScale: 1.26, ringTilt: 0.72, spinBoost: 0.85, spread: 1.38 },
  kernelRing: { knotScale: 1.15, shellScale: 0.92, ringTilt: 1.45, spinBoost: 1.6, spread: 0.9 },
  orbitalRibbon: { knotScale: 1.08, shellScale: 1.05, ringTilt: 0.25, spinBoost: 1.15, spread: 1.15 },
  mobilePrism: { knotScale: 0.78, shellScale: 1.12, ringTilt: 0.95, spinBoost: 1.05, spread: 1.0 },
  careMesh: { knotScale: 0.94, shellScale: 1.08, ringTilt: 0.6, spinBoost: 0.92, spread: 1.1 },
  terrainGrid: { knotScale: 0.65, shellScale: 1.3, ringTilt: 1.5, spinBoost: 0.75, spread: 1.45 },
};

export default function SpatialStage3D({
  theme,
  xrayMode = false,
  activeArchetype = "neuralCore",
  onTelemetry,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    theme,
    xrayMode,
    activeArchetype,
    onTelemetry,
  });

  useEffect(() => {
    stateRef.current = { theme, xrayMode, activeArchetype, onTelemetry };
  }, [theme, xrayMode, activeArchetype, onTelemetry]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(theme.three.bg, 0.055);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 8.8);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, theme.isLight ? 0.95 : 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(theme.three.primary, 16, 32, 1.4);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(theme.three.secondary, 10, 28, 1.4);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    // Root spatial sculpture group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Sculpted inner polyhedral torus knot (reacts to theme & xray)
    const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.26, 132, 18, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme.three.primary),
      emissive: new THREE.Color(theme.three.primary),
      emissiveIntensity: 0.16,
      roughness: 0.34,
      metalness: 0.72,
      wireframe: xrayMode,
      transparent: true,
      opacity: xrayMode ? 0.55 : 0.26,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // 2. Outer geodesic wireframe shell
    const icoGeo = new THREE.IcosahedronGeometry(2.35, 2);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.wire),
      transparent: true,
      opacity: 0.15,
    });
    const geodesicShell = new THREE.LineSegments(icoEdges, icoMat);
    coreGroup.add(geodesicShell);

    // 3. Inner crystalline dual octahedron
    const octGeo = new THREE.OctahedronGeometry(1.62, 1);
    const octEdges = new THREE.EdgesGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.secondary),
      transparent: true,
      opacity: 0.24,
    });
    const innerCrystal = new THREE.LineSegments(octEdges, octMat);
    coreGroup.add(innerCrystal);

    // 4. Precision CAD orbital rings (architectural acoustic / optical rings)
    const ringsGroup = new THREE.Group();
    const ringGeo1 = new THREE.TorusGeometry(3.15, 0.008, 8, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.three.primary),
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ringsGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.85, 0.006, 8, 140);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.three.tertiary),
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.22;
    ringsGroup.add(ring2);

    // Cardinal tick markers on outer ring
    const tickPositions = [];
    const tickCount = 48;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0 ? 0.22 : 0.08;
      const r0 = 3.15 - major * 0.5;
      const r1 = 3.15 + major * 0.5;
      tickPositions.push(
        Math.cos(a) * r0,
        Math.sin(a) * r0,
        0,
        Math.cos(a) * r1,
        Math.sin(a) * r1,
        0
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.primary),
      transparent: true,
      opacity: 0.38,
    });
    const ringTicks = new THREE.LineSegments(tickGeo, tickMat);
    ringTicks.rotation.copy(ring1.rotation);
    ringsGroup.add(ringTicks);
    coreGroup.add(ringsGroup);

    // 5. Neural synapse node cloud + dynamic connections
    const NODE_COUNT = 260;
    const basePositions = new Float32Array(NODE_COUNT * 3);
    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodePhases = new Float32Array(NODE_COUNT);

    for (let i = 0; i < NODE_COUNT; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.6 + Math.pow(Math.random(), 0.7) * 5.2;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.78;
      const z = r * Math.cos(phi) - 0.8;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;
      nodePhases[i] = Math.random() * Math.PI * 2;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: new THREE.Color(theme.three.particle),
      size: 0.048,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(pointsGeo, pointsMat);
    scene.add(starField);

    // Connect nearest neighbors among first 85 nodes for lightweight neural filaments
    const synapseVerts = [];
    const SUB_NODES = 80;
    for (let i = 0; i < SUB_NODES; i++) {
      for (let j = i + 1; j < SUB_NODES; j++) {
        const dx = basePositions[i * 3] - basePositions[j * 3];
        const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
        const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 2.25) {
          synapseVerts.push(
            basePositions[i * 3],
            basePositions[i * 3 + 1],
            basePositions[i * 3 + 2],
            basePositions[j * 3],
            basePositions[j * 3 + 1],
            basePositions[j * 3 + 2]
          );
        }
      }
    }
    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute("position", new THREE.Float32BufferAttribute(synapseVerts, 3));
    const synapseMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.secondary),
      transparent: true,
      opacity: 0.14,
    });
    const synapseLines = new THREE.LineSegments(synapseGeo, synapseMat);
    scene.add(synapseLines);

    // 6. Architectural Blueprint Floor Grid (amplified in X-Ray mode)
    const gridHelper = new THREE.GridHelper(34, 34, theme.three.primary, theme.three.wire);
    gridHelper.position.y = -4.2;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.07;
    scene.add(gridHelper);

    // X-Ray Axes + Bounding Box helper
    const axesHelper = new THREE.AxesHelper(3.4);
    axesHelper.visible = xrayMode;
    coreGroup.add(axesHelper);

    // Interaction state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let smoothScroll = 0;

    const handlePointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    // Target colors for smooth lerping across theme changes
    const targetPrimary = new THREE.Color(theme.three.primary);
    const targetSecondary = new THREE.Color(theme.three.secondary);
    const targetTertiary = new THREE.Color(theme.three.tertiary);
    const targetWire = new THREE.Color(theme.three.wire);
    const targetBg = new THREE.Color(theme.three.bg);

    let animId = 0;
    const clock = new THREE.Clock();
    let frameCount = 0;
    let lastFpsSample = performance.now();
    let measuredFps = 60;

    const totalVertices =
      knotGeo.attributes.position.count +
      icoGeo.attributes.position.count +
      octGeo.attributes.position.count +
      NODE_COUNT;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const { theme: curTheme, xrayMode: isXray, activeArchetype: archetype, onTelemetry: emitTelemetry } =
        stateRef.current;

      const arch = ARCHETYPE_CONFIG[archetype] || ARCHETYPE_CONFIG.neuralCore;

      // Smoothly lerp theme colors
      targetPrimary.set(curTheme.three.primary);
      targetSecondary.set(curTheme.three.secondary);
      targetTertiary.set(curTheme.three.tertiary);
      targetWire.set(curTheme.three.wire);
      targetBg.set(curTheme.three.bg);

      const lerpAlpha = Math.min(1, dt * 5);
      fog.color.lerp(targetBg, lerpAlpha);
      keyLight.color.lerp(targetPrimary, lerpAlpha);
      rimLight.color.lerp(targetSecondary, lerpAlpha);
      knotMat.color.lerp(targetPrimary, lerpAlpha);
      knotMat.emissive.lerp(targetPrimary, lerpAlpha);
      icoMat.color.lerp(targetWire, lerpAlpha);
      octMat.color.lerp(targetSecondary, lerpAlpha);
      ringMat1.color.lerp(targetPrimary, lerpAlpha);
      ringMat2.color.lerp(targetTertiary, lerpAlpha);
      tickMat.color.lerp(targetPrimary, lerpAlpha);
      pointsMat.color.lerp(targetPrimary, lerpAlpha);
      synapseMat.color.lerp(targetSecondary, lerpAlpha);

      // X-Ray wireframe mode reactivity (balanced opacity on light Paper theme)
      knotMat.wireframe = isXray;
      const targetKnotOpacity = isXray
        ? curTheme.isLight
          ? 0.28
          : 0.62
        : curTheme.isLight
        ? 0.16
        : 0.25;
      const targetIcoOpacity = isXray
        ? curTheme.isLight
          ? 0.24
          : 0.44
        : curTheme.isLight
        ? 0.16
        : 0.15;
      knotMat.opacity += (targetKnotOpacity - knotMat.opacity) * lerpAlpha;
      icoMat.opacity += (targetIcoOpacity - icoMat.opacity) * lerpAlpha;
      octMat.opacity += ((isXray ? (curTheme.isLight ? 0.3 : 0.55) : 0.24) - octMat.opacity) * lerpAlpha;
      synapseMat.opacity += ((isXray ? 0.34 : 0.12) - synapseMat.opacity) * lerpAlpha;
      gridHelper.material.opacity += ((isXray ? 0.26 : 0.065) - gridHelper.material.opacity) * lerpAlpha;
      axesHelper.visible = isXray;
      ambientLight.intensity = curTheme.isLight ? 1.15 : 0.45;

      // Smooth pointer & scroll choreography
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
      smoothScroll += (scrollProgress - smoothScroll) * Math.min(1, dt * 5);

      const speed = prefersReduced ? 0.15 : arch.spinBoost;

      // Scroll-choreographed spatial framing:
      // Hero (0.0) -> right-center; About (0.25) -> left; Projects (0.55) -> deep center-right;
      // Stack (0.75) -> elevated wide; Contact (1.0) -> centered horizon
      const waveX = Math.sin(smoothScroll * Math.PI * 2.2) * 2.15 + (1 - smoothScroll) * 1.1;
      const waveY = Math.cos(smoothScroll * Math.PI * 1.6) * 0.55 - smoothScroll * 0.4;
      const waveZ = -Math.sin(smoothScroll * Math.PI) * 1.4;

      coreGroup.position.x += (waveX - coreGroup.position.x) * Math.min(1, dt * 3.5);
      coreGroup.position.y += (waveY - coreGroup.position.y) * Math.min(1, dt * 3.5);
      coreGroup.position.z += (waveZ - coreGroup.position.z) * Math.min(1, dt * 3.5);

      // Morph scale per project archetype
      knotMesh.scale.lerp(
        new THREE.Vector3(arch.knotScale, arch.knotScale, arch.knotScale),
        Math.min(1, dt * 3)
      );
      geodesicShell.scale.lerp(
        new THREE.Vector3(arch.shellScale, arch.shellScale, arch.shellScale),
        Math.min(1, dt * 3)
      );

      // Continuous sculptural rotation + scroll torque
      knotMesh.rotation.x = elapsed * 0.18 * speed + smoothScroll * Math.PI * 1.8;
      knotMesh.rotation.y = elapsed * 0.24 * speed + pointer.x * 0.45;

      geodesicShell.rotation.y = -elapsed * 0.08 * speed + smoothScroll * 2.4;
      geodesicShell.rotation.z = elapsed * 0.05 * speed + pointer.y * 0.25;

      innerCrystal.rotation.x = -elapsed * 0.14 * speed;
      innerCrystal.rotation.y = elapsed * 0.19 * speed;

      ringsGroup.rotation.z = elapsed * 0.06 * speed + smoothScroll * 1.6;
      ringsGroup.rotation.x += (arch.ringTilt * 0.45 + pointer.y * 0.22 - ringsGroup.rotation.x) * Math.min(1, dt * 3);
      ringsGroup.rotation.y += (pointer.x * 0.28 - ringsGroup.rotation.y) * Math.min(1, dt * 3);

      // Gentle neural particle field drift
      starField.rotation.y = elapsed * 0.025 + smoothScroll * 0.9 + pointer.x * 0.08;
      starField.rotation.x = pointer.y * 0.06;
      synapseLines.rotation.copy(starField.rotation);

      // Camera parallax + subtle dolly
      camera.position.x += (pointer.x * 0.55 - camera.position.x) * Math.min(1, dt * 3);
      camera.position.y += (0.2 + pointer.y * 0.35 - smoothScroll * 0.65 - camera.position.y) * Math.min(1, dt * 3);
      camera.position.z += (8.8 - Math.sin(smoothScroll * Math.PI) * 0.9 - camera.position.z) * Math.min(1, dt * 3);
      camera.lookAt(coreGroup.position.x * 0.2, coreGroup.position.y * 0.2, 0);

      // Horizon grid scroll parallax
      gridHelper.position.z = (smoothScroll * 6) % 2;

      renderer.render(scene, camera);

      // Telemetry sampling every ~450ms
      frameCount++;
      const now = performance.now();
      if (now - lastFpsSample >= 450) {
        measuredFps = Math.round((frameCount * 1000) / (now - lastFpsSample));
        frameCount = 0;
        lastFpsSample = now;
        if (emitTelemetry) {
          emitTelemetry({
            fps: Math.min(144, Math.max(1, measuredFps)),
            vertices: totalVertices,
            drawCalls: renderer.info.render.calls,
            scrollPct: Math.round(smoothScroll * 100),
            cam: {
              x: camera.position.x.toFixed(2),
              y: camera.position.y.toFixed(2),
              z: camera.position.z.toFixed(2),
            },
          });
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      knotGeo.dispose();
      knotMat.dispose();
      icoGeo.dispose();
      icoEdges.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octEdges.dispose();
      octMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      synapseGeo.dispose();
      synapseMat.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      axesHelper.dispose();
      renderer.dispose();

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
