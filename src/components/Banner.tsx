import Image from "next/image";
import BannerCard from "./BannerCard";

const Banner = () => {
 return (
  <section>
   <div className="container flex items-center flex-col">
    <div className="w-full aspect-16/6 relative rounded-xl overflow-hidden">
     <Image
      src="/images/banner.jpg"
      alt="Banner Image"
      fill
      objectFit="cover"
     />
    </div>
    <div className="w-full grid grid-cols-4 gap-grid -mt-[10%] px-5 lg:px-10">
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
