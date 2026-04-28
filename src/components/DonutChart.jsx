import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Sedan", value: 40, color: "#3B82F6" },
  { name: "SUV", value: 30, color: "#A855F7" },
  { name: "Luxury", value: 20, color: "#EC4899" },
  { name: "Sports", value: 10, color: "#06B6D4" },
  { name: "Electric", value: 5, color: "#10B981" },
];

export default function DonutChartBox() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 text-white hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] transition duration-500">

      {/* Title */}
      <h2 className="text-lg font-semibold">Fleet Distribution</h2>
      <p className="text-gray-400 text-sm mb-6">
        Vehicle categories breakdown
      </p>

      {/* Chart */}
      <div className="w-full h-[260px]">
        <ResponsiveContainer>
      <PieChart>

  {/* TEXT وسط */}
  <text
    x="50%"
    y="50%"
    textAnchor="middle"
    dominantBaseline="middle"
    className="fill-white text-xl font-bold"
  >
    {activeIndex !== null
      ? `${data[activeIndex].name} (${data[activeIndex].value})`
      : "Total"}
  </text>

  <Pie
  data={data}
  innerRadius={60}
  outerRadius={100}
  paddingAngle={4}
  dataKey="value"
  onMouseLeave={() => setActiveIndex(null)} // 🔥 زيد هادي هنا
>
    {data.map((entry, index) => (
      <Cell
        key={index}
        fill={entry.color}

        
        onMouseEnter={() => setActiveIndex(index)}

        style={{
          cursor: "pointer",
          transform:
            activeIndex === index ? "scale(1.1)" : "scale(1)",
          transformOrigin: "center",
          transition: "0.3s",
        }}
      />
    ))}
  </Pie>

</PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center mt-4 text-sm">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 cursor-pointer hover:scale-110 transition"
            onClick={() => alert(item.name)}
          >
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: item.color }}
            ></span>
            {item.name}
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-white/5 border border-white/10 p-4 rounded-xl hover:scale-105 transition">
          <p className="text-gray-400 text-sm">Total Fleet</p>
          <h3 className="text-xl font-bold">115</h3>
          <p className="text-green-400 text-sm">↑ 12% growth</p>
        </div>

        <div className="bg-white/5 border border-white/10 p-4 rounded-xl hover:scale-105 transition">
          <p className="text-gray-400 text-sm">Utilization</p>
          <h3 className="text-xl font-bold">87%</h3>
          <p className="text-green-400 text-sm">↑ 5% increase</p>
        </div>

      </div>

    </div>
  );
}