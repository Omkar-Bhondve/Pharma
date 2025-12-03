# Redux Folder Structure

This directory contains the Redux state management configuration.

## Structure

- **store.js**: The main Redux store configuration.
- **slices/**: This directory should contain your Redux slices. Each slice should manage a specific feature's state (e.g., `authSlice.js`, `cartSlice.js`, `productSlice.js`).

## Usage

To create a new slice:

1. Create a file in `slices/` (e.g., `counterSlice.js`).
2. Define your slice using `createSlice`.
3. Export the actions and the reducer.
4. Import the reducer in `store.js` and add it to the `reducer` object.
