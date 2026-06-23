"use server"  //to only run in server 
import { signIn } from "@/auth";
import { AuthError } from "next-auth";


export async function loginActions(_previousState, formData) { //async cuz it takes some time while logging
  const email = formData.get("email");
  const password = formData.get("password")
  const callbackUrl = formData.get("callbackUrl") || "dashboard"; 
 
  try {
   await signIn("credentials", { //check if logs in send the user to dashboard
    email,
    password,
    redirectTo: callbackUrl
   });
  }
  catch(error) {
   if( error instanceof AuthError ) {
    return {
      error: "Invalid email or password. Try the demo credentials."
    };
   }

   throw error;
  }
}

