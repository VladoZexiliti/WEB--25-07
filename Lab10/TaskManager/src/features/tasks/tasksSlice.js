import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = { items: [] };

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action) {
      state.items.push({ id: nanoid(), status: 'todo', ...action.payload });
    },
    updateTask(state, action) {
      const i = state.items.findIndex(t => t.id === action.payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...action.payload };
    },
    deleteTask(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTask, updateTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;