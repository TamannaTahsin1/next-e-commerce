'use client'

import { createSlice } from "@reduxjs/toolkit";
import { useToast } from "@/components/ui/use-toast";
// Function to get the initial cart state from localStorage
let initialState;

if (typeof window !== 'undefined') {
	try {
		const cartItem = JSON.parse(localStorage.getItem("cartItem"));
		initialState = cartItem ? cartItem : { items: [], totalItem: 0 };
	} catch (error) {
		console.error("Failed to parse cart from localStorage:", error);
		initialState = { items: [], totalItem: 0 };
	}
} else {
	// Fallback initial state for server-side rendering
	initialState = { items: [], totalItem: 0 };
}



export const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action) => {
			const existingItemIndex = state.items.findIndex((item) => item.id === action.payload.id);
			// Item does  exist, so it increase the quantity of existed item
			if (existingItemIndex !== -1) {
				state.items[existingItemIndex].quantity += 1;
			} else {
				state.totalItem = 1;
				state.items.push(action.payload);
			}
			//  Calculate the total quantity of all items
			const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);

			//  Update the total quantity in the cart data
			state.totalItem = totalQuantity;
			localStorage.setItem("cartItem", JSON.stringify(state));

		},


		cartIncrement: (state, action) => {
			const existingItemIndex = state.items.findIndex((item) => item.id === action.payload);
			if (existingItemIndex !== -1) {
				state.items[existingItemIndex].quantity += 1;
			}
			//  Calculate the total quantity of all items
			const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);

			//  Update the total quantity in the cart data
			state.totalItem = totalQuantity;
			localStorage.setItem("cartItem", JSON.stringify(state));
		},


		cartDecrement: (state, action) => {
			const existingItemIndex = state.items.findIndex((item) => item.id === action.payload);
			if (existingItemIndex !== -1) {
				state.items[existingItemIndex].quantity -= 1;
			}
			//  Calculate the total quantity of all items
			const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);

			//  Update the total quantity in the cart data
			state.totalItem = totalQuantity;
			localStorage.setItem("cartItem", JSON.stringify(state));
		},

		// remove from cart
		removeFromCart: (state, action) => {
			const itemIdToRemove = action.payload;
			state.items = state.items.filter(item => item.id !== itemIdToRemove);
			const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
			state.totalItem = totalQuantity;
			localStorage.setItem("cartItem", JSON.stringify(state));
		},
	},
});

export const { cartIncrement, cartDecrement, addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
