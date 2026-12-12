import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";

// Load saved students
const loadStudents = () => {
  try {
    return JSON.parse(localStorage.getItem("students")) || [];
  } catch {
    return [];
  }
};

// Fetch sample students from API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    const data = await response.json();

    return data.map((user, index) => ({
      id: index + 1,
      studentId: `STU${String(index + 1).padStart(3, "0")}`,
      name: user.name,
      department: "BCA",
      semester: "7",
      section: "A",
      email: user.email,
    }));
  }
);

const savedStudents = loadStudents();

const studentSlice = createSlice({
  name: "students",

  initialState: {
    students: savedStudents,
    status: savedStudents.length > 0 ? "succeeded" : "idle",
    error: null,
  },

  reducers: {
    addStudent: (state, action) => {
      state.students.push({
        ...action.payload,
        id: Date.now(),
      });
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "succeeded";

        // Keep existing students and add new API students
        const existingIds = new Set(
          state.students.map((student) => student.studentId)
        );

        const newStudents = action.payload.filter(
          (student) => !existingIds.has(student.studentId)
        );

        state.students.push(...newStudents);
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentSlice.actions;

export const selectStudents = (state) => state.students.students;

export const selectStudentCount = createSelector(
  [selectStudents],
  (students) => students.length
);

export default studentSlice.reducer;