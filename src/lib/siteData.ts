import {
 IconType,
 SiFacebook,
 SiInstagram,
 SiX,
 SiYoutube,
} from "@icons-pack/react-simple-icons";
import { ArrowRight, MailIcon, MapPin, PhoneCallIcon } from "lucide-react";
import { capitalize } from "./utils";
const productDropDownItems = [
 {
  name: "Alpine Oak Dining Table",
  link:
   "/products/alpine-oak-dining-table/id/f64057b3-a9a7-4c9d-96fb-3c48f3753c4f",
 },
 {
  name: "Aria Desk",
  link: "/products/aria-desk/id/ef7c68b6-90b1-45d0-9cc9-3b3b55d2453e",
 },
 {
  name: "Artemis Armchair",
  link: "/products/artemis-armchair/id/dfe967c8-d876-4e3f-9172-0c67cf51c3b9",
 },
 {
  name: "Ashford Sofa",
  link: "/products/ashford-sofa/id/0224e07b-fcc9-474f-9592-4e510906a5c0",
 },
 {
  name: "Astonishing Stool",
  link: "/products/astonishing-stool/id/4b55d906-069e-44bb-92c3-02ccfd21e7df",
 },
];
console.log(productDropDownItems);

export const productCategories = [
 "sofa",
 "chair",
 "stool",
 "table",
 "desk",
 "kitchen",
 "vanitory",
 "matress",
 "mirror",
 "wardrove",
 "lamp",
 "tv table",
 "garden",
];
const categoriesDropdownItems = productCategories.map((category) => ({
 name: capitalize(category),
 link: `/products?page=1&category=${category}`,
}));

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
  link: "https://www.facebook.com",
 },
 {
  name: "X",
  Icon: SiX,
  link: "https://www.x.com",
 },
 {
  name: "YouTube",
  Icon: SiYoutube,
  link: "https://www.youtube.com",
 },
 {
  name: "Instagram",
  Icon: SiInstagram,
  link: "https://www.instagram.com",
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
   ...productDropDownItems,
   {
    name: "View All",
    link: "/products",
    Icon: ArrowRight,
   },
  ],
 },
 {
  name: "Categories",
  link: "",
  dropDownItems: categoriesDropdownItems,
 },
 {
  name: "Blogs",
  link: "/blogs",
 },
 //  {
 //   name: "About Us",
 //   link: "/about-us",
 //  },
 {
  name: "Contact",
  link: "/contact",
 },
];

export const cities = [
 {
  label: "New York",
  value: "new_york",
 },
 {
  label: "Los Angeles",
  value: "los_angeles",
 },
 {
  label: "Chicago",
  value: "chicago",
 },
 {
  label: "Houston",
  value: "houston",
 },
 {
  label: "Phoenix",
  value: "phoenix",
 },
 {
  label: "Philadelphia",
  value: "philadelphia",
 },
 {
  label: "San Antonio",
  value: "san_antonio",
 },
 {
  label: "San Diego",
  value: "san_diego",
 },
 {
  label: "Dallas",
  value: "dallas",
 },
 {
  label: "San Jose",
  value: "san_jose",
 },
];

export const states = [
 {
  label: "Alabama",
  value: "alabama",
 },
 {
  label: "Alaska",
  value: "alaska",
 },
 {
  label: "Arizona",
  value: "arizona",
 },
 {
  label: "Arkansas",
  value: "arkansas",
 },
 {
  label: "California",
  value: "california",
 },
 {
  label: "Colorado",
  value: "colorado",
 },
 {
  label: "Connecticut",
  value: "connecticut",
 },
 {
  label: "Delaware",
  value: "delaware",
 },
 {
  label: "Florida",
  value: "florida",
 },
 {
  label: "Georgia",
  value: "georgia",
 },
 {
  label: "Hawaii",
  value: "hawaii",
 },
 {
  label: "Idaho",
  value: "idaho",
 },
 {
  label: "Illinois",
  value: "illinois",
 },
 {
  label: "Indiana",
  value: "indiana",
 },
 {
  label: "Iowa",
  value: "iowa",
 },
 {
  label: "Kansas",
  value: "kansas",
 },
 {
  label: "Kentucky",
  value: "kentucky",
 },
 {
  label: "Louisiana",
  value: "louisiana",
 },
 {
  label: "Maine",
  value: "maine",
 },
 {
  label: "Maryland",
  value: "maryland",
 },
 {
  label: "Massachusetts",
  value: "massachusetts",
 },
 {
  label: "Michigan",
  value: "michigan",
 },
 {
  label: "Minnesota",
  value: "minnesota",
 },
 {
  label: "Mississippi",
  value: "mississippi",
 },
 {
  label: "Missouri",
  value: "missouri",
 },
 {
  label: "Montana",
  value: "montana",
 },
 {
  label: "Nebraska",
  value: "nebraska",
 },
 {
  label: "Nevada",
  value: "nevada",
 },
 {
  label: "New Hampshire",
  value: "new_hampshire",
 },
 {
  label: "New Jersey",
  value: "new_jersey",
 },
 {
  label: "New Mexico",
  value: "new_mexico",
 },
 {
  label: "New York",
  value: "new_york",
 },
 {
  label: "North Carolina",
  value: "north_carolina",
 },
 {
  label: "North Dakota",
  value: "north_dakota",
 },
 {
  label: "Ohio",
  value: "ohio",
 },
 {
  label: "Oklahoma",
  value: "oklahoma",
 },
 {
  label: "Oregon",
  value: "oregon",
 },
 {
  label: "Pennsylvania",
  value: "pennsylvania",
 },
 {
  label: "Rhode Island",
  value: "rhode_island",
 },
 {
  label: "South Carolina",
  value: "south_carolina",
 },
 {
  label: "South Dakota",
  value: "south_dakota",
 },
 {
  label: "Tennessee",
  value: "tennessee",
 },
 {
  label: "Texas",
  value: "texas",
 },
 {
  label: "Utah",
  value: "utah",
 },
 {
  label: "Vermont",
  value: "vermont",
 },
 {
  label: "Virginia",
  value: "virginia",
 },
 {
  label: "Washington",
  value: "washington",
 },
 {
  label: "West Virginia",
  value: "west_virginia",
 },
 {
  label: "Wisconsin",
  value: "wisconsin",
 },
 {
  label: "Wyoming",
  value: "wyoming",
 },
];

export const shippings = [
 {
  name: "Standard shipping",
  value: "standardShipping",
  days: "3-5 days",
  cost: (7.0).toFixed(2),
 },
 {
  name: "Fast shipping",
  value: "fastShipping",
  days: "1-2 days",
  cost: (10.0).toFixed(2),
 },
];

export const payments = [
 {
  name: "Credit Card",
  value: "creditCard",
 },
 {
  name: "PayPal",
  value: "paypal",
 },
];
