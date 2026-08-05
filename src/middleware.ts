import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Redirect authenticated users away from login page
    if (req.nextUrl.pathname === "/admin/login" && req.nextauth.token) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized({ token, req }) {
        const isLoginPage = req.nextUrl.pathname === "/admin/login";
        if (isLoginPage) return true; // always allow login page
        return !!token; // require token for all other /admin routes
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*"],
};
