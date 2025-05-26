import { contacts, socials } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { IconType } from "@icons-pack/react-simple-icons";
import Link from "next/link";
import Logo from "./Logo";
import MotionButton from "./motion-elements/MotionButton";
import { buttonVariants } from "./ui/button";
import { Separator } from "./ui/separator";

const Footer = () => {
 const footerLinks: {
  title: string;
  links: {
   name: string;
   link: string;
   Icon?: IconType;
  }[];
 }[] = [
  {
   title: "Information",
   links: [
    { name: "About Us", link: "/" },
    { name: "Careers", link: "/" },
    { name: "Delivery Information", link: "/" },
    { name: "Privacy Policy", link: "/" },
    { name: "Terms & Conditions", link: "/" },
   ],
  },
  {
   title: "Customer Service",
   links: [
    { name: "Shipping & Returns", link: "/" },
    { name: "Help & FAQs", link: "/" },
    { name: "Return & Exchange", link: "/" },
    { name: "Online Stores", link: "/" },
    { name: "Terms & Conditions", link: "/" },
   ],
  },
  {
   title: "My Account",
   links: [
    {
     name: "My Account",
     link: "/",
    },
    {
     name: "My Wishlist",
     link: "/",
    },
    {
     name: "My Cart",
     link: "/",
    },
    {
     name: "Checkout",
     link: "/",
    },
    {
     name: "Track My Order",
     link: "/",
    },
   ],
  },
 ];
 return (
  <footer className="flex flex-col gap-10 pt-15 pb-10 bg-accent/50 mt-30">
   <div className="container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 py-0">
    <div className="col-span-2 sm:col-span-3 lg:col-span-2 flex flex-col gap-2">
     <Logo />
     <p className="text-muted-foreground">
      Bansl is a premium Templates theme with advanced components. It’s
      extremely customizable, easy to use and fully responsive and retina ready.
     </p>
     <div className="flex flex-col items-start">
      {contacts.map(({ Icon, data, link }) => {
       return (
        <Link
         href={link}
         key={data}
         className={cn(
          buttonVariants({ variant: "link" }),
          "!px-0 text-muted-foreground whitespace-normal"
         )}>
         <Icon />
         <span>{data}</span>
        </Link>
       );
      })}
     </div>
    </div>
    {footerLinks.map(({ title, links }) => {
     return (
      <div key={title} className="flex flex-col items-start">
       <h3 className="text-lg font-semibold mb-2">{title}</h3>
       {links.map(({ name, link }) => {
        return (
         <Link
          href={link}
          key={name}
          className={cn(
           buttonVariants({ variant: "link" }),
           "!px-0 text-muted-foreground"
          )}>
          {name}
         </Link>
        );
       })}
      </div>
     );
    })}
   </div>
   <Separator />
   <div className="container py-0 flex justify-between items-center">
    <p className="text-muted-foreground">Copyright © Bansl rights reserved.</p>
    <div className="flex gap-2 items-center">
     {socials.map(({ Icon, link, name }) => (
      <MotionButton
       variant={"outline"}
       size={"icon"}
       key={name}
       className="text-foreground hover:text-primary"
       asChild>
       <Link href={link}>
        <Icon />
       </Link>
      </MotionButton>
     ))}
    </div>
   </div>
  </footer>
 );
};

export default Footer;
