import {
BookOpen,
CalendarDays,
ClipboardCheck,
Bell,
User,
Award,
} from "lucide-react";

import PageHeader from "../../components/common/PageHeader";
import "../../styles/all.css";

function StudentDashboard() {
const metrics = [
{
label: "My Courses",
value: 4,
icon: BookOpen,
tone: "green",
},
{
label: "Attendance",
value: "95%",
icon: ClipboardCheck,
tone: "blue",
},
{
label: "Assignments Due",
value: 3,
icon: CalendarDays,
tone: "amber",
},
{
label: "GPA",
value: "3.8",
icon: Award,
tone: "coral",
},
];

const courses = [
"Web Development",
"Artificial Intelligence",
"Database Systems",
"Software Engineering",
];

return ( 

<div className="page"> <PageHeader
     eyebrow="Student Portal"
     title="Welcome Back"
     description="Track your academic progress, courses, attendance and upcoming activities."
   />

  {/* Student Summary */}
  <section className="metric-grid">
    {metrics.map(({ icon: Icon, label, value, tone }) => (
      <article className="metric" key={label}>
        <span className={`metric__icon metric__icon--${tone}`}>
          <Icon size={21} strokeWidth={1.8} />
        </span>

        <div>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      </article>
    ))}
  </section>

  <section className="dashboard-grid">
    {/* My Courses */}
    <article className="chart-panel chart-panel--wide">
      <header className="panel-heading">
        <div>
          <span>Academic Overview</span>
          <h2>My Courses</h2>
        </div>
      </header>

      <ul className="student-course-list">
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </article>

    {/* Profile Snapshot */}
    <article className="chart-panel">
      <header className="panel-heading">
        <div>
          <span>Profile</span>
          <h2>Student Profile</h2>
        </div>
      </header>

      <div className="student-profile">
        <p>
          <User size={16} /> Student Name
        </p>

        <p>
          <strong>ID:</strong> STU001
        </p>

        <p>
          <strong>Department:</strong> Information Technology
        </p>

        <p>
          <strong>Year:</strong> 2
        </p>
      </div>
    </article>
  </section>

  <section className="dashboard-grid">
    {/* Upcoming Tasks */}
    <article className="chart-panel">
      <header className="panel-heading">
        <div>
          <span>Assignments</span>
          <h2>Upcoming Deadlines</h2>
        </div>
      </header>

      <ul className="student-announcements">
        <li>AI Project — Due Friday</li>
        <li>Database Lab Report — Due Monday</li>
        <li>Software Engineering Presentation — Due Wednesday</li>
      </ul>
    </article>

    {/* Announcements */}
    <article className="chart-panel">
      <header className="panel-heading">
        <div>
          <span>Announcements</span>
          <h2>Latest Updates</h2>
        </div>
      </header>

      <ul className="student-announcements">
        <li>
          <Bell size={14} /> Semester exams begin next month.
        </li>

        <li>
          <Bell size={14} /> Room B12 timetable updated.
        </li>

        <li>
          <Bell size={14} /> New AI workshop registration open.
        </li>
      </ul>
    </article>
  </section>

  <section className="dashboard-grid">
    {/* Next Class */}
    <article className="chart-panel chart-panel--wide">
      <header className="panel-heading">
        <div>
          <span>Schedule</span>
          <h2>Next Class</h2>
        </div>
      </header>

      <div className="student-attendance-card">
        <h3>Artificial Intelligence</h3>
        <p>Tomorrow • 09:00 AM • Room B12</p>
      </div>
    </article>
  </section>
</div>


);
}

export default StudentDashboard;
