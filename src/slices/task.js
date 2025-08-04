import { createSlice } from '@reduxjs/toolkit';
export const initialState = {
  tasks: [],
  loading: false,
  error: false,
};
const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    getTasks: (state, action) => {
      state.tasks = action.payload;
      state.loading = true;
      state.error = false;
    },
    createTask: (state, action) => {
      state.tasks.unshift(action.payload);
      state.loading = false;
    },
    editTask: (state, action) => {
      state.tasks = state.tasks.map((task) => {
        const nTask = { ...task };
        if(nTask.id === action.payload.id) {
            nTask.isDone = action.payload.isDone;
            return nTask;
        }
        return nTask;
    });
      state.loading = false;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload.id);
      state.loading = false;
    },
  },
});
export const { createTask, deleteTask, getTasks, editTask } = taskSlice.actions;
export default taskSlice.reducer;