import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (percent < 100 || startedRef.current) return;
    startedRef.current = true;
    const t1 = window.setTimeout(() => {
      setLoaded(true);
      const t2 = window.setTimeout(() => setIsLoaded(true), 180);
      return () => clearTimeout(t2);
    }, 120);
    return () => clearTimeout(t1);
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    import("./utils/initialFX").then((module) => {
      if (cancelled) return;
      setClicked(true);
      window.setTimeout(() => {
        module.initialFX?.();
        setIsLoading(false);
      }, 220);
    });
    return () => {
      cancelled = true;
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          AhsanImran
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>&nbsp; Founder @ Amtecz &nbsp;</span>{" "}
            <span>&nbsp; Full-Stack (MERN) &nbsp;</span>
            <span>&nbsp; AI Agents & Chatbots &nbsp;</span>{" "}
            <span>&nbsp; Next.js & React.js &nbsp;</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{Math.min(100, Math.round(percent))}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

/** Fast progress tracker — no artificial multi-second stalls */
export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let interval: ReturnType<typeof setInterval> | null = null;

  const tick = () => {
    if (percent >= 90) {
      if (interval) clearInterval(interval);
      interval = null;
      return;
    }
    percent = Math.min(90, percent + 8 + Math.random() * 10);
    setLoading(Math.round(percent));
  };

  interval = setInterval(tick, 60);
  tick();

  // Failsafe: never hang the loader if the 3D asset stalls
  const failsafe = window.setTimeout(() => {
    clear();
  }, 4000);

  function clear() {
    if (interval) clearInterval(interval);
    interval = null;
    window.clearTimeout(failsafe);
    percent = 100;
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      if (interval) clearInterval(interval);
      interval = null;
      window.clearTimeout(failsafe);
      const finish = setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 10);
          setLoading(Math.round(percent));
        } else {
          clearInterval(finish);
          setLoading(100);
          resolve(100);
        }
      }, 16);
    });
  }

  return { loaded, percent, clear };
};
