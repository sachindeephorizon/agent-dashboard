"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Search,
  Loader2,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { fetchAllSessions, deleteSession, type Session } from "@/api/tracking";
import { SessionDetails } from "./SessionDetails";

function formatDuration(secs: number): string {
  if (secs < 60) return `${secs}s`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ${secs % 60}s`;
  return `${Math.floor(secs / 3600)}h ${Math.floor((secs % 3600) / 60)}m`;
}

interface SessionRowProps {
  session: Session;
  onDeleted: (id: number) => void;
}

function SessionRow({ session, onDeleted }: SessionRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setDeleting(true);
    try {
      await deleteSession(session.id);
      onDeleted(session.id);
    } catch (err) {
      console.error("Failed to delete session:", err);
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  const cancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmDelete(false);
  };

  return (
    <div className="border-b border-zinc-800/30 last:border-b-0">
      <div
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-3 hover:bg-zinc-800/30 transition-colors cursor-pointer text-left"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-zinc-200">
              {session.session_name}
            </p>
            <span className="text-[11px] text-zinc-600 font-mono">
              ({session.user_id})
            </span>
            <span className="inline-block rounded-md px-2.5 py-0.5 text-[10px] font-semibold bg-emerald-500/15 text-emerald-400">
              Completed
            </span>
          </div>
          {/* Locations */}
          {(session.start_location || session.end_location) && (
            <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-400">
              <MapPin className="w-3 h-3 text-emerald-500 shrink-0" />
              <span>{session.start_location || "\u2014"}</span>
              <span className="text-zinc-600">&rarr;</span>
              <MapPin className="w-3 h-3 text-red-500 shrink-0" />
              <span>{session.end_location || "\u2014"}</span>
            </div>
          )}
          <div className="flex items-center gap-3 mt-1 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(session.started_at).toLocaleString()}
            </span>
            <span className="text-zinc-600">&rarr;</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(session.ended_at).toLocaleString()}
            </span>
            <span>&middot;</span>
            <span>{formatDuration(session.duration_secs)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {/* Delete button */}
          {confirmDelete ? (
            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1"
              >
                {deleting ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Trash2 className="w-3 h-3" />
                )}
                {deleting ? "Deleting..." : "Confirm"}
              </button>
              <button
                onClick={cancelDelete}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-400 hover:text-zinc-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              title="Delete session"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Expand button */}
          <div
            className={cn(
              "flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors",
              expanded
                ? "bg-zinc-700 text-zinc-300"
                : "bg-zinc-800 text-zinc-500 hover:text-zinc-300"
            )}
          >
            {expanded ? "Hide" : "Details"}
            {expanded ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </div>
        </div>
      </div>
      {expanded && (
        <SessionDetails
          sessionId={session.id}
          startLocation={session.start_location}
          endLocation={session.end_location}
        />
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden animate-pulse"
        >
          <div className="flex items-center gap-3 px-5 py-3 border-b border-zinc-800">
            <div className="w-8 h-8 rounded-full bg-zinc-800" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-24 bg-zinc-800 rounded" />
              <div className="h-2.5 w-16 bg-zinc-800/60 rounded" />
            </div>
          </div>
          <div className="px-5 py-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="h-3.5 w-40 bg-zinc-800 rounded" />
                <div className="h-2.5 w-64 bg-zinc-800/60 rounded" />
              </div>
              <div className="h-6 w-16 bg-zinc-800 rounded-lg" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <div className="h-3.5 w-36 bg-zinc-800 rounded" />
                <div className="h-2.5 w-56 bg-zinc-800/60 rounded" />
              </div>
              <div className="h-6 w-16 bg-zinc-800 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

interface SessionHistoryProps {
  refreshKey: number;
}

export function SessionHistory({ refreshKey }: SessionHistoryProps) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadPage = useCallback(async (p: number) => {
    setLoading(true);
    try {
      const data = await fetchAllSessions(p, 20);
      if (data.ok) {
        if (p === 1) {
          setSessions(data.data);
        } else {
          setSessions((prev) => [...prev, ...data.data]);
        }
        setPage(p);
        setTotalPages(data.totalPages);
        setTotal(data.total);
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPage(1);
  }, [refreshKey, loadPage]);

  // Remove a session from local state after delete
  const handleDeleted = useCallback((id: number) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setTotal((prev) => prev - 1);
  }, []);

  // Filter sessions by search query (user, session name, or location)
  const filtered = useMemo(() => {
    if (!search.trim()) return sessions;
    const q = search.toLowerCase().trim();
    return sessions.filter(
      (s) =>
        s.user_id.toLowerCase().includes(q) ||
        s.session_name.toLowerCase().includes(q) ||
        (s.start_location && s.start_location.toLowerCase().includes(q)) ||
        (s.end_location && s.end_location.toLowerCase().includes(q))
    );
  }, [sessions, search]);

  // Group filtered sessions by user
  const grouped = useMemo(() => {
    const g: Record<string, Session[]> = {};
    filtered.forEach((s) => {
      if (!g[s.user_id]) g[s.user_id] = [];
      g[s.user_id].push(s);
    });
    return g;
  }, [filtered]);

  // Initial loading state
  if (loading && sessions.length === 0) {
    return (
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
          <input
            disabled
            value=""
            readOnly
            placeholder="Search by user, session, or location..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-sm text-zinc-400 placeholder:text-zinc-600 outline-none opacity-50"
          />
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by user, session, or location..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-sm text-zinc-300 placeholder:text-zinc-600 outline-none focus:border-zinc-600 transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 text-xs cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Results info when searching */}
      {search.trim() && (
        <p className="text-[11px] text-zinc-500">
          {filtered.length} session{filtered.length !== 1 ? "s" : ""} matching
          &ldquo;{search.trim()}&rdquo;
        </p>
      )}

      {/* Empty states */}
      {sessions.length === 0 && !loading && (
        <div className="text-center py-16 text-zinc-600 text-sm">
          No session history yet
        </div>
      )}

      {sessions.length > 0 && filtered.length === 0 && (
        <div className="text-center py-16 text-zinc-600 text-sm">
          No sessions match &ldquo;{search.trim()}&rdquo;
        </div>
      )}

      {/* Session cards */}
      {Object.entries(grouped).map(([userId, userSessions]) => (
        <div
          key={userId}
          className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
        >
          {/* User header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-zinc-800">
            <div className="w-8 h-8 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center text-xs font-bold">
              {userId.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-200">{userId}</p>
              <p className="text-[11px] text-zinc-500">
                {userSessions.length} session
                {userSessions.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Session rows */}
          {userSessions.map((s) => (
            <SessionRow key={s.id} session={s} onDeleted={handleDeleted} />
          ))}
        </div>
      ))}

      {/* Load more */}
      {page < totalPages && !search.trim() && (
        <div className="text-center py-4">
          <button
            onClick={() => loadPage(page + 1)}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-zinc-800 text-zinc-400 text-sm font-medium hover:bg-zinc-700 hover:text-zinc-300 transition-colors disabled:opacity-50 cursor-pointer inline-flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Loading...
              </>
            ) : (
              "Load More"
            )}
          </button>
          <p className="text-[11px] text-zinc-600 mt-2">
            Page {page} of {totalPages} ({total} sessions)
          </p>
        </div>
      )}
    </div>
  );
}
