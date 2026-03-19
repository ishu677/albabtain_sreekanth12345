import { createSlice } from "@reduxjs/toolkit";

interface RememberUsersState {
  data: {};
  loading: "idle" | "pending" | "succeeded" | "failed";
}
const initialState = {
  data: {},
  loading: "idle",
} as RememberUsersState;

const remember = createSlice({
  name: "remember",
  initialState,
  reducers: {
    rememberData(state, action) {
      return {
        ...state,
        data: action.payload,
      };
    },
    clearData(state: any) {
      return {
        ...state,
        data: {},
      };
    },
  },
});

export default remember.reducer;

export const { rememberData, clearData } = remember.actions;
