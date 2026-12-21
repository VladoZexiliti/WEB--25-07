import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = { items: [] };

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    addNews(state, action) {
      state.items.unshift({ id: nanoid(), ...action.payload });
    },
    updateNews(state, action) {
      const i = state.items.findIndex(n => n.id === action.payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...action.payload };
    },
    deleteNews(state, action) {
      state.items = state.items.filter(n => n.id !== action.payload);
    },
  },
});

export const { addNews, updateNews, deleteNews } = newsSlice.actions;
export default newsSlice.reducer;