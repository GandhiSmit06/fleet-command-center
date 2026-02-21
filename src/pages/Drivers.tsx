import { useState, useMemo } from "react";
import { mockDrivers } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Input } from "@/components/ui/input";
import { Search, AlertTriangle, Shield } from "lucide-react";

function getSafetyVariant(score: number): "success" | "warning" | "danger" {
  if (score >= 90) return "success";
  if (score >= 80) return "warning";
  return "danger";
}

function isExpiringSoon(date: string): boolean {
  const expiry = new Date(date);
  const now = new Date();
  const diff = (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
  return diff < 90;
}

export default function Drivers() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return mockDrivers;
    const q = search.toLowerCase();
    return mockDrivers.filter((d) => d.name.toLowerCase().includes(q) || d.licenseNumber.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search drivers…" className="h-8 bg-secondary/50 pl-9 text-xs" />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Driver</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">License</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Expiry</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Safety Score</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Trips</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Total KM</th>
              <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => {
              const expiring = isExpiringSoon(d.licenseExpiry);
              return (
                <tr key={d.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {d.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-foreground">{d.name}</div>
                        <div className="text-[11px] text-muted-foreground">{d.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{d.licenseNumber}</td>
                  <td className="px-5 py-3">
                    <span className={`flex items-center gap-1 font-mono text-xs ${expiring ? "text-destructive" : "text-muted-foreground"}`}>
                      {expiring && <AlertTriangle className="h-3 w-3" />}
                      {d.licenseExpiry}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Shield className={`h-3.5 w-3.5 ${d.safetyScore >= 90 ? "text-success" : d.safetyScore >= 80 ? "text-warning" : "text-destructive"}`} />
                      <span className="font-mono text-xs font-semibold text-foreground">{d.safetyScore}</span>
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full transition-all ${d.safetyScore >= 90 ? "bg-success" : d.safetyScore >= 80 ? "bg-warning" : "bg-destructive"}`}
                          style={{ width: `${d.safetyScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{d.totalTrips}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{d.totalKm.toLocaleString()}</td>
                  <td className="px-5 py-3"><StatusBadge status={d.status as any} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
