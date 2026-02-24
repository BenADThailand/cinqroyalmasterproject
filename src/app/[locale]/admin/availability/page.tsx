"use client";

import { useState, useEffect } from "react";
import {
  AvailabilityLedger,
  type LedgerUnit,
  type UnitStatus,
} from "@/components/special/availability-ledger";
import { StatCard } from "@/components/cards/stat-card";
import { Building2, Eye, Lock, EyeOff, Loader2 } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

/* ─── Types ─── */

interface UnitRow extends LedgerUnit {
  id: string;
}

export default function AvailabilityPage() {
  const [units, setUnits] = useState<UnitRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState<UnitRow | null>(null);

  useEffect(() => {
    fetch("/api/admin/units")
      .then((res) => res.json())
      .then((data: { id: string; unitNumber: number; titleEn: string; status: string }[]) => {
        setUnits(
          data.map((u) => ({
            id: u.id,
            unitNumber: String(u.unitNumber),
            title: u.titleEn,
            status: u.status.toLowerCase() as UnitStatus,
          }))
        );
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const available = units.filter((u) => u.status === "available").length;
  const reserved = units.filter((u) => u.status === "reserved").length;
  const sold = units.filter((u) => u.status === "sold").length;
  const hidden = 0;

  function handleUnitClick(unit: LedgerUnit) {
    const found = units.find((u) => u.unitNumber === unit.unitNumber);
    if (found) {
      setSelectedUnit(found);
    }
  }

  function handleStatusChange(newStatus: string) {
    if (!selectedUnit) return;
    setUnits((prev) =>
      prev.map((u) =>
        u.id === selectedUnit.id
          ? { ...u, status: newStatus as UnitStatus }
          : u
      )
    );
    setSelectedUnit(null);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-gold-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Availability Matrix
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Real-time overview of all 18 residences. Click a unit to update its status.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Available" value={available} icon={Building2} />
        <StatCard label="Reserved" value={reserved} icon={Eye} />
        <StatCard label="Sold" value={sold} icon={Lock} />
        <StatCard label="Hidden" value={hidden} icon={EyeOff} />
      </div>

      {/* Availability Ledger */}
      <div className="rounded-sm border border-charcoal-200 bg-white p-6">
        <AvailabilityLedger
          units={units}
          onUnitClick={handleUnitClick}
        />
      </div>

      {/* Quick Update Panel */}
      {selectedUnit && (
        <div className="rounded-sm border border-gold-300 bg-gold-200/20 p-6">
          <h2 className="mb-3 font-heading text-lg font-semibold text-noir">
            Update Unit #{selectedUnit.unitNumber}
          </h2>
          <p className="mb-4 text-sm text-charcoal-500">
            {selectedUnit.title} — Current status:{" "}
            <span className="font-medium capitalize text-noir">
              {selectedUnit.status}
            </span>
          </p>
          <div className="flex items-end gap-4">
            <div className="w-64">
              <Select
                value={selectedUnit.status}
                onValueChange={handleStatusChange}
              >
                <SelectTrigger label="New Status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="reserved">Reserved</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <button
              type="button"
              onClick={() => setSelectedUnit(null)}
              className="text-sm text-charcoal-500 underline transition-colors hover:text-noir"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
