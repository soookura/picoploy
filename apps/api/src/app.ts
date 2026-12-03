import { Hono } from 'hono'

// ルートはメソッドチェーンで書く。変数に分けると AppType にルートの型が残らず、web 側で補完が効かない
const app = new Hono()
  .basePath('/api')
  .get('/health', (c) => c.json({ status: 'ok' }))

export type AppType = typeof app
export default app
