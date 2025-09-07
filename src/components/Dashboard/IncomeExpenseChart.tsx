import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", income: 65000, expenses: 45000 },
  { month: "Feb", income: 68000, expenses: 52000 },
  { month: "Mar", income: 65000, expenses: 48000 },
  { month: "Apr", income: 70000, expenses: 46000 },
  { month: "May", income: 72000, expenses: 51000 },
  { month: "Jun", income: 75000, expenses: 49000 },
];

export function IncomeExpenseChart() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Income vs Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
              <Bar dataKey="income" fill="hsl(var(--chart-2))" name="Income" />
              <Bar dataKey="expenses" fill="hsl(var(--chart-5))" name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}