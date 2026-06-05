import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const fallbackRedirectPath = "/app/dashboard";

function getSafeRedirectPath(path: string | null) {
  if (!path || !path.startsWith("/app")) {
    return fallbackRedirectPath;
  }

  return path;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (pathname.startsWith("/app")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirectTo", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    return response;
  }

  if (pathname === "/login") {
    if (user) {
      const redirectPath = getSafeRedirectPath(request.nextUrl.searchParams.get("redirectTo"));
      return NextResponse.redirect(new URL(redirectPath, request.url));
    }

    return response;
  }

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/login"],
};
