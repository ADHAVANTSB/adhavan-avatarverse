export const MOBILE_BREAKPOINT = 1024;

export const isMobileViewport = () => window.innerWidth <= MOBILE_BREAKPOINT;

export const isLowPowerDevice = () =>
  window.innerWidth <= 768 ||
  (navigator.hardwareConcurrency ?? 8) <= 4;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasWebGLSupport = () => {
  try {
    const canvas = document.createElement("canvas");
    const context = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(window.WebGLRenderingContext && context);
  } catch {
    return false;
  }
};
