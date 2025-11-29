import { Metadata } from "next";
import React, { Suspense } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Graph } from "@/app/dashboard/[teamId]/(overview)/graph";
import { ReportTable, type ReportRow } from "@/components/report-table";
import { ChartSkeleton } from "@/components/ui/chart-skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Google Advertising Reports",
  description: "Performance overview for Google Ads.",
};

export default function GoogleAdvertisingReportPage() {
  return (
    <>
      <div className="flex-col">
        <div className="flex-1 space-y-4 p-8 pt-6">
          <div className="flex items-center justify-between space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Google Advertising</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-gradient-to-b from-[oklch(var(--primary)/0.05)] to-transparent border-[oklch(var(--primary)/0.2)]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$32,410.22</div>
                <p className="text-xs text-muted-foreground">+12.3% vs last month</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-b from-[oklch(var(--accent)/0.05)] to-transparent border-[oklch(var(--accent)/0.2)]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clicks</CardTitle>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">142,340</div>
                <p className="text-xs text-muted-foreground">+9.8% vs last week</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-b from-[oklch(var(--primary)/0.05)] to-transparent border-[oklch(var(--primary)/0.2)]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Impressions</CardTitle>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                  <rect width="20" height="14" x="2" y="5" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.1M</div>
                <p className="text-xs text-muted-foreground">+4.2% vs last month</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-b from-[oklch(var(--accent)/0.05)] to-transparent border-[oklch(var(--accent)/0.2)]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg CPC</CardTitle>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$0.41</div>
                <p className="text-xs text-muted-foreground">-3.1% vs last week</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-4">
            <Card className="col-span-4 border-[oklch(var(--accent)/0.2)]">
              <CardHeader>
                <CardTitle>Spend Trend</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <Suspense fallback={<ChartSkeleton height={350} />}>
                  <Graph />
                </Suspense>
              </CardContent>
            </Card>
          </div>

          {(() => {
            const rows: ReportRow[] = [
              { date: "2025-02-12", campaign: "Search | Brand - ID", accountId: "ACC-GGL-001", impressions: 340000, clicks: 12400, cost: 5120, conversions: 920 },
              { date: "2025-02-11", campaign: "PMax | Ecom - Shoes", accountId: "ACC-GGL-001", impressions: 180500, clicks: 9000, cost: 3620, conversions: 610 },
              { date: "2025-02-10", campaign: "Display | Retargeting", accountId: "ACC-GGL-001", impressions: 1200000, clicks: 10500, cost: 2890, conversions: 340 },
            ];
            return <ReportTable rows={rows} caption="Campaign performance details." />;
          })()}
        </div>
      </div>
    </>
  );
}
