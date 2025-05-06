import { useEffect, useState } from "react";

export function Breakpoint(size: number) {
 const [matched, setMatched] = useState<boolean | undefined>(undefined);

 useEffect(() => {
  const mql = window.matchMedia(`(width >= ${size}px)`);
  const onChange = () => {
   setMatched(window.innerWidth < size);
  };
  mql.addEventListener("change", onChange);
  setMatched(window.innerWidth < size);
  return () => mql.removeEventListener("change", onChange);
 }, [size]);

 return !!matched;
}
