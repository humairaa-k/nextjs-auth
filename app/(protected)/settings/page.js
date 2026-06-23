export const metadata = {
  title: "Settings"
};

export default function SettingsPage() {
  return (
    <section className="panel">
      <p className="eyebrow">Teacher notes</p>
      <h1 className="dashboard-title">How this project is organized</h1>
      <p className="page-text">
        Use this page to explain the important files students should understand.
      </p>

      <pre className="code-block">{`auth.js
  - Main Auth.js configuration
  - Credentials provider
  - JWT and session callbacks

app/api/auth/[...nextauth]/route.js
  - Exposes GET and POST handlers from Auth.js

middleware.js
  - Redirects guests away from protected pages

app/(protected)/layout.js
  - Checks auth() again on the server

app/api/user/route.js
  - Example protected API route`}</pre>
    </section>
  );
}
