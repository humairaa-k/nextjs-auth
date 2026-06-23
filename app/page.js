import Link from "next/link";
import { auth } from "@/auth";
import InfoCard from "@/components/InfoCard";

export default async function HomePage() {
  const session = await auth();

  return (
    <main className="page hero-page">
      <section className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Next.js + Auth.js</p>
          <h1>Learn authentication with a complete classroom project.</h1>
          <p className="hero-text">
            This project demonstrates sign in, sign out, protected pages,
            middleware redirects, session access in Server Components, and a
            protected API route.
          </p>
          <div className="button-row">
            {session?.user ? (
              <Link className="button primary" href="/dashboard">
                Go to dashboard
              </Link>
            ) : (
              <Link className="button primary" href="/login">
                Try login
              </Link>
            )}
            <Link className="button secondary" href="/profile">
              Protected profile
            </Link>
          </div>
        </div>
      </section>

      <section className="card-grid">
        <InfoCard
          title="1. Credentials login"
          text="Use demo users to understand the login flow before connecting a real database."
        />
        <InfoCard
          title="2. Server sessions"
          text="Read the current session with auth() inside Server Components and Route Handlers."
        />
        <InfoCard
          title="3. Middleware protection"
          text="Protect dashboard, profile, and settings pages before the page renders."
        />
      </section>
    </main>
  );
}
