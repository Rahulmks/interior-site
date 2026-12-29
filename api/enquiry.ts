import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { enquiryHandler } from '../server/enquiry'

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  if (req.body !== undefined) {
    const stream = Readable.from([typeof req.body === 'string' ? req.body : JSON.stringify(req.body)])
    Object.assign(stream, { method: req.method, headers: req.headers })
    await enquiryHandler(stream as IncomingMessage, res)
    return
  }
  await enquiryHandler(req, res)
}
