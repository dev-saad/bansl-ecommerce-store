import { getProductById, getTopProducts } from "@/actions/getProducts";
import Img from "@/components/Image";
import ProductCarousel from "@/components/product/ProductCarousel";
import ProductRight from "@/components/product/ProductRight";
import ProductCard from "@/components/ProductCard";
import ProductsCarousel from "@/components/ProductsCarousel";
import Section from "@/components/Section";
import {
 Card,
 CardContent,
 CardDescription,
 CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ProductType } from "@/types/product";
import { Dot, StarIcon } from "lucide-react";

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
      <ProductRight {...product} />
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
