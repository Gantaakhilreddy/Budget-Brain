import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExpenseChart } from "@/components/Dashboard/ExpenseChart";
import { IncomeExpenseChart } from "@/components/Dashboard/IncomeExpenseChart";
import { PortfolioChart } from "@/components/Dashboard/PortfolioChart";
import { BarChart3, Download, FileText, Calendar, TrendingUp, PieChart } from "lucide-react";

const reportSummary = {
  totalIncome: 450000,
  totalExpenses: 294000,
  totalSavings: 156000,
  investmentValue: 358000,
  savingsRate: 34.7,
  expenseGrowth: -8.2,
  investmentReturn: 18.5
};

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Financial Reports</h1>
            <div className="flex items-center space-x-2">
              <Select defaultValue="6months">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </div>

          {/* Report Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                <TrendingUp className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{reportSummary.totalIncome.toLocaleString()}</div>
                <p className="text-xs text-success">+12.5% from last period</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                <BarChart3 className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{reportSummary.totalExpenses.toLocaleString()}</div>
                <p className="text-xs text-success">{reportSummary.expenseGrowth}% from last period</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Savings</CardTitle>
                <PieChart className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">₹{reportSummary.totalSavings.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">{reportSummary.savingsRate}% savings rate</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Investment Value</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{reportSummary.investmentValue.toLocaleString()}</div>
                <p className="text-xs text-success">+{reportSummary.investmentReturn}% returns</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Report Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Generate Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="flex items-center justify-center p-6 h-auto">
                  <div className="text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="font-medium">Monthly Report</div>
                    <div className="text-sm text-muted-foreground">Detailed monthly analysis</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="flex items-center justify-center p-6 h-auto">
                  <div className="text-center">
                    <Calendar className="h-8 w-8 mx-auto mb-2 text-success" />
                    <div className="font-medium">Quarterly Report</div>
                    <div className="text-sm text-muted-foreground">Quarterly performance review</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="flex items-center justify-center p-6 h-auto">
                  <div className="text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-warning" />
                    <div className="font-medium">Annual Report</div>
                    <div className="text-sm text-muted-foreground">Yearly financial summary</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseChart />
            <IncomeExpenseChart />
          </div>

          <PortfolioChart />

          {/* Report Insights */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-success/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <div className="font-medium text-success">Excellent Savings Rate</div>
                    <div className="text-sm text-muted-foreground">
                      Your savings rate of {reportSummary.savingsRate}% is well above the recommended 20%. Keep up the great work!
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 bg-primary/10 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-medium text-primary">Investment Performance</div>
                    <div className="text-sm text-muted-foreground">
                      Your investments are generating {reportSummary.investmentReturn}% returns, outperforming market averages.
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 bg-warning/10 rounded-lg">
                  <PieChart className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <div className="font-medium text-warning">Expense Management</div>
                    <div className="text-sm text-muted-foreground">
                      Food & dining expenses are 38% of your budget. Consider optimizing this category for better savings.
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Export Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export as PDF
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export as Excel
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export as CSV
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Email Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}