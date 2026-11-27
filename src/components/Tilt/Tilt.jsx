import { useRef } from "react";
import "./Tilt.css";

// Inclina o card em 3D seguindo o mouse (sutil) e move um brilho leve
export default function Tilt({ children, className = "", max = 5, ...rest }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) translateY(-2px)`;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => (ref.current.style.transform = "");

  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave} {...rest}>
      {children}
    </div>
  );
}
