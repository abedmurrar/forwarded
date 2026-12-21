// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/forwarded 0.1.4 (DefinitelyTyped, MIT), so
// code typed against @types/forwarded compiles unchanged.

import type { IncomingMessage } from 'node:http'

export = forwarded

/**
 * Get all addresses in the request: the socket address first, then the
 * `X-Forwarded-For` entries from the nearest to the furthest.
 * @throws TypeError when `req` is missing.
 */
declare function forwarded(req: IncomingMessage): string[]
