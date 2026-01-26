import { AlertTriangle, Bell, DollarSign, Users, XCircle, LogIn, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from './stat-card';
import { CostTrendChart } from './cost-trend-chart';
import { CountryDistributionChart } from './country-distribution-chart';
import { ServiceConsumptionChart } from './service-consumption-chart';
import { sparklineData } from '@/lib/data';

export default function ExecutiveView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Monthly Expense"
          value="$4,970 USD"
          description="vs last month"
          trendValue="-18.5%"
          trend="down"
          icon={DollarSign}
          color="primary"
          chartData={sparklineData}
        />
        <StatCard
          title="Tokens Input"
          value="1,420 MTok"
          description="of 1,800 MTok (79%)"
          icon={LogIn}
          color="primary"
        />
        <StatCard
          title="Tokens Output"
          value="178 MTok"
          description="of 225 MTok (79%)"
          icon={LogOut}
          color="primary"
        />
        <StatCard
          title="Consultant Status"
          value="144 Normal"
          description="4 in alert, 2 blocked"
          icon={Users}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AlertSummaryCard
          icon={XCircle}
          iconBg="bg-rose-100 dark:bg-rose-900/50"
          iconColor="text-rose-600 dark:text-rose-400"
          value="2"
          label="Blocked Consultants"
        />
        <AlertSummaryCard
          icon={AlertTriangle}
          iconBg="bg-amber-100 dark:bg-amber-900/50"
          iconColor="text-amber-600 dark:text-amber-400"
          value="4"
          label="In Alert Zone (>80%)"
        />
        <AlertSummaryCard
          icon={Bell}
          iconBg="bg-blue-100 dark:bg-blue-900/50"
          iconColor="text-blue-600 dark:text-blue-400"
          value="2"
          label="Pending Requests"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Cost Trend (USD)</CardTitle></CardHeader>
          <CardContent><CostTrendChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Distribution by Country</CardTitle></CardHeader>
          <CardContent><CountryDistributionChart /></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Consumption by Service (MTok)</CardTitle></CardHeader>
        <CardContent><ServiceConsumptionChart /></CardContent>
      </Card>
    </div>
  );
}

function AlertSummaryCard({ icon: Icon, iconBg, iconColor, value, label }: { icon: React.ElementType, iconBg: string, iconColor: string, value: string, label: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${iconBg}`}>
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
