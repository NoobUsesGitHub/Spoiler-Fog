import type { User } from '@/types/user.type';
import { loadUsername } from '@/utils/session';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// null = signed out. Making "signed out" an explicit value means TypeScript
// forces every reader of `username` to handle that case.
type UserState = {
  username: User['username'] | null;
};

const initialState: UserState = {
  // Read once at startup, so a reload keeps you signed in (US-01)
  username: loadUsername()
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    signOut: (state) => {
      state.username = null;
    }
  }
});

export const { signIn, signOut } = userSlice.actions;

export default userSlice.reducer;
