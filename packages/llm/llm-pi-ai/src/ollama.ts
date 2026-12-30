/** Route defaults for the Ollama integration. */

/** Configurable-provider id for Ollama. */
export const OLLAMA_PROVIDER_ID = 'ollama'

/** Local OpenAI-compatible endpoint used when an Ollama profile omits `baseURL`. */
export const OLLAMA_DEFAULT_BASE_URL = 'http://127.0.0.1:11434/v1'

/** Context capacity used when Ollama omits one; it leaves pi-ai's 4,096-token safety margin and output room. */
export const OLLAMA_DEFAULT_CONTEXT_WINDOW = 8192

/** Conservative output capacity and per-request output cap when Ollama provides no model limit. */
export const OLLAMA_DEFAULT_MAX_TOKENS = 1024
