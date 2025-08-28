import { useEffect, useState } from "react";
import "./ShowCount.css";

function ShowCount({ number }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 300);
    return () => clearTimeout(timer);
  }, [number]);

  return (
    <div className="show-count">
      <h2>El número actual es:</h2>
      <p className={animate ? "animate" : ""}>{number}</p>
    </div>
  );
}

export default ShowCount;