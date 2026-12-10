import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  if (bytes >= 1000000) return `${(bytes / 1000000).toFixed(2)} MB`;
  return `${(bytes / 1000).toFixed(1)} KB`;
}

export default function LanguageConstellation3D({
  languages = [],
  theme,
  xrayMode = false,
  selectedLang,
  onSelectLang,
}) {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [labelPositions, setLabelPositions] = useState([]);

  const nodesData = useMemo(() => {
    const base = languages.length
      ? languages
      : [
          { name: "Python", bytes: 616729, share: 38, repos: 3 },
          { name: "Kotlin", bytes: 231506, share: 15, repos: 2 },
          { name: "Dart", bytes: 189642, share: 12, repos: 2 },
          { name: "TypeScript", bytes: 168709, share: 11, repos: 2 },
          { name: "JavaScript", bytes: 91490, share: 6, repos: 2 },
          { name: "HTML", bytes: 175052, share: 11, repos: 3 },
        ];

    // Golden-spiral spherical placement so nodes never collide
    const N = base.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return base.map((item, i) => {
      const y = N > 1 ? 1 - (i / (N - 1)) * 2 : 0;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const dist = 2.05 + (i % 2) * 0.25;
      return {
        ...item,
        index: i,
        pos: [
          Math.cos(theta) * radiusAtY * dist,
          y * dist * 0.85,
          Math.sin(theta) * radiusAtY * dist,
        ],
        radius: 0.13 + Math.min(0.26, Math.sqrt(item.share / 100) * 0.34),
      };
    });
  }, [languages]);

  const propsRef = useRef({ theme, xrayMode, selectedLang, onSelectLang, nodesData });

  useEffect(() => {
    propsRef.current = { theme, xrayMode, selectedLang, onSelectLang, nodesData };
  }, [theme, xrayMode, selectedLang, onSelectLang, nodesData]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const getSize = () => ({
      w: Math.max(260, container.clientWidth),
      h: Math.max(300, container.clientHeight),
    });

    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 0.25, 6.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const point = new THREE.PointLight(theme.three.primary, 14, 24);
    point.position.set(4, 3, 5);
    scene.add(point);

    const cluster = new THREE.Group();
    scene.add(cluster);

    // Subtle reference sphere cage
    const cageGeo = new THREE.SphereGeometry(2.15, 20, 14);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.wire),
      transparent: true,
      opacity: 0.1,
    });
    const cage = new THREE.LineSegments(cageEdges, cageMat);
    cluster.add(cage);

    // Core origin beacon
    const originGeo = new THREE.OctahedronGeometry(0.24, 0);
    const originMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.three.primary),
      wireframe: true,
    });
    const originMesh = new THREE.Mesh(originGeo, originMat);
    cluster.add(originMesh);

    // Language nodes
    const meshes = [];
    const spokes = [];
    const nodeGeoCache = [];

    nodesData.forEach((node, idx) => {
      const geo = new THREE.IcosahedronGeometry(node.radius, 1);
      nodeGeoCache.push(geo);
      const colHex =
        idx === 0
          ? theme.three.primary
          : idx % 3 === 1
          ? theme.three.secondary
          : idx % 3 === 2
          ? theme.three.tertiary
          : theme.three.primary;

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colHex),
        emissive: new THREE.Color(colHex),
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.65,
        wireframe: xrayMode,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...node.pos);
      mesh.userData = { node };
      cluster.add(mesh);
      meshes.push(mesh);

      // Spoke to origin + ring link to next node
      spokes.push(0, 0, 0, ...node.pos);
      const next = nodesData[(idx + 1) % nodesData.length];
      if (next) {
        spokes.push(...node.pos, ...next.pos);
      }
    });

    const spokeGeo = new THREE.BufferGeometry();
    spokeGeo.setAttribute("position", new THREE.Float32BufferAttribute(spokes, 3));
    const spokeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(theme.three.primary),
      transparent: true,
      opacity: 0.25,
    });
    const spokeLines = new THREE.LineSegments(spokeGeo, spokeMat);
    cluster.add(spokeLines);

    // Drag to rotate + hover raycasting
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(-99, -99);
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rotVelY = 0.004;
    let rotVelX = 0;
    let hoveredName = null;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        cluster.rotation.y += dx * 0.008;
        cluster.rotation.x = Math.max(-1.1, Math.min(1.1, cluster.rotation.x + dy * 0.008));
        rotVelY = dx * 0.0008;
        rotVelX = dy * 0.0004;
      }
    };
    const onPointerLeave = () => {
      dragging = false;
      ndc.set(-99, -99);
    };
    const onClick = () => {
      if (hoveredName && propsRef.current.onSelectLang) {
        propsRef.current.onSelectLang(hoveredName);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerleave", onPointerLeave);
    dom.addEventListener("click", onClick);

    const resizeObserver = new ResizeObserver(() => {
      const s = getSize();
      camera.aspect = s.w / s.h;
      camera.updateProjectionMatrix();
      renderer.setSize(s.w, s.h);
    });
    resizeObserver.observe(container);

    const projVec = new THREE.Vector3();
    let animId = 0;
    let frame = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { theme: curTheme, xrayMode: isXray, selectedLang: activeLang } = propsRef.current;

      if (!dragging) {
        cluster.rotation.y += 0.0038 + rotVelY;
        cluster.rotation.x += rotVelX;
        rotVelY *= 0.94;
        rotVelX *= 0.92;
      }
      originMesh.rotation.y -= 0.015;
      originMesh.rotation.x += 0.01;

      // Sync colors
      point.color.set(curTheme.three.primary);
      cageMat.color.set(curTheme.three.wire);
      cageMat.opacity = isXray ? 0.28 : 0.1;
      spokeMat.color.set(curTheme.three.primary);
      spokeMat.opacity = isXray ? 0.45 : 0.24;
      originMat.color.set(curTheme.three.primary);

      // Raycast hover
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(meshes, false);
      const hitNode = hits[0]?.object?.userData?.node || null;
      const nextHoveredName = hitNode?.name || null;
      if (nextHoveredName !== hoveredName) {
        hoveredName = nextHoveredName;
        setHovered(hitNode);
        dom.style.cursor = hitNode ? "pointer" : dragging ? "grabbing" : "grab";
      }

      meshes.forEach((mesh, idx) => {
        const node = mesh.userData.node;
        const isHot = node.name === hoveredName || node.name === activeLang;
        mesh.material.wireframe = isXray;
        const colHex =
          isHot
            ? curTheme.three.primary
            : idx % 3 === 1
            ? curTheme.three.secondary
            : idx % 3 === 2
            ? curTheme.three.tertiary
            : curTheme.three.primary;
        mesh.material.color.set(colHex);
        mesh.material.emissive.set(colHex);
        mesh.material.emissiveIntensity = isHot ? 0.85 : 0.28;
        const targetScale = isHot ? 1.38 : 1.0;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
      });

      renderer.render(scene, camera);

      // Project 3D node positions to 2D overlay labels every 2 frames for crisp performance
      frame++;
      if (frame % 2 === 0) {
        const rectW = renderer.domElement.clientWidth;
        const rectH = renderer.domElement.clientHeight;
        cluster.updateMatrixWorld();
        const projected = meshes.map((mesh) => {
          mesh.getWorldPosition(projVec);
          const zDepth = projVec.z;
          projVec.project(camera);
          return {
            name: mesh.userData.node.name,
            share: mesh.userData.node.share,
            x: (projVec.x * 0.5 + 0.5) * rectW,
            y: (-projVec.y * 0.5 + 0.5) * rectH,
            front: zDepth > -0.35,
          };
        });
        setLabelPositions(projected);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerleave", onPointerLeave);
      dom.removeEventListener("click", onClick);

      nodeGeoCache.forEach((g) => g.dispose());
      meshes.forEach((m) => m.material.dispose());
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      originGeo.dispose();
      originMat.dispose();
      spokeGeo.dispose();
      spokeMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodesData]);

  return (
    <div className="relative w-full h-[380px] md:h-[440px] rounded-xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden select-none">
      {/* Corner CAD markers */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] pointer-events-none">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span>3D GITHUB CONSTELLATION // DRAG TO ORBIT</span>
      </div>
      <div className="absolute top-3 right-3 z-20 font-mono text-[10px] tracking-[0.14em] text-[var(--dim)] pointer-events-none">
        {nodesData.length} LANG NODES
      </div>

      {/* Three.js canvas mount */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Projected 3D labels */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {labelPositions.map((lbl) => {
          const isSelected = lbl.name === selectedLang || lbl.name === hovered?.name;
          return (
            <div
              key={lbl.name}
              style={{
                transform: `translate(${lbl.x}px, ${lbl.y - 18}px) translate(-50%, -100%)`,
                opacity: isSelected ? 1 : lbl.front ? 0.85 : 0.32,
              }}
              className="absolute top-0 left-0 font-mono text-[10px] tracking-wider transition-opacity duration-150 whitespace-nowrap"
            >
              <span
                className={
                  isSelected
                    ? "px-1.5 py-0.5 rounded border border-[var(--accent)] bg-[var(--bg)] text-[var(--accent)]"
                    : "text-[var(--ink)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
                }
              >
                {lbl.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom hover / active telemetry readout */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-md font-mono text-[11px] pointer-events-none">
        {hovered ? (
          <>
            <span className="text-[var(--accent)] font-medium">
              {hovered.name}
            </span>
            <span className="text-[var(--muted)]">
              {formatBytes(hovered.bytes)} · {hovered.share}% share · {hovered.repos}{" "}
              {hovered.repos === 1 ? "repo" : "repos"}
            </span>
          </>
        ) : (
          <>
            <span className="text-[var(--muted)]">
              {selectedLang ? `FILTERED: ${selectedLang}` : "HOVER OR CLICK A NODE TO INSPECT"}
            </span>
            <span className="text-[var(--dim)]">LIVE BYTE WEIGHTING</span>
          </>
        )}
      </div>
    </div>
  );
}
