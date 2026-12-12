import { describe, it, expect } from "vitest";

import studentReducer, {
  addStudent,
  updateStudent,
  deleteStudent,
  selectStudentCount,
} from "../features/students/studentSlice";

describe("Student Redux Slice", () => {
  const initialState = {
    students: [],
    status: "idle",
    error: null,
  };

  it("should add a student", () => {
    const student = {
      studentId: "STU101",
      name: "Test Student",
      department: "BCA",
      semester: "7",
      section: "A",
      email: "test@example.com",
    };

    const state = studentReducer(
      initialState,
      addStudent(student)
    );

    expect(state.students).toHaveLength(1);
    expect(state.students[0].name).toBe("Test Student");
  });

  it("should update a student", () => {
    const state = {
      ...initialState,
      students: [
        {
          id: 1,
          studentId: "STU101",
          name: "Old Name",
        },
      ],
    };

    const updatedState = studentReducer(
      state,
      updateStudent({
        id: 1,
        studentId: "STU101",
        name: "New Name",
      })
    );

    expect(updatedState.students[0].name).toBe("New Name");
  });

  it("should delete a student", () => {
    const state = {
      ...initialState,
      students: [
        {
          id: 1,
          studentId: "STU101",
          name: "Test Student",
        },
      ],
    };

    const updatedState = studentReducer(
      state,
      deleteStudent(1)
    );

    expect(updatedState.students).toHaveLength(0);
  });

  it("should return the student count", () => {
    const state = {
      students: {
        students: [
          { id: 1, name: "Student 1" },
          { id: 2, name: "Student 2" },
        ],
      },
    };

    expect(selectStudentCount(state)).toBe(2);
  });
});