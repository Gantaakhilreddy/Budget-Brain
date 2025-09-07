import { useState } from "react";
import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Calculator, PiggyBank, Home, TrendingUp } from "lucide-react";

export default function Calculators() {
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipTenure, setSipTenure] = useState(10);
  const [sipRate, setSipRate] = useState(12);
  
  const [emiPrincipal, setEmiPrincipal] = useState(1000000);
  const [emiTenure, setEmiTenure] = useState(20);
  const [emiRate, setEmiRate] = useState(8.5);

  // SIP Calculation
  const calculateSIP = () => {
    const monthlyRate = sipRate / 100 / 12;
    const months = sipTenure * 12;
    const maturityAmount = sipAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const investedAmount = sipAmount * months;
    const returns = maturityAmount - investedAmount;
    
    return { maturityAmount, investedAmount, returns };
  };

  // EMI Calculation
  const calculateEMI = () => {
    const monthlyRate = emiRate / 100 / 12;
    const months = emiTenure * 12;
    const emi = (emiPrincipal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalAmount = emi * months;
    const totalInterest = totalAmount - emiPrincipal;
    
    return { emi, totalAmount, totalInterest };
  };

  // Generate SIP growth data for chart
  const generateSIPData = () => {
    const data = [];
    const monthlyRate = sipRate / 100 / 12;
    let invested = 0;
    let maturity = 0;
    
    for (let year = 1; year <= sipTenure; year++) {
      invested = sipAmount * 12 * year;
      const months = year * 12;
      maturity = sipAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
      
      data.push({
        year,
        invested,
        maturity: Math.round(maturity)
      });
    }
    
    return data;
  };

  const sipResult = calculateSIP();
  const emiResult = calculateEMI();
  const sipChartData = generateSIPData();

  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Financial Calculators</h1>
            <Calculator className="h-8 w-8 text-primary" />
          </div>

          <Tabs defaultValue="sip" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="sip" className="flex items-center space-x-2">
                <PiggyBank className="h-4 w-4" />
                <span>SIP Calculator</span>
              </TabsTrigger>
              <TabsTrigger value="emi" className="flex items-center space-x-2">
                <Home className="h-4 w-4" />
                <span>EMI Calculator</span>
              </TabsTrigger>
              <TabsTrigger value="retirement" className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span>Retirement</span>
              </TabsTrigger>
              <TabsTrigger value="tax" className="flex items-center space-x-2">
                <Calculator className="h-4 w-4" />
                <span>Tax Calculator</span>
              </TabsTrigger>
            </TabsList>

            {/* SIP Calculator */}
            <TabsContent value="sip" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PiggyBank className="h-5 w-5" />
                      <span>SIP Calculator</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="sip-amount">Monthly Investment (₹)</Label>
                      <Input
                        id="sip-amount"
                        type="number"
                        value={sipAmount}
                        onChange={(e) => setSipAmount(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="sip-tenure">Investment Period (Years)</Label>
                      <Input
                        id="sip-tenure"
                        type="number"
                        value={sipTenure}
                        onChange={(e) => setSipTenure(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="sip-rate">Expected Annual Return (%)</Label>
                      <Input
                        id="sip-rate"
                        type="number"
                        step="0.1"
                        value={sipRate}
                        onChange={(e) => setSipRate(Number(e.target.value))}
                      />
                    </div>
                    
                    <div className="pt-4 space-y-3">
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span>Total Investment</span>
                        <span className="font-bold">₹{sipResult.investedAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-success/10 rounded-lg">
                        <span>Expected Returns</span>
                        <span className="font-bold text-success">₹{sipResult.returns.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                        <span>Maturity Value</span>
                        <span className="font-bold text-primary">₹{sipResult.maturityAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>SIP Growth Projection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={sipChartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, '']} />
                          <Line
                            type="monotone"
                            dataKey="invested"
                            stroke="hsl(var(--chart-1))"
                            strokeWidth={2}
                            name="Invested Amount"
                          />
                          <Line
                            type="monotone"
                            dataKey="maturity"
                            stroke="hsl(var(--chart-2))"
                            strokeWidth={2}
                            name="Maturity Value"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* EMI Calculator */}
            <TabsContent value="emi" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Home className="h-5 w-5" />
                      <span>EMI Calculator</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="emi-principal">Loan Amount (₹)</Label>
                      <Input
                        id="emi-principal"
                        type="number"
                        value={emiPrincipal}
                        onChange={(e) => setEmiPrincipal(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="emi-tenure">Loan Tenure (Years)</Label>
                      <Input
                        id="emi-tenure"
                        type="number"
                        value={emiTenure}
                        onChange={(e) => setEmiTenure(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="emi-rate">Interest Rate (% per annum)</Label>
                      <Input
                        id="emi-rate"
                        type="number"
                        step="0.1"
                        value={emiRate}
                        onChange={(e) => setEmiRate(Number(e.target.value))}
                      />
                    </div>
                    
                    <div className="pt-4 space-y-3">
                      <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                        <span>Monthly EMI</span>
                        <span className="font-bold text-primary">₹{emiResult.emi.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span>Principal Amount</span>
                        <span className="font-bold">₹{emiPrincipal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                        <span>Total Interest</span>
                        <span className="font-bold text-warning">₹{emiResult.totalInterest.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-destructive/10 rounded-lg">
                        <span>Total Amount</span>
                        <span className="font-bold text-destructive">₹{emiResult.totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Loan Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-primary/10 rounded-lg">
                          <div className="text-2xl font-bold text-primary">
                            {((emiPrincipal / emiResult.totalAmount) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Principal</div>
                        </div>
                        <div className="p-4 bg-warning/10 rounded-lg">
                          <div className="text-2xl font-bold text-warning">
                            {((emiResult.totalInterest / emiResult.totalAmount) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Interest</div>
                        </div>
                      </div>
                      
                      <div className="pt-4">
                        <h4 className="font-semibold mb-2">Quick Facts</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Loan Term:</span>
                            <span>{emiTenure * 12} months</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Interest Rate:</span>
                            <span>{emiRate}% per annum</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Processing Fee:</span>
                            <span>₹{(emiPrincipal * 0.005).toLocaleString()} (0.5%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Retirement Calculator */}
            <TabsContent value="retirement">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Retirement Planning Calculator</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <TrendingUp className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
                    <p className="text-muted-foreground">
                      Retirement planning calculator will help you estimate how much you need to save for a comfortable retirement.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tax Calculator */}
            <TabsContent value="tax">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Tax Calculator</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Calculator className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
                    <p className="text-muted-foreground">
                      Income tax calculator will help you calculate your tax liability and plan your investments better.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}