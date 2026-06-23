import { redirect } from "next/dist/server/api-utils";  //built-in nextjs navigation tool
import { auth } from "@/auth";
//import LoginForm from "@/components/LoginForm";
import LoginForm from "@/components/LoginForm";

export const metadata = {
    title: "Login"
};

export default async function LoginPage({ searchParams }) { //url query parameter
    const session = await auth();  //saves user status into session 
    const params = await searchParams;  //extracts data from searchParam obj
    const callbackUrl = 
     typeof params?.callbackUrl === "string" ? params.callbackUrl : "/dashboard";

     if(session?.user) {
        redirect(callbackUrl)
     }

     return (
     <main className="auth-wrap">
      <section className="auth-card">
        <div className="auth-main">
          <p className="eyebrow">Protected app</p>
          <h1>Sign in</h1>
          <p>
            Use one of the demo accounts below. After login, Auth.js stores a
            session token and protected routes become available.
          </p>
           <LoginForm callbackUrl={callbackUrl}/>
        </div>

        <aside className="auth-help">
          <h2>Demo accounts</h2>
          <div className="demo-credentials">
            <div className="credential-pill">
              <strong>Student</strong>
              <br />
              student@example.com
              <br />
              Password: student123
            </div>
            <div className="credential-pill">
              <strong>Teacher</strong>
              <br />
              teacher@example.com
              <br />
              Password: teacher123
            </div>
          </div>
          <p className="small-text">
            Teaching note: this demo uses plain text passwords only to keep the
            lesson focused. Real apps should store hashed passwords in a database.
          </p>
        </aside>
     
     </section>
    </main>
     )
}