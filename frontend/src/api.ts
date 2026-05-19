// SECUREX API client - thin wrapper over fetch with EXPO_PUBLIC_BACKEND_URL
const BASE = process.env.EXPO_PUBLIC_BACKEND_URL;

async function request<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const url = `${BASE}/api${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    ...opts,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res.json();
}

export const api = {
  // Agents
  agents: (params?: { status?: string; available_only?: boolean }) => {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    if (params?.available_only) q.set("available_only", "true");
    return request<any[]>(`/agents${q.toString() ? "?" + q.toString() : ""}`);
  },
  agent: (id: string) => request<any>(`/agents/${id}`),

  // Missions
  missions: (params?: { status?: string; urgent?: boolean; limit?: number }) => {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    if (params?.urgent !== undefined) q.set("urgent", String(params.urgent));
    if (params?.limit) q.set("limit", String(params.limit));
    return request<any[]>(`/missions${q.toString() ? "?" + q.toString() : ""}`);
  },
  mission: (id: string) => request<any>(`/missions/${id}`),
  createMission: (body: any) =>
    request<any>(`/missions`, { method: "POST", body: JSON.stringify(body) }),
  acceptMission: (id: string) =>
    request<any>(`/missions/${id}/accept`, { method: "POST", body: JSON.stringify({}) }),
  rejectMission: (id: string) =>
    request<any>(`/missions/${id}/reject`, { method: "POST", body: JSON.stringify({}) }),

  // Matching
  matching: (missionId: string) => request<any[]>(`/matching/${missionId}`),

  // Entreprises
  entreprises: (params?: { status?: string }) => {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    return request<any[]>(`/entreprises${q.toString() ? "?" + q.toString() : ""}`);
  },

  // Admin
  adminDashboard: () => request<any>(`/admin/dashboard`),
  adminValidations: () => request<any>(`/admin/validations`),
  adminSignalements: () => request<any>(`/admin/signalements`),
  adminIncidents: () => request<any>(`/admin/incidents`),

  // Notify
  simulateNotify: (target: string, count: number) =>
    request<any>(`/notify/simulate`, {
      method: "POST",
      body: JSON.stringify({ target, count }),
    }),
};
