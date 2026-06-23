import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: {
    default: "Auth.js Demo",
    template: "%s | Auth.js Demo"
  },
   description: 
         "A Next.js App Router demo project for Auth.js / NextAuth authentication, sessions, protected routes, and middleware/proxy."
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
       <Navbar/>
        {children}
      </body>
    </html>
  );
}
