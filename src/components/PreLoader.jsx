import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";
import loader from "../assests/img/loader.gif";

export default function Preloader({ onFinish, waitForLoad = false, minDuration = 1000 }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let settled = false;
    let finishTimer;

    const finishLoading = () => {
      if (cancelled || settled) return;
      settled = true;
      finishTimer = setTimeout(() => setExit(true), minDuration);
    };

    const start = async () => {
      if (waitForLoad) {
        try {
          await document.fonts?.ready;
        } catch {
          // A failed font must not prevent the page from opening.
        }
        if (cancelled) return;
        if (document.readyState !== "complete") {
          window.addEventListener("load", finishLoading, { once: true });
          return;
        }
      }
      finishLoading();
    };

    start();
    const safetyTimer = setTimeout(finishLoading, 4000);

    return () => {
      cancelled = true;
      clearTimeout(finishTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener("load", finishLoading);
    };
  }, [waitForLoad, minDuration]);

  useEffect(() => {
    if (!exit) return;
    const timer = setTimeout(onFinish, 500);
    return () => clearTimeout(timer);
  }, [exit, onFinish]);

  return (
    <div
      className={`${styles.loader} ${exit ? styles.exit : ""}`}
      role="status"
      aria-label="Loading DVM Portfolio"
    >
      <img src={loader} alt="" className={styles.animation} />
    </div>
  );
}
