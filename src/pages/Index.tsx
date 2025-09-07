import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { StatsCard } from "@/components/Dashboard/StatsCard";
import { ExpenseChart } from "@/components/Dashboard/ExpenseChart";
import { IncomeExpenseChart } from "@/components/Dashboard/IncomeExpenseChart";
import { PortfolioChart } from "@/components/Dashboard/PortfolioChart";
import { RecentTransactions } from "@/components/Dashboard/RecentTransactions";
import { 
  Wallet, 
  TrendingUp, 
  PiggyBank, 
  Target,
  DollarSign,
  CreditCard
} from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      {/* Main content */}
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Balance"
              value="₹3,45,280"
              change="+12.5%"
              changeType="positive"
              icon={Wallet}
              trend={[20, 35, 45, 30, 50, 60, 55]}
            />
            <StatsCard
              title="Monthly Income"
              value="₹75,000"
              change="+8.2%"
              changeType="positive"
              icon={TrendingUp}
              trend={[30, 40, 35, 50, 60, 55, 70]}
            />
            <StatsCard
              title="Monthly Expenses"
              value="₹49,200"
              change="-3.1%"
              changeType="positive"
              icon={CreditCard}
              trend={[60, 55, 50, 45, 40, 35, 30]}
            />
            <StatsCard
              title="Savings Goal"
              value="68%"
              change="+5.4%"
              changeType="positive"
              icon={Target}
              trend={[10, 20, 30, 40, 50, 60, 68]}
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseChart />
            <IncomeExpenseChart />
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PortfolioChart />
            <RecentTransactions />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
