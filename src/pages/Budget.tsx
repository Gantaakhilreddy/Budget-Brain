import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PlusCircle, Wallet, Target, TrendingDown } from "lucide-react";

const budgetCategories = [
  { name: "Food & Dining", budget: 15000, spent: 12400, color: "bg-chart-1" },
  { name: "Transportation", budget: 8000, spent: 6200, color: "bg-chart-2" },
  { name: "Shopping", budget: 10000, spent: 9800, color: "bg-chart-3" },
  { name: "Entertainment", budget: 5000, spent: 3900, color: "bg-chart-4" },
  { name: "Bills & Utilities", budget: 12000, spent: 11800, color: "bg-chart-5" },
];

export default function Budget() {
  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Budget Tracker</h1>
            <Button className="bg-gradient-primary text-white">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </div>

          {/* Budget Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
                <Wallet className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹50,000</div>
                <p className="text-xs text-muted-foreground">Monthly allocation</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">₹44,100</div>
                <p className="text-xs text-muted-foreground">88.2% of budget</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">₹5,900</div>
                <p className="text-xs text-muted-foreground">11.8% left</p>
              </CardContent>
            </Card>
          </div>

          {/* Add New Expense */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Add New Expense</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input id="amount" placeholder="₹500" type="number" />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="food">Food & Dining</SelectItem>
                      <SelectItem value="transport">Transportation</SelectItem>
                      <SelectItem value="shopping">Shopping</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                      <SelectItem value="bills">Bills & Utilities</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" placeholder="Coffee at Starbucks" />
                </div>
                <div className="flex items-end">
                  <Button className="w-full">Add Expense</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Budget Categories */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Budget Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {budgetCategories.map((category) => {
                const percentage = (category.spent / category.budget) * 100;
                const isOverBudget = percentage > 100;
                
                return (
                  <div key={category.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${category.color}`} />
                        <span className="font-medium">{category.name}</span>
                        {isOverBudget && (
                          <Badge variant="destructive" className="text-xs">Over Budget</Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-medium">
                          ₹{category.spent.toLocaleString()} / ₹{category.budget.toLocaleString()}
                        </div>
                        <div className={`text-sm ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}>
                          {percentage.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    <Progress 
                      value={Math.min(percentage, 100)} 
                      className="w-full"
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}