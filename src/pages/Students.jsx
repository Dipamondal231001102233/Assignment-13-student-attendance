import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentSlice";

import {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filterSlice";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const { search, department, semester, section } =
    useSelector((state) => state.filters);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    studentId: "",
    name: "",
    department: "BCA",
    semester: "7",
    section: "A",
    email: "",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.studentId.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || student.department === department;

    const matchesSemester =
      semester === "All" ||
      String(student.semester) === String(semester);

    const matchesSection =
      section === "All" || student.section === section;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesSemester &&
      matchesSection
    );
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      dispatch(
        updateStudent({
          ...form,
          id: editingId,
        })
      );
    } else {
      dispatch(addStudent(form));
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setForm({
      studentId: student.studentId,
      name: student.name,
      department: student.department,
      semester: String(student.semester),
      section: student.section,
      email: student.email,
    });

    setEditingId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch(deleteStudent(id));
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Students</h1>
          <p>Manage your registered students.</p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Student
        </button>
      </div>

      <div className="content-card">
        <div className="filter-bar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name or student ID..."
              value={search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
            />
          </div>

          <select
            value={department}
            onChange={(e) => dispatch(setDepartment(e.target.value))}
          >
            <option value="All">All Departments</option>
            <option value="BCA">BCA</option>
            <option value="BBA">BBA</option>
            <option value="B.Tech">B.Tech</option>
          </select>

          <select
            value={semester}
            onChange={(e) => dispatch(setSemester(e.target.value))}
          >
            <option value="All">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <option key={item} value={String(item)}>
                Semester {item}
              </option>
            ))}
          </select>

          <select
            value={section}
            onChange={(e) => dispatch(setSection(e.target.value))}
          >
            <option value="All">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>

        {showForm && (
          <form className="student-form" onSubmit={handleSubmit}>
            <h2>
              {editingId !== null ? "Edit Student" : "Add New Student"}
            </h2>

            <div className="form-grid">
              <input
                name="studentId"
                placeholder="Student ID"
                value={form.studentId}
                onChange={handleChange}
                required
              />

              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <select
                name="department"
                value={form.department}
                onChange={handleChange}
              >
                <option value="BCA">BCA</option>
                <option value="BBA">BBA</option>
                <option value="B.Tech">B.Tech</option>
              </select>

              <select
                name="semester"
                value={form.semester}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                  <option key={item} value={String(item)}>
                    Semester {item}
                  </option>
                ))}
              </select>

              <select
                name="section"
                value={form.section}
                onChange={handleChange}
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId !== null ? "Update Student" : "Save Student"}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={handleCancel}
              >
                <X size={16} /> Cancel
              </button>
            </div>
          </form>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.section}</td>
                  <td>{student.email}</td>

                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="icon-btn edit-btn"
                        onClick={() => handleEdit(student)}
                        title="Edit Student"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="icon-btn delete-btn"
                        onClick={() => handleDelete(student.id)}
                        title="Delete Student"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="table-count">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </div>
    </div>
  );
}

export default Students;