import { Metadata } from "next";
import React, { Suspense } from "react";

import { RecentSales } from "@/app/dashboard/[teamId]/(overview)/recent-sales";
import {
Card,
CardContent,
CardDescription,
CardHeader,
CardTitle,
} from "@/components/ui/card";
import { Graph } from "./graph";
import { ChartSkeleton } from "@/components/ui/chart-skeleton";
import { ReportTable, type ReportRow } from "@/components/report-table";

export const metadata: Metadata = {
title: "Dashboard",
description: "Example dashboard app built using the components.",
};

export default function DashboardPage() {
return (
<>
  <div className="flex-col">
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-b from-[oklch(var(--primary)/0.05)] to-transparent border-[oklch(var(--primary)/0.2)] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Spending
            </CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-b from-[oklch(var(--accent)/0.05)] to-transparent border-[oklch(var(--accent)/0.2)] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Clicks
            </CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last week
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-b from-[oklch(var(--primary)/0.05)] to-transparent border-[oklch(var(--primary)/0.2)] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impressions</CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
              <rect width="20" height="14" x="2" y="5" rx="2" />
              <path d="M2 10h20" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +19% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-b from-[oklch(var(--accent)/0.05)] to-transparent border-[oklch(var(--accent)/0.2)] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Average CPC
            </CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last week
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-[oklch(var(--accent)/0.2)]">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <Suspense fallback={<ChartSkeleton height={350} />}>
              <Graph />
            </Suspense>
          </CardContent>
        </Card>
        <Card className="col-span-3 p-4 pb-5 bg-gradient-to-b from-[oklch(var(--accent)/0.05)] to-transparent border-[oklch(var(--accent)/0.2)]">
          <CardHeader>
            <CardTitle>Budgeting Summary</CardTitle>
            <CardDescription>
              You have spent $45,231.89 this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentSales />
          </CardContent>
        </Card>
        </div>
        <div className="w-full overflow-x-auto">
        {(() => {
          const rows: ReportRow[] = [
            { date: "2025-02-12", campaign: "Brand Awareness – Feb", accountId: "ACC-MIX-001", impressions: 34000, clicks: 1200, cost: 480, conversions: 150 },
            { date: "2025-02-10", campaign: "LEAD – Cold Audience", accountId: "ACC-MIX-001", impressions: 18500, clicks: 900, cost: 360, conversions: 80 },
            { date: "2025-02-08", campaign: "Retargeting – Hot", accountId: "ACC-MIX-001", impressions: 12000, clicks: 1050, cost: 290, conversions: 140 },
          ];
          return <ReportTable rows={rows} caption="Rincian performa campaign Anda." />;
        })()}
</div>

    </div>
  </div>
</>
);
}
