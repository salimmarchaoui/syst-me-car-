import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", value: 40000 },
  { name: "Feb", value: 50000 },
  { name: "Mar", value: 45000 },
  { name: "Apr", value: 60000 },
  { name: "May", value: 55000 },
  { name: "Jun", value: 70000 },
];

export default function LineChartBox() {
  return (
    <div className="bg-white/5 p-6 rounded-2xl text-white border border-white/10">
      <h2 className="mb-4">Revenue Overview</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#aaa" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#a855f7" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}