import { redirect } from "next/dist/server/api-utils";
import { auth } from "./auth";
                    
//the files u want to guard 
const protectedRoutes = ["/dashboard", "/profile", "/settings"];

//hof function
export default auth((request) => {
  const { nextUrl } = request;   // request is massive obj, nextUrl gets the URL object of the current request
  const isLoggedIn = Boolean(request.auth); //check if loggedin

 const isProtectedRoute = protectedRoutes.some((route) => 
  nextUrl.pathname.startsWith(route)  //it checks if the link starts with any text from our list
 );

 if( isProtectedRoute && !isLoggedIn ) {
   const loginUrl = new URL("/login", nextUrl)  //new Url is js built-in tool that creates new url ,nexturl has our base url
   loginUrl.searchParams.set("callbackUrl", nextUrl.pathname) //wahi desired page 
   return Response.redirect(loginUrl);   //Response ek built-in system hai jo computer ko jawab bhejta hai, redirect means rasta badalna 
}

 if(nextUrl.pathname === "/login" && isLoggedIn) { //if already logged in and wants to visit login page redirect to dashboard
   return Response.redirect(new URL("/dashboard", nextUrl));
 }

});

//only run checkup on these files
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*" ,"/settings/:path*", "/login"]
};