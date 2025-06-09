import InputWithLabel from "@/components/InputWithLabel";
import MotionButton from "@/components/motion-elements/MotionButton";
import Section from "@/components/Section";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import Link from "next/link";

const ContactPage = () => {
 return (
  <Section
   title="Contact Us"
   description="We would love to hear from you!"
   contentClasses="flex-col md:flex-row items-start gap-14">
   <div className="flex flex-col gap-5 flex-1 w-full p-5 px-6 bg-background rounded-lg ring-2 ring-primary-foreground md:min-w-md">
    <h5>Contact our sale team</h5>
    <form action="" className="flex flex-col gap-6">
     <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
      <InputWithLabel id="firstName" label="First Name" type="text" />
      <InputWithLabel id="lastName" label="Last Name" type="text" />
     </div>
     <InputWithLabel id="email" label="Email" type="email" />
     <InputWithLabel id="email" label="Message" type="textarea" />
     <MotionButton
      size="lg"
      mainClass="ml-auto"
      className="w-full cursor-pointer"
      hoverEffect="shake">
      Send Message
     </MotionButton>
    </form>
   </div>
   <div className="flex-1 w-full grid gap-5">
    <div>
     <h5>Chat to sales</h5>
     <p className="text-sm text-muted-foreground">
      Interested in switching? Speak to our friendly team.
     </p>
     <Link
      href="/"
      className={cn(buttonVariants({ variant: "link" }), "px-0 mt-2")}>
      sales@bansl.com
     </Link>
    </div>
    <Separator />
    <div>
     <h5>Email Support</h5>
     <p className="text-sm text-muted-foreground">
      Interested in switching? Speak to our friendly team.
     </p>
     <Link
      href="/"
      className={cn(buttonVariants({ variant: "link" }), "px-0 mt-2")}>
      support@bansl.com
     </Link>
    </div>
    <Separator />
    <div>
     <h5>Call us</h5>
     <p className="text-sm text-muted-foreground">
      Mon -Fri, 9:00am - 5:00pm (GMT)
     </p>
     <Link
      href="/"
      className={cn(buttonVariants({ variant: "link" }), "px-0 mt-2")}>
      +44 1234 567890
     </Link>
    </div>
   </div>
  </Section>
 );
};

export default ContactPage;
