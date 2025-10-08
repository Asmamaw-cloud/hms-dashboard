"use client";

import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { bookings, kpis, revenueSeries } from "@/lib/mock";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function DashboardOverviewPage() {
  const kpiCards = [
    { label: "Occupancy", value: `${Math.round(kpis.occupancy * 100)}%`, sub: "+5% MoM", tone: "default" },
    { label: "Available Rooms", value: String(kpis.availableRooms), sub: "of 190", tone: "secondary" },
    { label: "Revenue (MTD)", value: `$${kpis.revenueMTD.toLocaleString()}`, sub: "+12%", tone: "default" },
    { label: "Avg. Daily Rate", value: `$${kpis.adr}`, sub: "+$6", tone: "default" },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((k) => (
          <Card key={k.label} className="p-4">
            <div className="text-sm text-muted-foreground">{k.label}</div>
            <div className="text-2xl font-semibold mt-1">{k.value}</div>
            <div className="mt-2">
              <Badge variant={k.tone as any}>{k.sub}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 col-span-2">
          <div className="text-sm text-muted-foreground mb-2">Revenue trend</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueSeries}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">Recent bookings</div>
          <div className="space-y-3 text-sm">
            {bookings.slice(0, 6).map((b) => (
              <div key={b.id} className="flex items-center justify-between">
                <div className="truncate">
                  <span className="font-medium">{b.guest}</span>
                  <span className="text-muted-foreground"> · Room {b.roomNumber}</span>
                </div>
                <Badge variant="outline">{b.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Tabs defaultValue="arrivals">
        <TabsList>
          <TabsTrigger value="arrivals">Arrivals</TabsTrigger>
          <TabsTrigger value="departures">Departures</TabsTrigger>
        </TabsList>
        <TabsContent value="arrivals">
          <Card className="p-4 text-sm text-muted-foreground">No arrivals today.</Card>
        </TabsContent>
        <TabsContent value="departures">
          <Card className="p-4 text-sm text-muted-foreground">No departures today.</Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


