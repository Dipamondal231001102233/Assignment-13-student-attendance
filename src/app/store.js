import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filtersReducer from "../features/filters/filterSlice";
import subjectsReducer from "../features/subjects/subjectSlice";

import loggerMiddleware from "../middleware/loggerMiddleware";

const persistenceMiddleware = (storeAPI) => (next) => (action) => {
  const result = next(action);

  const state = storeAPI.getState();

  localStorage.setItem(
    "attendance",
    JSON.stringify(state.attendance.records)
  );

  localStorage.setItem(
    "students",
    JSON.stringify(state.students.students)
  );

  localStorage.setItem(
    "subjects",
    JSON.stringify(state.subjects.subjects)
  );

  return result;
};

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
    subjects: subjectsReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggerMiddleware,
      persistenceMiddleware
    ),
});