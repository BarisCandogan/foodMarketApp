import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductModel } from '../../../types/models/product.model';

export type CartType = 'food' | 'market';

type CartItem = ProductModel & { quantity: number };

interface CartState {
  food: CartItem[];
  market: CartItem[];
}

const initialState: CartState = {
  food: [],
  market: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ type: CartType; item: CartItem }>,
    ) => {
      const { type, item } = action.payload;
      const existingItem = state[type].find(i => i.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state[type].push(item);
      }
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ type: CartType; id: number }>,
    ) => {
      const { type, id } = action.payload;
      state[type] = state[type].filter(item => item.id !== id);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ type: CartType; id: number; quantity: number }>,
    ) => {
      const { type, id, quantity } = action.payload;
      const item = state[type].find(i => i.id === id);
      if (item) {
        item.quantity = quantity;
      }
    },
    clearCart: (state, action: PayloadAction<CartType>) => {
      state[action.payload] = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
