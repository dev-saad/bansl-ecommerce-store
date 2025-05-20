import { BlogType } from "@/types/blog";

export async function getBlogs(): Promise<BlogType[]> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/blogs`,
   {
    cache: "force-cache", // Ensures fresh data on every request
   }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch blogs");
  }

  const data: BlogType[] = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching blogs:", error);
  return [];
 }
}
