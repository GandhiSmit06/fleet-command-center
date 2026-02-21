import { useState, useMemo } from "react";
import { mockMaintenance } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, ChevronDown, ChevronRight } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import type { MaintenanceType } from "@/lib/types";

const typeColors: Record<MaintenanceType, string> = {
  routine: "dispatched",
  repair: "warning",
  inspection: "active",
  emergency: "danger",
};

export default function Maintenance() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    if (!search) return mockMaintenance;
    const q = search.toLowerCase();
    return mockMaintenance.filter(
      (m) => m.vehicleName.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
    );
  }, [search]);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search maintenance…" className="h-8 bg-secondary/50 pl-9 text-xs" />
        </div>
        <div className="flex-1" />
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8 gap-1.5 bg-primary text-primary-foreground text-xs hover:bg-primary/90">
              <Plus className="h-3.5 w-3.5" /> Log Service
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Log Service Record</DialogTitle></DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2"><Label className="text-xs">Vehicle</Label><Input placeholder="Select vehicle" className="h-9 text-sm" /></div>
              <div className="grid gap-2"><Label className="text-xs">Type</Label><Input placeholder="routine / repair / inspection" className="h-9 text-sm" /></div>
              <div className="grid gap-2"><Label className="text-xs">Description</Label><Input placeholder="Service details" className="h-9 text-sm" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2"><Label className="text-xs">Cost ($)</Label><Input type="number" placeholder="0.00" className="h-9 text-sm" /></div>
                <div className="grid gap-2"><Label className="text-xs">Date</Label><Input type="date" className="h-9 text-sm" /></div>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Record</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="w-8 px-3 py-2.5" />
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Vehicle</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Type</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Description</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Date</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Cost</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <>
                <tr key={m.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30 cursor-pointer" onClick={() => toggle(m.id)}>
                  <td className="px-3 py-3 text-muted-foreground">
                    {expanded.has(m.id) ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  </td>
                  <td className="px-5 py-3 text-xs font-medium text-foreground">{m.vehicleName}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={typeColors[m.type] as any} label={m.type} />
                  </td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{m.description}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{m.date}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs text-foreground">${m.cost.toLocaleString()}</td>
                  <td className="px-5 py-3"><StatusBadge status={m.status as any} /></td>
                </tr>
                {expanded.has(m.id) && (
                  <tr key={`${m.id}-detail`} className="border-b border-border/50 bg-secondary/20">
                    <td colSpan={7} className="px-12 py-4">
                      <div className="grid grid-cols-3 gap-6 text-xs">
                        <div><span className="text-muted-foreground">Vendor:</span> <span className="text-foreground">{m.vendor}</span></div>
                        <div><span className="text-muted-foreground">Odometer:</span> <span className="font-mono text-foreground">{m.odometerAtService.toLocaleString()} km</span></div>
                        <div><span className="text-muted-foreground">Record ID:</span> <span className="font-mono text-primary">{m.id.toUpperCase()}</span></div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
