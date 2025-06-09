import { transform, useAnimate } from "motion/react";
import React, { useEffect } from "react";

interface MotionCounterProps {
 children: React.ReactNode;
 value: number;
}

const MotionCounter = ({ children, value }: MotionCounterProps) => {
 const [counterRef, animate] = useAnimate();

 useEffect(() => {
  if (!counterRef.current) return;
  const mapRemainingToSpringVelocity = transform([0, 1], [0, 20]);

  animate(
   counterRef.current,
   { scale: 1 },
   {
    type: "spring",
    velocity: mapRemainingToSpringVelocity(value),
    stiffness: 700,
    damping: 80,
   }
  );
 }, [animate, value, counterRef]);
 return (
  <div ref={counterRef} className="will-change-transform">
   {children}
  </div>
 );
};

export default MotionCounter;
