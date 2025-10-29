// store/officeSlice.ts
import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface OfficeState {
  checkedOfficeIds: string[];
}

const initialState: OfficeState = {
  checkedOfficeIds: [],
};

const officeSlice = createSlice({
  name: 'office',
  initialState,
  reducers: {
    addOfficeId: (state, action: PayloadAction<string>) => {
      // Tambahkan office_id jika belum ada
      if (!state.checkedOfficeIds.includes(action.payload)) {
        state.checkedOfficeIds.push(action.payload);
      }
    },
    removeOfficeId: (state, action: PayloadAction<string>) => {
      // Hapus office_id jika sudah ada
      state.checkedOfficeIds = state.checkedOfficeIds.filter(
        id => id !== action.payload
      );
    },
  },
});

export const {addOfficeId, removeOfficeId} = officeSlice.actions;
export default officeSlice.reducer;
