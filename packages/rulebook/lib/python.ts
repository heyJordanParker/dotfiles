export type PythonScript = { readonly code: string; readonly startsPrograms: boolean }

const READER = `
import ast, json, sys

STARTS = {'system', 'popen', 'Popen', 'run', 'call', 'check_call', 'check_output', 'getoutput', 'getstatusoutput', 'create_subprocess_exec', 'create_subprocess_shell'}
starts = False

class Code(ast.NodeTransformer):
    def visit_Call(self, node):
        global starts
        name = getattr(node.func, 'attr', getattr(node.func, 'id', ''))
        if name in STARTS or name.startswith(('exec', 'spawn', 'posix_spawn')):
            starts = True
            return node
        return self.generic_visit(node)

    def visit_Constant(self, node):
        return ast.Constant(type(node.value)()) if isinstance(node.value, (str, bytes)) else node

code = ast.unparse(Code().visit(ast.parse(sys.stdin.buffer.read())))
print(json.dumps({'code': code, 'startsPrograms': starts}))
`

// `code` is the script without its comments and without the text of its strings, except what it hands to a program it starts.
// A script Python can't parse gives undefined.
export function readPython(script: string): PythonScript | undefined {
  const run = Bun.spawnSync(['python3', '-c', READER], { stdin: Buffer.from(script), stdout: 'pipe', stderr: 'ignore' })
  return run.exitCode === 0 ? JSON.parse(run.stdout.toString()) : undefined
}
