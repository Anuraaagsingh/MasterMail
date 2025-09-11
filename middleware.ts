import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  console.log("[v0] Middleware - path:", request.nextUrl.pathname)

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      // Pass through cookies from the incoming request so that the server client
      // can read the auth session cookie set by the browser.
      request: {
        headers: request.headers,
      },
    }
  )

  try {
    const { data } = await supabase.auth.getUser()
    const user = data?.user ?? null

    const isAuthRoute = request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/signup") || request.nextUrl.pathname.startsWith("/auth")
    const isPublic = request.nextUrl.pathname.startsWith("/public") || request.nextUrl.pathname.startsWith("/share") || request.nextUrl.pathname.startsWith("/api/webhooks")

    // If route is not public and there's no user, redirect to login
    if (!user && !isAuthRoute && !isPublic) {
      console.log("[v0] Middleware - no user, redirecting to login")
      return NextResponse.redirect(new URL("/login", request.url))
    }

    // Redirect authenticated users away from login pages
    if (isAuthRoute && user) {
      console.log("[v0] Middleware - redirecting to inbox (user exists)")
      return NextResponse.redirect(new URL("/inbox", request.url))
    }

  } catch (err) {
    console.log("[v0] Middleware error:", err)
    // If middleware fails, let the request continue (avoid blocking)
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
