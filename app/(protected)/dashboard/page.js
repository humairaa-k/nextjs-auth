import { auth } from "@/auth";
import InfoCard from "@/components/InfoCard";

export const metadata = {
  title: "Dashboard"
};

export default async function DashboardPage() {
  const session = await auth();

  return (
    <>
      <section className="panel">
        <p className="eyebrow">Dashboard</p>
        <h1 className="dashboard-title">Welcome back, {session.user.name}.</h1>
        <p className="page-text">
          This page is protected twice: first by middleware, then by the protected
          layout using <strong>auth()</strong> on the server.
        </p>

        <div className="stat-grid">
          <div className="stat">
            <span>Session strategy</span>
            <strong>JWT</strong>
          </div>
          <div className="stat">
            <span>User role</span>
            <strong>{session.user.role}</strong>
          </div>
          <div className="stat">
            <span>Route status</span>
            <strong>Protected</strong>
          </div>
        </div>
      </section>

      <section className="card-grid">
        <InfoCard
          title="Middleware"
          text="Unauthenticated visitors are redirected to /login before this page renders."
        />
        <InfoCard
          title="Server Component"
          text="The dashboard reads the current user session directly on the server."
        />
        <InfoCard
          title="JWT callback"
          text="The user role and id are copied into the token, then exposed in session.user."
        />
      </section>
    </>
  );
}
