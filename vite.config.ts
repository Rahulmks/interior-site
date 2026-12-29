import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { enquiryHandler } from './server/enquiry'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  process.env.GOOGLE_SHEETS_SCRIPT_URL ??= env.GOOGLE_SHEETS_SCRIPT_URL
  return {
    plugins: [
      react({
        babel: { plugins: [['babel-plugin-react-compiler']] },
      }),
      {
        name: 'enquiry-api',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url?.split('?')[0] === '/api/enquiry') {
              void enquiryHandler(req, res)
            } else {
              next()
            }
          })
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url?.split('?')[0] === '/api/enquiry') {
              void enquiryHandler(req, res)
            } else {
              next()
            }
          })
        },
      },
    ],
  }
})
