import { handleWaitlistSignup } from "@/lib/waitlist";

// Adds a visitor's email to the "Assistant Waitlist" Notion database. The logic
// lives in lib/waitlist.ts; this is the route around it. The Notion token never
// leaves the server (see ENV.example.md for the two variables it needs).
export async function POST(request: Request) {
  return handleWaitlistSignup(request);
}
