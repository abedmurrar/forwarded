// The hand-written index.d.ts and the implementation's types must describe
// the same function: each is assignable to the other.
import type { IncomingMessage } from 'node:http'
import forwarded = require('..')
import implementation = require('../src/index')

const a: typeof implementation = forwarded
const b: typeof forwarded = implementation
void [a, b]

// what code typed against @types/forwarded writes (proxy-addr among it)
declare const req: IncomingMessage
const addrs: string[] = forwarded(req)
void addrs

// @ts-expect-error the request is required
forwarded()
// @ts-expect-error the result is an array of strings
const n: number[] = forwarded(req)
void n
