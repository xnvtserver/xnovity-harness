import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

interface PrologModule {
  _prolog_eval(pointer: number): number
  _prolog_free(pointer: number): void
  _malloc(size: number): number
  _free(pointer: number): void
  stringToUTF8(value: string, pointer: number, size: number): void
  lengthBytesUTF8(value: string): number
  UTF8ToString(pointer: number): string
}

interface Evaluation {
  output: string
  diagnostics: string
  errorCount: number
}

/** Load the generated Emscripten module from an explicitly configured local path. */
export async function loadProlog(modulePath: string): Promise<PrologModule> {
  const absolute = resolve(modulePath)
  await readFile(absolute)
  const imported: { default: (options: { locateFile: (name: string) => string }) => Promise<PrologModule> } =
    await import(pathToFileURL(absolute).href)
  return imported.default({ locateFile: name => resolve(dirname(absolute), name) })
}

/** Evaluate one source in a fresh interpreter session. */
export function evaluate(module: PrologModule, source: string): Evaluation {
  const length = module.lengthBytesUTF8(source) + 1
  const input = module._malloc(length)
  if (input === 0) throw new Error('Natural Prolog WASM could not allocate input memory')
  try {
    module.stringToUTF8(source, input, length)
    const result = module._prolog_eval(input)
    if (result === 0) throw new Error('Natural Prolog WASM could not allocate output memory')
    try {
      const parsed: Evaluation = JSON.parse(module.UTF8ToString(result))
      return parsed
    } finally {
      module._prolog_free(result)
    }
  } finally {
    module._free(input)
  }
}
