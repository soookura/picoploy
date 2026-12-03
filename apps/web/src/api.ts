import { hc } from 'hono/client'
import type { AppType } from 'api/app'

export const api = hc<AppType>('/').api
