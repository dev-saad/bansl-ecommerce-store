"use client";

import { useUpdateSearch } from "@/hooks/updateParams";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
 Select,
 SelectContent,
 SelectItem,
 SelectTrigger,
 SelectValue,
} from "../ui/select";

const SortFilter = () => {
 const searchParams = useSearchParams();
 const [sort, setSort] = useState("");
 const updateSort = (sortValue: string) => {
  setSort(sortValue || "");
 };
 useUpdateSearch("sort", sort);

 useEffect(() => {
  updateSort(searchParams.get("sort") || "");
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, []);
 return (
  <Select onValueChange={updateSort} value={sort || ""}>
   <SelectTrigger className="w-[180px] cursor-pointer">
    <SelectValue placeholder="Sort by" />
   </SelectTrigger>
   <SelectContent>
    <SelectItem value="a-z">Default</SelectItem>
    <SelectItem value="latest-products">Latest Products</SelectItem>
    <SelectItem value="asc">Price low to high</SelectItem>
    <SelectItem value="desc">Price high to low</SelectItem>
   </SelectContent>
  </Select>
 );
};

export default SortFilter;
