import Image from "next/image";
import Link from "next/link";
import MotionButton from "../motion-elements/MotionButton";
import BannerCard from "./BannerCard";

const Banner = () => {
 return (
  <section>
   <div className="container flex items-center flex-col">
    <div className="w-full aspect-6/6 sm:aspect-11/6 lg:aspect-14/6 relative rounded-xl overflow-hidden">
     <div className="w-full h-full relative overflow-hidden">
      <Image
       src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
       alt="Banner Image"
       fill
       objectFit="cover"
      />
     </div>
     <div className="absolute top-0 left-0 w-full h-full bg-black/40" />
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white flex flex-col items-center w-full max-w-lg px-10">
      <h2 className="text-3xl lg:text-5xl font-bold">Welcome to Bansl</h2>
      <p className="text-lg lg:text-xl mt-2">
       Your one-stop shop for all your furniture needs. Lorem Ipsum is simply
       dummy text of the printing and typesetting industry.
      </p>
      <MotionButton variant="secondary" className="mt-6" asChild>
       <Link href="/">Shop Now</Link>
      </MotionButton>
     </div>
    </div>
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-grid -mt-[3%] px-5 lg:px-5">
     <BannerCard
      image="/images/bannerCard1.jpg"
      title="Tables"
      description="Fully furnished table for your house"
      link="/"
     />
     <BannerCard
      image="/images/bannerCard2.jpg"
      title="Mirrors"
      description="Buy it and just stare at your face"
      link="/"
     />
     <BannerCard
      image="/images/bannerCard3.jpg"
      title="Dinning Tables"
      description="Get your and eat comfortably"
      link="/"
     />
     <BannerCard
      image="/images/bannerCard4.jpg"
      title="Wardrobes"
      description="Get it to store your clothes and Accessories"
      link="/"
     />
    </div>
   </div>
  </section>
 );
};

export default Banner;
