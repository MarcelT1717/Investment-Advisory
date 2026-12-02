import { useEffect } from 'react';

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
// Smoothstep — eases in and out of the color change so neither end of the
// fade starts or stops abruptly.
const smooth = (t) => t * t * (3 - 2 * t);

// Scroll-driven background fade between two adjacent sections. As the
// boundary between `upperRef` and `lowerRef` travels up the viewport (from
// START to END, as fractions of viewport height), the background color
// shifts from `from` to `to` — on both sections at once, so there's never a
// visible edge between them. Progress is also exposed as the CSS variable
// --seam-p (0 → 1) on both sections, which App.css uses to dim the outgoing
// section's content and bring the incoming one up to full strength.
//
// `paintLower: false` leaves the lower section's own background alone — for
// a lower section with a photo background, which handles the join itself.
const START = 0.9;
const END = 0.35;

export function useScrollColorFade(upperRef, lowerRef, { from, to, paintLower = true }) {
  useEffect(() => {
    const upper = upperRef.current;
    const lower = lowerRef.current;
    if (!upper || !lower) return undefined;

    let frame = null;
    const update = () => {
      frame = null;
      const vh = window.innerHeight;
      const boundary = lower.getBoundingClientRect().top;
      const p = smooth(clamp01((START * vh - boundary) / ((START - END) * vh)));
      const [r, g, b] = mix(from, to, p);
      const color = `rgb(${r}, ${g}, ${b})`;

      upper.style.background = color;
      upper.style.setProperty('--seam-p', p);
      lower.style.setProperty('--seam-p', p);
      if (paintLower) lower.style.background = color;
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
    // from/to are literal arrays at the call site; their values never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [upperRef, lowerRef, paintLower]);
}
