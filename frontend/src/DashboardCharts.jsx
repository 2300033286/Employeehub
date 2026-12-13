import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const attendanceData = [
  { month: "Jan", onTime: 337, late: 23, absent: 14 },
  { month: "Feb", onTime: 354, late: 19, absent: 17 },
  { month: "Mar", onTime: 329, late: 31, absent: 18 },
  { month: "Apr", onTime: 372, late: 24, absent: 13 },
  { month: "May", onTime: 386, late: 20, absent: 16 },
  { month: "Jun", onTime: 412, late: 27, absent: 15 }
];

const employeeGrowthData = [
  { month: "Jan", headcount: 18 },
  { month: "Feb", headcount: 21 },
  { month: "Mar", headcount: 24 },
  { month: "Apr", headcount: 23 },
  { month: "May", headcount: 28 },
  { month: "Jun", headcount: 32 }
];

function ChartHeading({ title, subtitle }) {
  return (
    <div className="panel-heading">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      <span className="sample-badge">Illustrative sample</span>
    </div>
  );
}

export default function DashboardCharts() {
  return (
    <div className="dashboard-column">
      <section className="panel chart-panel">
        <ChartHeading title="Attendance summary" subtitle="Monthly attendance categories" />
        <div className="chart-area">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barCategoryGap="34%">
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 10 }} />
              <Tooltip cursor={{ fill: "var(--active-nav)" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: "var(--muted)", paddingTop: 12 }} />
              <Bar dataKey="onTime" name="On time" stackId="attendance" fill="var(--primary)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="late" name="Late" stackId="attendance" fill="var(--accent)" />
              <Bar dataKey="absent" name="Absent" stackId="attendance" fill="var(--error)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel chart-panel">
        <ChartHeading title="Employee growth" subtitle="Illustrative headcount trend" />
        <div className="chart-area growth-chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={employeeGrowthData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="headcount" name="Sample headcount" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--accent)", stroke: "var(--primary)", strokeWidth: 2 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
