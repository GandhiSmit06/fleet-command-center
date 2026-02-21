import { useState, useMemo } from "react";
import { mockTrips, mockVehicles, mockDrivers } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";
import { Search, Plus, MoreHorizontal, MapPin, ArrowRight } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { TripStatus } from "@/lib/types";

export default function Trips() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);

  const filtered = useMemo(() => {
    let data = [...mockTrips];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (t) =>
          t.tripCode.toLowerCase().includes(q) ||
          t.driverName.toLowerCase().includes(q) ||
          t.origin.toLowerCase().includes(q) ||
          t.destination.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") data = data.filter((t) => t.status === statusFilter);
    return data;
  }, [search, statusFilter]);

  const activeVehicles = mockVehicles.filter((v) => v.status === "active");
  const activeDrivers = mockDrivers.filter((d) => d.status === "active");

  const steps = ["Route Details", "Assignment", "Cargo & Confirm"];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trips…"
            className="h-8 bg-secondary/50 pl-9 text-xs"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-8 w-36 text-xs">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" className="text-xs">All statuses</SelectItem>
            <SelectItem value="draft" className="text-xs">Draft</SelectItem>
            <SelectItem value="dispatched" className="text-xs">Dispatched</SelectItem>
            <SelectItem value="in_progress" className="text-xs">In Progress</SelectItem>
            <SelectItem value="completed" className="text-xs">Completed</SelectItem>
            <SelectItem value="cancelled" className="text-xs">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex-1" />
        <Dialog open={wizardOpen} onOpenChange={(o) => { setWizardOpen(o); if (!o) setWizardStep(0); }}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8 gap-1.5 bg-primary text-primary-foreground text-xs hover:bg-primary/90">
              <Plus className="h-3.5 w-3.5" />
              Create Trip
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Trip</DialogTitle>
            </DialogHeader>
            {/* Step indicator */}
            <div className="flex items-center gap-2 border-b border-border pb-4">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                      i <= wizardStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className={`text-xs ${i <= wizardStep ? "text-foreground" : "text-muted-foreground"}`}>
                    {s}
                  </span>
                  {i < steps.length - 1 && <div className="h-px w-6 bg-border" />}
                </div>
              ))}
            </div>

            <div className="space-y-4 py-2">
              {wizardStep === 0 && (
                <>
                  <div className="grid gap-2">
                    <Label className="text-xs">Origin</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-success" />
                      <Input placeholder="e.g. Dallas, TX" className="h-9 pl-9 text-sm" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label className="text-xs">Destination</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-destructive" />
                      <Input placeholder="e.g. Houston, TX" className="h-9 pl-9 text-sm" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label className="text-xs">Departure Date</Label>
                    <Input type="date" className="h-9 text-sm" />
                  </div>
                </>
              )}
              {wizardStep === 1 && (
                <>
                  <div className="grid gap-2">
                    <Label className="text-xs">Vehicle</Label>
                    <Select>
                      <SelectTrigger className="h-9 text-sm">
                        <SelectValue placeholder="Select available vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        {activeVehicles.map((v) => (
                          <SelectItem key={v.id} value={v.id} className="text-xs">
                            <span className="flex items-center gap-2">
                              {v.name}
                              <span className="text-muted-foreground">· {v.capacity}t</span>
                              <StatusBadge status="active" dot={false} className="ml-1" />
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label className="text-xs">Driver</Label>
                    <Select>
                      <SelectTrigger className="h-9 text-sm">
                        <SelectValue placeholder="Select available driver" />
                      </SelectTrigger>
                      <SelectContent>
                        {activeDrivers.map((d) => (
                          <SelectItem key={d.id} value={d.id} className="text-xs">
                            <span className="flex items-center gap-2">
                              {d.name}
                              <span className="text-muted-foreground">· Score {d.safetyScore}</span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
              {wizardStep === 2 && (
                <>
                  <div className="grid gap-2">
                    <Label className="text-xs">Cargo Description</Label>
                    <Input placeholder="e.g. Electronics" className="h-9 text-sm" />
                  </div>
                  <div className="grid gap-2">
                    <Label className="text-xs">Cargo Weight (tons)</Label>
                    <Input type="number" placeholder="18.5" className="h-9 text-sm" />
                  </div>
                  <div className="rounded-md border border-dashed border-primary/30 bg-primary/5 p-3 text-xs text-muted-foreground">
                    Trip will be created as <StatusBadge status="draft" className="mx-1" /> and can be dispatched after review.
                  </div>
                </>
              )}
            </div>

            <DialogFooter className="gap-2">
              {wizardStep > 0 && (
                <Button variant="outline" size="sm" className="text-xs" onClick={() => setWizardStep(wizardStep - 1)}>
                  Back
                </Button>
              )}
              {wizardStep < steps.length - 1 ? (
                <Button size="sm" className="bg-primary text-primary-foreground text-xs hover:bg-primary/90" onClick={() => setWizardStep(wizardStep + 1)}>
                  Continue
                </Button>
              ) : (
                <Button size="sm" className="bg-primary text-primary-foreground text-xs hover:bg-primary/90" onClick={() => setWizardOpen(false)}>
                  Create Trip
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Trips Table */}
      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Trip</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Route</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Driver</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Vehicle</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Cargo</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right">Distance</th>
              <th className="px-5 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((trip) => (
              <tr key={trip.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                <td className="px-5 py-3">
                  <span className="font-mono text-xs font-medium text-primary">{trip.tripCode}</span>
                  <div className="text-[11px] text-muted-foreground">{trip.departureDate}</div>
                </td>
                <td className="px-5 py-3 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="text-foreground">{trip.origin}</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                    <span className="text-foreground">{trip.destination}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs text-foreground">{trip.driverName}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{trip.vehicleName}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">
                  {trip.cargo}
                  <span className="ml-1 font-mono text-[11px]">({trip.cargoWeight}t)</span>
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={trip.status as any} />
                </td>
                <td className="px-5 py-3 text-right font-mono text-xs text-muted-foreground">
                  {trip.distanceKm.toLocaleString()} km
                </td>
                <td className="px-5 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-xs">View Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-xs">Dispatch</DropdownMenuItem>
                      <DropdownMenuItem className="text-xs text-destructive">Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
