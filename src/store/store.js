// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../reducers/index'; // Adaptez le chemin

const store = configureStore({
  reducer: counterReducer,
});

export default store;
