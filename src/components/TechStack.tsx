import { lazy, Suspense, useState } from "react";
import { useViewportPresence } from "../hooks/useViewportPresence";
import { stackIcons } from "../content/stack";
import { hasWebGLSupport } from "../lib/device";

const TechStackCanvas = lazy(() => import("./TechStackCanvas"));

const StackGrid = ({ loading = false }: { loading?: boolean }) => (
  <div
    className={`techstack-fallback ${
      loading ? "techstack-fallback--loading" : ""
    }`}
    aria-hidden={loading || undefined}
  >
    {stackIcons.map(({ label, src }) => (
      <img
        key={src}
        src={src}
        alt={loading ? "" : label}
        width={88}
        height={88}
        decoding="async"
        loading="lazy"
      />
    ))}
  </div>
);

const TechStack = () => {
  const { ref, near, visible } = useViewportPresence<HTMLElement>("1200px");
  const [webglOk] = useState(hasWebGLSupport);

  return (
    <section
      className="techstack"
      id="techstack"
      ref={ref}
      aria-labelledby="techstack-title"
    >
      <h2 id="techstack-title">My Techstack</h2>
      {!webglOk ? (
        <StackGrid />
      ) : near ? (
        <Suspense
          fallback={
            <>
              <StackGrid loading />
              <span className="sr-only" role="status" aria-live="polite">
                Loading interactive technology stack
              </span>
            </>
          }
        >
          <TechStackCanvas active={visible} />
        </Suspense>
      ) : (
        <StackGrid loading />
      )}
    </section>
  );
};

export default TechStack;
