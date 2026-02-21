import { useState, useMemo } from "react";
import { mockVehicles } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, ChevronUp, ChevronDown, MoreHorizontal, Rows3, Rows4 } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Vehicle, VehicleStatus } from "@/lib/types";

type SortKey = keyof Vehicle;
type SortDir = "asc" | "desc";

export default function Vehicles() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [compact, setCompact] = useState(false);
  const [page, setPage] = useState(0);
  const perPage = 8;

  const filtered = useMemo(() => {
    let data = [...mockVehicles];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.licensePlate.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      data = data.filter((v) => v.status === statusFilter);
    }
    data.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "string" && typeof bv === "string")
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      if (typeof av === "number" && typeof bv === "number")
        return sortDir === "asc" ? av - bv : bv - av;
      return 0;
    });
    return data;
  }, [search, statusFilter, sortKey, sortDir]);

  const paged = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col ? (
      sortDir === "asc" ? <ChevronUp className="inline h-3 w-3" /> : <ChevronDown className="inline h-3 w-3" />
    ) : null;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search vehicles…"
            className="h-8 bg-secondary/50 pl-9 text-xs"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
          <SelectTrigger className="h-8 w-36 text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" className="text-xs">All statuses</SelectItem>
            <SelectItem value="active" className="text-xs">Active</SelectItem>
            <SelectItem value="maintenance" className="text-xs">Maintenance</SelectItem>
            <SelectItem value="inactive" className="text-xs">Inactive</SelectItem>
            <SelectItem value="retired" className="text-xs">Retired</SelectItem>
          </SelectContent>
        </Select>
        <button
          onClick={() => setCompact(!compact)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
          title="Toggle density"
        >
          {compact ? <Rows4 className="h-3.5 w-3.5" /> : <Rows3 className="h-3.5 w-3.5" />}
        </button>
        <div className="flex-1" />
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8 gap-1.5 bg-primary text-primary-foreground text-xs hover:bg-primary/90">
              <Plus className="h-3.5 w-3.5" />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label className="text-xs">Vehicle Name</Label>
                <Input placeholder="e.g. Titan Hauler" className="h-9 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label className="text-xs">Model</Label>
                  <Input placeholder="e.g. Volvo FH16" className="h-9 text-sm" />
                </div>
                <div className="grid gap-2">
                  <Label className="text-xs">License Plate</Label>
                  <Input placeholder="FL-0000-XX" className="h-9 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label className="text-xs">Capacity (tons)</Label>
                  <Input type="number" placeholder="25" className="h-9 text-sm" />
                </div>
                <div className="grid gap-2">
                  <Label className="text-xs">Year</Label>
                  <Input type="number" placeholder="2024" className="h-9 text-sm" />
                </div>
              </div>
              <Button className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
                Save Vehicle
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              {[
                { key: "name" as SortKey, label: "Vehicle" },
                { key: "licensePlate" as SortKey, label: "Plate" },
                { key: "capacity" as SortKey, label: "Capacity" },
                { key: "odometerKm" as SortKey, label: "Odometer" },
                { key: "status" as SortKey, label: "Status" },
                { key: "fuelType" as SortKey, label: "Fuel" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col.key)}
                  className="cursor-pointer px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground select-none hover:text-foreground"
                >
                  {col.label} <SortIcon col={col.key} />
                </th>
              ))}
              <th className="px-5 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {paged.map((v) => (
              <tr
                key={v.id}
                className={`border-b border-border/50 transition-colors hover:bg-secondary/30 ${compact ? "" : ""}`}
              >
                <td className={`px-5 ${compact ? "py-2" : "py-3"}`}>
                  <div className="font-medium text-foreground text-xs">{v.name}</div>
                  <div className="text-[11px] text-muted-foreground">{v.model} · {v.year}</div>
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"} font-mono text-xs text-foreground`}>
                  {v.licensePlate}
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"} font-mono text-xs text-muted-foreground`}>
                  {v.capacity} {v.capacityUnit}
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"} font-mono text-xs text-muted-foreground`}>
                  {v.odometerKm.toLocaleString()} km
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"}`}>
                  <StatusBadge status={v.status as any} />
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"} text-xs text-muted-foreground`}>
                  {v.fuelType}
                </td>
                <td className={`px-5 ${compact ? "py-2" : "py-3"}`}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-xs">Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">View History</DropdownMenuItem>
                      <DropdownMenuItem className="text-xs text-destructive">Retire</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} · Page {page + 1} of {totalPages}
        </span>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" className="h-7 text-xs" disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
