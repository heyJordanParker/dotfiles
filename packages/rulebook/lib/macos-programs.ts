import { dlopen, ptr } from 'bun:ffi'
import type { Running } from './programs.ts'

// The numbers are macOS's own, from <sys/proc_info.h> and <sys/sysctl.h>.
const PROC_RUID_ONLY = 5
const PROC_PIDTBSDINFO = 3
const BSD_INFO = { size: 136, started: 120 }
const PROC_PIDT_SHORTBSDINFO = 13
const SHORT_INFO = { size: 64, parent: 4 }
const CTL_KERN = 1
const KERN_PROCARGS2 = 49
const LONGEST_ARGUMENTS = 1024 * 1024

let system: ReturnType<typeof openSystem> | undefined

// ps reads the arguments and the environment of every program of the Mac, which works for 0.17 seconds. A leftover has no parent, so only those are read here.
export function runningOnMacos(): Map<number, Running> {
  const { proc_listpids, proc_pidinfo } = (system ??= openSystem()).symbols
  const uid = process.getuid!()
  const pids = new Int32Array(proc_listpids(PROC_RUID_ONLY, uid, null, 0) / 4 + 256)
  const count = proc_listpids(PROC_RUID_ONLY, uid, ptr(pids), pids.byteLength) / 4
  const short = new DataView(new ArrayBuffer(SHORT_INFO.size))
  const full = new DataView(new ArrayBuffer(BSD_INFO.size))
  const block = Buffer.alloc(LONGEST_ARGUMENTS)
  const programs = new Map<number, Running>()
  for (const pid of pids.subarray(0, count).sort()) {
    if (proc_pidinfo(pid, PROC_PIDT_SHORTBSDINFO, 0, ptr(short), SHORT_INFO.size) !== SHORT_INFO.size) continue
    const parent = short.getUint32(SHORT_INFO.parent, true)
    // The kernel keeps the start time of a program that runs as root, such as a terminal's `login`, to itself.
    const isReadable = proc_pidinfo(pid, PROC_PIDTBSDINFO, 0, ptr(full), BSD_INFO.size) === BSD_INFO.size
    const started = isReadable ? asPsWrites(new Date(Number(full.getBigUint64(BSD_INFO.started, true)) * 1000)) : ''
    programs.set(pid, { parent, started, ...(parent === 1 ? argumentsOf(pid, block) : { command: '', environment: '' }) })
  }
  return programs
}

function openSystem() {
  return dlopen('/usr/lib/libSystem.B.dylib', {
    proc_listpids: { args: ['u32', 'u32', 'ptr', 'i32'], returns: 'i32' },
    proc_pidinfo: { args: ['i32', 'i32', 'u64', 'ptr', 'i32'], returns: 'i32' },
    sysctl: { args: ['ptr', 'u32', 'ptr', 'ptr', 'ptr', 'u64'], returns: 'i32' },
  })
}

// The kernel gives the number of arguments, the program's path, zeros up to the first argument, and then each argument and each `NAME=value`, with a zero after it.
function argumentsOf(pid: number, block: Buffer): Pick<Running, 'command' | 'environment'> {
  const size = new BigUint64Array([BigInt(block.length)])
  if (system!.symbols.sysctl(ptr(new Int32Array([CTL_KERN, KERN_PROCARGS2, pid])), 3, ptr(block), ptr(size), null, 0) !== 0) return { command: '', environment: '' }
  const end = Number(size[0])
  let start = block.indexOf(0, 4)
  while (start < end && block[start] === 0) start++
  const words = block.toString('utf8', start, end).split('\0')
  const count = block.readInt32LE(0)
  return { command: words.slice(0, count).join(' ').trim(), environment: words.slice(count).join(' ') }
}

function asPsWrites(time: Date): string {
  const [day, date, month, year, clock] = time.toUTCString().replace(',', '').split(' ')
  return `${day} ${month} ${date!.replace(/^0/, ' ')} ${clock} ${year}`
}
