"use client";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-4">
        <div className="text-sm text-muted-foreground">Hotel Preferences</div>
        <div className="grid gap-4 max-w-xl">
          <div className="grid gap-2">
            <Label htmlFor="hotelName">Hotel name</Label>
            <Input id="hotelName" placeholder="Your Hotel" defaultValue="Grand Plaza" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" placeholder="USD" defaultValue="USD" />
          </div>
        </div>
        <Button onClick={() => toast.success("Preferences saved (mock)")}>Save</Button>
      </Card>
    </div>
  );
}


