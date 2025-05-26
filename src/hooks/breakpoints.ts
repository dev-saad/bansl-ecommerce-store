import { useEffect, useState } from "react";

export function useBreakpoint(size: number) {
 const [matched, setMatched] = useState<boolean | undefined>(undefined);

 useEffect(() => {
  if (typeof window === "undefined") return;

  const mql = window.matchMedia(`(min-width: ${size}px)`);

  const onChange = (event: MediaQueryListEvent) => {
   setMatched(event.matches);
  };

  // Initial match
  setMatched(mql.matches);

  // Listen to changes
  mql.addEventListener("change", onChange);

  return () => {
   mql.removeEventListener("change", onChange);
  };
 }, [size]);

 return matched;
}
