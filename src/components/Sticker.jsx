import React, { useRef } from "react";

// A chip that can be grabbed and thrown around like a real sticker.
export default function Sticker({ children, bg }) {
  const ref = useRef(null);
  const pos = useRef({ bx: 0, by: 0, sx: 0, sy: 0, drag: false });

  function down(e) {
    const el = ref.current;
    el.setPointerCapture(e.pointerId);
    Object.assign(pos.current, { sx: e.clientX, sy: e.clientY, drag: true });
    el.classList.remove("dp");
    el.classList.add("dg");
  }
  function move(e) {
    const p = pos.current;
    if (!p.drag) return;
    ref.current.style.transform = `translate(${p.bx + e.clientX - p.sx}px,${p.by + e.clientY - p.sy}px) rotate(6deg) scale(1.12)`;
  }
  function up(e) {
    const p = pos.current;
    const el = ref.current;
    if (!p.drag) return;
    p.bx += e.clientX - p.sx;
    p.by += e.clientY - p.sy;
    p.drag = false;
    el.classList.remove("dg");
    el.style.transform = `translate(${p.bx}px,${p.by}px)`;
    void el.offsetWidth;
    el.classList.add("dp");
  }

  return (
    <span
      ref={ref}
      className="sk"
      style={{ background: bg }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {children}
    </span>
  );
}
