import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { createMiddleware, detectBot, shield } from "@arcjet/next";
import arcjet from "@/lib/arcjet"; // Your arcjet instance

// Setup Arcjet validation rules
const validate = arcjet
  .withRule(
    shield({
      mode: "LIVE",
    })
  )
  .withRule(
    detectBot({
      mode: "LIVE",
      allow: ["CATEGORY:SEARCH_ENGINE", "GOOGLE_CRAWLER"],
    })
  );

// Create middleware using validate config
const arcjetMiddleware = createMiddleware(validate);

// Export middleware handler
export function middleware(request: NextRequest, event: NextFetchEvent) {
  return arcjetMiddleware(request, event);
}