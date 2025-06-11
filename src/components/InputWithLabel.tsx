"use client";

import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, LucideIcon } from "lucide-react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Checkbox } from "./ui/checkbox";
import { FormControl, FormItem, FormLabel } from "./ui/form";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";

interface InputWithLabelProps
 extends React.InputHTMLAttributes<HTMLInputElement> {
 label: string;
 id: string;
 mainClass?: string;
 Icon?: LucideIcon;
 className?: string;
 formType?: "form" | "default";
 field?: ControllerRenderProps<FieldValues, "date">;
}

const InputWithLabel: React.FC<InputWithLabelProps> = ({
 label,
 id,
 type = "text",
 placeholder,
 mainClass,
 className,
 Icon,
 formType = "default",
 field,
 ...inputProps
}) => {
 const Item =
  formType === "default" ? "div" : formType === "form" ? FormItem : "div";
 const FLabel =
  formType === "default" ? Label : formType === "form" ? FormLabel : Label;
 const Control =
  formType === "default" ? "div" : formType === "form" ? FormControl : "div";
 return (
  <Item
   className={cn(
    "grid w-full items-center gap-2.5",
    (type === "checkbox" || type === "radio") &&
     "flex flex-row-reverse justify-end",
    mainClass
   )}>
   {!!label && (
    <FLabel
     htmlFor={id}
     className={cn(
      type === "checkbox" && "font-normal",
      type === "checkbox" && "mb-1"
     )}>
     {label}
    </FLabel>
   )}
   <Control className="relative">
    {type === "textarea" ? (
     <Textarea id={id} />
    ) : type === "checkbox" ? (
     <Checkbox className="cursor-pointer" id={id} />
    ) : type === "radio" ? (
     <RadioGroupItem value={id} />
    ) : type === "date" ? (
     <Popover>
      <PopoverTrigger asChild>
       <Button
        variant={"outline"}
        className={cn(
         "w-[240px] pl-3 text-left font-normal text-foreground",
         !field?.value && "text-muted-foreground"
        )}>
        {field?.value ? format(field?.value, "PPP") : <span>Pick a date</span>}
        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
       </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
       <Calendar
        mode="single"
        selected={field?.value}
        onSelect={field?.onChange}
        disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
        captionLayout="dropdown"
       />
      </PopoverContent>
     </Popover>
    ) : (
     <Input
      type={type}
      id={id}
      placeholder={placeholder || ""}
      className={cn(!!Icon && "!pr-7", className)}
      {...inputProps}
     />
    )}
    {Icon && (
     <Icon className="absolute right-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
    )}
   </Control>
  </Item>
 );
};

export default InputWithLabel;
