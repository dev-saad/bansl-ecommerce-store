import { cn } from "@/lib/utils";
import * as m from "motion/react-m";
import { HTMLAttributes, ReactNode } from "react";

interface Props {
 title?: string;
 description?: string;
 children: ReactNode;
 contentClasses?: string;
}

const Section = ({
 title,
 description,
 children,
 contentClasses,
 ...props
}: Props & HTMLAttributes<HTMLElement>) => {
 const revealText = {
  initial: {
   opacity: 0,
   y: 20,
  },
  animate: {
   opacity: 1,
   y: 0,
  },
 };
 return (
  <section className="w-full scroll-mt-8" {...props}>
   <div className="container flex flex-col items-center gap-14">
    {(!!title || !!description) && (
     <div className="flex flex-col items-center">
      {title && (
       <m.h2
        className="section-title"
        variants={revealText}
        initial="initial"
        whileInView="animate"
        viewport={{
         once: true,
         amount: 1,
         margin: "0px 0px -150px 0px",
        }}>
        {title}
       </m.h2>
      )}
      {description && (
       <m.p
        className="text-lg max-w-lg text-center text-muted-foreground"
        variants={revealText}
        initial="initial"
        whileInView="animate"
        viewport={{
         once: true,
         amount: 1,
         margin: "0px 0px -150px 0px",
        }}>
        {description}
       </m.p>
      )}
     </div>
    )}
    <div className={cn("w-full flex flex-col items-center", contentClasses)}>
     {children}
    </div>
   </div>
  </section>
 );
};

export default Section;
