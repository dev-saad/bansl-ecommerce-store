"use client";

import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import {
 Command,
 CommandEmpty,
 CommandGroup,
 CommandInput,
 CommandItem,
 CommandList,
} from "./ui/command";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface Props {
 value: string;
 setValue: React.Dispatch<React.SetStateAction<string>>;
 items: {
  value: string;
  label: string;
 }[];
 placeholder: string;
 searchPlaceholder: string;
 label?: string;
}

const CustomCombobox = ({
 value,
 setValue,
 items,
 placeholder,
 searchPlaceholder,
 label,
}: Props) => {
 const [open, setOpen] = React.useState(false);
 return (
  <div className="flex flex-col gap-2.5">
   <Label>{label}</Label>
   <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild>
     <Button
      variant="outline"
      role="combobox"
      aria-expanded={open}
      className="justify-between text-muted-foreground font-normal">
      {value ? items.find((item) => item.value === value)?.label : placeholder}
      <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
     </Button>
    </PopoverTrigger>
    <PopoverContent className="p-0">
     <Command>
      <CommandInput placeholder={searchPlaceholder} />
      <CommandList>
       <CommandEmpty>No framework found.</CommandEmpty>
       <CommandGroup>
        {items.map((item) => (
         <CommandItem
          key={item.value}
          value={item.value}
          onSelect={(currentValue) => {
           setValue(currentValue === value ? "" : currentValue);
           setOpen(false);
          }}>
          <Check
           className={cn(
            "mr-2 h-4 w-4",
            value === item.value ? "opacity-100" : "opacity-0"
           )}
          />
          {item.label}
         </CommandItem>
        ))}
       </CommandGroup>
      </CommandList>
     </Command>
    </PopoverContent>
   </Popover>
  </div>
 );
};

export default CustomCombobox;
