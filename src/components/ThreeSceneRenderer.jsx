import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ribbonVertex = `
  uniform float uTime;
  uniform float uPhase;
  uniform float uVertical;
  varying vec2 vUv;
  varying float vGlow;
  void main() {
    vUv = uv;
    vec3 p = position;
    float axis = mix(p.x, p.y, uVertical);
    float wave = axis * 1.75 + uTime * 0.42 + uPhase;
    float sway = sin(wave) * 0.25 + sin(wave * 0.53) * 0.08;
    if (uVertical > 0.5) p.x += sway;
    else p.y += sway;
    p.z += cos(wave * 0.78) * 0.15;
    vGlow = 0.5 + 0.5 * sin(wave + uv.y * 3.2);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const ribbonFragment = `
  uniform float uPhase;
  uniform float uVertical;
  varying vec2 vUv;
  varying float vGlow;
  void main() {
    vec3 lavender = vec3(0.58, 0.43, 0.71);
    vec3 rose = vec3(0.79, 0.53, 0.63);
    vec3 ivory = vec3(0.94, 0.79, 0.83);
    float pathCoord = mix(vUv.x, vUv.y, uVertical);
    float acrossCoord = mix(vUv.y, vUv.x, uVertical);
    float blend = smoothstep(0.05, 0.95, pathCoord + sin(uPhase) * 0.12);
    vec3 color = mix(lavender, rose, blend);
    color = mix(color, ivory, smoothstep(0.78, 1.0, vGlow) * 0.42);
    float edge = smoothstep(0.0, 0.13, acrossCoord) * smoothstep(1.0, 0.87, acrossCoord);
    gl_FragColor = vec4(color, edge * 0.72);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export default function ThreeSceneRenderer({ mode = 'hero' }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    let frame = 0;
    let alive = true;
    let visible = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.matchMedia('(max-width: 700px)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(mode === 'skills' ? 37 : 34, 1, 0.1, 60);
    camera.position.set(0, 0, mode === 'skills' ? 7 : 6.5);
    const rig = new THREE.Group();
    scene.add(rig);

    const geometries = [];
    const materials = [];
    const geometry = (value) => (geometries.push(value), value);
    const material = (value) => (materials.push(value), value);

    scene.add(new THREE.HemisphereLight(0xf7f1ff, 0x302636, 1.8));
    const keyLight = new THREE.DirectionalLight(0xffe5dc, 2.2);
    keyLight.position.set(3, 4, 6);
    scene.add(keyLight);

    const ribbons = [];
    const ribbonCount = mode === 'skills' ? 5 : 4;
    for (let index = 0; index < ribbonCount; index += 1) {
      const plane = geometry(new THREE.PlaneGeometry(mode === 'skills' ? 5.5 : 0.24, mode === 'skills' ? 1.4 : 4.0, 48, 48));
      const phase = index * 1.47;
      const ribbonMaterial = material(new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uPhase: { value: phase }, uVertical: { value: mode === 'skills' ? 0 : 1 } },
        vertexShader: ribbonVertex,
        fragmentShader: ribbonFragment,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      }));
      const ribbon = new THREE.Mesh(plane, ribbonMaterial);
      ribbon.rotation.set((index - ribbonCount / 2) * 0.025, (index - ribbonCount / 2) * 0.055, mode === 'skills' ? (index - ribbonCount / 2) * 0.29 : (index - (ribbonCount - 1) / 2) * 0.06);
      ribbon.position.set(mode === 'skills' ? 0 : (index - (ribbonCount - 1) / 2) * 0.36, mode === 'skills' ? (index - (ribbonCount - 1) / 2) * 0.12 : 0, (ribbonCount - index) * -0.08);
      rig.add(ribbon);
      ribbons.push(ribbon);
    }

    const particleCount = isSmall ? 70 : mode === 'skills' ? 230 : 145;
    const particles = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      particles[index * 3] = (Math.random() - 0.5) * 6.8;
      particles[index * 3 + 1] = (Math.random() - 0.5) * 5.0;
      particles[index * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }
    const pointGeometry = geometry(new THREE.BufferGeometry());
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(particles, 3));
    const points = new THREE.Points(pointGeometry, material(new THREE.PointsMaterial({ color: 0xc3abc9, size: isSmall ? 1.35 : 1.7, transparent: true, opacity: 0.44, sizeAttenuation: false })));
    rig.add(points);

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isSmall, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.2 : 1.6));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      host.appendChild(renderer.domElement);
    } catch {
      host.dataset.sceneFallback = 'true';
      return undefined;
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const resize = () => {
      if (!renderer || !host.clientWidth || !host.clientHeight) return;
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const onPointer = (event) => {
      const rect = host.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => { pointer.targetX = 0; pointer.targetY = 0; };
    const onScroll = () => {
      const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      rig.userData.scroll = window.scrollY / range;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduceMotion && !document.hidden && !frame) frame = window.requestAnimationFrame(animate);
      else if ((!visible || reduceMotion || document.hidden) && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(host);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    host.addEventListener('pointermove', onPointer, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    resize();
    onScroll();

    let elapsed = 0;
    const animate = () => {
      frame = 0;
      if (!alive || !renderer) return;
      if (!visible || document.hidden || reduceMotion) return;
      elapsed += 0.008;
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      const scroll = rig.userData.scroll || 0;
      rig.rotation.y += (pointer.x * 0.07 + scroll * 0.18 - rig.rotation.y) * 0.006;
      rig.rotation.x += (pointer.y * 0.045 - rig.rotation.x) * 0.012;
      ribbons.forEach((ribbon, index) => {
        ribbon.material.uniforms.uTime.value = reduceMotion ? 0 : elapsed + index * 0.4;
        ribbon.rotation.z += reduceMotion ? 0 : Math.sin(elapsed * 0.35 + index) * 0.00045;
      });
      points.rotation.y = reduceMotion ? 0 : Math.sin(elapsed * 0.15) * 0.07;
      points.position.y = reduceMotion ? 0 : Math.sin(elapsed * 0.4) * 0.05;
      camera.position.x += (pointer.x * 0.16 - camera.position.x) * 0.01;
      camera.position.y += (-pointer.y * 0.12 - camera.position.y) * 0.01;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    const onVisibilityChange = () => {
      if (document.hidden && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (!document.hidden && visible && !reduceMotion && !frame) {
        frame = window.requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      alive = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener('pointermove', onPointer);
      host.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [mode]);

  return (
    <div ref={hostRef} className="three-scene-renderer">
      <div className="three-scene-fallback" aria-hidden="true"><span /><i /><b /></div>
    </div>
  );
}
