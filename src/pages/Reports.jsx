import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectAttendance } from "../features/attendance/attendanceSlice";
import {
  setSearch,
  setSubject,
  setSemester,
  setDateRange,
} from "../features/filters/filterSlice";
import { Download, FileBarChart } from "lucide-react";

function Reports() {
  const dispatch = useDispatch();

  const records = useSelector(selectAttendance);
  const students = useSelector((state) => state.students.students);
  const subjects = useSelector((state) => state.subjects.subjects);

  const {
    search,
    subject,
    semester,
    startDate,
    endDate,
    threshold,
  } = useSelector((state) => state.filters);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesStudent =
        !search ||
        record.name?.toLowerCase().includes(search.toLowerCase()) ||
        record.studentId?.toLowerCase().includes(search.toLowerCase());

      const matchesSubject =
        subject === "All" || record.subject === subject;

      const matchesSemester =
        semester === "All" || record.semester === semester;

      const matchesStart = !startDate || record.date >= startDate;
      const matchesEnd = !endDate || record.date <= endDate;

      return (
        matchesStudent &&
        matchesSubject &&
        matchesSemester &&
        matchesStart &&
        matchesEnd
      );
    });
  }, [records, search, subject, semester, startDate, endDate]);

  const studentReports = useMemo(() => {
    return students.map((student) => {
      const list = filteredRecords.filter(
        (record) => record.studentId === student.studentId
      );

      const total = list.length;
      const present = list.filter((r) => r.status === "P").length;
      const absent = list.filter((r) => r.status === "A").length;
      const placed = list.filter((r) => r.status === "PL").length;
      const engagement = list.filter((r) => r.status === "E").length;

      const percentage =
        total > 0 ? Math.round((present / total) * 100) : 0;

      return {
        ...student,
        total,
        present,
        absent,
        placed,
        engagement,
        percentage,
      };
    }).filter((student) => student.total > 0);
  }, [students, filteredRecords]);

  const presentCount = filteredRecords.filter(
    (r) => r.status === "P"
  ).length;

  const absentCount = filteredRecords.filter(
    (r) => r.status === "A"
  ).length;

  const placedCount = filteredRecords.filter(
    (r) => r.status === "PL"
  ).length;

  const engagementCount = filteredRecords.filter(
    (r) => r.status === "E"
  ).length;

  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Student Name",
      "Subject",
      "Date",
      "Semester",
      "Section",
      "Status",
    ];

    const rows = filteredRecords.map((r) => [
      r.studentId,
      r.name,
      r.subject,
      r.date,
      r.semester,
      r.section,
      r.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Attendance Reports</h1>
          <p>View student attendance and performance.</p>
        </div>

        <button
          className="primary-btn"
          onClick={exportCSV}
          disabled={filteredRecords.length === 0}
        >
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="stats-grid">
        {[
          { title: "Total Records", value: filteredRecords.length, color: "#6366f1" },
          { title: "Present", value: presentCount, color: "#16a34a" },
          { title: "Absent", value: absentCount, color: "#ef4444" },
          { title: "Placed / Engagement", value: placedCount + engagementCount, color: "#0891b2" },
        ].map((item) => (
          <div className="stat-card" key={item.title}>
            <div
              className="stat-icon"
              style={{ backgroundColor: item.color }}
            >
              <FileBarChart color="white" size={24} />
            </div>
            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="content-card">
        <h2>Report Filters</h2>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search student name or ID"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <select
            value={subject}
            onChange={(e) => dispatch(setSubject(e.target.value))}
          >
            <option value="All">All Subjects</option>
            {subjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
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

          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              dispatch(setDateRange({
                startDate: e.target.value,
                endDate,
              }))
            }
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) =>
              dispatch(setDateRange({
                startDate,
                endDate: e.target.value,
              }))
            }
          />
        </div>

        <p className="filter-hint">
          Attendance percentage = Present records ÷ Total marked records.
        </p>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Total</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Placed</th>
                <th>Engagement</th>
                <th>Percentage</th>
                <th>Alert</th>
              </tr>
            </thead>

            <tbody>
              {studentReports.map((student) => (
                <tr key={student.id}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.total}</td>
                  <td>{student.present}</td>
                  <td>{student.absent}</td>
                  <td>{student.placed}</td>
                  <td>{student.engagement}</td>
                  <td>{student.percentage}%</td>
                  <td>
                    {student.percentage < threshold ? (
                      <span className="warning-label">Low Attendance</span>
                    ) : (
                      <span className="success-label">Good</span>
                    )}
                  </td>
                </tr>
              ))}

              {studentReports.length === 0 && (
                <tr>
                  <td colSpan="9" className="empty-state">
                    No attendance records found.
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

export default Reports;