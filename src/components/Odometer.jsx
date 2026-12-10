import React, { useEffect, useState } from "react";

export default function Odometer({ value, suffix = "" }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="odo" aria-label={`${value}${suffix}`}>
      {String(value)
        .split("")
        .map((c, k) =>
          c === "." ? (
            <div className="dt" key={k}>
              .
            </div>
          ) : (
            <div className="col" key={k} aria-hidden="true">
              <div
                style={{
                  transitionDelay: `${k * 0.3}s`,
                  transform: go ? `translateY(-${c}em)` : undefined,
                }}
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i}>{i}</i>
                ))}
              </div>
            </div>
          ),
        )}
      <small>{suffix}</small>
    </div>
  );
}
