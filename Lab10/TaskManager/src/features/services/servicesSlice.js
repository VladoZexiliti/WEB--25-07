import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = { items: [] };

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    addService(state, action) {
      state.items.push({ id: nanoid(), ...action.payload });
    },
    updateService(state, action) {
      const i = state.items.findIndex(s => s.id === action.payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...action.payload };
    },
    deleteService(state, action) {
      state.items = state.items.filter(s => s.id !== action.payload);
    },
  },
});

export const { addService, updateService, deleteService } = servicesSlice.actions;
export default servicesSlice.reducer;