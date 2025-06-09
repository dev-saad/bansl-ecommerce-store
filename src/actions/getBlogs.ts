"use server";

import { BlogType } from "@/types/blog";
import { notFound } from "next/navigation";

export async function getBlogs(page: string = "1"): Promise<{
 blogs: BlogType[];
 blogPerPage: number;
 totalBlogs: number;
 totalPages: number;
}> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_BLOG_URL}/api/blogs?page=${page}`,
   {
    cache: "force-cache", // Ensures fresh data on every request
   }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch blogs");
  }

  const data = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching blogs:", error);
  return {
   blogs: [],
   blogPerPage: 0,
   totalBlogs: 0,
   totalPages: 0,
  };
 }
}

export async function getLatestBlogs(): Promise<{
 blogs: BlogType[];
}> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_BLOG_URL}/api/blogs/latest`,
   { cache: "no-store" }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch latest blogs");
  }

  const data = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching blogs:", error);
  return {
   blogs: [],
  };
 }
}

export const getBlogsById = async (id: string): Promise<BlogType> => {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_BLOG_URL}/api/blogs/${id}`,
   { cache: "no-store" }
   // { next: { revalidate: 60 * 60 * 24 } }
  );

  if (!response.ok) {
   throw new Error("Error fetching the product:");
  }

  const data = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching the product:", error);
  notFound();
 }
};
