import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { enquiryHandler } from './enquiry.ts'

const root = resolve('dist')
const types: Record<string, string> = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}
createServer(async (req, res) => {
  const pathname = new URL(req.url ?? '/', 'http://localhost').pathname
  if (pathname === '/api/enquiry') {
    await enquiryHandler(req, res)
    return
  }
  if (pathname.startsWith('/api/')) {
    res.writeHead(404).end()
    return
  }
  try {
    const file = resolve(root, '.' + decodeURIComponent(pathname))
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(404).end()
      return
    }
    let content: Buffer
    let extension = extname(file)
    try {
      content = await readFile(file)
    } catch {
      if (extension) {
        res.writeHead(404).end()
        return
      }
      content = await readFile(resolve(root, 'index.html'))
      extension = '.html'
    }
    res.writeHead(200, { 'Content-Type': types[extension] ?? 'application/octet-stream' }).end(content)
  } catch {
    res.writeHead(404).end()
  }
}).listen(Number(process.env.PORT ?? 3000), () => {
  console.log('Website server listening on port ' + (process.env.PORT ?? 3000))
})
