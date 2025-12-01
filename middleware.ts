// Import middleware helper from NextAuth
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// Using withAuth to protect routes
export default withAuth(
  function middleware() {
    // If authorized, simply continue the request
    return NextResponse.next();
  },
  {
    callbacks: {
      // This function decides if a route is allowed or not
      authorized({ req, token }) {
        const { pathname } = req.nextUrl;

        // 1. PUBLIC ROUTES (always accessible)
        if (
          pathname.startsWith("api/auth") || // NextAuth default APIs
          pathname === "/login" ||           // Login page
          pathname === "/register"           // Register page
        ) 
        return true; // allow them

        // 2. MORE PUBLIC ROUTES
        if (
          pathname === "/" ||                 // Home page
          pathname.startsWith("/api/vidoes")  // Your video API
        ) 
        return true; // allow them

        // 3. PROTECTED ROUTES
        // If token exists → user is logged in
        // return true means allow
        // return false means block (redirect to login)
        return !!token;
      },
    },
  }
);

// Tell Next.js which routes should use this middleware
export const config = {
  matcher: [
    // Run middleware for ALL routes except static files
    "/((?!_next/static|_next/image|favicon.ico|public/).*)"
  ],
};
