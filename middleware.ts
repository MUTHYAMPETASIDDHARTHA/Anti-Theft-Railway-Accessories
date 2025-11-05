import { withAuth } from "next-auth/middleware";
import type { NextRequest } from "next/server";

export default withAuth(
  function middleware(req: NextRequest) {
    // You can add custom logic here if needed
  },
  {
    pages: { signIn: "/signin" },
    callbacks: {
      authorized: ({ req, token }) => {
        const { pathname } = req.nextUrl;
        // Always allow the auth pages and public routes
        if (
          pathname === "/" ||
          pathname === "/signin" ||
          pathname.startsWith("/api/auth") ||
          pathname.startsWith("/api/rfid-event")
        ) {
          return true;
        }
        // Require a valid token for all matched routes
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/alerts/:path*", "/manage/:path*", "/reports/:path*"],
};

