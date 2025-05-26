"use client";

import { useBuildHref } from "@/hooks/useBuildHref";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { buttonVariants } from "./ui/button";
import {
 Pagination,
 PaginationContent,
 PaginationItem,
 PaginationNext,
 PaginationPrevious,
} from "./ui/pagination";

const CustomPagination = ({
 totalPages,
 hash,
}: {
 totalPages: number;
 hash?: string;
}) => {
 const searchParams = useSearchParams();
 const currentPage = Number(searchParams.get("page") || "1");
 const buildHref = useBuildHref();
 const router = useRouter();

 useEffect(() => {
  if (currentPage > totalPages) {
   router.push(buildHref("page", totalPages));
  }
 }, [searchParams, currentPage, totalPages, router, buildHref]);

 return (
  <Pagination>
   <PaginationContent>
    <PaginationPrevious
     href={buildHref("page", Math.max(currentPage - 1, 1), hash)}
     aria-disabled={currentPage <= 1}
     className={cn(currentPage <= 1 && "pointer-events-none")}
     tabIndex={currentPage <= 1 ? -1 : undefined}
    />
    {[...Array(totalPages)].map((_, index) => (
     <PaginationItem key={index}>
      <Link
       className={cn(
        buttonVariants({
         variant: index + 1 === Number(currentPage) ? "outline" : "ghost",
         size: "icon",
        })
       )}
       href={buildHref("page", index + 1, hash)}>
       {index + 1}
      </Link>
     </PaginationItem>
    ))}
    <PaginationNext
     href={buildHref("page", Math.min(currentPage + 1, totalPages), hash)}
     aria-disabled={currentPage >= totalPages}
     className={cn(currentPage >= totalPages && "pointer-events-none")}
     tabIndex={currentPage >= totalPages ? -1 : undefined}
    />
   </PaginationContent>
  </Pagination>
 );
};

export default CustomPagination;
