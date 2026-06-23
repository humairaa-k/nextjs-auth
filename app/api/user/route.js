import { auth } from "@/auth";
import { NextResponse } from "next/server";

 export async function GET() {
  const session = await auth();

  if(!session?.user) {
    return Response.json(
     { message :" You must be signed in to acces this API route"}, 
     { status: 401}
    );
  }

  return NextResponse.json({
    message: "this data came from a Protected API Route Handler",
    user: session.user
  })
  
 }