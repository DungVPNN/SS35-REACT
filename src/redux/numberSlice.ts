import { createSlice } from "@reduxjs/toolkit";

interface NumberState {
  list: number[];
}

const initialState: NumberState = {
  list: [],
};

const numberSlice = createSlice({
  name: "number",
  initialState,
  reducers: {
    generateRandomNumbers: (state) => {
      const newList = Array.from({ length: 4 }, () =>
        Math.floor(Math.random() * 10) + 1
      );
      state.list = newList;
    },
  },
});

export const { generateRandomNumbers } = numberSlice.actions;
export default numberSlice.reducer;
