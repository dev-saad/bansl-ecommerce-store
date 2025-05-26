import { cn } from "@/lib/utils";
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
 return (
  <section className="w-full scroll-mt-8" {...props}>
   <div className="container flex flex-col items-center gap-14">
    {(!!title || !!description) && (
     <div className="flex flex-col items-center">
      {title && (
       <h2 className="text-4xl mb-6 font-semibold decoration-3 underline underline-offset-10 decoration-wavy decoration-primary">
        {title}
       </h2>
      )}
      {description && (
       <p className="text-lg max-w-lg text-center text-muted-foreground">
        {description}
       </p>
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
