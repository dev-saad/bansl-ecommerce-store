import Link from "next/link";
import { Button } from "../ui/button";

const Navbar = () => {
 const menus = [
  {
   name: "Profile",
   link: "profile",
  },
  {
   name: "Orders",
   link: "orders",
  },
  {
   name: "Wishlist",
   link: "wishlist",
  },
  {
   name: "Addresses",
   link: "addresses",
  },
  {
   name: "Change Password",
   link: "orders",
  },
 ];
 return (
  <div className="flex flex-col ring ring-border rounded-md divide-y flex-1 max-w-[250px] h-fit">
   {menus.map(({ name, link }) => (
    <Button
     key={name}
     className="rounded-none justify-start"
     variant="ghost"
     size="lg"
     asChild>
     <Link href={link}>{name}</Link>
    </Button>
   ))}
  </div>
 );
};

export default Navbar;
