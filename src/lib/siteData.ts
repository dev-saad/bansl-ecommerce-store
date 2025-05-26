import {
 IconType,
 SiFacebook,
 SiInstagram,
 SiX,
 SiYoutube,
} from "@icons-pack/react-simple-icons";
import { ArrowRight, MailIcon, MapPin, PhoneCallIcon } from "lucide-react";

export const contacts: {
 type: string;
 Icon: IconType;
 data: string;
 link: string;
}[] = [
 {
  type: "address",
  Icon: MapPin,
  data: "1234 Heaven Stress, Beverly Hill, Melbourne, USA.",
  link: "/",
 },
 {
  type: "phone",
  Icon: PhoneCallIcon,
  data: "(504) 4466-0757",
  link: "tel:(504) 4466-0757",
 },
 {
  type: "email",
  Icon: MailIcon,
  data: "contact@bansl.com",
  link: "mailto:contact@bansl.com",
 },
];

export const socials: { name: string; Icon: IconType; link: string }[] = [
 {
  name: "Facebook",
  Icon: SiFacebook,
  link: "www.facebook.com",
 },
 {
  name: "X",
  Icon: SiX,
  link: "www.x.com",
 },
 {
  name: "YouTube",
  Icon: SiYoutube,
  link: "www.youtube.com",
 },
 {
  name: "Instagram",
  Icon: SiInstagram,
  link: "www.instagram.com",
 },
];

export const navMenus: {
 name: string;
 link: string;
 dropDownItems?: {
  name: string;
  link: string;
  description?: string;
  Icon?: IconType;
 }[];
}[] = [
 {
  name: "Home",
  link: "/",
 },
 {
  name: "Products",
  link: "/products",
  dropDownItems: [
   {
    name: "Product 1",
    link: "/product-1",
    description:
     "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
   },
   {
    name: "Product 2",
    link: "/product-2",
    description:
     "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
   },
   {
    name: "Product 3",
    link: "/product-3",
   },
   {
    name: "Product 4",
    link: "/product-4",
   },
   {
    name: "Product 5",
    link: "/product-5",
   },
   {
    name: "Product 6",
    link: "/product-6",
   },
   {
    name: "View All",
    link: "/products",
    Icon: ArrowRight,
   },
  ],
 },
 {
  name: "Categories",
  link: "/categories",
  dropDownItems: [
   {
    name: "Category 1",
    link: "/category-1",
    description:
     "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
   },
   {
    name: "Category 2",
    link: "/category-2",
    description:
     "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
   },
   {
    name: "Category 3",
    link: "/category-3",
   },
   {
    name: "Category 3",
    link: "/category-3",
   },
   {
    name: "Category 4",
    link: "/category-4",
   },
   {
    name: "Category 5",
    link: "/category-5",
   },
  ],
 },
 {
  name: "Blogs",
  link: "/blogs",
 },
 {
  name: "About Us",
  link: "/",
 },
 {
  name: "Contact",
  link: "/",
 },
];
