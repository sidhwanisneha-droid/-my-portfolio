import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const ThreeSceneRenderer = lazy(() => import('./ThreeSceneRenderer'));

function SceneFallback() {
  return <div className="three-scene-fallback" aria-hidden="true"><span /><i /><b /></div>;
}

export default function ThreeScene({ mode = 'hero', label }) {
  const hostRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setActive(true);
      observer.disconnect();
    }, { rootMargin: '180px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className={`three-scene three-scene-${mode}`} role="img" aria-label={label || 'Animated flowing ribbons and subtle particles'}>
      <Suspense fallback={<SceneFallback />}>
        {active ? <ThreeSceneRenderer mode={mode} /> : <SceneFallback />}
      </Suspense>
    </div>
  );
}
