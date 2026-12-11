var path = require('path')
var test = require('tape')

var modulePath = path.join(__dirname, '..')
var resolved = require.resolve(modulePath)

test('no side effects', function (t) {
  var globalsBefore = Object.keys(global)

  delete require.cache[resolved]
  var first = require(modulePath)
  var second = require(modulePath)

  t.equal(typeof first, 'function', 'exports a function')
  t.equal(typeof second, 'function', 'exports a function on a second load')
  t.equal(first(Buffer.from('a')), true, 'detects a Buffer')
  t.deepEqual(Object.keys(global), globalsBefore, 'adds no globals')

  t.end()
})
