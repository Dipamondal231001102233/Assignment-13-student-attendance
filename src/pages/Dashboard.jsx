import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../features/students/studentSlice";
import { selectAttendanceSummary } from "../features/attendance/attendanceSlice";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Users,
  ClipboardCheck,
  UserCheck,
  UserX,
} from "lucide-react";

function Dashboard() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const studentStatus = useSelector(
    (state) => state.students.status
  );

  const studentError = useSelector(
    (state) => state.students.error
  );

  const summary = useSelector(selectAttendanceSummary);

  const threshold = useSelector(
    (state) => state.filters.threshold
  );

  useEffect(() => {
   if (studentStatus === "idle" || studentStatus === "failed") {
  dispatch(fetchStudents());
}
  }, [dispatch, studentStatus]);

  const attendancePercentage =
    summary.total > 0
      ? Math.round((summary.present / summary.total) * 100)
      : 0;

  const cards = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "#6366f1",
    },
    {
      title: "Present",
      value: summary.present,
      icon: UserCheck,
      color: "#16a34a",
    },
    {
      title: "Absent",
      value: summary.absent,
      icon: UserX,
      color: "#ef4444",
    },
    {
      title: "Attendance Rate",
      value: `${attendancePercentage}%`,
      icon: ClipboardCheck,
      color: "#0891b2",
    },
  ];

  const chartData = [
    { name: "Present", value: summary.present, color: "#16a34a" },
    { name: "Absent", value: summary.absent, color: "#ef4444" },
    {
      name: "Internship Placed",
      value: summary.placed,
      color: "#6366f1",
    },
    {
      name: "Official Engagement",
      value: summary.engagement,
      color: "#f59e0b",
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome to your Student Attendance Management System.
          </p>
        </div>
      </div>

      {studentStatus === "loading" && (
        <p>Loading students...</p>
      )}

      {studentStatus === "failed" && (
        <p className="error-message">
          Could not load students: {studentError}
        </p>
      )}

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>
              <div
                className="stat-icon"
                style={{ backgroundColor: card.color }}
              >
                <Icon size={24} color="white" />
              </div>

              <div>
                <p>{card.title}</p>
                <h2>{card.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="content-card">
          <h2>Attendance Overview</h2>

          {chartData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {chartData.map((item) => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p>No attendance records available yet.</p>
          )}
        </div>

        <div className="content-card">
          <h2>Attendance Summary</h2>

          <div className="summary-row">
            <span>Total Records</span>
            <strong>{summary.total}</strong>
          </div>

          <div className="summary-row">
            <span>Present</span>
            <strong>{summary.present}</strong>
          </div>

          <div className="summary-row">
            <span>Absent</span>
            <strong>{summary.absent}</strong>
          </div>

          <div className="summary-row">
            <span>Internship Placed</span>
            <strong>{summary.placed}</strong>
          </div>

          <div className="summary-row">
            <span>Official Engagement</span>
            <strong>{summary.engagement}</strong>
          </div>

          <div className="threshold-box">
            <strong>
              Low Attendance Threshold: {threshold}%
            </strong>
            <p>
              Students below this percentage need attention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;