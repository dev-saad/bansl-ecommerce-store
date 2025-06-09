import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = {
 id: string;
 name: string;
 price: number;
 quantity: number;
 img: string;
};

type CartState = {
 items: CartItem[];
 addToCart: (item: CartItem) => void;
 removeFromCart: (id: string) => void;
 clearCart: () => void;
 subtotal: () => number;
 updateQuantity: (id: string, quantity: number) => void;
 cartOpen: boolean;
 setCartOpen: (open: boolean) => void;
};

export const useCartStore = create(
 persist<CartState>(
  (set, get) => ({
   items: [],
   addToCart: (item) =>
    set((state) => {
     const exists = state.items.find((i) => i.id === item.id);
     if (exists) {
      return {
       items: state.items.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
       ),
      };
     }
     return { items: [...state.items, item] };
    }),
   removeFromCart: (id) =>
    set((state) => ({
     items: state.items.filter((i) => i.id !== id),
    })),
   clearCart: () => set({ items: [] }),
   subtotal: () =>
    get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
   updateQuantity: (id: string, quantity: number) =>
    set((state) => ({
     items: state.items.map((item) =>
      item.id === id ? { ...item, quantity } : item
     ),
    })),
   cartOpen: false,
   setCartOpen: (open: boolean) => set({ cartOpen: open }),
  }),
  {
   name: "cart-storage",
  }
 )
);
