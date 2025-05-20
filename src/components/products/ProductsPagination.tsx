"use client";

import { useUpdateSearch } from "@/hooks/updateParams";
import { PRODUCTS_PER_PAGE } from "@/lib/config";
import { ProductType } from "@/types/product";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import {
 Pagination,
 PaginationContent,
 PaginationItem,
} from "../ui/pagination";

const ProductsPagination = ({
 totalProducts,
}: {
 products: ProductType[];
 totalProducts: number;
}) => {
 const pageNumbers = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
 const [activePage, setActivePage] = useState<string>("");
 const searchParams = useSearchParams();

 console.log(pageNumbers);

 useUpdateSearch("page", activePage);
 useEffect(() => {
  setActivePage(searchParams.get("page") || "1");
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, []);

 useEffect(() => {
  const page = searchParams.get("page");
  if (page && Number(page) > pageNumbers && pageNumbers > 0) {
   setActivePage(pageNumbers.toString());
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [pageNumbers]);
 return (
  <Pagination>
   <PaginationContent>
    <PaginationItem>
     <Button
      onClick={() => {
       if (parseInt(activePage) > 1) {
        setActivePage((parseInt(activePage) - 1).toString());
       }
      }}
      variant="ghost"
      size="lg"
      className="cursor-pointer">
      <ChevronLeftIcon />
      Prev
     </Button>
    </PaginationItem>
    {
     // every 10 products 1 page
     [...Array(pageNumbers)].map((_, index) => (
      <PaginationItem key={index}>
       <Button
        variant={index + 1 === parseInt(activePage) ? "outline" : "ghost"}
        onClick={() => setActivePage((index + 1).toString())}
        className="cursor-pointer">
        {index + 1}
       </Button>
      </PaginationItem>
     ))
    }
    <PaginationItem>
     <Button
      onClick={() => {
       if (parseInt(activePage) < pageNumbers) {
        setActivePage((parseInt(activePage) + 1).toString());
       }
      }}
      variant="ghost"
      size="lg"
      className="cursor-pointer">
      Next
      <ChevronRightIcon />
     </Button>
    </PaginationItem>
   </PaginationContent>
  </Pagination>
 );
};

export default ProductsPagination;
