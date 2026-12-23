import { withSession } from "supertokens-node/nextjs";
import { NextResponse } from "next/server";
import { ensureSuperTokensInit } from "./config/backend";

ensureSuperTokensInit();

export async function proxy(request) {
  const requestHeaders = new Headers(request.headers);

  // Never trust frontend-provided user IDs
  if (requestHeaders.has("x-user-id")) {
    requestHeaders.delete("x-user-id");
  }

  const pathname = request.nextUrl.pathname;

  // Skip SuperTokens authentication APIs
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  return withSession(
    request,
    async (err, session) => {
      if (err) {
        console.error("Session verification failed", {
          method: request.method,
          pathname,
        });

        return new NextResponse("Internal server error", {
          status: 500,
        });
      }

      if (session) {
        requestHeaders.set("x-user-id", session.getUserId());
      }

      return NextResponse.next({
        request: { headers: requestHeaders },
      });
    },
    { sessionRequired: false },
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
