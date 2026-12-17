
import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const scrollPositions = new Map();

function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const key = location.key;

    if (navigationType === "POP") {
      // Back or Forward: restore saved position
      const savedPosition = scrollPositions.get(key);

      window.scrollTo(0, savedPosition ?? 0);
    } else {
      // PUSH or REPLACE: start at the top
      window.scrollTo(0, 0);
    }

    return () => {
      // Save position before leaving this navigation entry
      scrollPositions.set(key, window.scrollY);
    };
  }, [location.key, navigationType]);

  return null;
}

export default ScrollManager;