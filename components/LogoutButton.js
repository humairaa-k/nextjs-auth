import { signOut } from "@/auth";

export default function LogoutButton({ className = "nav-button"}) {
  return (
    <form
     action={ async () => {
      "use server";    //to delete session cookie we have to use server
      await signOut({ redirectTo: "/"});
     }}
    >

    <button className={className} type="submit">
      Sign Out
    </button>

    </form>
  )
}

