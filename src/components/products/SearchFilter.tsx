"use client";

import { useBuildHref } from "@/hooks/useBuildHref";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
 Command,
 CommandEmpty,
 CommandGroup,
 CommandInput,
 CommandItem,
 CommandList,
} from "../ui/command";

const SearchFilter = ({ productNames }: { productNames: string[] }) => {
 const [searchTerm, setSearchTerm] = useState("");
 const debounceInput = useDebounce(searchTerm, 300);
 const router = useRouter();
 const buildHref = useBuildHref();
 const searchParams = useSearchParams();
 useEffect(() => {
  setSearchTerm(searchParams.get("search") || "");
 }, []);
 useEffect(() => {
  router.push(
   buildHref("search", debounceInput, window.location.hash.replace(/^#/, ""))
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [debounceInput]);
 return (
  <Command className="h-fit">
   <CommandInput
    placeholder="Search products..."
    onChangeCapture={(e) => {
     const target = e.target as HTMLInputElement;
     setSearchTerm(target.value);
    }}
    value={searchTerm}>
    <XIcon
     className={cn(
      "size-4 shrink-0 opacity-0 pointer-events-none cursor-pointer",
      searchTerm && "opacity-50 pointer-events-auto"
     )}
     onClick={() => {
      setSearchTerm("");
     }}
    />
   </CommandInput>

   <CommandList>
    <CommandGroup>
     {/* Optionally, you can add a heading or separator if product names are not the same */}
     {productNames.map((name) => (
      <CommandItem
       key={name}
       value={name}
       className="cursor-pointer"
       onSelect={(currentTerm) => {
        setSearchTerm(currentTerm);
       }}>
       {name}
      </CommandItem>
     ))}
    </CommandGroup>
    <CommandEmpty>No products found.</CommandEmpty>
   </CommandList>
  </Command>
 );
};

export default SearchFilter;
