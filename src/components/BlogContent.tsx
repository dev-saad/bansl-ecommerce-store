"use client";

import { cn } from "@/lib/utils";
import { BlogType } from "@/types/blog";
import {
 HeartIcon,
 MessageSquareIcon,
 MessageSquareMoreIcon,
 ShareIcon,
} from "lucide-react";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import Link from "next/link";
import { useEffect, useState } from "react";
import Img from "./Image";
import Quote from "./Quote";
import BlogImg from "./blogs/BlogImg";
import MotionButton from "./motion-elements/MotionButton";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { Separator } from "./ui/separator";
import { Textarea } from "./ui/textarea";

const components = {
 blockquote: Quote,
 Quote,
 a: Link,
 BlogImg,
};

interface MDXContentProps {
 blog: BlogType;
}

const BlogContent = ({ blog }: MDXContentProps) => {
 const [mdxSource, setMdxSource] = useState<MDXRemoteSerializeResult | null>(
  null
 );

 useEffect(() => {
  const run = async () => {
   const compiled = await serialize(blog.description); // or blog.body
   setMdxSource(compiled);
  };
  run();
 }, [blog.description]);

 if (!mdxSource) return <div>Loading...</div>;

 return (
  <section>
   <div className="container py-20 sm:py-30">
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
     <article className="flex flex-col items-center gap-7 sm:gap-10">
      <span className="text-muted-foreground text-sm">
       {blog.publishedDate}
      </span>
      <h2 className="text-5xl sm:text-6xl text-center">{blog.title}</h2>
      <p className="text-xl sm:text-2xl text-center text-muted-foreground whitespace-pre-wrap">
       {blog.subTitle}
      </p>
      <div className="flex items-center gap-3">
       <Img
        src="https://images.unsplash.com/photo-1626469215775-5bb781dcfd99?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="User Img"
        className="w-10 sm:w-13 aspect-square rounded-sm"
       />
       <div className="flex flex-col mb-1">
        <span className="font-medium text-primary">{blog.name}</span>
        <span className="text-sm text-muted-foreground">Web Developer</span>
       </div>
      </div>

      <div className="prose whitespace-pre-wrap pt-20 first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[3.4rem] first-letter:font-semibold first-letter:text-primary text-muted-foreground">
       <MDXRemote {...mdxSource} components={components} />
      </div>
     </article>
     <Separator />
     <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-2">
       {blog.tags.map((tag) => (
        <Badge key={tag} variant="outline">
         {tag}
        </Badge>
       ))}
      </div>
      <div className="flex flex-col gap-5">
       <p className="font-semibold">Did you like this article?</p>
       <div className="flex gap-3">
        <MotionButton variant="outline" size="sm" className="cursor-pointer">
         <HeartIcon />
         2,311
        </MotionButton>
        <MotionButton variant="outline" size="sm" className="cursor-pointer">
         <ShareIcon />
         200
        </MotionButton>
       </div>
      </div>
     </div>
     <Separator />
     <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-3">
       <h6 className="text-xl font-semibold">Comment</h6>
       <form className="flex flex-col gap-2">
        <Textarea
         placeholder="Write a comment"
         className={cn("resize-y md:text-lg min-h-14 py-3")}
        />
        <MotionButton className="cursor-pointer" mainClass="ml-auto">
         <MessageSquareMoreIcon />
         Send
        </MotionButton>
       </form>
      </div>
      <div>
       <Card className="shadow-none">
        <CardHeader>
         <div className="flex flex-wrap-reverse gap-2 items-center">
          <Img
           src="https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?q=80&w=1941&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
           alt="User"
           className="w-9 aspect-square"
          />
          <div className="flex flex-col gap-0.5">
           <span className="text-base font-medium text-primary leading-none">
            Jack Paul
           </span>
           <span className="text-xs text-muted-foreground">5 min ago</span>
          </div>
          <div className="flex ml-auto mb-auto [&_button]:cursor-pointer gap-1">
           <MotionButton variant="ghost" size="icon">
            <ShareIcon />
           </MotionButton>
           <MotionButton variant="ghost" size="icon">
            <MessageSquareIcon />
           </MotionButton>
           <MotionButton variant="ghost" size="icon">
            <HeartIcon />
           </MotionButton>
          </div>
         </div>
        </CardHeader>
        <CardContent>
         <CardDescription className="text-muted-foreground">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
          nesciunt reprehenderit iure ad, assumenda dolorum dolor. Itaque dolor
          reprehenderit, molestiae ipsum nesciunt libero facere odio! Iure ipsum
          natus voluptate quia.
         </CardDescription>
        </CardContent>
       </Card>
      </div>
     </div>
    </div>
   </div>
  </section>
 );
};

export default BlogContent;
