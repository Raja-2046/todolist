import { configureStore } from "@reduxjs/toolkit";
import taskSlice from "./slices/task";
export const store =  configureStore({
 reducer: {
  task: taskSlice,
 },
});