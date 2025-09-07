import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { date: "Jan 1", value: 250000 },
  { date: "Jan 15", value: 268000 },
  { date: "Feb 1", value: 245000 },
  { date: "Feb 15", value: 280000 },
  { date: "Mar 1", value: 295000 },
  { date: "Mar 15", value: 312000 },
  { date: "Apr 1", value: 298000 },
  { date: "Apr 15", value: 325000 },
  { date: "May 1", value: 340000 },
  { date: "May 15", value: 358000 },
];

export function PortfolioChart() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Portfolio Performance
          <span className="text-success text-sm font-normal">+18.5% YTD</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Portfolio Value']} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-2))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}