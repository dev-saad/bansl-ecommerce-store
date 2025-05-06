// "use client";

// import { ArrowLeft, ArrowRight } from "lucide-react";
// import { motion, useMotionValue } from "motion/react";
// import Image from "next/image";
// import Link from "next/link";
// import { FC, useEffect, useState } from "react";
// import Logo360one from "../../public/360-one-brandmark.svg";
// import Website360oneMobile from "../../public/360-one-website-mobile.png";
// import Website360onePc from "../../public/360-one-website-pc.png";

// const slides = [
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
//  "https://img.freepik.com/premium-photo/foggy-forest-forest-landscape-view-from-ai_717906-2082.jpg?w=740",
// ];

// const ONE_SECOND = 500;
// const AUTO_DELAY = ONE_SECOND * 10;
// const DRAG_BUFFER = 50;

// const SPRING_OPTIONS = {
//  type: "spring",
//  // stiffness: 400,
//  // damping: 50,
//  // mass: 3,
//  stiffness: 380,
//  damping: 52,
//  mass: 2.8,
// };

// export const SwipeCarousel = () => {
//  const [imgIndex, setImgIndex]: any = useState(0);

//  const dragX = useMotionValue(0);

//  useEffect(() => {
//   const intervalRef = setInterval(() => {
//    const x = dragX.get();

//    if (x === 0) {
//     setImgIndex((pv: number) => {
//      if (pv === slides.length - 1) {
//       return 0;
//      }
//      return pv + 1;
//     });
//    }
//   }, AUTO_DELAY);

//   return () => clearInterval(intervalRef);
//  }, [imgIndex]);

//  const onDragEnd = () => {
//   const x = dragX.get();

//   if (x <= -DRAG_BUFFER && imgIndex < slides.length - 1) {
//    setImgIndex((pv: number) => pv + 1);
//   } else if (x >= DRAG_BUFFER && imgIndex > 0) {
//    setImgIndex((pv: number) => pv - 1);
//   }
//  };

//  return (
//   <div className="relative">
//    <div className="relative overflow-hidden bg-transparent rounded-xl">
//     <motion.div
//      drag={"x" || false}
//      dragConstraints={{
//       left: 0,
//       right: 0,
//      }}
//      style={{
//       x: dragX,
//      }}
//      animate={{
//       translateX: `-${imgIndex * 100}%`,
//      }}
//      transition={SPRING_OPTIONS}
//      onDragEnd={onDragEnd || false}
//      className="flex cursor-grab items-center active:cursor-grabbing">
//      <Images imgIndex={imgIndex} />
//     </motion.div>
//    </div>
//    <button
//     className="w-[61px] aspect-square rounded-full bg-white shadow-lg absolute -left-[calc(61px/2)] top-1/2 -translate-y-1/2 flex justify-center items-center hover:bg-gray-100 duration-300 hover:scale-110 disabled:opacity-50"
//     onClick={() => imgIndex !== 0 && setImgIndex(imgIndex - 1)}
//     disabled={imgIndex === 0}>
//     <ArrowLeft />
//    </button>
//    <button
//     className="w-[61px] aspect-square rounded-full bg-white shadow-lg absolute -right-[calc(61px/2)] top-1/2 -translate-y-1/2 flex justify-center items-center hover:bg-gray-100 duration-300 hover:scale-110"
//     onClick={() =>
//      imgIndex !== slides.length - 1 ? setImgIndex(imgIndex + 1) : setImgIndex(0)
//     }>
//     <ArrowRight />
//    </button>
//   </div>
//  );
// };

// const Images: FC<{ imgIndex: number }> = ({ imgIndex }) => {
//  return (
//   <>
//    {slides.map((imgSrc, idx: number) => {
//     return (
//      <motion.div
//       key={idx}
//       animate={{
//        scale: imgIndex === idx ? 1 : 0.85,
//       }}
//       transition={SPRING_OPTIONS}
//       className="aspect-[810/397] w-full shrink-0 rounded-3xl bg-white flex gap-14 py-14 px-16 overflow-hidden relative isolate">
//       <div className="flex flex-col max-w-[491px] leading-tight">
//        <Image src={Logo360one} alt="" className="w-16 h-16" />
//        <h3 className="text-40 font-semibold mt-24 mb-9">
//         Html website with full front-end functionality
//        </h3>
//        <div className="flex flex-wrap gap-2">
//         <div className="py-4 px-5 border border-secondary rounded-full">
//          <span className="block text-secondary text-base font-semibold">
//           Web Development
//          </span>
//         </div>
//         <div className="py-4 px-5 border border-secondary rounded-full">
//          <span className="block text-secondary text-base font-semibold">
//           Service
//          </span>
//         </div>
//        </div>
//        <div className="mt-12 flex items-center gap-4">
//         <motion.button
//          className="rounded-full overflow-hidden w-fit group hover:shadow-xl hover:shadow-primary/30 transition-shadow duration-300 hover:ring-2 ring-primary font-medium"
//          whileHover={{
//           scale: 1.03,
//          }}
//          transition={{ type: "spring", stiffness: 400, damping: 10 }}>
//          <Link
//           href="/"
//           className="block bg-primary text-white  px-6 py-3 text-lg group-hover:bg-white group-hover:text-black duration-300">
//           Read More
//          </Link>
//         </motion.button>
//         <motion.button
//          className="rounded-full overflow-hidden w-fit group hover:shadow-xl hover:shadow-primary/30 transition-shadow duration-300 font-medium"
//          whileHover={{
//           scale: 1.03,
//          }}
//          transition={{ type: "spring", stiffness: 400, damping: 10 }}>
//          <Link
//           href="/"
//           className="block bg-white text-black px-6 py-3 text-lg group-hover:bg-white group-hover:text-black duration-300 ring-2 ring-inset ring-primary rounded-full">
//           Visit
//          </Link>
//         </motion.button>
//        </div>
//       </div>
//       <div className="my-auto pointer-events-none">
//        <Image
//         src={Website360onePc}
//         alt=""
//         className="w-[782px] h-auto rounded-[10px] shadow-xl"
//        />
//        <Image
//         src={Website360oneMobile}
//         alt=""
//         className="w-[343px] h-auto rounded-[10px] mt-[-300px] ml-auto mr-[-127px] shadow-xl"
//        />
//       </div>
//       <motion.div className="absolute w-[1152px] aspect-square rounded-full -z-10 right-[-450px] top-[-75px] bg-[#FD7740]" />
//      </motion.div>
//     );
//    })}
//   </>
//  );
// };
