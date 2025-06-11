"use client";

import { cities, payments, shippings, states } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { useCheckoutStore } from "@/store/checkoutStore";
import { CreditCard, LockIcon } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import CustomCombobox from "../CustomCombobox";
import InputWithLabel from "../InputWithLabel";
import { Button } from "../ui/button";
import {
 Card,
 CardAction,
 CardContent,
 CardFooter,
 CardHeader,
} from "../ui/card";
import { Label } from "../ui/label";
import { RadioGroup } from "../ui/radio-group";

const Form = () => {
 const [selectedCity, setSelectedCity] = useState("");
 const [selectedState, SetSelectedState] = useState("");
 const shippingMethod = useCheckoutStore((state) => state.shippingMethod);
 const setShippingMethod = useCheckoutStore((state) => state.setShippingMethod);
 const paymentMethod = useCheckoutStore((state) => state.paymentMethod);
 const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
 return (
  <Card className="flex-1 flex flex-col">
   <CardHeader>
    <h4 className="text-xl font-medium">Delivery Details</h4>
   </CardHeader>
   <CardContent>
    <form action="" className="grid grid-cols-2 gap-5">
     <InputWithLabel
      label="First name"
      id="firstName"
      placeholder="Enter your first name"
     />
     <InputWithLabel
      label="Last name"
      id="firstName"
      placeholder="Enter your last name"
     />
     <InputWithLabel
      label="Address"
      id="address"
      placeholder="Enter delivery address"
      type="text"
      mainClass="col-span-2"
     />
     <div className="flex flex-wrap justify-between w-full col-span-2 [&>div]:flex-1 [&>div]:min-w-[170px] gap-5">
      <CustomCombobox
       items={cities}
       setValue={setSelectedCity}
       value={selectedCity}
       placeholder="Select a city"
       searchPlaceholder="Search for a city...."
       label="City"
      />
      <CustomCombobox
       items={states}
       setValue={SetSelectedState}
       value={selectedState}
       placeholder="Select a state"
       searchPlaceholder="Search for state...."
       label="State"
      />
      <InputWithLabel
       label="Zip code"
       id="zipCode"
       placeholder="Enter delivery address"
       type="number"
      />
     </div>
     <InputWithLabel
      label="Phone"
      id="phone"
      placeholder="Enter your phone number"
      type="tel"
      defaultValue="+81 "
      mainClass="col-span-2"
     />
     <InputWithLabel
      label="Save this information for the next time"
      id="saveInfo"
      type="checkbox"
      defaultValue="+81 "
      mainClass="col-span-2"
     />
     <h5 className="mt-5">Shipping method</h5>
     <RadioGroup
      className="col-span-2 gap-0"
      onValueChange={(value) => setShippingMethod(value)}
      defaultValue={shippingMethod}>
      {shippings.map(({ value, name, days, cost }) => (
       <Label
        id={value}
        className={cn(
         "w-full items-start p-3 border-1 duration-300 cursor-pointer last:rounded-b-md first:rounded-t-md",
         value === shippingMethod && "border-primary"
        )}
        key={value}>
        <InputWithLabel
         id={value}
         type="radio"
         mainClass="w-fit"
         label=""
         value={value}
        />
        <div className="flex flex-1 justify-between">
         <div className="flex flex-col">
          <span className="">{name}</span>
          <span className="text-xs text-muted-foreground">{days}</span>
         </div>
         ${cost}
        </div>
       </Label>
      ))}
     </RadioGroup>
     <h5 className="mt-5">Payment</h5>
     <RadioGroup
      className="col-span-2 rounded-md gap-0"
      onValueChange={(value) => setPaymentMethod(value)}
      defaultValue={paymentMethod}>
      {payments.map(({ value, name }) => (
       <div
        key={value}
        className={cn(
         "last:[&>label]:rounded-b-md first:[&>label]:rounded-t-md duration-300"
        )}>
        <Label
         id={value}
         className={cn(
          "w-full items-start p-3 cursor-pointer border-1",
          value === paymentMethod && "border-primary"
         )}>
         <InputWithLabel
          id={value}
          type="radio"
          mainClass="w-fit"
          label=""
          value={value}
         />
         <span className="">{name}</span>
        </Label>
        <AnimatePresence>
         {paymentMethod === "creditCard" && (
          <m.div
           initial={{
            height: 0,
           }}
           animate={{
            height: "auto",
           }}
           exit={{
            height: 0,
           }}
           className="overflow-hidden">
           {value === "creditCard" && (
            <div className="p-3 border-x-1 grid grid-cols-2 gap-3">
             <InputWithLabel
              label=""
              placeholder="Card number"
              id=""
              type="text"
              mainClass="col-span-2 !appearance-none"
              className="!appearance-none"
              Icon={CreditCard}
             />
             <InputWithLabel
              label=""
              placeholder="Expiration data(MM/YY)"
              id=""
              type="text"
             />
             <InputWithLabel
              label=""
              placeholder="Security code"
              id=""
              type="text"
              Icon={LockIcon}
             />
             <InputWithLabel
              label=""
              placeholder="Name on card"
              id=""
              type="text"
              mainClass="col-span-2"
             />
            </div>
           )}
          </m.div>
         )}
        </AnimatePresence>
        {/* {value === "creditCard" && (
         <m.div
          className="p-3 border-x-1 grid grid-cols-2 gap-3 overflow-hidden"
          layout
          style={{
           height: paymentMethod === "creditCard" ? "auto" : 0,
          }}>
          <InputWithLabel
           label=""
           placeholder="Card number"
           id=""
           type="text"
           mainClass="col-span-2 !appearance-none"
           className="!appearance-none"
           Icon={CreditCard}
          />
          <InputWithLabel
           label=""
           placeholder="Expiration data(MM/YY)"
           id=""
           type="text"
          />
          <InputWithLabel
           label=""
           placeholder="Security code"
           id=""
           type="text"
           Icon={LockIcon}
          />
          <InputWithLabel
           label=""
           placeholder="Name on card"
           id=""
           type="text"
           mainClass="col-span-2"
          />
         </m.div>
        )} */}
       </div>
      ))}
     </RadioGroup>
    </form>
   </CardContent>
   <CardFooter className="hidden lg:block">
    <CardAction className="w-full">
     <Button className="w-full cursor-pointer">Pay Now</Button>
    </CardAction>
   </CardFooter>
  </Card>
 );
};

export default Form;
