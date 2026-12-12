import { createSlice } from "@reduxjs/toolkit";

// Load saved subjects from localStorage
const loadSubjects = () => {
  try {
    const savedSubjects = JSON.parse(
      localStorage.getItem("subjects")
    );

    return Array.isArray(savedSubjects)
      ? savedSubjects
      : [
          "Data Science",
          "Cloud Computing",
          "React JS",
          "Computer Vision",
          "Database Management",
        ];
  } catch {
    return [
      "Data Science",
      "Cloud Computing",
      "React JS",
      "Computer Vision",
      "Database Management",
    ];
  }
};

const subjectSlice = createSlice({
  name: "subjects",

  initialState: {
    subjects: loadSubjects(),
  },

  reducers: {
    addSubject: (state, action) => {
      const subject = action.payload.trim();

      if (
        subject &&
        !state.subjects.some(
          (item) =>
            item.toLowerCase() === subject.toLowerCase()
        )
      ) {
        state.subjects.push(subject);
      }
    },

    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(
        (subject) => subject !== action.payload
      );
    },
  },
});

export const { addSubject, deleteSubject } =
  subjectSlice.actions;

export const selectSubjects = (state) =>
  state.subjects.subjects;

export default subjectSlice.reducer;