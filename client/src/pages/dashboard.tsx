import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import logoUrl from "@assets/Picsart_25-11-28_12-24-41-071_1764321941877.png";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area, AreaChart } from "recharts";
import { TrendingUp, TrendingDown, Activity, Zap, Target, AlertCircle } from "lucide-react";

const transitionData = [
  { month: "Jan", value: 2400 },
  { month: "Feb", value: 2210 },
  { month: "Mar", value: 2290 },
  { month: "Apr", value: 2000 },
  { month: "May", value: 2181 },
  { month: "Jun", value: 2500 },
];

const cashFlowData = [
  { month: "Jan", forward: 2400, ernest: 1240 },
  { month: "Feb", forward: 2210, ernest: 1221 },
  { month: "Mar", forward: 2290, ernest: 1229 },
  { month: "Apr", forward: 2000, ernest: 1200 },
  { month: "May", forward: 2181, ernest: 1220 },
  { month: "Jun", forward: 2500, ernest: 1250 },
];

const dynamicsData = [
  { year: "2020", Growth: 400, Revenue: 240, Retention: 221, Engagement: 229 },
  { year: "2021", Growth: 300, Revenue: 221, Retention: 229, Engagement: 200 },
  { year: "2022", Growth: 420, Revenue: 210, Retention: 120, Engagement: 229 },
  { year: "2023", Growth: 500, Revenue: 290, Retention: 200, Engagement: 221 },
];

const financeData = [
  { name: "Jan 2025", value: 400 },
  { name: "Feb 2025", value: 300 },
  { name: "Mar 2025", value: 200 },
  { name: "Apr 2025", value: 278 },
  { name: "May 2025", value: 189 },
];

const COLORS = ["hsl(180, 100%, 50%)", "hsl(35, 100%, 50%)", "hsl(55, 100%, 55%)", "hsl(280, 70%, 50%)"];

export default function Dashboard() {
  const metrics = [
    { label: "Total Income", value: "$18,678", change: "+11.5%", trend: "up" },
    { label: "Total Expenses", value: "$16,032", change: "-35%", trend: "down" },
    { label: "Total Worth", value: "$2,646", change: "+100%", trend: "up" },
    { label: "Savings", value: "$3", change: "+50%", trend: "up" },
  ];

  const netWorthStats = [
    { label: "Assets", value: "80%", icon: "📊" },
    { label: "Savings", value: "85%", icon: "💰" },
    { label: "2020", value: "0750", icon: "📈" },
    { label: "2021", value: "1250", icon: "📊" },
  ];

  return (
    <div className="flex flex-col h-full gap-6 p-6 overflow-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logoUrl} alt="Yusra AI" className="h-20 w-20 rounded-lg object-cover shadow-lg" />
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground text-sm">Real-time analytics and insights</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Financial Overview</p>
          <p className="text-lg font-semibold text-primary">Q4 2025</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, i) => (
          <Card key={i} className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className={`text-sm flex items-center gap-1 ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {metric.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {metric.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transition Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Transition</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <ComposedChart data={transitionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(35, 100%, 50%)" />
                <Line type="monotone" dataKey="value" stroke="hsl(180, 100%, 50%)" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Cash Flow Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Cash Flow Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="forward" stroke="hsl(35, 100%, 50%)" />
                <Line type="monotone" dataKey="ernest" stroke="hsl(180, 100%, 50%)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Net Worth Growth */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Net Worth Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={transitionData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Area type="monotone" dataKey="value" stroke="hsl(180, 100%, 50%)" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Dynamics of Value */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Dynamics of Value</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dynamicsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip />
                <Legend />
                <Bar dataKey="Ad (ieMa)" fill={COLORS[0]} />
                <Bar dataKey="Eness" fill={COLORS[1]} />
                <Bar dataKey="Appro" fill={COLORS[2]} />
                <Bar dataKey="Electaro" fill={COLORS[3]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {netWorthStats.map((stat, i) => (
          <Card key={i} className="glass-card text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Risk Assessment */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg">Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-orange-500 border-t-orange-500 border-r-purple-500 border-b-purple-500 border-l-orange-500">
                <div className="text-3xl font-bold">80%</div>
              </div>
              <p className="mt-2 text-sm font-semibold">Next Week</p>
            </div>
            <div className="flex items-center justify-center">
              <div className="space-y-2">
                <p className="text-sm"><span className="text-orange-500">●</span> High Risk: 35%</p>
                <p className="text-sm"><span className="text-purple-500">●</span> Medium Risk: 45%</p>
                <p className="text-sm"><span className="text-green-400">●</span> Low Risk: 20%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
