"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { day: "Mon", completed: 145, pending: 32, delayed: 8 },
  { day: "Tue", completed: 168, pending: 28, delayed: 12 },
  { day: "Wed", completed: 152, pending: 35, delayed: 5 },
  { day: "Thu", completed: 189, pending: 22, delayed: 9 },
  { day: "Fri", completed: 201, pending: 18, delayed: 7 },
  { day: "Sat", completed: 98, pending: 15, delayed: 3 },
  { day: "Sun", completed: 67, pending: 10, delayed: 2 },
];

export function DeliveriesChart() {
  return (
    <div className="glass overflow-hidden rounded-2xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Weekly Deliveries
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Delivery performance over the past week
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.25 0.05 280)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.12 0.03 280)",
                border: "1px solid oklch(0.25 0.05 280)",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
              }}
              labelStyle={{ color: "oklch(0.95 0.01 280)", fontWeight: 600 }}
              itemStyle={{ color: "oklch(0.95 0.01 280)" }}
              cursor={{ fill: "oklch(0.20 0.04 280 / 0.5)" }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => (
                <span style={{ color: "oklch(0.65 0.05 280)", fontSize: 12 }}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </span>
              )}
            />
            <Bar
              dataKey="completed"
              fill="oklch(0.65 0.22 260)"
              radius={[6, 6, 0, 0]}
              name="completed"
            />
            <Bar
              dataKey="pending"
              fill="oklch(0.60 0.25 300)"
              radius={[6, 6, 0, 0]}
              name="pending"
            />
            <Bar
              dataKey="delayed"
              fill="oklch(0.55 0.22 25)"
              radius={[6, 6, 0, 0]}
              name="delayed"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
