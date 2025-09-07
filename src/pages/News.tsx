import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Newspaper, TrendingUp, TrendingDown, Clock, ExternalLink, RefreshCw } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "Sensex hits new all-time high, crosses 73,000 mark",
    summary: "Indian stock market continues its bull run as Sensex reaches a new milestone amid positive global cues and strong domestic fundamentals.",
    category: "Market",
    time: "2 hours ago",
    trend: "up",
    source: "Economic Times"
  },
  {
    id: 2,
    title: "RBI keeps repo rate unchanged at 6.5%",
    summary: "Reserve Bank of India maintains status quo on policy rates, citing inflation concerns and global economic uncertainties.",
    category: "Policy",
    time: "4 hours ago",
    trend: "neutral",
    source: "Business Standard"
  },
  {
    id: 3,
    title: "IT stocks rally on strong Q3 earnings outlook",
    summary: "Technology sector witnesses sharp gains as major IT companies signal robust demand and positive guidance for upcoming quarter.",
    category: "Sectoral",
    time: "6 hours ago",
    trend: "up",
    source: "Moneycontrol"
  },
  {
    id: 4,
    title: "Crude oil prices decline amid global supply concerns",
    summary: "International crude oil prices drop by 3% following increased production announcements from major oil-producing nations.",
    category: "Commodities",
    time: "8 hours ago",
    trend: "down",
    source: "Reuters"
  },
  {
    id: 5,
    title: "FPI inflows surge to $2.5 billion in January",
    summary: "Foreign portfolio investors show renewed interest in Indian markets, bringing in significant capital in the first month of 2024.",
    category: "Investment",
    time: "12 hours ago",
    trend: "up",
    source: "Mint"
  },
  {
    id: 6,
    title: "Banking sector faces headwinds from rising NPAs",
    summary: "Major banks report slight increase in non-performing assets, though overall financial health remains stable.",
    category: "Banking",
    time: "1 day ago",
    trend: "down",
    source: "Financial Express"
  },
  {
    id: 7,
    title: "Mutual fund industry assets touch ₹50 lakh crore",
    summary: "Indian mutual fund industry reaches a significant milestone as assets under management cross historic levels.",
    category: "Mutual Funds",
    time: "1 day ago",
    trend: "up",
    source: "Economic Times"
  },
  {
    id: 8,
    title: "Gold prices steady ahead of Federal Reserve meeting",
    summary: "Precious metals market remains range-bound as investors await clarity on US monetary policy direction.",
    category: "Precious Metals",
    time: "2 days ago",
    trend: "neutral",
    source: "Bloomberg"
  }
];

const categories = ["All", "Market", "Policy", "Sectoral", "Commodities", "Investment", "Banking", "Mutual Funds", "Precious Metals"];

export default function News() {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "border-l-success";
      case "down":
        return "border-l-destructive";
      default:
        return "border-l-muted";
    }
  };

  return (
    <div className="flex min-h-screen bg-finance">
      <Sidebar />
      
      <div className="flex-1 md:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Stock Market News</h1>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Newspaper className="h-8 w-8 text-primary" />
            </div>
          </div>

          {/* Market Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="shadow-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Sensex</p>
                    <p className="text-lg font-bold">73,142.80</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+1.24%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">+896.50</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Nifty 50</p>
                    <p className="text-lg font-bold">22,158.85</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+1.18%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">+258.35</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bank Nifty</p>
                    <p className="text-lg font-bold">48,962.15</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-destructive">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      <span className="text-sm">-0.45%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">-221.30</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Nifty IT</p>
                    <p className="text-lg font-bold">35,247.20</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+2.15%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">+742.80</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={category === "All" ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-white"
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* News List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {newsItems.map((news) => (
              <Card key={news.id} className={`shadow-card border-l-4 ${getTrendColor(news.trend)} hover:shadow-hover transition-shadow`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg leading-tight mb-2">
                        {news.title}
                      </CardTitle>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="outline" className="text-xs">
                          {news.category}
                        </Badge>
                        <span>•</span>
                        <span>{news.source}</span>
                        <span>•</span>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {news.time}
                        </div>
                      </div>
                    </div>
                    {getTrendIcon(news.trend)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {news.summary}
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="mr-2 h-3 w-3" />
                    Read Full Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center">
            <Button variant="outline" className="bg-gradient-primary text-white">
              Load More News
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}