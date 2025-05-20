import { useEffect, useState } from "react";

const useIsTouchDevice = () => {
 const [isTouch, setIsTouch] = useState(false);

 useEffect(() => {
  const checkTouch = () =>
   window.matchMedia("(pointer: coarse)").matches ||
   "ontouchstart" in window ||
   navigator.maxTouchPoints > 0;

  setIsTouch(checkTouch());
 }, []);

 return isTouch;
};

export default useIsTouchDevice;
