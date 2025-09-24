import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import numberReducer from "./numberSlice";
import themeReducer from "./themeSlice";
import viewReducer from "./viewSlice";
import menuReducer from "./menuSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,number: numberReducer,theme: themeReducer,view: viewReducer,menu: menuReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
