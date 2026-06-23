// NextAuth Gateway: Handles all auth requests (login, logout, session) via Catch-all API Route.
import { handlers } from "@/auth";     

export const { GET, POST } = handlers;
