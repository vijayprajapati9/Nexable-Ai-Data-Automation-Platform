import { useEffect } from "react";

/**
 * Fixed, full-viewport animated gradient mesh background.
 * Pure CSS animations + subtle mouse parallax via CSS variables.
 */
export default function GradientMesh() {
  useEffect(() => {
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      tx = x; 
      ty = y;
    };
    
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      document.documentElement.style.setProperty("--mx", cx.toFixed(3));
      document.documentElement.style.setProperty("--my", cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      {/* animated blobs */}
      <div className="mesh-blob mesh-blob-1" />
      <div className="mesh-blob mesh-blob-2" />
      <div className="mesh-blob mesh-blob-3" />
      <div className="mesh-blob mesh-blob-4" />
      {/* grid */}
      <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(241,246,244,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(241,246,244,0.7)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      {/* fine dot grid */}
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,200,1,0.6)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />
      {/* aurora sweep */}
      <div className="absolute inset-x-0 top-0 h-[60vh] opacity-60 [background:linear-gradient(120deg,transparent_0%,rgba(255,200,1,0.10)_30%,rgba(255,153,50,0.08)_50%,transparent_75%)] [background-size:200%_100%] animate-gradient" />
      {/* film grain */}
      <div className="absolute inset-0 noise opacity-[0.06] mix-blend-overlay" />
      {/* vignette */}
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}
