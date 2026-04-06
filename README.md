# is-buffer [![npm][npm-image]][npm-url] [![downloads][downloads-image]][downloads-url] [![javascript style guide][standard-image]][standard-url]

[npm-image]: https://img.shields.io/npm/v/is-buffer.svg
[npm-url]: https://npmjs.org/package/is-buffer
[downloads-image]: https://img.shields.io/npm/dm/is-buffer.svg
[downloads-url]: https://npmjs.org/package/is-buffer
[standard-image]: https://img.shields.io/badge/code_style-standard-brightgreen.svg
[standard-url]: https://standardjs.com

Determine if an object is a [`Buffer`](https://nodejs.org/api/buffer.html) (including browser-compatible Buffer implementations).

## Why not use `Buffer.isBuffer`?

This module provides a tiny compatibility wrapper for checking whether a value is a `Buffer`.

- It prefers the native `Buffer.isBuffer` check when available.
- It falls back to `constructor.isBuffer` for browser-compatible Buffer implementations.
- It avoids throwing on malformed or spoofed objects.

## Install

```bash
npm install is-buffer
```

## Usage

```js
var isBuffer = require('is-buffer')

isBuffer(Buffer.alloc(4)) // true
isBuffer(Buffer.from([1, 2, 3])) // true

isBuffer(undefined) // false
isBuffer(null) // false
isBuffer('') // false
isBuffer(true) // false
isBuffer(false) // false
isBuffer(0) // false
isBuffer(1) // false
isBuffer(1.0) // false
isBuffer('string') // false
isBuffer({}) // false
isBuffer(function foo () {}) // false
isBuffer(new Uint8Array([1, 2, 3])) // false
```

## Notes

In modern Node.js projects, `Buffer.isBuffer` is often enough on its own. This package is most useful when you want a tiny wrapper that also tolerates browser-style Buffer implementations.

## License

MIT. Copyright (C) [Feross Aboukhadijeh](https://feross.org).
