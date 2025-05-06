import { ReactNode } from "react";

interface Props {
 title: string;
 description: string;
 children: ReactNode;
}

const Section = ({ title, description, children }: Props) => {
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
    <div className="mt-14 w-full">{children}</div>
   </div>
  </section>
 );
};

export default Section;
