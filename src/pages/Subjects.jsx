import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSubject, deleteSubject } from "../features/subjects/subjectSlice";
import { Plus, Trash2, BookOpen } from "lucide-react";

function Subjects() {
  const dispatch = useDispatch();
  const subjects = useSelector((state) => state.subjects.subjects);
  const [subjectName, setSubjectName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = subjectName.trim();

    if (!name) return;

    if (
      subjects.some(
        (subject) => subject.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert("This subject already exists.");
      return;
    }

    dispatch(addSubject(name));
    setSubjectName("");
  };

  const handleDelete = (subject) => {
    if (window.confirm(`Delete ${subject}?`)) {
      dispatch(deleteSubject(subject));
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Subject Management</h1>
          <p>Add and manage academic subjects.</p>
        </div>
      </div>

      <div className="content-card">
        <h2>
          <BookOpen size={21} /> Add New Subject
        </h2>

        <form className="filter-bar" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter subject name"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            <Plus size={18} /> Add Subject
          </button>
        </form>

        <h2>Registered Subjects ({subjects.length})</h2>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((subject) => (
                <tr key={subject}>
                  <td>{subject}</td>
                  <td>
                    <button
                      type="button"
                      className="icon-btn delete-btn"
                      onClick={() => handleDelete(subject)}
                      title="Delete Subject"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {subjects.length === 0 && (
                <tr>
                  <td colSpan="2" className="empty-state">
                    No subjects registered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Subjects;