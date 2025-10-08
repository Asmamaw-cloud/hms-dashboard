"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { exportToCsv } from "@/lib/storage";
import { bookings, guests, rooms } from "@/lib/mock";

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-2">
        <div className="text-sm text-muted-foreground">Quick Exports</div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => exportToCsv("rooms.csv", rooms as any)}>Export Rooms</Button>
          <Button onClick={() => exportToCsv("bookings.csv", bookings as any)}>Export Bookings</Button>
          <Button onClick={() => exportToCsv("guests.csv", guests as any)}>Export Guests</Button>
        </div>
      </Card>
    </div>
  );
}


