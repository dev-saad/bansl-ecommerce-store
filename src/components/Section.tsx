import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Props {
 title: string;
 description: string;
 children: ReactNode;
 contentClasses?: string;
}

const Section = ({ title, description, children, contentClasses }: Props) => {
 return (
  <section className="w-full">
   <div className="container flex flex-col items-center">
    <h2 className="text-4xl mb-6 font-semibold decoration-3 underline underline-offset-10 decoration-wavy decoration-primary">
     {title}
    </h2>
    {description && (
     <p className="text-lg max-w-lg text-center text-muted-foreground">
      {description}
     </p>
    )}
    <div
     className={cn("mt-14 w-full flex flex-col items-center", contentClasses)}>
     {children}
    </div>
   </div>
  </section>
 );
};

export default Section;
