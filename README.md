# forwarded

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![Node.js Version][node-version-image]][node-version-url]
[![Build Status][ci-image]][ci-url]
[![Test Coverage][coveralls-image]][coveralls-url]

Parse HTTP X-Forwarded-For header

## This fork

This is [abedmurrar/forwarded](https://github.com/abedmurrar/forwarded), a
fork of [jshttp/forwarded](https://github.com/jshttp/forwarded) used by
[abedmurrar/express](https://github.com/abedmurrar/express) (through its
`proxy-addr`). The `0.x` branch gives exactly the result forwarded 0.2.0
gives, for every request, throws the same errors, and reads the request in
the same order (a property test checks it against the npm package). It
differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS, with types in the
    shape of `@types/forwarded` 0.1.4
  * Node.js 22 or newer, and no dependencies
  * tests on `node:test`, with 100% coverage, and a benchmark against 0.2.0

`master` mirrors upstream.

It is not published to npm: abedmurrar/express vendors it.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```sh
$ npm install forwarded
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
var forwarded = require('forwarded')
```

### forwarded(req)

```js
var addresses = forwarded(req)
```

Parse the `X-Forwarded-For` header from the request. Returns an array
of the addresses, including the socket address for the `req`, in reverse
order (i.e. index `0` is the socket address and the last index is the
furthest address, typically the end-user).

## Testing

```sh
$ npm install
$ npm test
```

`npm run lint` and `npm run typecheck` check the style and the types, and
`npm run bench` compares the fork's speed with 0.2.0's.

## License

[MIT](LICENSE)

[ci-image]: https://badgen.net/github/checks/jshttp/forwarded/master?label=ci
[ci-url]: https://github.com/jshttp/forwarded/actions?query=workflow%3Aci
[npm-image]: https://img.shields.io/npm/v/forwarded.svg
[npm-url]: https://npmjs.org/package/forwarded
[node-version-image]: https://img.shields.io/node/v/forwarded.svg
[node-version-url]: https://nodejs.org/en/download/
[coveralls-image]: https://img.shields.io/coveralls/jshttp/forwarded/master.svg
[coveralls-url]: https://coveralls.io/r/jshttp/forwarded?branch=master
[downloads-image]: https://img.shields.io/npm/dm/forwarded.svg
[downloads-url]: https://npmjs.org/package/forwarded
