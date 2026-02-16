import { useEffect, useState } from "react";
import "../styles/CustomScroll.css";

export default function CustomScroll() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const percent = (scrollTop / docHeight) * 100;
      setScrollPercent(percent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="custom-scrollbar">
      <div
        className="custom-scrollbar-progress"
        style={{ height: `${scrollPercent}%` }}
      />
    </div>
  );
}