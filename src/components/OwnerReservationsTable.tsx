"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Check, X, RotateCcw } from "lucide-react";
import type { ReservationRecord } from "@/lib/storage";

const STATUS_STYLES: Record<
  ReservationRecord["status"],
  { label: string; className: string }
> = {
  pending_confirmation: {
    label: "Pending",
    className: "bg-marigold/25 text-marigold-ink border-marigold/50",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-botanical/15 text-botanical border-botanical/40",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-bougainvillea/15 text-bougainvillea border-bougainvillea/40",
  },
};

export function OwnerReservationsTable() {
  const [items, setItems] = useState<ReservationRecord[]>([]);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", { cache: "no-store" });
      const data = await res.json();
      setItems(data.reservations || []);
      setNote(data.note || "");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (
    id: string,
    status: ReservationRecord["status"]
  ) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/reservations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems((prev) =>
          prev.map((row) => (row.id === id ? data.reservation : row))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-mist border border-hairline p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-ink">
        <p>
          <strong className="text-navy">Storage Mode:</strong>{" "}
          {note || "Local JSON persistence (data/reservations.json)."} Add
          authentication before deploying this owner view publicly.
        </p>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-cobalt text-cobalt font-semibold uppercase tracking-[0.12em] bg-white hover:bg-cobalt hover:text-white transition-colors shrink-0"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="bg-white border border-hairline p-12 text-center text-sm text-slate-ink">
          Loading saved reservation requests…
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-hairline p-12 text-center space-y-2">
          <p className="font-display text-2xl text-navy">
            No reservation requests yet
          </p>
          <p className="text-sm text-slate-ink">
            Requests submitted from the reservation form will appear here
            immediately.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white border border-hairline">
          <table className="w-full text-left text-sm min-w-[780px]">
            <thead className="bg-navy text-white text-[11px] uppercase tracking-[0.14em]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Ref</th>
                <th className="py-3.5 px-4 font-semibold">Guest</th>
                <th className="py-3.5 px-4 font-semibold">Outlet</th>
                <th className="py-3.5 px-4 font-semibold">Date &amp; Time</th>
                <th className="py-3.5 px-4 font-semibold">Party</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {items.map((row) => {
                const badge = STATUS_STYLES[row.status];
                const busy = updatingId === row.id;
                return (
                  <tr key={row.id} className="hover:bg-mist/40 align-top">
                    <td className="py-4 px-4 font-mono text-xs font-semibold text-cobalt whitespace-nowrap">
                      {row.confirmationCode}
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-navy">{row.name}</p>
                      <p className="text-xs text-slate-ink">{row.phone}</p>
                      <p className="text-xs text-slate-ink">{row.email}</p>
                      {row.specialRequests && (
                        <p className="text-xs text-navy/80 italic mt-1 max-w-xs">
                          “{row.specialRequests}”
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-4 text-xs uppercase tracking-[0.08em] text-navy whitespace-nowrap">
                      {row.outlet === "salt-lake" ? "Salt Lake" : "Gariahat"}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="font-medium text-navy">{row.date}</p>
                      <p className="text-xs text-slate-ink">{row.time}</p>
                    </td>
                    <td className="py-4 px-4 font-semibold text-navy whitespace-nowrap">
                      {row.guests}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] font-semibold border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {row.status !== "confirmed" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => changeStatus(row.id, "confirmed")}
                            title="Mark confirmed"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.1em] font-semibold bg-botanical text-white hover:opacity-90 disabled:opacity-50"
                          >
                            <Check className="h-3 w-3" /> Confirm
                          </button>
                        )}
                        {row.status !== "cancelled" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => changeStatus(row.id, "cancelled")}
                            title="Mark cancelled"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.1em] font-semibold border border-bougainvillea text-bougainvillea hover:bg-bougainvillea hover:text-white disabled:opacity-50"
                          >
                            <X className="h-3 w-3" /> Cancel
                          </button>
                        )}
                        {row.status !== "pending_confirmation" && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              changeStatus(row.id, "pending_confirmation")
                            }
                            title="Reset to pending"
                            className="p-1.5 border border-hairline text-slate-ink hover:text-navy"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
