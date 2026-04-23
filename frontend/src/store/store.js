import { configureStore } from '@reduxjs/toolkit';
import interactionsReducer from './slices/interactionsSlice';
import hcpReducer from './slices/hcpSlice';
import agentReducer from './slices/agentSlice';

export const store = configureStore({
  reducer: {
    interactions: interactionsReducer,
    hcp: hcpReducer,
    agent: agentReducer,
  },
});

export default store;
