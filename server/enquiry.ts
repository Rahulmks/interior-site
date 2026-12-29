import type { IncomingMessage, ServerResponse } from 'node:http'

function respond(res: ServerResponse, status: number, body: object) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

export async function enquiryHandler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    respond(res, 405, { success: false })
    return
  }
  if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) {
    respond(res, 415, { success: false })
    return
  }

  let body: unknown
  try {
    let size = 0
    const chunks: Buffer[] = []
    for await (const chunk of req) {
      const buffer = Buffer.from(chunk)
      size += buffer.length
      if (size > 16384) {
        respond(res, 413, { success: false })
        return
      }
      chunks.push(buffer)
    }
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    respond(res, 400, { success: false })
    return
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    respond(res, 400, { success: false })
    return
  }
  const input = body as Record<string, unknown>
  const fields = ['name', 'email', 'phone', 'service', 'budget', 'message'] as const
  const limits = [120, 254, 32, 120, 120, 4000]
  const data = {} as Record<(typeof fields)[number], string>
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i]
    const value = input[field]
    if (value !== undefined && typeof value !== 'string') {
      respond(res, 400, { success: false })
      return
    }
    data[field] = (value ?? '').trim()
    if (data[field].length > limits[i]) {
      respond(res, 400, { success: false })
      return
    }
  }
  const digits = data.phone.replace(/\D/g, '')
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
      !/^\+?[\d\s().-]+$/.test(data.phone) || digits.length < 7 || digits.length > 15) {
    respond(res, 400, { success: false })
    return
  }

  const url = process.env.GOOGLE_SHEETS_SCRIPT_URL
  if (!url) {
    respond(res, 503, { success: false })
    return
  }
  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
    })
    const result: unknown = await upstream.json()
    if (!upstream.ok || !result || typeof result !== 'object' ||
        !('success' in result) || result.success !== true) {
      respond(res, 502, { success: false })
      return
    }
    respond(res, 200, { success: true })
  } catch {
    respond(res, 502, { success: false })
  }
}
