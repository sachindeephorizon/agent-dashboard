const TRACKING_BASE =
  process.env.NEXT_PUBLIC_TRACKING_API_URL ?? "http://localhost:9001";

export interface ActiveUser {
  userId: string;
  lat: number;
  lng: number;
  timestamp: string;
}

export interface ActiveUsersResponse {
  ok: boolean;
  data: ActiveUser[];
  total: number;
  cursor: string;
  hasMore: boolean;
}

export interface Session {
  id: number;
  user_id: string;
  session_name: string;
  started_at: string;
  ended_at: string;
  duration_secs: number;
  total_pings: number;
  start_location: string | null;
  end_location: string | null;
  created_at: string;
}

export interface SessionsResponse {
  ok: boolean;
  data: Session[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface LocationLog {
  lat: number;
  lng: number;
  recorded_at: string;
}

export interface SessionLogsResponse {
  ok: boolean;
  data: LocationLog[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TrailResponse {
  ok: boolean;
  startMarker: { lat: number; lng: number; timestamp: string } | null;
  trail: { lat: number; lng: number; timestamp: string }[];
}

export async function fetchActiveUsers(
  cursor = "0",
  limit = 50
): Promise<ActiveUsersResponse> {
  const res = await fetch(
    `${TRACKING_BASE}/users/active?cursor=${cursor}&limit=${limit}`
  );
  return res.json();
}

export async function fetchAllActiveUsers(): Promise<ActiveUser[]> {
  const users: ActiveUser[] = [];
  let cursor = "0";
  do {
    const data = await fetchActiveUsers(cursor, 50);
    users.push(...data.data);
    cursor = data.cursor;
  } while (cursor !== "0");
  return users;
}

export async function fetchUserTrail(userId: string): Promise<TrailResponse> {
  const res = await fetch(`${TRACKING_BASE}/user/${userId}/trail`);
  return res.json();
}

export async function fetchAllSessions(
  page = 1,
  limit = 20
): Promise<SessionsResponse> {
  const res = await fetch(
    `${TRACKING_BASE}/sessions/all?page=${page}&limit=${limit}`
  );
  return res.json();
}

export async function fetchSessionLogs(
  sessionId: number,
  page = 1,
  limit = 500
): Promise<SessionLogsResponse> {
  const res = await fetch(
    `${TRACKING_BASE}/session/${sessionId}/logs?page=${page}&limit=${limit}`
  );
  return res.json();
}

export async function deleteSession(
  sessionId: number
): Promise<{ ok: boolean; deleted: number }> {
  const res = await fetch(`${TRACKING_BASE}/session/${sessionId}`, {
    method: "DELETE",
  });
  return res.json();
}
