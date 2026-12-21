'use strict'

// The fork against forwarded 0.2.0 on the same calls: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary. The requests are upstream's benchmark inputs.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('forwarded-0.2.0')

function fakerequest(headers) {
  return { headers, socket: { remoteAddress: '10.0.0.1' } }
}

const cases = {
  'no header': fakerequest({}),
  '1 address': fakerequest({ 'x-forwarded-for': '192.168.0.10' }),
  '2 addresses': fakerequest({ 'x-forwarded-for': '192.168.0.10, 192.168.1.20' }),
  '5 addresses': fakerequest({
    'x-forwarded-for': '192.168.0.10, 192.168.1.20, 192.168.1.21, 192.168.1.22, 192.168.1.23'
  })
}

async function main() {
  for (const req of Object.values(cases)) {
    if (JSON.stringify(fork(req)) !== JSON.stringify(reference(req))) {
      throw new Error('different results')
    }
  }

  const rows = []
  for (const [name, req] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('0.2.0', () => reference(req))
    bench.add('fork', () => fork(req))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 0.2.0 (ops/s) | fork (ops/s) | fork / 0.2.0 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
