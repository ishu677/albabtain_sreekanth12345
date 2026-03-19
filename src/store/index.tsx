import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CommonReducer from "./slices/commonSlice";
import accountSclice from "./slices/accountSlice";
import userSlice from "./slices/userSlice";
import rememberSlice from "./slices/rememberSlice";
import signatureSlice from "./slices/signatureSlice";
//import thunkMiddleware from "redux-thunk";

const persistConfig = {
  key: "root",
  version: 1,
  storage: AsyncStorage,
};

const reducers = combineReducers({
  common: CommonReducer,
  account: accountSclice,
  user: userSlice,
  remember: rememberSlice,
  signature: signatureSlice,
});

const persistedReducer = persistReducer(persistConfig, reducers);

const store: any = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
export type AppDispatch = typeof store.dispatch;

export default store;
