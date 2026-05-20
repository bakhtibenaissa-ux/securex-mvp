import { useEffect, useState } from "react";
import { useWindowDimensions } from "react-native";
import { BREAKPOINTS } from "./theme";

export function useResponsive() {
  const { width: liveWidth } = useWindowDimensions();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Use live width only after mount to avoid SSR mismatch
  const width = mounted ? liveWidth : 1280;
  return {
    width,
    mounted,
    isMobile: width < BREAKPOINTS.mobile,
    isTablet: width >= BREAKPOINTS.mobile && width < BREAKPOINTS.tablet,
    isDesktop: width >= BREAKPOINTS.tablet,
  };
}
