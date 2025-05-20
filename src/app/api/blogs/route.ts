import { BlogType } from "@/types/blog";
import { randomUUID } from "crypto";

export async function GET() {
 const blogs: BlogType[] = [
  {
   id: randomUUID(),
   title: "The Future of E-Commerce",
   description:
    "Exploring the trends and technologies shaping the future of online shopping. From artificial intelligence to augmented reality, discover how these innovations are transforming the way we shop and interact with e-commerce platforms.",
   publishedDate: "October 01, 2023",
   img: "/blogs/blog1.jpg",
  },
  {
   id: randomUUID(),
   title: "Top 10 Tips for Online Sellers",
   description:
    "Learn the best practices to boost your online sales and grow your business. From optimizing product listings to leveraging social media marketing, these tips will help you stay ahead in the competitive e-commerce landscape.",
   publishedDate: "September 05, 2023",
   img: "/blogs/blog2.jpg",
  },
  {
   id: randomUUID(),
   title: "How to Choose the Right Platform for Your Online Store",
   description:
    "A comprehensive guide to selecting the best e-commerce platform for your needs. Understand the key features, pricing models, and scalability options to make an informed decision for your business.",
   publishedDate: "August 10, 2023",
   img: "/blogs/blog3.jpg",
  },
  {
   id: randomUUID(),
   title: "The Importance of SEO in E-Commerce",
   description:
    "Discover how search engine optimization can drive traffic and increase sales. Learn about keyword research, on-page optimization, and link-building strategies to improve your online store's visibility.",
   publishedDate: "March 23, 2023",
   img: "/blogs/blog4.jpg",
  },
 ];
 return new Response(JSON.stringify(blogs), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
