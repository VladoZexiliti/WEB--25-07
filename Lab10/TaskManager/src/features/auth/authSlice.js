import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  currentUserId: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register(state, action) {
      const { email, password, name } = action.payload;
      if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase())) return;
      const user = { id: nanoid(), email, password, name: name || email, role: 'user' };
      state.users.push(user);
      state.currentUserId = user.id;
    },
    login(state, action) {
      const { email, password } = action.payload;
      const user = state.users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (user) state.currentUserId = user.id;
    },
    logout(state) {
      state.currentUserId = null;
    },
    updateProfile(state, action) {
      const u = state.users.find(x => x.id === state.currentUserId);
      if (u) Object.assign(u, action.payload);
    },
    updateUser(state, action) {
      const i = state.users.findIndex(u => u.id === action.payload.id);
      if (i !== -1) {
        state.users[i] = { ...state.users[i], ...action.payload };
      }
    },
    deleteUser(state, action) {
      state.users = state.users.filter(u => u.id !== action.payload);
      if (state.currentUserId === action.payload) state.currentUserId = null;
    },
  },
});

export const {
  register,
  login,
  logout,
  updateProfile,
  updateUser,
  deleteUser,
} = authSlice.actions;

export const selectCurrentUser = s =>
  s.auth.users.find(u => u.id === s.auth.currentUserId) || null;

export default authSlice.reducer;