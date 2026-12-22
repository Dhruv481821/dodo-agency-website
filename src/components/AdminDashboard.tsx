"use client";

import { useState, type FormEvent } from "react";

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  business_name: string | null;
  project_type: string;
  budget: string | null;
  timeline: string | null;
  existing_website: string | null;
  requirements: string;
  status: "new" | "replied" | "archived";
  created_at: string;
}

export function AdminDashboard() {
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadInquiries(secret: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/inquiries", {
        headers: { Authorization: `Bearer ${secret}` },
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; inquiries?: InquiryRecord[] };
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Authentication failed.");
        setAuthenticated(false);
        return;
      }
      setInquiries(json.inquiries ?? []);
      setAuthenticated(true);
    } catch {
      setError("Network error while loading inquiries.");
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!token.trim()) return;
    await loadInquiries(token.trim());
  }

  async function updateStatus(id: string, status: InquiryRecord["status"]) {
    const res = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.trim()}`,
      },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  }

  if (!authenticated) {
    return (
      <form onSubmit={onSubmit} className="card max-w-md space-y-4 p-6">
        <div>
          <label htmlFor="admin-secret" className="field-label">
            Admin secret
          </label>
          <input
            id="admin-secret"
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter ADMIN_SECRET"
            className="field-input"
            required
          />
        </div>
        {error ? <p className="field-error">{error}</p> : null}
        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? "Checking..." : "Unlock dashboard"}
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">
          Showing <strong className="text-fg">{inquiries.length}</strong> inquiries
        </p>
        <button type="button" onClick={() => loadInquiries(token.trim())} className="btn btn-ghost !min-h-9 !px-4 !text-xs">
          Refresh
        </button>
      </div>

      {inquiries.length === 0 ? (
        <div className="card p-6 text-sm text-muted">No inquiries saved yet.</div>
      ) : (
        inquiries.map((item) => (
          <article key={item.id} className="card space-y-3 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-fg">
                  {item.name} {item.business_name ? `· ${item.business_name}` : ""}
                </h2>
                <p className="text-xs text-muted">
                  {item.email} {item.phone ? `· ${item.phone}` : ""} · {new Date(item.created_at).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="tag text-accent">{item.project_type}</span>
                <select
                  aria-label={`Status for ${item.name}`}
                  value={item.status}
                  onChange={(e) => updateStatus(item.id, e.target.value as InquiryRecord["status"])}
                  className="rounded-lg border border-line-strong bg-bg px-2.5 py-1 text-xs font-semibold text-fg"
                >
                  <option value="new">New</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <p className="text-sm text-fg/90">{item.requirements}</p>
            <div className="flex flex-wrap gap-2 text-xs text-muted">
              {item.budget ? <span className="tag">Budget: {item.budget}</span> : null}
              {item.timeline ? <span className="tag">Timeline: {item.timeline}</span> : null}
              {item.existing_website ? (
                <a href={item.existing_website} target="_blank" rel="noopener noreferrer" className="tag text-accent hover:underline">
                  {item.existing_website}
                </a>
              ) : null}
            </div>
          </article>
        ))
      )}
    </div>
  );
}
