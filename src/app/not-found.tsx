import Img from "@/components/Image";
import MotionButton from "@/components/motion-elements/MotionButton";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const NotFound = () => {
 return (
  <div>
   <div className="container flex flex-col items-center justify-center min-h-[70vh]">
    <h2 className="text-[140px] leading-tight text-primary">404</h2>
    <span className="text-2xl mb-5">Page Not Found</span>
    <Img
     src="https://cdn.dribbble.com/userupload/15962653/file/original-84540bb95bb13bdc6d2b325471d3e7e4.png?resize=1024x768&vertical=center"
     alt="img"
     className="w-100 h-60"
     animate={{
      rotateY: [0, 180, -80, 0],
      x: [0, 10, 0, 10, 0],
     }}
     transition={{
      duration: 1,
      ease: ["easeOut", "easeIn", "easeOut"],
      x: {
       delay: 1,
      },
     }}
    />
    <MotionButton className="mt-5" asChild>
     <Link href="/">
      <ArrowLeft />
      Back to home
     </Link>
    </MotionButton>
   </div>
  </div>
 );
};

export default NotFound;
