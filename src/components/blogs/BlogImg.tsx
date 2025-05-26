import Img from "../Image";

const BlogImg = ({ src, alt, ...props }: { src: string; alt: string }) => {
 return (
  <div className="w-full aspect-video">
   <Img src={src} alt={alt} {...props} />
  </div>
 );
};

export default BlogImg;
