import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioChart } from "@/components/Dashboard/PortfolioChart";
import { TrendingUp, TrendingDown, DollarSign, PieChart, Plus } from "lucide-react";

const holdings = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", qty: 50, avgPrice: 2400, currentPrice: 2580, change: 7.5 },
  { symbol: "TCS", name: "Tata Consultancy Services", qty: 25, avgPrice: 3200, currentPrice: 3450, change: 7.8 },
  { symbol: "INFY", name: "Infosys Limited", qty: 40, avgPrice: 1500, currentPrice: 1620, change: 8.0 },
  { symbol: "HDFC", name: "HDFC Bank Limited", qty: 30, avgPrice: 1600, currentPrice: 1580, change: -1.25 },
  { symbol: "ITC", name: "ITC Limited", qty: 100, avgPrice: 220, currentPrice: 235, change: 6.8 },
];

const mutualFunds = [
  { name: "Axis Bluechip Fund", units: 1250, nav: 45.67, invested: 50000, current: 57087 },
  { name: "SBI Small Cap Fund", units: 2100, nav: 28.34, invested: 40000, current: 59514 },
  { name: "HDFC Mid-Cap Opportunities", units: 800, nav: 62.15, invested: 35000, current: 49720 },
];

export default function Portfolio() {
  const totalInvested = holdings.reduce((sum, stock) => sum + (stock.qty * stock.avgPrice), 0) + 
                       mutualFunds.reduce((sum, fund) => sum + fund.invested, 0);
  
  const currentValue = holdings.reduce((sum, stock) => sum + (stock.qty * stock.currentPrice), 0) + 
                      mutualFunds.reduce((sum, fund) => sum + fund.current, 0);
  
  const totalGain = currentValue - totalInvested;
  const totalGainPercent = (totalGain / totalInvested) * 100;

  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Investment Portfolio</h1>
            <Button className="bg-gradient-primary text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Investment
            </Button>
          </div>

          {/* Portfolio Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{totalInvested.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Principal amount</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Value</CardTitle>
                <PieChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{currentValue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Market value</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
                {totalGain >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${totalGain >= 0 ? 'text-success' : 'text-destructive'}`}>
                  ₹{Math.abs(totalGain).toLocaleString()}
                </div>
                <p className={`text-xs ${totalGain >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {totalGain >= 0 ? '+' : '-'}{Math.abs(totalGainPercent).toFixed(2)}%
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Change</CardTitle>
                <TrendingUp className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">+₹2,450</div>
                <p className="text-xs text-success">+0.68%</p>
              </CardContent>
            </Card>
          </div>

          {/* Portfolio Performance Chart */}
          <PortfolioChart />

          {/* Stock Holdings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Stock Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {holdings.map((stock) => {
                  const currentValue = stock.qty * stock.currentPrice;
                  const invested = stock.qty * stock.avgPrice;
                  const gain = currentValue - invested;
                  const gainPercent = (gain / invested) * 100;

                  return (
                    <div key={stock.symbol} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{stock.symbol}</div>
                        <div className="text-sm text-muted-foreground">{stock.name}</div>
                        <div className="text-sm">Qty: {stock.qty} | Avg: ₹{stock.avgPrice}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{stock.currentPrice}</div>
                        <Badge variant={stock.change >= 0 ? "default" : "destructive"} className="text-xs">
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </Badge>
                      </div>
                      <div className="text-right ml-4">
                        <div className="font-medium">₹{currentValue.toLocaleString()}</div>
                        <div className={`text-sm ${gain >= 0 ? 'text-success' : 'text-destructive'}`}>
                          {gain >= 0 ? '+' : ''}₹{Math.abs(gain).toLocaleString()} ({gainPercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Mutual Funds */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Mutual Funds</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mutualFunds.map((fund) => {
                  const gain = fund.current - fund.invested;
                  const gainPercent = (gain / fund.invested) * 100;

                  return (
                    <div key={fund.name} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{fund.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Units: {fund.units} | NAV: ₹{fund.nav}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{fund.current.toLocaleString()}</div>
                        <div className={`text-sm ${gain >= 0 ? 'text-success' : 'text-destructive'}`}>
                          {gain >= 0 ? '+' : ''}₹{Math.abs(gain).toLocaleString()} ({gainPercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}