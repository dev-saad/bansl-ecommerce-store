import { AxeIcon } from "lucide-react";
import Link from "next/link";

const Logo = () => {
 return (
  <h1>
   <Link href="/" className="text-2xl font-medium flex items-center relative">
    <AxeIcon size={22} className="text-amber-600" />
    Bansl
   </Link>
  </h1>
 );
};

export default Logo;
