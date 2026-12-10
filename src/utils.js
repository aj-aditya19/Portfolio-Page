// Sticker / chip colours, cycled through in order.
export const COLORS = [
  "var(--sky)",
  "var(--hl)",
  "var(--org)",
  "var(--mint)",
  "#fff",
  "var(--pink)",
  "#B7E4FF",
  "#C9F0F5",
];
export const color = (i) => COLORS[i % COLORS.length];

export function confetti(el) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top;
  const cols = ["#E5484D", "#FFE45E", "#8EE3C2", "#8EC5FF", "#FF8FAB", "#fff"];
  for (let i = 0; i < 50; i++) {
    const c = document.createElement("span");
    c.className = "cf";
    c.style.left = x + "px";
    c.style.top = y + "px";
    c.style.background = cols[i % 6];
    c.style.borderRadius = i % 2 ? "50%" : "3px";
    document.body.appendChild(c);
    const a = Math.random() * Math.PI * 2;
    const v = 120 + Math.random() * 240;
    c.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        {
          transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v - 90}px) rotate(400deg)`,
          opacity: 1,
          offset: 0.6,
        },
        {
          transform: `translate(${Math.cos(a) * v * 1.1}px,${Math.sin(a) * v + 280}px) rotate(900deg)`,
          opacity: 0,
        },
      ],
      { duration: 1400 + Math.random() * 500, easing: "ease-out" },
    ).onfinish = () => c.remove();
  }
}
