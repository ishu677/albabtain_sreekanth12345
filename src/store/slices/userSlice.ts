import { createSlice } from "@reduxjs/toolkit";

interface UsersState {
  data: {};
  loading: "idle" | "pending" | "succeeded" | "failed";
}
const initialState = {
  data: {},
  loading: "idle",
} as UsersState;

const user = createSlice({
  name: "authUser",
  initialState,
  reducers: {
    userData(state, action) {
      return {
        ...state,
        data: action.payload,
      };
    },
    logOut(state: any) {
      return {
        ...state,
        data: {},
      };
      //state.data = {};
    },
  },
  extraReducers: (builder) => {
    builder.addCase("LOGOUT", (state) => {
      Object.assign(state, initialState);
    });
  },
});

export default user.reducer;

export const { userData, logOut } = user.actions;
