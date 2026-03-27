import { NextRequest, NextResponse } from "next/server";

const PROTECTED = "/admin";
const LOGIN_PAGE = "/admin/login";
const COOKIE_NAME = "admin_session";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only protect /admin routes, but NOT the login page itself
  if (pathname.startsWith(PROTECTED) && !pathname.startsWith(LOGIN_PAGE)) {
    const session = req.cookies.get(COOKIE_NAME);
    if (!session?.value) {
      const loginUrl = req.nextUrl.clone();
      loginUrl.pathname = LOGIN_PAGE;
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
