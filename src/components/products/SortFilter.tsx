"use client";

import { useBuildHref } from "@/hooks/useBuildHref";
import { useRouter, useSearchParams } from "next/navigation";
import {
 Select,
 SelectContent,
 SelectItem,
 SelectTrigger,
 SelectValue,
} from "../ui/select";

const SortFilter = () => {
 const searchParams = useSearchParams();
 const buildHref = useBuildHref();
 const router = useRouter();

 const onSortChange = (value: string) => {
  router.push(buildHref("sort", value));
 };

 const sortItems = [
  {
   name: "Default",
   value: "name_asc",
  },
  {
   name: "Latest Products",
   value: "newest",
  },
  {
   name: "Feature Products",
   value: "oldest",
  },
  {
   name: "Price low to high",
   value: "price_asc",
  },
  {
   name: "Price high to low",
   value: "price_desc",
  },
 ];
 return (
  <Select
   onValueChange={onSortChange}
   defaultValue={searchParams.get("sort") || ""}>
   <SelectTrigger className="w-[180px] cursor-pointer">
    <SelectValue placeholder="Sort by" />
   </SelectTrigger>
   <SelectContent>
    {sortItems.map(({ name, value }) => (
     <SelectItem key={value} value={value}>
      {name}
     </SelectItem>
    ))}
   </SelectContent>
  </Select>
 );
};

export default SortFilter;
