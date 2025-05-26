import { blogs } from "@/data/blogs";

export async function GET(request: Request) {
 const { searchParams } = new URL(request.url);
 const page = searchParams.get("page");

 const pageSize = 8; // Number of products per page
 const startIndex = (Number(page) - 1) * pageSize; //0 * 10 = 0, 1 * 10 = 10
 const endIndex = startIndex + pageSize; // 0 + 10 = 10, 10 + 10 = 20

 const data = {
  blogs: blogs.slice(startIndex, endIndex),
  blogPerPage: pageSize,
  totalPages: Math.ceil(blogs.length / pageSize),
  totalBlogs: blogs.length,
 };

 return new Response(JSON.stringify(data), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
