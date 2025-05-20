import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export function useScrollDirection() {
 const { scrollY } = useScroll();
 const [isScrolled, setIsScrolled] = useState(false);
 const [scrollDirection, setScrollDirection] = useState<"up" | "down" | null>(
  null
 );

 useMotionValueEvent(scrollY, "change", (current) => {
  const prev = scrollY.getPrevious() ?? 0;
  const diff = current - prev;

  const isScrollingDown = diff > 0 && current > 0;

  // Check if scrolled more than 100 pixels
  setIsScrolled(current > 0);
  setScrollDirection(isScrollingDown ? "down" : "up");
 });

 return { isScrolled, scrollDirection };
}
