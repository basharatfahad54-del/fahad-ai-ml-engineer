import { createHmac, timingSafeEqual } from "node:crypto"
import { revalidatePath, revalidateTag } from "next/cache"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

/**
 * Webhook endpoint for GitHub pushes / README edits and manual refreshes.
 *
 * Configure `REVALIDATE_SECRET` on Vercel, then add a repository webhook
 * pointing to https://<your-domain>/api/revalidate with that secret.
 * Requests may authenticate with `Authorization: Bearer <secret>`,
 * `x-revalidate-secret: <secret>` or `?secret=<secret>` (manual trigger).
 */

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

function isValidGitHubSignature(body: string, signature: string | null) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET
  if (!secret) return true // Optional extra layer; REVALIDATE_SECRET is required.
  if (!signature?.startsWith("sha256=")) return false

  const expected = `sha256=${createHmac("sha256", secret)
    .update(body)
    .digest("hex")}`
  return safeEqual(signature, expected)
}

function isAuthorized(request: NextRequest, bodySecret?: string) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) return false

  const auth = request.headers.get("authorization") ?? ""
  const bearer = auth.toLowerCase().startsWith("bearer ")
    ? auth.slice(7).trim()
    : ""
  const headerSecret = request.headers.get("x-revalidate-secret") ?? ""
  const querySecret = request.nextUrl.searchParams.get("secret") ?? ""

  return [bearer, headerSecret, querySecret, bodySecret ?? ""].some((value) =>
    safeEqual(value, secret),
  )
}

function refresh(slug?: string) {
  revalidateTag("github")
  revalidatePath("/", "layout")
  if (slug && /^[A-Za-z0-9._-]+$/.test(slug)) {
    revalidatePath(`/projects/${slug}`)
  }
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text()
  let payload: { secret?: string; repository?: { name?: string } } = {}

  if (rawBody) {
    try {
      payload = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
    }
  }

  const signature = request.headers.get("x-hub-signature-256")
  if (!isValidGitHubSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
  }

  if (!isAuthorized(request, payload.secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const slug = payload.repository?.name
  refresh(slug)

  return NextResponse.json({
    revalidated: true,
    repository: slug ?? "all",
    at: new Date().toISOString(),
  })
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const slug = request.nextUrl.searchParams.get("repo") ?? undefined
  refresh(slug)

  return NextResponse.json({
    revalidated: true,
    repository: slug ?? "all",
    at: new Date().toISOString(),
  })
}
