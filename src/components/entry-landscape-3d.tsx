"use client";

import { useEffect, useRef } from "react";

const IMAGE_ASPECT = 1672 / 941;
const PLANE_HEIGHT = 2;
const PLANE_WIDTH = PLANE_HEIGHT * IMAGE_ASPECT;

export function EntryLandscape3D() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    let disposed = false;
    let cleanup = () => {};

    void import("three").then((THREE) => {
      if (disposed || !container) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true });
      } catch {
        container.dataset.failed = "true";
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0xf2f3ed, 1);
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(22.62, 1, .1, 20);
      camera.position.set(0, 0, 5);
      const world = new THREE.Group();
      scene.add(world);

      const loader = new THREE.TextureLoader();
      const texture = loader.load("/images/entry-care-landscape.png", () => {
        if (!disposed) container.classList.add("ready");
      });
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const geometry = new THREE.PlaneGeometry(PLANE_WIDTH, PLANE_HEIGHT, 32, 18);
      const baseMaterial = new THREE.MeshBasicMaterial({ map: texture });
      const base = new THREE.Mesh(geometry, baseMaterial);
      world.add(base);

      const makeDepthMaterial = (mode: number, opacity: number) => new THREE.ShaderMaterial({
        uniforms: { uMap: { value: texture }, uMode: { value: mode }, uOpacity: { value: opacity } },
        vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uMode;
          uniform float uOpacity;
          varying vec2 vUv;
          void main(){
            vec4 color=texture2D(uMap,vUv);
            float mask=0.0;
            if(uMode<1.5){mask=1.0-smoothstep(0.27,0.54,vUv.y);}
            else if(uMode<2.5){mask=smoothstep(0.28,0.45,vUv.y)*(1.0-smoothstep(0.74,0.91,vUv.y))*smoothstep(0.16,0.43,vUv.x);}
            else {vec2 delta=(vUv-vec2(0.80,0.70))*vec2(2.7,5.5);mask=1.0-smoothstep(0.38,0.68,length(delta));}
            gl_FragColor=vec4(color.rgb,color.a*mask*uOpacity);
          }`,
        transparent: true,
        depthWrite: false,
      });

      const middle = new THREE.Mesh(geometry, makeDepthMaterial(2, .92));
      middle.position.z = .055;
      middle.renderOrder = 1;
      world.add(middle);
      const pavilion = new THREE.Mesh(geometry, makeDepthMaterial(3, .96));
      pavilion.position.z = .105;
      pavilion.renderOrder = 2;
      world.add(pavilion);
      const foreground = new THREE.Mesh(geometry, makeDepthMaterial(1, .98));
      foreground.position.z = .15;
      foreground.renderOrder = 3;
      world.add(foreground);

      const point = (x: number, y: number, z = .18) => new THREE.Vector3((x - .5) * PLANE_WIDTH, (y - .5) * PLANE_HEIGHT, z);
      const routeSpecs = [
        { color: 0x75d6c0, points: [[.02,.22],[.24,.27],[.43,.34],[.62,.47],[.73,.58],[.86,.72]] },
        { color: 0xa9c7ff, points: [[.02,.14],[.26,.23],[.46,.32],[.63,.46],[.75,.59],[.86,.72]] },
        { color: 0xdcc7ff, points: [[.04,.06],[.27,.15],[.48,.29],[.64,.45],[.76,.60],[.86,.72]] },
      ];
      const routes = routeSpecs.map((spec, index) => {
        const curve = new THREE.CatmullRomCurve3(spec.points.map(([x,y]) => point(x, y, .19 + index * .005)));
        const routeGeometry = new THREE.TubeGeometry(curve, 120, .0065, 8, false);
        const routeMaterial = new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: .78 });
        const route = new THREE.Mesh(routeGeometry, routeMaterial);
        route.renderOrder = 4;
        routeGeometry.setDrawRange(0, 0);
        world.add(route);
        return route;
      });

      let pointerX = 0;
      let pointerY = 0;
      let smoothX = 0;
      let smoothY = 0;
      let frame = 0;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const entry = container.closest<HTMLElement>(".entry-gate");

      const onPointerMove = (event: PointerEvent) => {
        const bounds = container.getBoundingClientRect();
        pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
        pointerY = -((event.clientY - bounds.top) / bounds.height - .5) * 2;
      };
      const onPointerLeave = () => { pointerX = 0; pointerY = 0; };
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      const resize = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        const coverScale = Math.max(1, camera.aspect / IMAGE_ASPECT);
        world.scale.setScalar(coverScale);
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
      resize();

      const render = (time: number) => {
        const total = entry ? Math.max(1, entry.offsetHeight - window.innerHeight) : 1;
        const progress = entry ? THREE.MathUtils.clamp(-entry.getBoundingClientRect().top / total, 0, 1) : 0;
        smoothX += (pointerX - smoothX) * .045;
        smoothY += (pointerY - smoothY) * .045;
        const drift = reducedMotion ? 0 : Math.sin(time * .00018) * .012;
        camera.position.x = smoothX * .075 + progress * .085 + drift;
        camera.position.y = smoothY * .045 + progress * .045;
        camera.position.z = 5 - progress * .24;
        camera.lookAt(progress * .055, progress * .018, 0);
        middle.position.x = smoothX * -.016;
        middle.position.y = smoothY * -.009;
        pavilion.position.x = smoothX * -.028 - progress * .015;
        pavilion.position.y = smoothY * -.014 + progress * .012;
        foreground.position.x = smoothX * -.055;
        foreground.position.y = smoothY * -.03 - progress * .025;
        const reveal = THREE.MathUtils.clamp((progress - .12) / .58, 0, 1);
        routes.forEach((route, index) => {
          const count = route.geometry.index?.count ?? 0;
          const staggered = THREE.MathUtils.clamp(reveal * 1.18 - index * .08, 0, 1);
          route.geometry.setDrawRange(0, Math.floor(count * staggered));
        });
        container.dataset.progress = progress.toFixed(3);
        container.dataset.camera = `${camera.position.x.toFixed(3)},${camera.position.y.toFixed(3)},${camera.position.z.toFixed(3)}`;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };
      frame = requestAnimationFrame(render);

      cleanup = () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        routes.forEach((route) => { route.geometry.dispose(); (route.material as InstanceType<typeof THREE.MeshBasicMaterial>).dispose(); });
        geometry.dispose();
        baseMaterial.dispose();
        [middle, pavilion, foreground].forEach((mesh) => (mesh.material as InstanceType<typeof THREE.ShaderMaterial>).dispose());
        texture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={mount} className="entry-webgl" aria-hidden="true"/>;
}
