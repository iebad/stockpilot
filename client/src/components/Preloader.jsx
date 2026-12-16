
import { useState, useEffect } from "react";

export function Preloader({ onComplete, children }) {
  const [percentage, setPercentage] = useState(0);
  const [isClipping, setIsClipping] = useState(false);
  const [showContent, setShowContent] = useState(false);


  useEffect(() => {
  document.body.style.overflow = showContent ? 'auto' : 'hidden';
      
  window.scrollTo(0, 0);
      
  return () => {
    document.body.style.overflow = 'auto';
  };
}, [showContent]);

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    let animationFrame;
    let clipTimeout;
    let contentTimeout;

    const animatePercentage = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentPercentage = Math.round(progress * 100);

      setPercentage(currentPercentage);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animatePercentage);
      } else {
        clipTimeout = setTimeout(() => {
          setIsClipping(true);

          contentTimeout = setTimeout(() => {
            setShowContent(true);
            onComplete?.();
          });
        });
      }
    };

    animationFrame = requestAnimationFrame(animatePercentage);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(clipTimeout);
      clearTimeout(contentTimeout);
    };
  }, [onComplete]);

  return (
    <>
      {/* Loading Overlay */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
          clipPath: isClipping
            ? "inset(0 0 100% 0)"
            : "inset(0 0 0% 0)",
          pointerEvents: isClipping ? "none" : "auto",
          transition: "clip-path 0.6s ease-in-out",
        }}
        className="dark:bg-[#050505] dark:text-[#f1f1f1] bg-[#f1f1f1] text-[#050505]"
      >
        {/* Percentage Counter */}
        <div
          style={{
            position: "absolute",
            right: "clamp(1rem, 2vw, 3rem)",
            bottom: "clamp(1rem, 2vw, 3rem)",
            fontSize: "clamp(3rem, 8vw, 12rem)",
          }}
        >
          {percentage}%
        </div>
      </div>

      {/* Page Content */}
      <div
        style={{
          transform: showContent ? "translateY(0vh)" : "translateY(100vh)",
          transition: "0.6s ease-in-out"
        }}
        className="transition-all"
      >
        {children}
      </div>
    </>
  );
}

export default Preloader;