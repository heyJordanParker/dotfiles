import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export async function askCmod<Answer>(method: string, ...params: unknown[]): Promise<Answer | undefined> {
  try {
    const { url, token } = JSON.parse(readFileSync(join(homedir(), '.local/share/cmod/serve.json'), 'utf8'))
    const answer = await fetch(new URL('/rpc', url.replace(/^ws/, 'http')), {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: `cmod/${method}`, params }),
    })
    return ((await answer.json()) as { result?: Answer }).result ?? undefined
  } catch {
    return undefined
  }
}
