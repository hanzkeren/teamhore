"use client";

import * as React from "react";
import { addDays, format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { DateRange } from "react-day-picker";

export function DateRangePicker(props: {
  value?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
  className?: string;
  align?: "start" | "center" | "end";
}) {
  const { value, onChange, className, align } = props;
  const [open, setOpen] = React.useState(false);

  const label = React.useMemo(() => {
    if (value?.from && value?.to) return `${format(value.from, "yyyy-MM-dd")} — ${format(value.to, "yyyy-MM-dd")}`;
    if (value?.from) return `${format(value.from, "yyyy-MM-dd")} —`;
    return "Pilih tanggal";
  }, [value]);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "h-8 gap-2 px-3",
              !value?.from && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="h-4 w-4" />
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align={align ?? "start"}>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={value?.from ?? new Date()}
            selected={value}
            onSelect={(range) => onChange?.(range)}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
      {value?.from || value?.to ? (
        <Button variant="ghost" size="sm" className="h-8" onClick={() => onChange?.(undefined)}>
          Clear
        </Button>
      ) : null}
    </div>
  );
}

