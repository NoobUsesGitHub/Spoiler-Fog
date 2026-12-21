import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '@/store/slices/counter.slice';
import userReducer from '@/store/slices/user.slice';
import { pokemonApi } from './apis/pokemon.api';
import { usersApi } from './apis/users.api';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import { saveUsername } from '@/utils/session';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware, usersApi.middleware)
});

setupListeners(store.dispatch);

// Persist the signed-in username after every state change.
// This lives here, not in the reducer, because reducers must be pure (no side effects).
store.subscribe(() => saveUsername(store.getState().user.username));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
