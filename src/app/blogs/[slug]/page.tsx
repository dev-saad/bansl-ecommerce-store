import { getBlogs, getBlogsById } from "@/actions/getBlogs";
import BlogContent from "@/components/BlogContent";
import GridCards from "@/components/GridCards";
import PostCard from "@/components/PostCard";
import Section from "@/components/Section";
import { Separator } from "@/components/ui/separator";
import { notFound } from "next/navigation";

const BlogPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
 const { slug } = await params;
 const id = slug.split("-").pop();
 if (!id) {
  return notFound();
 }
 const blog = await getBlogsById(id);
 const blogsData = await getBlogs();

 if (!blog) {
  return notFound();
 }

 return (
  <>
   <BlogContent blog={blog} />
   <Separator className="container p-0" />
   {blogsData && (
    <Section title="Related Blogs">
     <GridCards>
      {blogsData?.blogs?.slice(1, 5).map((blog) => (
       <PostCard key={blog.id} {...blog} />
      ))}
     </GridCards>
    </Section>
   )}
  </>
 );
};

export default BlogPage;
