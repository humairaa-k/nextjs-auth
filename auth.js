import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserByEmail } from "./library/users";

console.log("AUTH_SECRET exists:", !!process.env.AUTH_SECRET)

export const { handlers, auth , signOut, signIn } = NextAuth({
  session: {  //to remember a logged-in user
    strategy: "jwt"
  },
  pages: { // to show your login page not default one
   signIn: "/login"

  },
  providers: [
    Credentials({ //an object keeping three key value pair
      name: "Demo Credentials",
      credentials: {  //two inputs 
        email: { label: "Email", type: "email"},
        password: { label: "Password", type: "password"}
      },
      async authorize(credentials) {
       const email = String(credentials?.email || "").trim().toLowerCase();
        const password = String(credentials?.password || "");

        if(!email || !password){
            return null;
        }

        const user = findUserByEmail(email);

        if( !user || user.password !== password) { 
           return null;
        }
       
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role
        };
      }
    })
  ],
   callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    }
  }
}) 