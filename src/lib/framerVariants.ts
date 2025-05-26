export const buttonVariants = {
 initial: "initial",
 whileHover: "hover",
 whileTap: "tap",
 exit: "initial",
 variants: {
  initial: {
   scale: 1,
   transition: {
    type: "spring",
    stiffness: 400,
    damping: 10,
    duration: 0.3,
   },
  },
  hover: {
   scale: 1.03,
   transition: {
    type: "spring",
    stiffness: 400,
    damping: 10,
    duration: 0.3,
   },
  },
  tap: {
   scale: 1,
   transition: {
    type: "spring",
    stiffness: 400,
    damping: 10,
    duration: 0.3,
   },
  },
 },
};
