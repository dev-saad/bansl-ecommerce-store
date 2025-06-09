import { payments, shippings } from "@/lib/siteData";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CheckoutState = {
 shippingMethod: string;
 setShippingMethod: (method: string) => void;
 paymentMethod: string;
 setPaymentMethod: (method: string) => void;
};

export const useCheckoutStore = create(
 persist<CheckoutState>(
  (set) => ({
   shippingMethod: shippings[0].value,
   setShippingMethod: (method) => set({ shippingMethod: method }),
   paymentMethod: payments[0].value,
   setPaymentMethod: (method) => set({ paymentMethod: method }),
  }),
  {
   name: "checkout-store", // localStorage key
  }
 )
);
