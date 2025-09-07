import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const data = [
  { name: "Food & Dining", value: 2400, color: "hsl(var(--chart-1))" },
  { name: "Transportation", value: 1398, color: "hsl(var(--chart-2))" },
  { name: "Shopping", value: 9800, color: "hsl(var(--chart-3))" },
  { name: "Entertainment", value: 3908, color: "hsl(var(--chart-4))" },
  { name: "Bills & Utilities", value: 4800, color: "hsl(var(--chart-5))" },
];

export function ExpenseChart() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Expense Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Amount']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}