/*!
 * Determine if an object is a Buffer
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */

module.exports = function isBuffer (obj) {
  if (typeof Buffer !== 'undefined' && typeof Buffer.isBuffer === 'function') {
    return Buffer.isBuffer(obj)
  }

  if (obj == null || obj.constructor == null) {
    return false
  }

  if (typeof obj.constructor.isBuffer !== 'function') {
    return false
  }

  try {
    return obj.constructor.isBuffer(obj)
  } catch (_) {
    return false
  }
}
