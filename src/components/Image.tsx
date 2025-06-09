import { cn } from "@/lib/utils";
import { HTMLMotionProps } from "framer-motion";
import * as m from "motion/react-m";
import Image from "next/image";

interface ImgProps {
 src: string;
 alt: string;
}

const Img = ({
 src,
 className,
 alt,
 ...props
}: ImgProps & Omit<HTMLMotionProps<"div">, "dragControls">) => {
 return (
  <m.div
   className={cn(
    "w-full h-full rounded-md overflow-hidden relative",
    className
   )}
   {...props}>
   <Image
    src={src}
    alt={alt}
    fill
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-cover object-center"
    priority
   />
  </m.div>
 );
};

export default Img;
