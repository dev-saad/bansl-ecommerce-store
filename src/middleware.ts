import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

interface Geo {
 country?: string;
}

declare module "next/server" {
 interface NextRequest {
  geo?: Geo;
 }
}

export function middleware(request: NextRequest) {
 const country = request.geo?.country || "US";

 const currencyMap: Record<string, string> = {
  US: "USD",
  IN: "INR",
  GB: "GBP",
  CA: "CAD",
  DE: "EUR",
  FR: "EUR",
  // Add more countries and currencies as needed
 };

 const currency = currencyMap[country] || "USD";

 // Debugging: Log country and currency during development
 if (process.env.NODE_ENV === "development") {
  console.log(`Country: ${country}, Currency: ${currency}`);
 }

 const response = NextResponse.next();
 response.cookies.set("currency", currency, {
  path: "/",
  httpOnly: true, // Set to true if the cookie is only for server-side use
  secure: process.env.NODE_ENV === "production", // Use secure cookies in production
 });

 return response;
}

export const config = {
 matcher: ["/((?!api|_next|.*\\..*).*)"], // Exclude API, _next, and static files
};
