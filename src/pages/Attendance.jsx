import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  markAttendance,
  selectAttendance,
} from "../features/attendance/attendanceSlice";

import {
  setDate,
  setSubject,
  setSemester,
  setSection,
} from "../features/filters/filterSlice";

import { CalendarCheck } from "lucide-react";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const records = useSelector(selectAttendance);

  const { date, subject, semester, section } = useSelector(
    (state) => state.filters
  );

  // Filter students by semester and section
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSemester =
        semester === "All" ||
        String(student.semester) === String(semester);

      const matchesSection =
        section === "All" ||
        String(student.section).toUpperCase() ===
          String(section).toUpperCase();

      return matchesSemester && matchesSection;
    });
  }, [students, semester, section]);

  // Find attendance status
  const getStatus = (studentId) => {
    const record = records.find(
      (item) =>
        item.studentId === studentId &&
        item.subject === subject &&
        item.date === date
    );

    return record?.status || "";
  };

  // Mark or update attendance
  const handleStatusChange = (student, status) => {
    dispatch(
      markAttendance({
        studentId: student.studentId,
        name: student.name,
        subject,
        date,
        semester: String(student.semester),
        section: student.section,
        status,
      })
    );
  };

  const statusLabels = {
    P: "Present",
    A: "Absent",
    PL: "Internship Placed",
    E: "Official Engagement",
  };

  const markedCount = filteredStudents.filter(
    (student) => getStatus(student.studentId) !== ""
  ).length;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Attendance</h1>
          <p>Mark and manage daily student attendance.</p>
        </div>
      </div>

      <div className="content-card">
        <h2>
          <CalendarCheck size={21} /> Attendance Settings
        </h2>

        <div className="filter-bar attendance-filters">
          <div className="filter-group">
            <label>Select Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) =>
                dispatch(setDate(e.target.value))
              }
            />
          </div>

          <div className="filter-group">
            <label>Select Subject</label>
            <select
              value={subject}
              onChange={(e) =>
                dispatch(setSubject(e.target.value))
              }
            >
              <option value="All">Select Subject</option>
              {subjects.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Semester</label>
            <select
              value={semester}
              onChange={(e) =>
                dispatch(setSemester(e.target.value))
              }
            >
              <option value="All">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <option key={item} value={String(item)}>
                  Semester {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Section</label>
            <select
              value={section}
              onChange={(e) =>
                dispatch(setSection(e.target.value))
              }
            >
              <option value="All">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>
        </div>

        {subject === "All" ? (
          <p className="empty-state">
            Please select a subject to mark attendance.
          </p>
        ) : (
          <>
            <div className="attendance-progress">
              <span>
                Total Students: {filteredStudents.length}
              </span>

              <span>
                Marked: {markedCount}/{filteredStudents.length}
              </span>
            </div>

            {filteredStudents.length === 0 ? (
              <p className="empty-state">
                No students registered in this semester and section.
                Please check the student records.
              </p>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Student ID</th>
                      <th>Student Name</th>
                      <th>Attendance Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStudents.map((student) => {
                      const currentStatus = getStatus(
                        student.studentId
                      );

                      return (
                        <tr key={student.id}>
                          <td>{student.studentId}</td>
                          <td>{student.name}</td>
                          <td>
                            <div className="status-buttons">
                              {Object.entries(statusLabels).map(
                                ([code, label]) => (
                                  <button
                                    key={code}
                                    type="button"
                                    title={label}
                                    className={`status-btn ${
                                      currentStatus === code
                                        ? `selected status-${code.toLowerCase()}`
                                        : ""
                                    }`}
                                    onClick={() =>
                                      handleStatusChange(
                                        student,
                                        code
                                      )
                                    }
                                  >
                                    {code}
                                  </button>
                                )
                              )}
                            </div>

                            <small>
                              {currentStatus
                                ? statusLabels[currentStatus]
                                : "Not marked"}
                            </small>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Attendance;