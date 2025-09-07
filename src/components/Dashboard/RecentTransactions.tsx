import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowDownRight, ArrowUpRight, Coffee, Car, Home, ShoppingBag } from "lucide-react";

const transactions = [
  {
    id: 1,
    description: "Starbucks Coffee",
    amount: -450,
    category: "Food & Dining",
    date: "Today, 2:30 PM",
    icon: Coffee,
  },
  {
    id: 2,
    description: "Salary Credit",
    amount: 75000,
    category: "Income",
    date: "Yesterday, 9:00 AM",
    icon: ArrowUpRight,
  },
  {
    id: 3,
    description: "Uber Ride",
    amount: -280,
    category: "Transportation",
    date: "Yesterday, 6:45 PM",
    icon: Car,
  },
  {
    id: 4,
    description: "Electricity Bill",
    amount: -2800,
    category: "Bills & Utilities",
    date: "2 days ago",
    icon: Home,
  },
  {
    id: 5,
    description: "Amazon Purchase",
    amount: -1250,
    category: "Shopping",
    date: "3 days ago",
    icon: ShoppingBag,
  },
];

export function RecentTransactions() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <transaction.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{transaction.description}</p>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      {transaction.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{transaction.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-sm font-medium ${
                    transaction.amount > 0 ? "text-success" : "text-foreground"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : ""}₹{Math.abs(transaction.amount).toLocaleString()}
                </span>
                {transaction.amount > 0 ? (
                  <ArrowUpRight className="h-4 w-4 text-success" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}