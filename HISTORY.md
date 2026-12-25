0.2.1-fork.0 / unreleased
=========================

  * Fork of forwarded 0.2.0 (jshttp/forwarded, by Douglas Christopher
    Wilson and contributors) at abedmurrar/forwarded, with the same
    results, the same errors and the same request reads
  * Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
    (`module.exports` is the `forwarded` function, as in 0.2.0, with no
    `__esModule` marker), and a hand-written `index.d.ts` in the shape of
    `@types/forwarded` 0.1.4
  * `var` is `const` and `let`. As in 0.2.0, `req.socket` is read twice
    when set, and the header is not converted to a string
  * Requires Node.js 22 or newer
  * Tests: 0.2.0's mocha suite on `node:test`, with
    `assert.deepStrictEqual` in place of `deep-equal`, plus a property test
    against forwarded 0.2.0
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
    types, and a tinybench benchmark against 0.2.0 (on upstream's inputs)
  * Tooling: Biome, TypeScript 7; mocha, nyc, eslint, `benchmark` and the
    version script are gone
  * fix: a tab around an address is trimmed, as a space is (HTTP's optional
    whitespace is a space or a tab), where 0.2.0 kept it in the address
    (upstream's unreleased commit c46311fa, by Spoko Dev, upstream PR 49,
    with its test)

0.2.0 / 2021-05-31
==================

  * Use `req.socket` over deprecated `req.connection`

0.1.2 / 2017-09-14
==================

  * perf: improve header parsing
  * perf: reduce overhead when no `X-Forwarded-For` header

0.1.1 / 2017-09-10
==================

  * Fix trimming leading / trailing OWS
  * perf: hoist regular expression

0.1.0 / 2014-09-21
==================

  * Initial release
