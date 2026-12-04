import { handleWaitlistSignup } from "@/lib/waitlist";

// Posts a visitor's email to the team's waitlist Slack channel. The logic lives
// in lib/waitlist.ts; this is the route around it. The webhook URL never leaves
// the server (see ENV.example.md for the variable it needs).
export async function POST(request: Request) {
  return handleWaitlistSignup(request);
}
