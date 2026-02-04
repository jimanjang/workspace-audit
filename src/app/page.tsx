import { Suspense } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Loader2, RotateCcw, Download } from "lucide-react";
import { getOverviewData, OverviewData } from "@/app/actions/overview";
import { HealthScore } from "@/components/dashboard/overview/health-score";
import { StatsCards } from "@/components/dashboard/overview/stats-cards";
import { CoreHealthCheck } from "@/components/dashboard/overview/core-health-check";
import { ServiceGroup } from "@/components/dashboard/overview/service-group";
import { TrialBanner } from "@/components/content/trial-banner";

export default async function OverviewPage() {
  const data: OverviewData | null = await getOverviewData();

  if (!data) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center p-20 text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Authentication Required</h1>
            <p className="text-muted-foreground">Please sign in to view the security overview.</p>
          </div>
          <Button asChild>
            <a href="/api/auth/signin">Sign In with Google</a>
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex flex-col flex-1">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b">
          <h1 className="text-xl font-bold text-foreground">Overview</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 text-[11px] border-muted-foreground/20 bg-card/30 text-muted-foreground">
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Run New Scan
            </Button>
            <Button variant="outline" size="sm" className="h-8 text-[11px] border-muted-foreground/20 bg-card/30 text-muted-foreground">
              <Download className="w-3.5 h-3.5 mr-1.5" /> Export PDF
            </Button>
          </div>
        </div>

        <TrialBanner />

        <div className="flex-1 px-6 py-6 space-y-8">
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-64">
            {/* Health Score - Takes up left half */}
            <HealthScore score={data.healthScore} />

            {/* Right Side Stats - Split into 2 */}
            <StatsCards
              secureCount={data.secureSettingsCount}
              riskCount={data.riskCount}
            />
          </div>

          {/* Core Security Health Check */}
          <CoreHealthCheck
            passed={data.criticalPassed}
            total={data.criticalTotal}
          />

          {/* API Controls / Services List */}
          <div className="space-y-6">
            {data.services.map((service) => (
              <ServiceGroup
                key={service.name}
                title={`${service.name.toUpperCase()} > SECURITY SETTINGS`}
                items={service.items}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
