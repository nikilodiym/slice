import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../currentlySlice';

export const store = configureStore({
    reducer: {
        auth: authReducer
    }
});