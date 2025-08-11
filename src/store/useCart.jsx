import { create } from "zustand";

// addToCart +, removeFromCart +, updateQuantity, getTotalPrice + , clearCart +

const useCart = create((set, get) => ({
  items: [],
  totalItems: 0,

  addToCart: (product) => {
    const { items, totalItems } = get();
    const existingItem = items.find((item) => item.id === product.id);

    if (existingItem) {
      set({
        items: items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
        totalItems: totalItems + 1,
      });
    } else {
      set({
        items: [...items, { ...product, quantity: 1 }],
        totalItems: totalItems + 1,
      });
    }
  },



  removeFromCart: (productId) => {
    const { items, totalItems } = get();
    const product = items.find((item) => item.id === productId);

    if (product) {
      set({
        items: items.filter((item) => item.id !== productId),
        totalItems: totalItems - product.quantity,
      });
    }
  },

  

  getTotalPrice: () => {
    const { items } = get();

    const totalPrice = items.reduce(
      (total, { price, quantity }) => total + price * quantity,
      0
    );

    return totalPrice;
  },

  updateQuantity:(productId,quantity)=>{
    const {items,removeFromCart,totalItems}=get()
    const oldItem=items.find((item)=> item.id === productId)
    if(quantity===0){
    removeFromCart(productId)
      return;
    }
    set({
      items:items.map((item)=>item.id===productId ? {...item ,quantity:quantity} : item),
      totalItems:totalItems - (oldItem?.quantity || 0  ) + quantity,
    })
  }
,

  clearCart: () => set({ items: [], totalItems: 0 }),

}));

export default useCart;
