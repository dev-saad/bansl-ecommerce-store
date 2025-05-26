import { getBlogs, getLatestBlogs } from "@/actions/getBlogs";
import LatestBlogs from "@/components/blogs/LatestBlogs";
import CustomPagination from "@/components/CustomPagination";
import GridCards from "@/components/GridCards";
import PostCard from "@/components/PostCard";
import Section from "@/components/Section";
import { redirect } from "next/navigation";

const BlogPage = async ({
 searchParams,
}: {
 searchParams: Promise<{
  page: string;
 }>;
}) => {
 const { page } = await searchParams;
 const data = await getBlogs(page);
 const latestBlogs = await getLatestBlogs();
 if (!page) {
  redirect("/blogs?page=1");
 }
 return (
  <>
   <Section title="Recent Blog Posts">
    <LatestBlogs blogs={latestBlogs.blogs} />
   </Section>
   <Section title="All Blog Posts" contentClasses="gap-14" id="all-blogs">
    <GridCards>
     {data.blogs.map((blog) => (
      <PostCard {...blog} key={blog.id} />
     ))}
    </GridCards>
    <CustomPagination totalPages={data.totalPages} hash="all-blogs" />
   </Section>
  </>
 );
};

export default BlogPage;
