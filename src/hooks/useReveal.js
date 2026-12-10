import { useEffect } from "react";

// Adds the "in" class to .rv / .tl elements once they scroll into view.
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2 },
    );
    document.querySelectorAll(".rv,.tl").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
