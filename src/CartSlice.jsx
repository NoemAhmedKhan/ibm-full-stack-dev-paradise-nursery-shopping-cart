import { createSlice, configureStore } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      const existing = state.items.find((item) => item.name === plant.name);
      if (!existing) {
        state.items.push({ ...plant, quantity: 1 });
      }
    },
    updateQuantity: (state, action) => {
      const { name, amount } = action.payload;
      const target = state.items.find((item) => item.name === name);
      if (!target) return;

      const nextQty = target.quantity + amount;
      if (nextQty <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
      } else {
        target.quantity = nextQty;
      }
    },
    removeItem: (state, action) => {
      const name = action.payload;
      state.items = state.items.filter((item) => item.name !== name);
    },
  },
});

export const { addItem, updateQuantity, removeItem } = cartSlice.actions;
export default cartSlice.reducer;

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});