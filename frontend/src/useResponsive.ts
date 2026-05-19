import { useEffect, useState } from "react";
import { Dimensions } from "react-native";
import { BREAKPOINTS } from "./theme";

export function useResponsive() {
  const [width, setWidth] = useState(Dimensions.get("window").width);
  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) => setWidth(window.width));
    return () => sub.remove();
  }, []);
  return {
    width,
    isMobile: width < BREAKPOINTS.mobile,
    isTablet: width >= BREAKPOINTS.mobile && width < BREAKPOINTS.tablet,
    isDesktop: width >= BREAKPOINTS.tablet,
  };
}
