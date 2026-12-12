import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",

  initialState: {
    search: "",
    department: "All",
    semester: "7",
    section: "All",
    subject: "All",
    date: new Date().toISOString().split("T")[0],
    startDate: "",
    endDate: "",
    threshold: 45,
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setSubject: (state, action) => {
      state.subject = action.payload;
    },

    setDate: (state, action) => {
      state.date = action.payload;
    },

    setDateRange: (state, action) => {
      state.startDate = action.payload.startDate;
      state.endDate = action.payload.endDate;
    },

    setThreshold: (state, action) => {
      state.threshold = action.payload;
    },

    resetFilters: (state) => {
      state.search = "";
      state.department = "All";
      state.semester = "All";
      state.section = "All";
      state.subject = "All";
      state.startDate = "";
      state.endDate = "";
    },
  },
});

export const {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setDate,
  setDateRange,
  setThreshold,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;