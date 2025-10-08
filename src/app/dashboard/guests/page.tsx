"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { guests as seedGuests } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useStoredList, exportToCsv } from "@/lib/storage";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

export default function GuestsPage() {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<string>("all");
  const { list: guests, setList: setGuests, reset } = useStoredList("guests", seedGuests);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<{ id?: string; name: string; email: string; phone: string; loyaltyTier: string; totalNights: number }>({ name: "", email: "", phone: "", loyaltyTier: "Bronze", totalNights: 0 });

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return guests.filter((g) => {
      const matchesQ = [g.name, g.email, g.phone].some((v) => v.toLowerCase().includes(q));
      const matchesTier = tier === "all" ? true : g.loyaltyTier === tier;
      return matchesQ && matchesTier;
    });
  }, [query, tier, guests]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input placeholder="Search guests" value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-xs" />
        <Select value={tier} onValueChange={setTier}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Tier" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All tiers</SelectItem>
            <SelectItem value="Bronze">Bronze</SelectItem>
            <SelectItem value="Silver">Silver</SelectItem>
            <SelectItem value="Gold">Gold</SelectItem>
            <SelectItem value="Platinum">Platinum</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => { setEditing({ name: "", email: "", phone: "", loyaltyTier: "Bronze", totalNights: 0 }); setOpen(true); }}>Add Guest</Button>
        <Button variant="outline" onClick={() => exportToCsv("guests.csv", guests as any)}>Export CSV</Button>
        <Button variant="ghost" onClick={reset}>Reset Seed</Button>
      </div>

      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Tier</TableHead>
              <TableHead className="text-right">Total Nights</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((g) => (
              <TableRow key={g.id}>
                <TableCell className="font-medium">{g.name}</TableCell>
                <TableCell className="truncate max-w-[220px]">{g.email}</TableCell>
                <TableCell>{g.phone}</TableCell>
                <TableCell>{g.loyaltyTier}</TableCell>
                <TableCell className="text-right">{g.totalNights}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Guest</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3">
            <Input placeholder="Name" value={editing.name} onChange={(e) => setEditing((s) => ({ ...s, name: e.target.value }))} />
            <Input placeholder="Email" value={editing.email} onChange={(e) => setEditing((s) => ({ ...s, email: e.target.value }))} />
            <Input placeholder="Phone" value={editing.phone} onChange={(e) => setEditing((s) => ({ ...s, phone: e.target.value }))} />
            <Input placeholder="Tier" value={editing.loyaltyTier} onChange={(e) => setEditing((s) => ({ ...s, loyaltyTier: e.target.value }))} />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => {
              setGuests((prev) => [{ id: crypto.randomUUID(), totalNights: 0, ...editing }, ...prev]);
              setOpen(false);
              toast.success("Guest added");
            }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}


