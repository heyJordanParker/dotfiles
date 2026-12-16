import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve } from 'node:path'
import type { Call, Context } from '@cmodjs/rulebook'
import { shellOf } from './shell.ts'

const SCRIPT_MODEL = /\bmodel\s*:\s*['"`]([^'"`]*)/gi

export function launchesAgent(call: Call): boolean {
  return ['Agent', 'Workflow', 'RemoteTrigger'].includes(call.tool) || call.tool.endsWith('spawn_agent')
}

export function choosesFable(context: Context): boolean {
  const call = context.call
  if (call === undefined) return false
  if (call.tool === 'Workflow') return [...workflowScript(call).matchAll(SCRIPT_MODEL)].some(([, model]) => isFable(model))
  if (launchesAgent(call)) return isFable(call.input.model)
  return claudeLaunches(context).some((args) => modelsOf(args).some(isFable))
}

function claudeLaunches(context: Context): readonly (readonly string[])[] {
  return (shellOf(context)?.commands ?? []).filter(({ program }) => program === 'claude').map(({ args }) => args)
}

function modelsOf(args: readonly string[]): readonly string[] {
  return args.flatMap((arg, index) => (arg === '--model' && index + 1 < args.length ? [args[index + 1] ?? ''] : arg.startsWith('--model=') ? [arg.slice('--model='.length)] : []))
}

function workflowScript(call: Call): string {
  const path = call.input.scriptPath
  if (typeof path !== 'string' || path === '') return typeof call.input.script === 'string' ? call.input.script : ''
  try {
    return readFileSync(resolve(call.cwd, path.replace(/^~(?=\/|$)/, homedir())), 'utf8')
  } catch {
    return ''
  }
}

function isFable(model: unknown): boolean {
  return String(model ?? '').toLowerCase().includes('fable')
}
