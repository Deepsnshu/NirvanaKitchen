import { NextResponse } from 'next/server'
import { SITE_ON_HOLD } from '@/config/siteStatus'

const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 10
const ipHits = new Map()

function formatIndianTime(date = new Date()) {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date)

  return `${formatted} IST`
}

function isRateLimited(request) {
  const forwarded = request.headers.get('x-forwarded-for') || ''
  const ip = forwarded.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const cutoff = now - RATE_WINDOW_MS

  // Periodic map pruning so memory stays bounded
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff)
      if (fresh.length === 0) ipHits.delete(key)
      else ipHits.set(key, fresh)
    }
  }

  const recent = (ipHits.get(ip) || []).filter((t) => t > cutoff)
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent)
    return true
  }

  recent.push(now)
  ipHits.set(ip, recent)
  return false
}

export async function POST(request) {
  try {
    if (SITE_ON_HOLD) {
      return NextResponse.json(
        { error: 'Website is temporarily unavailable.' },
        { status: 503 }
      )
    }

    if (isRateLimited(request)) {
      return NextResponse.json(
        { error: 'Too many requests received. Please wait a few minutes or call us directly at +91 7303090998.' },
        { status: 429 }
      )
    }

    const data = await request.json()

    const name = typeof data?.name === 'string' ? data.name.trim() : ''
    const company = typeof data?.company === 'string' ? data.company.trim() : ''
    const phone = typeof data?.phone === 'string' ? data.phone.trim() : ''
    const email = typeof data?.email === 'string' ? data.email.trim() : ''
    const requirement = typeof data?.requirement === 'string' ? data.requirement.trim() : ''
    const message = typeof data?.message === 'string' ? data.message.trim() : ''
    const product = typeof data?.product === 'string' ? data.product.trim() : ''
    const sourcePage = typeof data?.sourcePage === 'string' ? data.sourcePage.trim() : ''
    const companyWebsite = typeof data?.companyWebsite === 'string' ? data.companyWebsite.trim() : ''

    // Silent honeypot filter for automated bots
    if (companyWebsite) {
      return NextResponse.json({
        success: true,
        enquiryId: `NVP-${Date.now().toString(36).toUpperCase()}`,
        message: 'Thank you! Your commercial kitchen enquiry has been received.',
      })
    }

    // Validation
    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: 'Name, phone number, and email address are required.' },
        { status: 400 }
      )
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    // Phone format validation (min 8 digits)
    const phoneClean = phone.replace(/[^\d+]/g, '')
    if (phoneClean.length < 8) {
      return NextResponse.json(
        { error: 'Please provide a valid phone number.' },
        { status: 400 }
      )
    }

    const enquiryId = `NVP-${Date.now().toString(36).toUpperCase()}`
    const timestampIST = formatIndianTime()

    const payload = {
      enquiryId,
      timestampIST,
      name,
      company: company || 'N/A',
      phone,
      email,
      requirement: requirement || 'General Commercial Kitchen Enquiry',
      message,
      ...(product ? { product } : {}),
      ...(sourcePage ? { sourcePage } : {}),
    }

    // Forward to Google Apps Script (Google Sheet + Email notification in IST)
    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim()
    if (scriptUrl) {
      const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim()
      const webhookRes = await fetch(scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(secret ? { ...payload, secret } : payload),
        redirect: 'follow',
        cache: 'no-store',
        signal: AbortSignal.timeout(12000),
      })

      const rawText = await webhookRes.text()
      let result = null
      try {
        result = JSON.parse(rawText)
      } catch {
        result = null
      }

      if (!webhookRes.ok || !result?.ok) {
        console.error('[GOOGLE APPS SCRIPT WEBHOOK ERROR]', {
          status: webhookRes.status,
          body: rawText.slice(0, 300),
        })
        return NextResponse.json(
          { error: 'Could not deliver your enquiry right now. Please call us directly at +91 7303090998.' },
          { status: 502 }
        )
      }
    } else {
      console.warn('[NIRVANA ENQUIRY] GOOGLE_APPS_SCRIPT_URL is not configured; logging locally only.')
    }

    // Log the enquiry on the server
    console.log('[NIRVANA NICHE PRODUCTS ENQUIRY RECEIVED]', payload)

    return NextResponse.json({
      success: true,
      enquiryId,
      message: 'Thank you! Your commercial kitchen enquiry has been received. Our engineering team at Plot D 59–60, Sector-6, Noida will contact you within 24 hours.',
    })
  } catch (error) {
    console.error('[ENQUIRY API ERROR]', error)
    return NextResponse.json(
      { error: 'Failed to process enquiry. Please call us directly at +91 7303090998.' },
      { status: 500 }
    )
  }
}
