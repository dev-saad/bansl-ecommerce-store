import { blogs } from "@/data/blogs";

export async function GET() {
 const data = {
  blogs: blogs.slice(0, 4),
 };

 return new Response(JSON.stringify(data), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
