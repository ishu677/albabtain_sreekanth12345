import { createSlice } from "@reduxjs/toolkit";

interface RememberUsersState {
  data: {};
  loading: "idle" | "pending" | "succeeded" | "failed";
}
const initialState = {
  data: {},
  loading: "idle",
} as RememberUsersState;

const signature = createSlice({
  name: "signature",
  initialState,
  reducers: {
    signatureData(state, action) {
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

export default signature.reducer;

export const { signatureData, clearData } = signature.actions;
