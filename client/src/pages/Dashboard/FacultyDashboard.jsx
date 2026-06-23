import { useMemo } from "react";
import {
ArrowRight,
BookOpen,
ClipboardCheck,
RefreshCw,
TrendingUp,
Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
Bar,
BarChart,
CartesianGrid,
Cell,
Pie,
PieChart,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis,
} from "recharts";

import DataState from "../../components/common/DataState";
import PageHeader from "../../components/common/PageHeader";
import useResource from "../../hooks/useResource";
import "../../styles/all.css";
import { attendanceApi, studentsApi } from "../../services/api";

const chartColors = [
"#2f6b57",
"#e27d60",
"#d7a93f",
"#6487a8",
"#8773a7",
];

function countBy(items, field) {
return Object.entries(
items.reduce((counts, item) => {
const value = item[field]?.trim() || "Not set";
counts[value] = (counts[value] || 0) + 1;
return counts;
}, {})
).map(([name, value]) => ({ name, value }));
}

function FacultyDashboard() {
const students = useResource(studentsApi);
const attendance = useResource(attendanceApi);

const courseData = useMemo(
() =>
countBy(students.data, "course").sort(
(a, b) => b.value - a.value
),
[students.data]
);

const attendanceData = useMemo(
() =>
countBy(attendance.data, "status").sort(
(a, b) => b.value - a.value
),
[attendance.data]
);

const presentCount = attendance.data.filter(
(record) =>
record.status?.toLowerCase() === "present"
).length;

const presentRate = attendance.data.length
? Math.round(
(presentCount / attendance.data.length) * 100
)
: 0;

const isLoading =
students.isLoading || attendance.isLoading;

const error =
students.error || attendance.error;

const reload = () => {
students.load();
attendance.load();
};

const metrics = [
{
label: "Enrolled Students",
value: students.data.length,
icon: Users,
tone: "green",
},
{
label: "Courses Managed",
value: courseData.length,
icon: BookOpen,
tone: "blue",
},
{
label: "Attendance Entries",
value: attendance.data.length,
icon: ClipboardCheck,
tone: "amber",
},
{
label: "Attendance Performance",
value: `${presentRate}%`,
icon: TrendingUp,
tone: "coral",
},
];

return ( <div className="page"> <PageHeader
     eyebrow="Faculty Portal"
     title="Academic Management Center"
     description="Monitor enrollment, attendance performance and academic activity across the institution."
   />

  {isLoading ? (
    <DataState
      type="loading"
      message="Preparing faculty dashboard..."
    />

  ) : error ? (
    <DataState
      type="error"
      message={error}
      action={
        <button
          className="button button--secondary"
          type="button"
          onClick={reload}
        >
          <RefreshCw
            size={17}
            aria-hidden="true"
          />
          Try again
        </button>
      }
    />
  ) : (
    <>
      {/* Faculty Metrics */}
      <section
        className="metric-grid"
        aria-label="Faculty summary"
      >
        {metrics.map(
          ({
            icon: Icon,
            label,
            tone,
            value,
          }) => (
            <article
              className="metric"
              key={label}
            >
              <span
                className={`metric__icon metric__icon--${tone}`}
              >
                <Icon
                  size={21}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>

              <div>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            </article>
          )
        )}
      </section>

      {/* Quick Actions */}
      <section
        className="metric-grid"
        aria-label="Faculty quick actions"
      >
        {/* <article className="metric">
          <div>
            <span>Student Management</span>

            <strong>
              <Link to="/students">
                View Student Directory →
              </Link>
            </strong>
          </div>
        </article> */}

        {/* <article className="metric">
          <div>
            <span>Attendance Management</span>

            <strong>
              <Link to="/attendance">
                Manage Attendance →
              </Link>
            </strong>
          </div>
        </article> */}
      </section>

      {/* Charts */}
      <section className="dashboard-grid">
        <article className="chart-panel chart-panel--wide">
          <header className="panel-heading">
            <div>
              <span>Academic Analytics</span>

              <h2>
                Enrollment Distribution by Course
              </h2>
            </div>

            <Link to="/faculty/students">
              View students{" "}
              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </header>

          {courseData.length ? (
            <div
              className="chart"
              aria-label="Bar chart of students by course"
            >
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={courseData}
                  margin={{
                    top: 16,
                    right: 8,
                    left: -24,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    stroke="#e7e8e3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "#66716b",
                      fontSize: 12,
                    }}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "#66716b",
                      fontSize: 12,
                    }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    fill="#2f6b57"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={54}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <DataState message="Course data will appear after students are added." />
          )}
        </article>

        <article className="chart-panel">
          <header className="panel-heading">
            <div>
              <span>
                Performance Monitoring
              </span>

              <h2>
                Attendance Performance Breakdown
              </h2>
            </div>

            <Link
              to="/faculty/attendance"
              aria-label="View attendance"
            >
              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            </Link>
          </header>

          {attendanceData.length ? (
            <>
              <div className="donut-chart">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>
                    <Pie
                      data={attendanceData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={86}
                      paddingAngle={3}
                    >
                      {attendanceData.map(
                        (entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={
                              chartColors[
                                index %
                                  chartColors.length
                              ]
                            }
                          />
                        )
                      )}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <ul className="chart-legend">
                {attendanceData.map(
                  (entry, index) => (
                    <li key={entry.name}>
                      <span
                        style={{
                          backgroundColor:
                            chartColors[
                              index %
                                chartColors.length
                            ],
                        }}
                      />

                      {entry.name}

                      <strong>
                        {entry.value}
                      </strong>
                    </li>
                  )
                )}
              </ul>
            </>
          ) : (
            <DataState message="Attendance insights will appear after records are added." />
          )}
        </article>
      </section>
    </>
  )}
</div>


);
}

export default FacultyDashboard;
