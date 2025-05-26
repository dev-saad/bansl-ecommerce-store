import { getProductById, getTopProducts } from "@/actions/getProducts";
import Counter from "@/components/Counter";
import Img from "@/components/Image";
import MotionButton from "@/components/motion-elements/MotionButton";
import ProductCarousel from "@/components/product/ProductCarousel";
import ProductCard from "@/components/ProductCard";
import ProductsCarousel from "@/components/ProductsCarousel";
import Section from "@/components/Section";
import {
 Accordion,
 AccordionContent,
 AccordionItem,
 AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
 Card,
 CardContent,
 CardDescription,
 CardHeader,
 CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { currency } from "@/lib/config";
import { cn, discountPercent } from "@/lib/utils";
import { ProductType } from "@/types/product";
import {
 BanknoteArrowDown,
 Dot,
 Map,
 ShoppingCartIcon,
 StarIcon,
 TruckElectric,
 Undo2,
} from "lucide-react";
import * as m from "motion/react-m";

const ProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
 const { id } = await params;
 const product: ProductType = await getProductById(id);
 const topProducts = await getTopProducts();

 const reviews = [
  {
   img: "https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?q=80&w=1941&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   name: "Jane Doe",
   date: "June 10, 2024",
   star: 5,
   review:
    "Fantastic product! Exceeded my expectations and the delivery was super fast.",
  },
  {
   img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   name: "John Smith",
   date: "June 12, 2024",
   star: 4,
   review: `Good value for the price. The product arrived on time and was well-packaged.
  The quality is decent and matches the description.
  Would recommend to others looking for something similar.`,
  },
  {
   img: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?q=80&w=1944&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   name: "Emily Johnson",
   date: "June 14, 2024",
   star: 5,
   review: `Absolutely love it! The design is sleek and modern.
  Customer service was very responsive and helpful.
  Will definitely purchase again from this store.`,
  },
  {
   img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=1889&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   name: "Michael Brown",
   date: "June 15, 2024",
   star: 3.5,
   review: `Product is okay, but shipping took longer than expected.
  Some minor issues with the build quality.
  Overall, it's satisfactory for the price paid.`,
  },
 ];
 return (
  <>
   <Section>
    <div className="flex flex-col gap-15 w-full">
     <div className="flex flex-col lg:flex-row w-full gap-10">
      <div className="flex-1 h-fit lg:sticky top-30">
       <ProductCarousel {...product} />
      </div>
      <div className="flex-1 flex flex-col gap-10">
       <div className="flex flex-col gap-2">
        <h2 className="text-4xl font-semibold">{product.name}</h2>
        <div className="flex items-center gap-3">
         <m.div className="flex items-center">
          <m.div className="flex gap-1 items-center [&_>_span]:leading-tight [&_>_span]:font-medium">
           {product.offerPrice && (
            <span className="text-xl md:text-2xl">
             {currency}
             {product.offerPrice}
            </span>
           )}
           <span
            className={cn(
             "text-xl md:text-2xl",
             product.offerPrice &&
              "decoration line-through text-base md:text-lg"
            )}>
            {currency}
            {product.price}
           </span>
          </m.div>
          {product.offerPrice && (
           <m.div>
            <Badge className="text-xs md:text-sm ml-2">
             {discountPercent(product.offerPrice, product.price)}% off
            </Badge>
           </m.div>
          )}
         </m.div>
         <Separator orientation="vertical" />
         <div className="flex items-center gap-2">
          <div className="flex">
           {[...Array(5)].map((_, index) => (
            <StarIcon key={index} className="size-4 text-primary" />
           ))}
          </div>
          <span className="text-sm">No reviews</span>
         </div>
        </div>
       </div>
       <Counter />
       <div className="flex gap-2">
        <MotionButton hoverEffect="shake" size="lg" className="cursor-pointer">
         Buy Now
        </MotionButton>
        <MotionButton
         variant={"outline"}
         size="lg"
         hoverEffect="shake"
         className="cursor-pointer">
         <ShoppingCartIcon />
         Add to Cart
        </MotionButton>
       </div>
       <Separator />
       <Accordion
        type="single"
        collapsible
        className="w-full space-y-3"
        defaultValue="description">
        <AccordionItem value="description" className="border-b-0">
         <AccordionTrigger className="bg-primary-foreground px-4 py-3 text-base hover:no-underline cursor-pointer">
          Description
         </AccordionTrigger>
         <AccordionContent className="py-2 px-4 text-base text-muted-foreground">
          {product.description}
         </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq">
         <AccordionTrigger className="bg-primary-foreground px-4 py-3 text-base hover:no-underline cursor-pointer">
          FAQ
         </AccordionTrigger>
         <AccordionContent className="py-2 px-4 text-base text-muted-foreground">
          <ul className="list-disc pl-4 flex flex-col gap-2">
           <li>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
            provident quia debitis blanditiis doloribus nesciunt dolore sed
            ducimus unde accusamus similique non optio reiciendis rem, minima
            odit libero. Eos, accusamus!
           </li>
           <li>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
            provident quia debitis blanditiis doloribus nesciunt dolore sed
            ducimus unde accusamus similique non optio reiciendis rem, minima
            odit libero. Eos, accusamus!
           </li>
           <li>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
            provident quia debitis blanditiis doloribus nesciunt dolore sed
            ducimus unde accusamus similique non optio reiciendis rem, minima
            odit libero. Eos, accusamus!
           </li>
          </ul>
         </AccordionContent>
        </AccordionItem>
       </Accordion>
       <div className="grid grid-cols-2 gap-5">
        <Card className="gap-2 border-red-300">
         <CardHeader>
          <TruckElectric />
         </CardHeader>
         <CardContent className="flex flex-col gap-1">
          <CardTitle>
           <h5>Free shipping</h5>
          </CardTitle>
          <CardDescription>
           <p>On order over $100</p>
          </CardDescription>
         </CardContent>
        </Card>
        <Card className="gap-2 border-blue-300">
         <CardHeader>
          <Undo2 />
         </CardHeader>
         <CardContent className="flex flex-col gap-1">
          <CardTitle>
           <h5>Easy return</h5>
          </CardTitle>
          <CardDescription>
           <p>Just a phone call all you need</p>
          </CardDescription>
         </CardContent>
        </Card>
        <Card className="gap-2 border-green-300">
         <CardHeader>
          <Map />
         </CardHeader>
         <CardContent className="flex flex-col gap-1">
          <CardTitle>
           <h5>All over USA delivery</h5>
          </CardTitle>
          <CardDescription>
           <p>Delivery all over USA</p>
          </CardDescription>
         </CardContent>
        </Card>
        <Card className="gap-2 border-amber-300">
         <CardHeader>
          <BanknoteArrowDown />
         </CardHeader>
         <CardContent className="flex flex-col gap-1">
          <CardTitle>
           <h5>Refund policy</h5>
          </CardTitle>
          <CardDescription>
           <p>60 days return policy</p>
          </CardDescription>
         </CardContent>
        </Card>
       </div>
      </div>
     </div>
     <div className="w-full max-w-3xl flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Product Details</h2>
      <p className="text-muted-foreground">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi consequatur
       quae aliquam laudantium repellat iure? Consequatur maiores, quae odio
       quasi rerum nisi quas tenetur ullam deserunt, cum sequi iure non.
      </p>
      <p className="text-muted-foreground">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
       architecto expedita est sequi, dignissimos reprehenderit eos libero
       dolorum. Recusandae repellat at eos velit laborum facere quo qui deleniti
       reprehenderit nobis.
      </p>
      <ul className="list-disc list-outside pl-6 text-muted-foreground flex flex-col gap-2">
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        pariatur, expedita corrupti hic magni fugit eaque quos iusto magnam
        porro! Officiis provident atque possimus esse libero adipisci, autem
        cupiditate neque.
       </li>
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        pariatur, expedita corrupti hic magni fugit eaque quos iusto magnam
        porro! Officiis provident atque possimus esse libero adipisci, autem
        cupiditate neque.
       </li>
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        pariatur, expedita corrupti hic magni fugit eaque quos iusto magnam
        porro! Officiis provident atque possimus esse libero adipisci, autem
        cupiditate neque.
       </li>
      </ul>
     </div>
    </div>
   </Section>
   <Separator className="container p-0" />
   <Section>
    <div className="flex flex-col gap-10">
     <div className="flex items-center">
      <div className="flex items-center gap-1">
       <StarIcon className="fill-primary text-primary size-7" />
       <span className="text-2xl font-medium">4.5</span>
      </div>
      <Dot className="mt-0.5 size-7" />
      <span className="text-xl font-medium">45 Reviews</span>
     </div>
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {reviews.map((review, index) => (
       <Card key={index}>
        <CardHeader>
         <div className="flex gap-2">
          <Img
           src={review.img}
           alt={review.name}
           className="w-12 aspect-square rounded-md"
          />
          <div className="flex flex-col gap-0.5">
           <span className="text-lg font-medium leading-none">
            {review.name}
           </span>
           <span className="text-sm text-muted-foreground">{review.date}</span>
          </div>
          <div className="flex ml-auto h-fit items-center">
           {[...Array(5)].map((_, i) => (
            <StarIcon
             key={i}
             className={cn(
              "size-4 text-primary",
              i < Math.floor(review.star) && "fill-primary"
             )}
            />
           ))}
          </div>
          {/* {[...Array(review.star)].map((star) => (
           <StarIcon key={star} />
          ))} */}
         </div>
        </CardHeader>
        <CardContent>
         <CardDescription>{review.review}</CardDescription>
        </CardContent>
       </Card>
      ))}
     </div>
    </div>
   </Section>
   <Separator className="container p-0" />
   <Section title="Suggested for you">
    <ProductsCarousel data={topProducts} Component={ProductCard} />
   </Section>
  </>
 );
};

export default ProductPage;
