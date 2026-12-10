import React, { useEffect, useState } from "react";

const WORDS = ["Building", "Designing", "Deploying", "AJ-19"];

export default function Splash({ onDone }) {
  const [index, setIndex] = useState(0);
  const [photo, setPhoto] = useState(false);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (index < WORDS.length - 1) {
      const t = setTimeout(() => setIndex((i) => i + 1), 900);
      return () => clearTimeout(t);
    }
    const a = setTimeout(() => setPhoto(true), 1200);
    const b = setTimeout(() => setOut(true), 3200);
    const c = setTimeout(onDone, 3900);
    return () => [a, b, c].forEach(clearTimeout);
  }, [index, onDone]);

  return (
    <div
      className={`splash ${out ? "out" : ""}`}
      onClick={() => {
        setOut(true);
        setTimeout(onDone, 500);
      }}
    >
      {!photo ? (
        <div
          key={index}
          className={`sp-w ${index === WORDS.length - 1 ? "fin" : ""}`}
        >
          {index === WORDS.length - 1 ? (
            <span className="mk">{WORDS[index]}</span>
          ) : (
            WORDS[index]
          )}
        </div>
      ) : (
        <div className="sp-i">
          <img src="/images/ronaldo.png" alt="Cristiano Ronaldo" />
          <span className="cv">SIUUU!</span>
        </div>
      )}
      <span className="skip cv">tap to skip →</span>
    </div>
  );
}
