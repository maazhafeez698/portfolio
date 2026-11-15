import { useCallback, useEffect, useRef, type RefObject } from "react";

const MAX_TILT = 14;
const CALM_TILT = 8;
const EASING = 0.12;
const CALM_EASING = 0.3;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function useCertificateTilt(card: RefObject<HTMLElement | null>, dialog: RefObject<HTMLDialogElement | null>) {
  const nudgeRef = useRef<(dx: number, dy: number) => void>(() => {});

  useEffect(() => {
    const dlg = dialog.current;
    if (!dlg) return;

    let raf = 0;
    let calm = false;
    const target = { x: 0.5, y: 0.5 };
    const pose = { x: 0.5, y: 0.5 };

    const paint = () => {
      const el = card.current;
      if (!el) return;
      const dx = pose.x - 0.5;
      const dy = pose.y - 0.5;
      const limit = calm ? CALM_TILT : MAX_TILT;
      el.style.setProperty("--rx", `${(-dy * 2 * limit).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(dx * 2 * limit).toFixed(2)}deg`);
    };

    const frame = () => {
      raf = 0;
      if (!dlg.open) return;
      const ease = calm ? CALM_EASING : EASING;
      pose.x += (target.x - pose.x) * ease;
      pose.y += (target.y - pose.y) * ease;
      paint();
      const settled = Math.abs(target.x - pose.x) < 0.0005 && Math.abs(target.y - pose.y) < 0.0005;
      if (!settled) raf = requestAnimationFrame(frame);
    };

    // Any interaction restarts the loop, so it can never stay stopped while the dialog is open.
    const wake = () => {
      if (!raf && dlg.open) raf = requestAnimationFrame(frame);
    };

    const aim = (x: number, y: number) => {
      target.x = clamp(x);
      target.y = clamp(y);
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (!dlg.open) return;
      const el = card.current;
      if (!el) return;
      // The box centre is unaffected by the tilt, so the mapping stays stable while the card rotates.
      const r = el.getBoundingClientRect();
      aim(0.5 + (e.clientX - (r.left + r.width / 2)) / el.offsetWidth, 0.5 + (e.clientY - (r.top + r.height / 2)) / el.offsetHeight);
    };

    const onLeaveCard = () => aim(0.5, 0.5);

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!dlg.open) return;
      calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.x = target.y = pose.x = pose.y = 0.5;
      paint();
    };

    const el = card.current;
    if (!el) return;
    const observer = new MutationObserver(sync);
    observer.observe(dlg, { attributes: true, attributeFilter: ["open"] });
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeaveCard);
    nudgeRef.current = (dx, dy) => aim(target.x + dx, target.y + dy);
    if (dlg.open) sync();

    return () => {
      observer.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeaveCard);
      cancelAnimationFrame(raf);
    };
  }, [card, dialog]);

  return useCallback((dx: number, dy: number) => nudgeRef.current(dx, dy), []);
}