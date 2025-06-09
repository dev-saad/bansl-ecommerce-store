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

const delays = [0.2, 0.4, 0.6, 0.8];
export const staggerChildren = {
 default: {
  opacity: 0,
  y: 20,
 },
 animate: (index: number) => ({
  opacity: 1,
  y: 0,
  transition: {
   delay: delays[index % delays.length],
  },
 }),
};

export const cardVariants = {
 initial: {
  opacity: 0,
  scale: 1.1,
  filter: "blur(5px)",
 },
 animate: {
  opacity: 1,
  scale: 1,
  filter: "blur(0px)",
 },
};
