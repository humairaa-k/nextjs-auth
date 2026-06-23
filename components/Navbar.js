import Link from "next/link";
import { auth } from "@/auth";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const session = await auth();

  return (
     <header className="navbar">
      <Link className="brand" href="/">
        <span className="logo-mark">A</span>
        <span>Auth.js Demo</span>
      </Link>

        <nav className="nav-links" aria-label="Main navigation">
        <Link className="nav-link" href="/dashboard">
          Dashboard
        </Link>
        <Link className="nav-link" href="/profile">
          Profile
        </Link>
        <Link className="nav-link" href="/settings">
          Settings
        </Link>

       {session?.user ?(
         <LogoutButton />
        ) : (
          <Link className="nav-link" href="/login">
            Login
          </Link>
        )}
     </nav>
   </header>
  )
}