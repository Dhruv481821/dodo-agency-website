import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="section bg-bg">
      <div className="container-x max-w-5xl">
        <p className="eyebrow">Private</p>
        <h1 className="h2 mt-3">Inquiries dashboard</h1>
        <p className="mt-2 text-sm text-muted">Enter your configured ADMIN_SECRET to view and manage Supabase inquiries.</p>
        <div className="mt-8">
          <AdminDashboard />
        </div>
      </div>
    </section>
  );
}
