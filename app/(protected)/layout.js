import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function ProtectedLayout({ children }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard"); 
  }

    return (
    <main className="app-shell">
      <aside className="sidebar">
        <p className="eyebrow">Signed in</p>
        <h2>{session.user.name}</h2>
        <p className="small-text">{session.user.email}</p>
        <span className="badge">{session.user.role}</span>

        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          <Link className="sidebar-link" href="/dashboard">
            Dashboard
          </Link>
          <Link className="sidebar-link" href="/profile">
            Profile
          </Link>
          <Link className="sidebar-link" href="/settings">
            Settings
          </Link>
        </nav>
      </aside>

      <section className="main-stack">{children}</section>
    </main>
  );
}