/** Model-facing Natural Prolog tool backed by the local Emscripten module. */
import type { Context } from '@deepseek-ai/cordis'
import { isAbsolute } from 'node:path'
import z from '@deepseek-ai/schemastery'
import { defineTool, ToolArgsError } from '@deepseek-ai/dsh-tools'
import { evaluate, loadProlog } from './wasm.ts'

/** Loader plugin name. */
export const name = 'tool-prolog-wasm'
/** Tool registry required by this plugin. */
export const inject = ['tools']

/** Path to the locally built Emscripten module. */
export interface Config {
  /** Absolute path to prolog_wasm.mjs. */
  modulePath: string
}

/** Loader configuration schema. */
export const Config: z<Config> = z.object({ modulePath: z.string().min(1).required() })

/** Register the isolated Natural Prolog evaluator. */
export async function apply(ctx: Context, config: Config): Promise<void> {
  if (!isAbsolute(config.modulePath) || !config.modulePath.endsWith('.mjs')) {
    throw new TypeError('tool-prolog-wasm: modulePath must be an absolute .mjs path')
  }
  const module = await loadProlog(config.modulePath)
  ctx.tools.register(defineTool({
    name: 'natural_prolog',
    host: 'independent',
    description: 'Evaluate Natural Prolog using the bundled basic knowledge base. Include additional facts, rules, and questions in source; every statement ends with a period. Each call gets a fresh database. Return answers and diagnostics.',
    parameters: {
      source: { type: 'string', required: true, description: 'Complete Natural Prolog program and questions, at most 65536 UTF-8 bytes.' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      if (Buffer.byteLength(args.source, 'utf8') > 65536) throw new ToolArgsError(['source exceeds 65536 UTF-8 bytes'])
      const result = evaluate(module, args.source)
      return result.diagnostics.length === 0 ? result.output :
        `${result.output}${result.diagnostics}\n(${result.errorCount} errors)`
    },
  }))
}
