"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { bookings as seedBookings } from "@/lib/mock";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useStoredList, exportToCsv } from "@/lib/storage";

export default function BookingsPage() {
  const [query, setQuery] = useState("");
  const { list: bookings, setList: setBookings, reset } = useStoredList("bookings", seedBookings);
  const [status, setStatus] = useState<string>("all");
  const [date, setDate] = useState<Date | undefined>();

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return bookings.filter((b) => {
      const matchesQ = [b.guest, b.roomNumber].some((v) => v.toLowerCase().includes(q));
      const matchesStatus = status === "all" ? true : b.status === status;
      const matchesDate = date ? format(new Date(b.checkIn), "yyyy-MM-dd") === format(date, "yyyy-MM-dd") : true;
      return matchesQ && matchesStatus && matchesDate;
    });
  }, [query, status, date]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input placeholder="Search bookings" value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-xs" />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Confirmed">Confirmed</SelectItem>
            <SelectItem value="Checked-in">Checked-in</SelectItem>
            <SelectItem value="Checked-out">Checked-out</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">{date ? format(date, "PPP") : "Pick date"}</Button>
          </PopoverTrigger>
          <PopoverContent className="p-0">
            <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
          </PopoverContent>
        </Popover>
        <Button onClick={() => { setQuery(""); setStatus("all"); setDate(undefined); reset(); }}>Reset</Button>
        <Button onClick={() => exportToCsv("bookings.csv", bookings as any)}>Export CSV</Button>
        <Button onClick={() => {
          const id = crypto.randomUUID();
          setBookings((prev) => [{ id, guest: "Walk-in Guest", roomNumber: "101", checkIn: new Date().toISOString(), checkOut: new Date(Date.now()+86400000).toISOString(), status: "Confirmed", amount: 150 }, ...prev]);
          toast.success("New booking created");
        }}>New Booking</Button>
      </div>

      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-medium">{b.guest}</TableCell>
                <TableCell>{b.roomNumber}</TableCell>
                <TableCell>{format(new Date(b.checkIn), "PP")}</TableCell>
                <TableCell>{format(new Date(b.checkOut), "PP")}</TableCell>
                <TableCell><Badge variant="outline">{b.status}</Badge></TableCell>
                <TableCell className="text-right">${""}{b.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}


