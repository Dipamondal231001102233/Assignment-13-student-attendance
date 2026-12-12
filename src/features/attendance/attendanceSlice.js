import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (record) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return record;
  }
);

const loadAttendance = () => {
  try {
    return JSON.parse(localStorage.getItem("attendance")) || [];
  } catch {
    return [];
  }
};

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: loadAttendance(),
    status: "idle",
    error: null,
  },

  reducers: {
    markAttendance: (state, action) => {
      const record = action.payload;

      const existing = state.records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date
      );

      if (existing) {
        existing.status = record.status;
        existing.semester = record.semester;
        existing.section = record.section;
      } else {
        state.records.push({
          ...record,
          id: Date.now() + Math.random(),
        });
      }
    },

    updateAttendance: (state, action) => {
      const record = action.payload;

      const existing = state.records.find(
        (item) => item.id === record.id
      );

      if (existing) {
        existing.status = record.status;
      }
    },

    clearAttendance: (state) => {
      state.records = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(saveAttendance.fulfilled, (state, action) => {
        state.status = "succeeded";

        const record = action.payload;

        const existing = state.records.find(
          (item) =>
            item.studentId === record.studentId &&
            item.subject === record.subject &&
            item.date === record.date
        );

        if (existing) {
          existing.status = record.status;
        } else {
          state.records.push({
            ...record,
            id: Date.now() + Math.random(),
          });
        }
      })
      .addCase(saveAttendance.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  markAttendance,
  updateAttendance,
  clearAttendance,
} = attendanceSlice.actions;

export const selectAttendance = (state) =>
  state.attendance.records;

export const selectAttendanceSummary = createSelector(
  [selectAttendance],
  (records) => ({
    total: records.length,
    present: records.filter((r) => r.status === "P").length,
    absent: records.filter((r) => r.status === "A").length,
    placed: records.filter((r) => r.status === "PL").length,
    engagement: records.filter((r) => r.status === "E").length,
  })
);

export const selectAttendancePercentage = (studentId) =>
  createSelector(
    [selectAttendance],
    (records) => {
      const studentRecords = records.filter(
        (r) => r.studentId === studentId
      );

      if (studentRecords.length === 0) return 0;

      const present = studentRecords.filter(
        (r) => r.status === "P"
      ).length;

      return Math.round(
        (present / studentRecords.length) * 100
      );
    }
  );

export default attendanceSlice.reducer;