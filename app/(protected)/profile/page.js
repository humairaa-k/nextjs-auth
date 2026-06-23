import { auth } from "@/auth";
import ProtectedApiTester from "@/components/ProtectedApiTester";

export const metadata = {
  title: "Profile"
};

export default async function ProfilePage() {
  const session = await auth();

  return (
    <>
      <section className="panel">
        <p className="eyebrow">Profile</p>
        <h1 className="dashboard-title">Session details</h1>
        <p className="page-text">
          These values come from the Auth.js session object.
        </p>

        <div className="main-stack">
          <div className="profile-row">
            <span>Name</span>
            <strong>{session.user.name}</strong>
          </div>
          <div className="profile-row">
            <span>Email</span>
            <strong>{session.user.email}</strong>
          </div>
          <div className="profile-row">
            <span>User ID</span>
            <strong>{session.user.id}</strong>
          </div>
          <div className="profile-row">
            <span>Role</span>
            <strong>{session.user.role}</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>Protected API test</h2>
        <ProtectedApiTester />
      </section>
    </>
  );
}
