import { useEffect, useState } from 'react';

export default function Intro() {
  const [visible, setVisible] = useState(() => {
    try {
      if (sessionStorage.getItem('introPlayed') === '1') return false;
    } catch (e) {}
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    try { sessionStorage.setItem('introPlayed', '1'); } catch (e) {}
    document.documentElement.style.overflow = 'hidden';
    const unlock = window.setTimeout(() => {
      document.documentElement.style.overflow = '';
    }, 1500);
    const hide = window.setTimeout(() => setVisible(false), 2700);
    return () => {
      window.clearTimeout(unlock);
      window.clearTimeout(hide);
      document.documentElement.style.overflow = '';
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="intro" id="intro" aria-hidden="true">
      <img src="assets/images/logo-wide.png" alt="SMS logo" className="intro-logo" />
      <div className="intro-name">Syed Muhammad Saim</div>
      <span className="intro-line"></span>
    </div>
  );
}
