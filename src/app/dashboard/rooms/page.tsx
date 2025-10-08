"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useStoredList, exportToCsv } from "@/lib/storage";
import { rooms as seedRooms } from "@/lib/mock";

type Room = {
  id: string;
  number: string;
  type: "Single" | "Double" | "Suite";
  status: "Available" | "Occupied" | "Cleaning" | "Maintenance";
  rate: number;
};

const STORAGE_KEY = "rooms";

export default function RoomsPage() {
  const [query, setQuery] = useState("");
  const { list: rooms, setList: setRooms, reset } = useStoredList<Room>(STORAGE_KEY, seedRooms);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return rooms.filter((r) =>
      [r.number, r.type, r.status].some((v) => v.toString().toLowerCase().includes(q))
    );
  }, [query, rooms]);

  function upsertRoom(values: Omit<Room, "id"> & { id?: string }) {
    setRooms((prev) => {
      if (values.id) {
        return prev.map((r) => (r.id === values.id ? { ...(values as Room) } : r));
      }
      const next: Room = { ...(values as Room), id: crypto.randomUUID() };
      return [next, ...prev];
    });
    setOpen(false);
    setEditing(null);
    toast.success(values.id ? "Room updated" : "Room added");
  }

  function removeRoom(id: string) {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    toast.success("Room deleted");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input
          placeholder="Search rooms (number, type, status)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-md"
        />
        <Button onClick={() => { setEditing({ id: "", number: "", type: "Single", status: "Available", rate: 100 }); setOpen(true); }}>Add Room</Button>
        <Button variant="outline" onClick={() => exportToCsv("rooms.csv", rooms as any)}>Export CSV</Button>
        <Button variant="ghost" onClick={reset}>Reset Seed</Button>
      </div>

      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Room</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((room) => (
              <TableRow key={room.id}>
                <TableCell>{room.number}</TableCell>
                <TableCell>{room.type}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      room.status === "Available"
                        ? "default"
                        : room.status === "Occupied"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {room.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">${""}{room.rate}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => { setEditing(room); setOpen(true); }}>Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => removeRoom(room.id)}>Delete</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Edit Room" : "Add Room"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3">
            <Input placeholder="Number" value={editing?.number ?? ""} onChange={(e) => setEditing((r) => ({ ...(r as Room), number: e.target.value }))} />
            <Input placeholder="Type (Single/Double/Suite)" value={editing?.type ?? "Single"} onChange={(e) => setEditing((r) => ({ ...(r as Room), type: e.target.value as Room["type"] }))} />
            <Input placeholder="Status (Available/Occupied/Cleaning/Maintenance)" value={editing?.status ?? "Available"} onChange={(e) => setEditing((r) => ({ ...(r as Room), status: e.target.value as Room["status"] }))} />
            <Input placeholder="Rate" type="number" value={editing?.rate ?? 100} onChange={(e) => setEditing((r) => ({ ...(r as Room), rate: Number(e.target.value) }))} />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => editing && upsertRoom(editing.id ? editing : { ...editing, id: undefined })}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}


