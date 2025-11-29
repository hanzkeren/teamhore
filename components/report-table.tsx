"use client";

import React, { useMemo, useState } from "react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { ChevronDownIcon } from "lucide-react";

export type ReportRow = {
  date: string; // YYYY-MM-DD
  campaign: string;
  accountId: string;
  impressions: number;
  clicks: number;
  cost: number; // in USD
  conversions: number;
};

function parseDate(d: string) {
  // Expect YYYY-MM-DD
  const parts = d.split("-").map(Number);
  if (parts.length !== 3) return null;
  const [y, m, day] = parts;
  const dt = new Date(Date.UTC(y, (m || 1) - 1, day || 1));
  return isNaN(dt.getTime()) ? null : dt;
}

export function ReportTable(props: { rows: ReportRow[]; caption?: string }) {
  const [openStart, setOpenStart] = useState(false);
  const [openEnd, setOpenEnd] = useState(false);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const filtered = useMemo(() => {
    const s = startDate ? new Date(Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate())) : null;
    const e = endDate ? new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate())) : null;
    return props.rows.filter((r) => {
      const d = parseDate(r.date);
      if (!d) return false;
      if (s && d < s) return false;
      if (e && d > e) return false;
      return true;
    });
  }, [props.rows, startDate, endDate]);

  const currency = useMemo(() => new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 2 }), []);
  const number = useMemo(() => new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }), []);

  return (
    <div className="w-full overflow-x-auto">
      <div className="mb-3 flex items-center gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="start" className="px-1 text-sm text-muted-foreground">Start</Label>
          <Popover open={openStart} onOpenChange={setOpenStart}>
            <PopoverTrigger asChild>
              <Button variant="outline" id="start" className="h-8 w-48 justify-between font-normal">
                {startDate ? startDate.toLocaleDateString() : "Select date"}
                <ChevronDownIcon className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                captionLayout="dropdown"
                onSelect={(d) => { setStartDate(d ?? undefined); setOpenStart(false); }}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="end" className="px-1 text-sm text-muted-foreground">End</Label>
          <Popover open={openEnd} onOpenChange={setOpenEnd}>
            <PopoverTrigger asChild>
              <Button variant="outline" id="end" className="h-8 w-48 justify-between font-normal">
                {endDate ? endDate.toLocaleDateString() : "Select date"}
                <ChevronDownIcon className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0" align="start">
              <Calendar
                mode="single"
                selected={endDate}
                captionLayout="dropdown"
                onSelect={(d) => { setEndDate(d ?? undefined); setOpenEnd(false); }}
              />
            </PopoverContent>
          </Popover>
        </div>
        {(startDate || endDate) && (
          <Button variant="ghost" size="sm" className="h-8 self-end" onClick={() => { setStartDate(undefined); setEndDate(undefined); }}>
            Clear
          </Button>
        )}
      </div>
      <Table className="w-full min-w-max">
        {props.caption ? <TableCaption>{props.caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>Tanggal</TableHead>
            <TableHead>Campaign</TableHead>
            <TableHead>ID Account</TableHead>
            <TableHead>Impressions</TableHead>
            <TableHead>Clicks</TableHead>
            <TableHead>Cost</TableHead>
            <TableHead>Conversions</TableHead>
            <TableHead>CTR</TableHead>
            <TableHead>CPC</TableHead>
            <TableHead className="text-right">CPL</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((r, i) => {
            const ctr = r.impressions > 0 ? r.clicks / r.impressions : 0;
            const cpc = r.clicks > 0 ? r.cost / r.clicks : 0;
            const cpl = r.conversions > 0 ? r.cost / r.conversions : 0;
            return (
              <TableRow key={`${r.date}-${i}`}>
                <TableCell>{r.date}</TableCell>
                <TableCell className="font-medium">{r.campaign}</TableCell>
                <TableCell>{r.accountId}</TableCell>
                <TableCell>{number.format(r.impressions)}</TableCell>
                <TableCell>{number.format(r.clicks)}</TableCell>
                <TableCell>{currency.format(r.cost)}</TableCell>
                <TableCell>{number.format(r.conversions)}</TableCell>
                <TableCell>{(ctr * 100).toFixed(2)}%</TableCell>
                <TableCell>{currency.format(cpc)}</TableCell>
                <TableCell className="text-right">{currency.format(cpl)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
