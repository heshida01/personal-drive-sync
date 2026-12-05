"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/spark-md5/spark-md5.js
var require_spark_md5 = __commonJS({
  "node_modules/spark-md5/spark-md5.js"(exports, module2) {
    (function(factory) {
      if (typeof exports === "object") {
        module2.exports = factory();
      } else if (typeof define === "function" && define.amd) {
        define(factory);
      } else {
        var glob;
        try {
          glob = window;
        } catch (e) {
          glob = self;
        }
        glob.SparkMD5 = factory();
      }
    })(function(undefined2) {
      "use strict";
      var add32 = function(a, b) {
        return a + b & 4294967295;
      }, hex_chr = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
      function cmn(q, a, b, x, s, t) {
        a = add32(add32(a, q), add32(x, t));
        return add32(a << s | a >>> 32 - s, b);
      }
      function md5cycle(x, k) {
        var a = x[0], b = x[1], c = x[2], d = x[3];
        a += (b & c | ~b & d) + k[0] - 680876936 | 0;
        a = (a << 7 | a >>> 25) + b | 0;
        d += (a & b | ~a & c) + k[1] - 389564586 | 0;
        d = (d << 12 | d >>> 20) + a | 0;
        c += (d & a | ~d & b) + k[2] + 606105819 | 0;
        c = (c << 17 | c >>> 15) + d | 0;
        b += (c & d | ~c & a) + k[3] - 1044525330 | 0;
        b = (b << 22 | b >>> 10) + c | 0;
        a += (b & c | ~b & d) + k[4] - 176418897 | 0;
        a = (a << 7 | a >>> 25) + b | 0;
        d += (a & b | ~a & c) + k[5] + 1200080426 | 0;
        d = (d << 12 | d >>> 20) + a | 0;
        c += (d & a | ~d & b) + k[6] - 1473231341 | 0;
        c = (c << 17 | c >>> 15) + d | 0;
        b += (c & d | ~c & a) + k[7] - 45705983 | 0;
        b = (b << 22 | b >>> 10) + c | 0;
        a += (b & c | ~b & d) + k[8] + 1770035416 | 0;
        a = (a << 7 | a >>> 25) + b | 0;
        d += (a & b | ~a & c) + k[9] - 1958414417 | 0;
        d = (d << 12 | d >>> 20) + a | 0;
        c += (d & a | ~d & b) + k[10] - 42063 | 0;
        c = (c << 17 | c >>> 15) + d | 0;
        b += (c & d | ~c & a) + k[11] - 1990404162 | 0;
        b = (b << 22 | b >>> 10) + c | 0;
        a += (b & c | ~b & d) + k[12] + 1804603682 | 0;
        a = (a << 7 | a >>> 25) + b | 0;
        d += (a & b | ~a & c) + k[13] - 40341101 | 0;
        d = (d << 12 | d >>> 20) + a | 0;
        c += (d & a | ~d & b) + k[14] - 1502002290 | 0;
        c = (c << 17 | c >>> 15) + d | 0;
        b += (c & d | ~c & a) + k[15] + 1236535329 | 0;
        b = (b << 22 | b >>> 10) + c | 0;
        a += (b & d | c & ~d) + k[1] - 165796510 | 0;
        a = (a << 5 | a >>> 27) + b | 0;
        d += (a & c | b & ~c) + k[6] - 1069501632 | 0;
        d = (d << 9 | d >>> 23) + a | 0;
        c += (d & b | a & ~b) + k[11] + 643717713 | 0;
        c = (c << 14 | c >>> 18) + d | 0;
        b += (c & a | d & ~a) + k[0] - 373897302 | 0;
        b = (b << 20 | b >>> 12) + c | 0;
        a += (b & d | c & ~d) + k[5] - 701558691 | 0;
        a = (a << 5 | a >>> 27) + b | 0;
        d += (a & c | b & ~c) + k[10] + 38016083 | 0;
        d = (d << 9 | d >>> 23) + a | 0;
        c += (d & b | a & ~b) + k[15] - 660478335 | 0;
        c = (c << 14 | c >>> 18) + d | 0;
        b += (c & a | d & ~a) + k[4] - 405537848 | 0;
        b = (b << 20 | b >>> 12) + c | 0;
        a += (b & d | c & ~d) + k[9] + 568446438 | 0;
        a = (a << 5 | a >>> 27) + b | 0;
        d += (a & c | b & ~c) + k[14] - 1019803690 | 0;
        d = (d << 9 | d >>> 23) + a | 0;
        c += (d & b | a & ~b) + k[3] - 187363961 | 0;
        c = (c << 14 | c >>> 18) + d | 0;
        b += (c & a | d & ~a) + k[8] + 1163531501 | 0;
        b = (b << 20 | b >>> 12) + c | 0;
        a += (b & d | c & ~d) + k[13] - 1444681467 | 0;
        a = (a << 5 | a >>> 27) + b | 0;
        d += (a & c | b & ~c) + k[2] - 51403784 | 0;
        d = (d << 9 | d >>> 23) + a | 0;
        c += (d & b | a & ~b) + k[7] + 1735328473 | 0;
        c = (c << 14 | c >>> 18) + d | 0;
        b += (c & a | d & ~a) + k[12] - 1926607734 | 0;
        b = (b << 20 | b >>> 12) + c | 0;
        a += (b ^ c ^ d) + k[5] - 378558 | 0;
        a = (a << 4 | a >>> 28) + b | 0;
        d += (a ^ b ^ c) + k[8] - 2022574463 | 0;
        d = (d << 11 | d >>> 21) + a | 0;
        c += (d ^ a ^ b) + k[11] + 1839030562 | 0;
        c = (c << 16 | c >>> 16) + d | 0;
        b += (c ^ d ^ a) + k[14] - 35309556 | 0;
        b = (b << 23 | b >>> 9) + c | 0;
        a += (b ^ c ^ d) + k[1] - 1530992060 | 0;
        a = (a << 4 | a >>> 28) + b | 0;
        d += (a ^ b ^ c) + k[4] + 1272893353 | 0;
        d = (d << 11 | d >>> 21) + a | 0;
        c += (d ^ a ^ b) + k[7] - 155497632 | 0;
        c = (c << 16 | c >>> 16) + d | 0;
        b += (c ^ d ^ a) + k[10] - 1094730640 | 0;
        b = (b << 23 | b >>> 9) + c | 0;
        a += (b ^ c ^ d) + k[13] + 681279174 | 0;
        a = (a << 4 | a >>> 28) + b | 0;
        d += (a ^ b ^ c) + k[0] - 358537222 | 0;
        d = (d << 11 | d >>> 21) + a | 0;
        c += (d ^ a ^ b) + k[3] - 722521979 | 0;
        c = (c << 16 | c >>> 16) + d | 0;
        b += (c ^ d ^ a) + k[6] + 76029189 | 0;
        b = (b << 23 | b >>> 9) + c | 0;
        a += (b ^ c ^ d) + k[9] - 640364487 | 0;
        a = (a << 4 | a >>> 28) + b | 0;
        d += (a ^ b ^ c) + k[12] - 421815835 | 0;
        d = (d << 11 | d >>> 21) + a | 0;
        c += (d ^ a ^ b) + k[15] + 530742520 | 0;
        c = (c << 16 | c >>> 16) + d | 0;
        b += (c ^ d ^ a) + k[2] - 995338651 | 0;
        b = (b << 23 | b >>> 9) + c | 0;
        a += (c ^ (b | ~d)) + k[0] - 198630844 | 0;
        a = (a << 6 | a >>> 26) + b | 0;
        d += (b ^ (a | ~c)) + k[7] + 1126891415 | 0;
        d = (d << 10 | d >>> 22) + a | 0;
        c += (a ^ (d | ~b)) + k[14] - 1416354905 | 0;
        c = (c << 15 | c >>> 17) + d | 0;
        b += (d ^ (c | ~a)) + k[5] - 57434055 | 0;
        b = (b << 21 | b >>> 11) + c | 0;
        a += (c ^ (b | ~d)) + k[12] + 1700485571 | 0;
        a = (a << 6 | a >>> 26) + b | 0;
        d += (b ^ (a | ~c)) + k[3] - 1894986606 | 0;
        d = (d << 10 | d >>> 22) + a | 0;
        c += (a ^ (d | ~b)) + k[10] - 1051523 | 0;
        c = (c << 15 | c >>> 17) + d | 0;
        b += (d ^ (c | ~a)) + k[1] - 2054922799 | 0;
        b = (b << 21 | b >>> 11) + c | 0;
        a += (c ^ (b | ~d)) + k[8] + 1873313359 | 0;
        a = (a << 6 | a >>> 26) + b | 0;
        d += (b ^ (a | ~c)) + k[15] - 30611744 | 0;
        d = (d << 10 | d >>> 22) + a | 0;
        c += (a ^ (d | ~b)) + k[6] - 1560198380 | 0;
        c = (c << 15 | c >>> 17) + d | 0;
        b += (d ^ (c | ~a)) + k[13] + 1309151649 | 0;
        b = (b << 21 | b >>> 11) + c | 0;
        a += (c ^ (b | ~d)) + k[4] - 145523070 | 0;
        a = (a << 6 | a >>> 26) + b | 0;
        d += (b ^ (a | ~c)) + k[11] - 1120210379 | 0;
        d = (d << 10 | d >>> 22) + a | 0;
        c += (a ^ (d | ~b)) + k[2] + 718787259 | 0;
        c = (c << 15 | c >>> 17) + d | 0;
        b += (d ^ (c | ~a)) + k[9] - 343485551 | 0;
        b = (b << 21 | b >>> 11) + c | 0;
        x[0] = a + x[0] | 0;
        x[1] = b + x[1] | 0;
        x[2] = c + x[2] | 0;
        x[3] = d + x[3] | 0;
      }
      function md5blk(s) {
        var md5blks = [], i;
        for (i = 0; i < 64; i += 4) {
          md5blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
        }
        return md5blks;
      }
      function md5blk_array(a) {
        var md5blks = [], i;
        for (i = 0; i < 64; i += 4) {
          md5blks[i >> 2] = a[i] + (a[i + 1] << 8) + (a[i + 2] << 16) + (a[i + 3] << 24);
        }
        return md5blks;
      }
      function md51(s) {
        var n = s.length, state = [1732584193, -271733879, -1732584194, 271733878], i, length, tail, tmp, lo, hi;
        for (i = 64; i <= n; i += 64) {
          md5cycle(state, md5blk(s.substring(i - 64, i)));
        }
        s = s.substring(i - 64);
        length = s.length;
        tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        for (i = 0; i < length; i += 1) {
          tail[i >> 2] |= s.charCodeAt(i) << (i % 4 << 3);
        }
        tail[i >> 2] |= 128 << (i % 4 << 3);
        if (i > 55) {
          md5cycle(state, tail);
          for (i = 0; i < 16; i += 1) {
            tail[i] = 0;
          }
        }
        tmp = n * 8;
        tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);
        lo = parseInt(tmp[2], 16);
        hi = parseInt(tmp[1], 16) || 0;
        tail[14] = lo;
        tail[15] = hi;
        md5cycle(state, tail);
        return state;
      }
      function md51_array(a) {
        var n = a.length, state = [1732584193, -271733879, -1732584194, 271733878], i, length, tail, tmp, lo, hi;
        for (i = 64; i <= n; i += 64) {
          md5cycle(state, md5blk_array(a.subarray(i - 64, i)));
        }
        a = i - 64 < n ? a.subarray(i - 64) : new Uint8Array(0);
        length = a.length;
        tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        for (i = 0; i < length; i += 1) {
          tail[i >> 2] |= a[i] << (i % 4 << 3);
        }
        tail[i >> 2] |= 128 << (i % 4 << 3);
        if (i > 55) {
          md5cycle(state, tail);
          for (i = 0; i < 16; i += 1) {
            tail[i] = 0;
          }
        }
        tmp = n * 8;
        tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);
        lo = parseInt(tmp[2], 16);
        hi = parseInt(tmp[1], 16) || 0;
        tail[14] = lo;
        tail[15] = hi;
        md5cycle(state, tail);
        return state;
      }
      function rhex(n) {
        var s = "", j;
        for (j = 0; j < 4; j += 1) {
          s += hex_chr[n >> j * 8 + 4 & 15] + hex_chr[n >> j * 8 & 15];
        }
        return s;
      }
      function hex(x) {
        var i;
        for (i = 0; i < x.length; i += 1) {
          x[i] = rhex(x[i]);
        }
        return x.join("");
      }
      if (hex(md51("hello")) !== "5d41402abc4b2a76b9719d911017c592") {
        add32 = function(x, y) {
          var lsw = (x & 65535) + (y & 65535), msw = (x >> 16) + (y >> 16) + (lsw >> 16);
          return msw << 16 | lsw & 65535;
        };
      }
      if (typeof ArrayBuffer !== "undefined" && !ArrayBuffer.prototype.slice) {
        (function() {
          function clamp(val, length) {
            val = val | 0 || 0;
            if (val < 0) {
              return Math.max(val + length, 0);
            }
            return Math.min(val, length);
          }
          ArrayBuffer.prototype.slice = function(from, to) {
            var length = this.byteLength, begin = clamp(from, length), end = length, num, target, targetArray, sourceArray;
            if (to !== undefined2) {
              end = clamp(to, length);
            }
            if (begin > end) {
              return new ArrayBuffer(0);
            }
            num = end - begin;
            target = new ArrayBuffer(num);
            targetArray = new Uint8Array(target);
            sourceArray = new Uint8Array(this, begin, num);
            targetArray.set(sourceArray);
            return target;
          };
        })();
      }
      function toUtf8(str) {
        if (/[\u0080-\uFFFF]/.test(str)) {
          str = unescape(encodeURIComponent(str));
        }
        return str;
      }
      function utf8Str2ArrayBuffer(str, returnUInt8Array) {
        var length = str.length, buff = new ArrayBuffer(length), arr = new Uint8Array(buff), i;
        for (i = 0; i < length; i += 1) {
          arr[i] = str.charCodeAt(i);
        }
        return returnUInt8Array ? arr : buff;
      }
      function arrayBuffer2Utf8Str(buff) {
        return String.fromCharCode.apply(null, new Uint8Array(buff));
      }
      function concatenateArrayBuffers(first, second, returnUInt8Array) {
        var result = new Uint8Array(first.byteLength + second.byteLength);
        result.set(new Uint8Array(first));
        result.set(new Uint8Array(second), first.byteLength);
        return returnUInt8Array ? result : result.buffer;
      }
      function hexToBinaryString(hex2) {
        var bytes = [], length = hex2.length, x;
        for (x = 0; x < length - 1; x += 2) {
          bytes.push(parseInt(hex2.substr(x, 2), 16));
        }
        return String.fromCharCode.apply(String, bytes);
      }
      function SparkMD52() {
        this.reset();
      }
      SparkMD52.prototype.append = function(str) {
        this.appendBinary(toUtf8(str));
        return this;
      };
      SparkMD52.prototype.appendBinary = function(contents) {
        this._buff += contents;
        this._length += contents.length;
        var length = this._buff.length, i;
        for (i = 64; i <= length; i += 64) {
          md5cycle(this._hash, md5blk(this._buff.substring(i - 64, i)));
        }
        this._buff = this._buff.substring(i - 64);
        return this;
      };
      SparkMD52.prototype.end = function(raw) {
        var buff = this._buff, length = buff.length, i, tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], ret;
        for (i = 0; i < length; i += 1) {
          tail[i >> 2] |= buff.charCodeAt(i) << (i % 4 << 3);
        }
        this._finish(tail, length);
        ret = hex(this._hash);
        if (raw) {
          ret = hexToBinaryString(ret);
        }
        this.reset();
        return ret;
      };
      SparkMD52.prototype.reset = function() {
        this._buff = "";
        this._length = 0;
        this._hash = [1732584193, -271733879, -1732584194, 271733878];
        return this;
      };
      SparkMD52.prototype.getState = function() {
        return {
          buff: this._buff,
          length: this._length,
          hash: this._hash.slice()
        };
      };
      SparkMD52.prototype.setState = function(state) {
        this._buff = state.buff;
        this._length = state.length;
        this._hash = state.hash;
        return this;
      };
      SparkMD52.prototype.destroy = function() {
        delete this._hash;
        delete this._buff;
        delete this._length;
      };
      SparkMD52.prototype._finish = function(tail, length) {
        var i = length, tmp, lo, hi;
        tail[i >> 2] |= 128 << (i % 4 << 3);
        if (i > 55) {
          md5cycle(this._hash, tail);
          for (i = 0; i < 16; i += 1) {
            tail[i] = 0;
          }
        }
        tmp = this._length * 8;
        tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);
        lo = parseInt(tmp[2], 16);
        hi = parseInt(tmp[1], 16) || 0;
        tail[14] = lo;
        tail[15] = hi;
        md5cycle(this._hash, tail);
      };
      SparkMD52.hash = function(str, raw) {
        return SparkMD52.hashBinary(toUtf8(str), raw);
      };
      SparkMD52.hashBinary = function(content, raw) {
        var hash = md51(content), ret = hex(hash);
        return raw ? hexToBinaryString(ret) : ret;
      };
      SparkMD52.ArrayBuffer = function() {
        this.reset();
      };
      SparkMD52.ArrayBuffer.prototype.append = function(arr) {
        var buff = concatenateArrayBuffers(this._buff.buffer, arr, true), length = buff.length, i;
        this._length += arr.byteLength;
        for (i = 64; i <= length; i += 64) {
          md5cycle(this._hash, md5blk_array(buff.subarray(i - 64, i)));
        }
        this._buff = i - 64 < length ? new Uint8Array(buff.buffer.slice(i - 64)) : new Uint8Array(0);
        return this;
      };
      SparkMD52.ArrayBuffer.prototype.end = function(raw) {
        var buff = this._buff, length = buff.length, tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], i, ret;
        for (i = 0; i < length; i += 1) {
          tail[i >> 2] |= buff[i] << (i % 4 << 3);
        }
        this._finish(tail, length);
        ret = hex(this._hash);
        if (raw) {
          ret = hexToBinaryString(ret);
        }
        this.reset();
        return ret;
      };
      SparkMD52.ArrayBuffer.prototype.reset = function() {
        this._buff = new Uint8Array(0);
        this._length = 0;
        this._hash = [1732584193, -271733879, -1732584194, 271733878];
        return this;
      };
      SparkMD52.ArrayBuffer.prototype.getState = function() {
        var state = SparkMD52.prototype.getState.call(this);
        state.buff = arrayBuffer2Utf8Str(state.buff);
        return state;
      };
      SparkMD52.ArrayBuffer.prototype.setState = function(state) {
        state.buff = utf8Str2ArrayBuffer(state.buff, true);
        return SparkMD52.prototype.setState.call(this, state);
      };
      SparkMD52.ArrayBuffer.prototype.destroy = SparkMD52.prototype.destroy;
      SparkMD52.ArrayBuffer.prototype._finish = SparkMD52.prototype._finish;
      SparkMD52.ArrayBuffer.hash = function(arr, raw) {
        var hash = md51_array(new Uint8Array(arr)), ret = hex(hash);
        return raw ? hexToBinaryString(ret) : ret;
      };
      return SparkMD52;
    });
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PersonalDriveSync
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

// src/http.ts
function header(h, name) {
  const k = Object.keys(h).find((k2) => k2.toLowerCase() === name.toLowerCase());
  return k === void 0 ? void 0 : h[k];
}

// src/sync.ts
var import_spark_md5 = __toESM(require_spark_md5());
var EMPTY_MD5 = "d41d8cd98f00b204e9800998ecf8427e";
var md5 = (data) => import_spark_md5.default.ArrayBuffer.hash(data);
var dirname = (p) => p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : "";
var basename = (p) => p.slice(p.lastIndexOf("/") + 1);
var joinPath = (a, b) => a ? `${a}/${b}` : b;
var depth = (p) => p.split("/").length;
var emptyState = () => ({ rootId: null, files: {}, folders: [] });
function planFiles(local, remote, base) {
  const paths = [.../* @__PURE__ */ new Set([...local.keys(), ...remote.keys(), ...Object.keys(base)])].sort();
  const out = [];
  for (const path of paths) {
    const L = local.get(path), R = remote.get(path), B = base[path];
    if (L && R) {
      if (L.md5 === R.md5) out.push({ kind: "record", path, local: L, remote: R });
      else {
        const localChanged = !B || L.md5 !== B.md5;
        const remoteChanged = !B || R.md5 !== B.md5;
        if (localChanged && remoteChanged) out.push({ kind: "conflict", path, local: L, remote: R });
        else if (localChanged) out.push({ kind: "upload", path, local: L, remote: R });
        else out.push({ kind: "download", path, local: L, remote: R });
      }
    } else if (L) {
      if (B && L.md5 === B.md5) out.push({ kind: "trashLocal", path, local: L, remoteId: B.remoteId });
      else out.push({ kind: "upload", path, local: L });
    } else if (R) {
      if (B && R.md5 === B.md5) out.push({ kind: "trashRemote", path, remote: R });
      else out.push({ kind: "download", path, remote: R });
    } else {
      out.push({ kind: "forget", path });
    }
  }
  return out;
}
function planFolders(localF, remoteF, baseF, finalFiles) {
  const keep = /* @__PURE__ */ new Set();
  const candidates = /* @__PURE__ */ new Set();
  for (const f of /* @__PURE__ */ new Set([...localF, ...remoteF])) {
    const both = localF.has(f) && remoteF.has(f);
    if (!both && baseF.has(f)) candidates.add(f);
    else keep.add(f);
  }
  const addAncestors = (p) => {
    for (let d = dirname(p); d; d = dirname(d)) keep.add(d);
  };
  for (const p of finalFiles) addAncestors(p);
  for (const f of [...keep]) addAncestors(f);
  const del = [...candidates].filter((f) => !keep.has(f));
  return {
    mkLocal: [...keep].filter((f) => !localF.has(f)).sort(),
    mkRemote: [...keep].filter((f) => !remoteF.has(f)).sort(),
    rmLocal: del.filter((f) => localF.has(f)).sort((a, b) => depth(b) - depth(a)),
    rmRemote: del.filter((f) => remoteF.has(f)).sort((a, b) => depth(b) - depth(a)),
    final: keep
  };
}
var errMsg = (e) => e instanceof Error ? e.message : String(e);
async function pool(items, n, fn) {
  let i = 0;
  const workers = Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) await fn(items[i++]);
  });
  await Promise.all(workers);
}
function stamp(d) {
  const z = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}${z(d.getMinutes())}`;
}
var Skip = class extends Error {
};
async function runSync(local, remote, state, opts) {
  const { log, isExcluded } = opts;
  const result = {
    uploaded: 0,
    downloaded: 0,
    conflicts: [],
    deletedLocal: 0,
    deletedRemote: 0,
    foldersCreated: 0,
    foldersDeleted: 0,
    skipped: [],
    errors: [],
    tooLarge: []
  };
  const maxSize = opts.maxFileSize ?? Infinity;
  const device = opts.deviceName.replace(/[\\/:*?"<>|]/g, "-") || "\u8BBE\u5907";
  const listing = await remote.list();
  let baseFiles = state.files;
  let baseFolders = new Set(state.folders);
  if (state.rootId && state.rootId !== listing.rootId) {
    log(`\u4E91\u7AEF\u6839\u6587\u4EF6\u5939\u53D8\u4E86\uFF08${state.rootId} \u2192 ${listing.rootId}\uFF09\uFF0C\u672C\u6B21\u6309\u9996\u6B21\u540C\u6B65\u5904\u7406\uFF1A\u53EA\u5408\u5E76\uFF0C\u4E0D\u5220\u9664\u4EFB\u4F55\u4E1C\u897F`);
    baseFiles = {};
    baseFolders = /* @__PURE__ */ new Set();
  }
  baseFiles = Object.fromEntries(Object.entries(baseFiles).filter(([p]) => !isExcluded(p)));
  baseFolders = new Set([...baseFolders].filter((p) => !isExcluded(p)));
  const listedIds = new Set([...listing.files.values()].map((e) => e.id));
  const ll = await local.listAll();
  const unreadableDirs = [...ll.unreadable];
  for (const d of unreadableDirs) result.errors.push(`\u672C\u5730\u6587\u4EF6\u5939\u8BFB\u4E0D\u4E86\uFF0C\u91CC\u9762\u7684\u4E1C\u897F\u672C\u6B21\u5168\u90E8\u8DF3\u8FC7\uFF1A${d}`);
  const underUnreadable = (p) => unreadableDirs.some((d) => p === d || p.startsWith(d + "/"));
  const unknown = /* @__PURE__ */ new Set();
  for (const p of listing.unknown) if (!isExcluded(p)) unknown.add(p);
  const remoteFiles = /* @__PURE__ */ new Map();
  for (const [p, e] of listing.files) {
    if (isExcluded(p)) continue;
    if (underUnreadable(p)) {
      unknown.add(p);
      continue;
    }
    if (e.size > maxSize) {
      unknown.add(p);
      result.tooLarge.push(p);
      log(`\u8DF3\u8FC7\u5927\u6587\u4EF6\uFF08\u4E91\u7AEF\uFF09${p}`);
      continue;
    }
    remoteFiles.set(p, e);
  }
  for (const p of Object.keys(baseFiles)) if (underUnreadable(p)) unknown.add(p);
  const localInfo = /* @__PURE__ */ new Map();
  for (const [p, st] of ll.files) {
    if (isExcluded(p)) continue;
    if (st.size > maxSize) {
      unknown.add(p);
      result.tooLarge.push(p);
      log(`\u8DF3\u8FC7\u5927\u6587\u4EF6\uFF08\u672C\u5730\uFF09${p}`);
      continue;
    }
    const b = baseFiles[p];
    if (b && b.mtime === st.mtime && b.size === st.size) {
      localInfo.set(p, { md5: b.md5, ...st });
      continue;
    }
    try {
      const data = await local.read(p);
      localInfo.set(p, { md5: md5(data), mtime: st.mtime, size: st.size });
    } catch (e) {
      unknown.add(p);
      result.errors.push(`\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u5931\u8D25\uFF0C\u672C\u6B21\u8DF3\u8FC7 ${p}: ${errMsg(e)}`);
    }
  }
  const byFold = /* @__PURE__ */ new Map();
  for (const p of [...localInfo.keys(), ...remoteFiles.keys(), ...Object.keys(baseFiles)]) {
    const k = p.normalize("NFC").toLowerCase();
    if (!byFold.has(k)) byFold.set(k, /* @__PURE__ */ new Set());
    byFold.get(k).add(p);
  }
  for (const group of byFold.values()) {
    if (group.size < 2) continue;
    group.forEach((p) => unknown.add(p));
    result.errors.push(`\u8FD9\u51E0\u4E2A\u6587\u4EF6\u540D\u53EA\u6709\u5927\u5C0F\u5199\u4E0D\u540C\uFF0C\u6682\u505C\u540C\u6B65\u5B83\u4EEC\uFF1A${[...group].join(" / ")}\u3002\u5982\u679C\u4F60\u53EA\u662F\u6539\u4E86\u5927\u5C0F\u5199\uFF1A\u5148\u6539\u6210\u4E00\u4E2A\u5B8C\u5168\u4E0D\u540C\u7684\u540D\u5B57\uFF0C\u540C\u6B65\u4E00\u6B21\uFF0C\u518D\u6539\u56DE\u60F3\u8981\u7684\u540D\u5B57`);
  }
  for (const p of unknown) {
    localInfo.delete(p);
    remoteFiles.delete(p);
  }
  const plannedBase = Object.fromEntries(Object.entries(baseFiles).filter(([p]) => !unknown.has(p)));
  const actions = planFiles(localInfo, remoteFiles, plannedBase);
  const finalFiles = new Set(unknown);
  for (const a of actions) if (a.kind !== "trashLocal" && a.kind !== "trashRemote" && a.kind !== "forget") finalFiles.add(a.path);
  const frozenFolders = [...baseFolders, ...listing.folders].filter((f) => underUnreadable(f));
  const notFrozen = (f) => !isExcluded(f) && !underUnreadable(f);
  const fp = planFolders(
    new Set([...ll.folders].filter(notFrozen)),
    new Set([...listing.folders].filter(notFrozen)),
    new Set([...baseFolders].filter(notFrozen)),
    finalFiles
  );
  const deletions = actions.filter((a) => a.kind === "trashLocal" || a.kind === "trashRemote");
  const baseCount = Object.keys(plannedBase).length;
  const th = opts.massDeletion ?? { min: 5, ratio: 0.3 };
  const oneSideEmpty = baseCount > 0 && (localInfo.size === 0 || remoteFiles.size === 0) && deletions.length > 0;
  if (oneSideEmpty || deletions.length >= th.min && deletions.length > baseCount * th.ratio) {
    const ok = await opts.confirmMassDeletion(deletions.length, baseCount, deletions.slice(0, 15).map((a) => a.path));
    if (!ok) {
      result.aborted = `\u672C\u6B21\u540C\u6B65\u4F1A\u5220\u9664 ${deletions.length} \u4E2A\u6587\u4EF6\uFF08\u5171 ${baseCount} \u4E2A\uFF09\uFF0C\u5DF2\u53D6\u6D88\uFF0C\u4EC0\u4E48\u90FD\u6CA1\u6539`;
      log(result.aborted);
      return { state, result };
    }
  }
  const newBase = { ...baseFiles };
  let dirty = false;
  let writing = null;
  const flush = async () => {
    while (dirty) {
      dirty = false;
      const snapshot = { rootId: listing.rootId, files: { ...newBase }, folders: [...baseFolders].sort() };
      try {
        await opts.persist(snapshot);
      } catch (e) {
        log(`\u4FDD\u5B58\u540C\u6B65\u8FDB\u5EA6\u5931\u8D25\uFF1A${errMsg(e)}`);
      }
    }
  };
  const persist = () => {
    if (!opts.persist) return;
    dirty = true;
    if (!writing) writing = flush().finally(() => {
      writing = null;
    });
  };
  const localStill = async (p, L) => {
    const st = await local.stat(p);
    if (!L) return st === null;
    if (!st || st.mtime !== L.mtime || st.size !== L.size) return false;
    return md5(await local.read(p)) === L.md5;
  };
  const remoteStill = async (r) => {
    const h = await remote.head(r.id);
    return !!h && !h.trashed && h.md5 === r.md5;
  };
  const doUpload = async (path, remoteEntry) => {
    if (remoteEntry && !await remoteStill(remoteEntry)) throw new Skip("\u4E91\u7AEF\u521A\u88AB\u5176\u4ED6\u8BBE\u5907\u6539\u8FC7");
    const st = await local.stat(path);
    if (!st) throw new Skip("\u6587\u4EF6\u5728\u540C\u6B65\u8FC7\u7A0B\u4E2D\u6D88\u5931\u4E86");
    const data = await local.read(path);
    const h = md5(data);
    if (!remoteEntry) {
      const e = await remote.create(path, data);
      if (e.md5 !== h) {
        await remote.trashFile(e).catch(() => "");
        throw new Error(`\u4E0A\u4F20\u540E\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF08\u672C\u5730 ${h}\uFF0C\u4E91\u7AEF ${e.md5}\uFF09\uFF0C\u5DF2\u64A4\u9500\u8FD9\u6B21\u4E0A\u4F20`);
      }
      newBase[path] = { md5: h, size: st.size, mtime: st.mtime, remoteId: e.id };
    } else {
      const e = await remote.update(remoteEntry, path, data, h);
      if (e.md5 !== h) throw new Error(`\u4E0A\u4F20\u540E\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF08\u672C\u5730 ${h}\uFF0C\u4E91\u7AEF ${e.md5}\uFF09`);
      newBase[path] = { md5: h, size: st.size, mtime: st.mtime, remoteId: e.id };
      if (e.clobbered) {
        const cp = await conflictPath(path);
        try {
          const cst = await local.write(cp, e.clobbered);
          result.conflicts.push(cp);
          log(`\u26A0\uFE0F \u51B2\u7A81\uFF1A${path} \u521A\u88AB\u53E6\u4E00\u53F0\u8BBE\u5907\u540C\u65F6\u6539\u8FC7\u3002\u4FDD\u7559\u672C\u673A\u7248\u672C\uFF0C\u53E6\u4E00\u7248\u5B58\u4E3A ${cp}`);
          const ce = await remote.create(cp, e.clobbered);
          newBase[cp] = { md5: ce.md5, size: cst.size, mtime: cst.mtime, remoteId: ce.id };
        } catch (err) {
          throw new Error(`${path} \u521A\u88AB\u53E6\u4E00\u53F0\u8BBE\u5907\u540C\u65F6\u6539\u8FC7\uFF0C\u4F46\u53E6\u5B58\u5B83\u7684\u7248\u672C\u5931\u8D25\uFF08${errMsg(err)}\uFF09\u3002\u90A3\u4E00\u7248\u4ECD\u5728 Google Drive \u7F51\u9875\u4E0A\u8BE5\u6587\u4EF6\u7684\u300C\u7BA1\u7406\u7248\u672C\u300D\u91CC`);
        }
      }
    }
    result.uploaded++;
  };
  const fetchVerified = async (r) => {
    const data = await remote.download(r);
    const h = md5(data);
    if (h !== r.md5) throw new Error(`\u4E0B\u8F7D\u540E\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF08\u671F\u671B ${r.md5}\uFF0C\u5B9E\u9645 ${h}\uFF09`);
    return data;
  };
  const conflictPath = async (p) => {
    const dir = dirname(p), name = basename(p);
    const dot = name.lastIndexOf(".");
    const [stem, ext] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
    const tag = `\u51B2\u7A81 ${device} ${stamp((opts.now ?? (() => /* @__PURE__ */ new Date()))())}`;
    for (let n = 0; ; n++) {
      const cand = joinPath(dir, `${stem} (${tag}${n ? ` ${n}` : ""})${ext}`);
      const fold = cand.normalize("NFC").toLowerCase();
      if (!byFold.has(fold) && await local.stat(cand) === null) {
        byFold.set(fold, /* @__PURE__ */ new Set([cand]));
        return cand;
      }
    }
  };
  const failedFolders = /* @__PURE__ */ new Set();
  for (const f of fp.mkRemote) {
    try {
      await remote.mkdirp(f);
      result.foldersCreated++;
    } catch (e) {
      failedFolders.add(f);
      result.errors.push(`\u4E91\u7AEF\u5EFA\u6587\u4EF6\u5939\u5931\u8D25 ${f}: ${errMsg(e)}`);
    }
  }
  for (const f of fp.mkLocal) {
    try {
      await local.mkdir(f);
      result.foldersCreated++;
    } catch (e) {
      failedFolders.add(f);
      result.errors.push(`\u672C\u5730\u5EFA\u6587\u4EF6\u5939\u5931\u8D25 ${f}: ${errMsg(e)}`);
    }
  }
  await pool(actions, opts.concurrency ?? 4, async (a) => {
    try {
      switch (a.kind) {
        case "record":
          newBase[a.path] = { md5: a.local.md5, size: a.local.size, mtime: a.local.mtime, remoteId: a.remote.id };
          break;
        case "forget":
          delete newBase[a.path];
          break;
        case "upload":
          await doUpload(a.path, a.remote);
          log(`\u2191 ${a.path}`);
          break;
        case "download": {
          const data = await fetchVerified(a.remote);
          if (!await localStill(a.path, a.local)) throw new Skip("\u672C\u5730\u521A\u88AB\u6539\u52A8");
          const st = await local.write(a.path, data);
          newBase[a.path] = { md5: a.remote.md5, size: st.size, mtime: st.mtime, remoteId: a.remote.id };
          result.downloaded++;
          log(`\u2193 ${a.path}`);
          break;
        }
        case "conflict": {
          const data = await fetchVerified(a.remote);
          if (!await localStill(a.path, a.local)) throw new Skip("\u672C\u5730\u521A\u88AB\u6539\u52A8");
          const cp = await conflictPath(a.path);
          const st = await local.write(cp, data);
          const ce = await remote.create(cp, data);
          newBase[cp] = { md5: a.remote.md5, size: st.size, mtime: st.mtime, remoteId: ce.id };
          result.conflicts.push(cp);
          log(`\u26A0\uFE0F \u51B2\u7A81\uFF1A${a.path} \u4E24\u8FB9\u90FD\u6539\u4E86\u3002\u4FDD\u7559\u672C\u673A\u7248\u672C\uFF0C\u53E6\u4E00\u7248\u5B58\u4E3A ${cp}`);
          await doUpload(a.path, a.remote);
          break;
        }
        case "trashLocal": {
          const h = await remote.head(a.remoteId);
          if (h && !h.trashed && !listedIds.has(a.remoteId)) throw new Skip("\u4E91\u7AEF\u5176\u5B9E\u8FD8\u5728\uFF08\u5217\u8868\u53EF\u80FD\u6709\u5EF6\u8FDF\uFF09");
          if (!await localStill(a.path, a.local)) throw new Skip("\u672C\u5730\u521A\u88AB\u6539\u52A8");
          await local.trashFile(a.path);
          delete newBase[a.path];
          result.deletedLocal++;
          log(`\u2715 \u672C\u5730 ${a.path}\uFF08\u5176\u4ED6\u8BBE\u5907\u5220\u4E86\uFF0C\u5DF2\u79FB\u5230 .trash\uFF09`);
          break;
        }
        case "trashRemote":
          if (await local.stat(a.path) !== null) throw new Skip("\u672C\u5730\u53C8\u51FA\u73B0\u4E86");
          if (!await remoteStill(a.remote)) throw new Skip("\u4E91\u7AEF\u521A\u88AB\u5176\u4ED6\u8BBE\u5907\u6539\u8FC7");
          if (await remote.trashFile(a.remote) !== a.remote.md5) {
            await remote.untrash(a.remote.id);
            throw new Skip("\u4E91\u7AEF\u521A\u88AB\u5176\u4ED6\u8BBE\u5907\u6539\u8FC7");
          }
          delete newBase[a.path];
          result.deletedRemote++;
          log(`\u2715 \u4E91\u7AEF ${a.path}\uFF08\u5DF2\u79FB\u5230 Google Drive \u56DE\u6536\u7AD9\uFF09`);
          break;
      }
      persist();
    } catch (e) {
      if (e instanceof Skip) {
        result.skipped.push(a.path);
        log(`\u8DF3\u8FC7 ${a.path}\uFF1A${e.message}\uFF0C\u4E0B\u6B21\u540C\u6B65\u518D\u5904\u7406`);
      } else result.errors.push(`${a.kind} ${a.path}: ${errMsg(e)}`);
    }
  });
  const keptFolders = /* @__PURE__ */ new Set();
  const rmFolder = async (f, fn, where) => {
    try {
      if (await fn(f)) result.foldersDeleted++;
      else keptFolders.add(f);
    } catch (e) {
      keptFolders.add(f);
      result.errors.push(`${where}\u5220\u6587\u4EF6\u5939\u5931\u8D25 ${f}: ${errMsg(e)}`);
    }
  };
  for (const f of fp.rmRemote) await rmFolder(f, (x) => remote.trashFolder(x), "\u4E91\u7AEF");
  for (const f of fp.rmLocal) await rmFolder(f, (x) => local.trashFolder(x), "\u672C\u5730");
  while (writing) await writing;
  const finalFolders = new Set([...fp.final, ...keptFolders].filter((f) => !failedFolders.has(f)));
  frozenFolders.forEach((f) => {
    if (baseFolders.has(f)) finalFolders.add(f);
  });
  return { state: { rootId: listing.rootId, files: newBase, folders: [...finalFolders].sort() }, result };
}
function makeExcluder(patterns) {
  const pats = patterns.map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
  return (p) => pats.some((pat) => {
    if (pat.endsWith("/")) {
      const d = pat.slice(0, -1);
      return p === d || p.startsWith(d + "/") || p.endsWith("/" + d) || p.includes("/" + d + "/");
    }
    if (pat.includes("/")) return p === pat;
    return basename(p) === pat || p.split("/").includes(pat);
  });
}

// src/drive.ts
var DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
var API = "https://www.googleapis.com/drive/v3";
var UPLOAD = "https://www.googleapis.com/upload/drive/v3";
var FOLDER_MIME = "application/vnd.google-apps.folder";
var LIST_FIELDS = "id,name,mimeType,parents,md5Checksum,size,modifiedTime,createdTime,appProperties";
var ENTRY_FIELDS = "id,md5Checksum,size";
var RESUMABLE_THRESHOLD = 5 * 1024 * 1024;
var TAG = "pdsVault";
var ROLE = "pdsRole";
var AuthError = class extends Error {
};
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var esc = (s) => s.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
var TokenManager = class {
  constructor(http, creds) {
    this.http = http;
    this.creds = creds;
    this.token = null;
    this.expiresAt = 0;
    this.inflight = null;
  }
  async get(force = false) {
    if (!force && this.token && Date.now() < this.expiresAt - 6e4) return this.token;
    if (!this.inflight) this.inflight = this.refresh().finally(() => {
      this.inflight = null;
    });
    return this.inflight;
  }
  async refresh() {
    const body = new URLSearchParams({
      client_id: this.creds.clientId,
      client_secret: this.creds.clientSecret,
      refresh_token: this.creds.refreshToken,
      grant_type: "refresh_token"
    }).toString();
    const r = await this.http({ url: "https://oauth2.googleapis.com/token", method: "POST", body, contentType: "application/x-www-form-urlencoded" });
    if (r.status !== 200) {
      if (r.text.includes("invalid_grant")) throw new AuthError("Google \u6388\u6743\u5DF2\u5931\u6548\uFF08\u88AB\u64A4\u9500\u6216\u8FC7\u671F\uFF09\u3002\u8BF7\u5728\u7535\u8111\u4E0A\u7684\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u91CD\u65B0\u767B\u5F55\uFF1B\u624B\u673A\u9700\u8981\u91CD\u65B0\u5BFC\u5165\u65B0\u7684\u8BBE\u7F6E\u7801");
      throw new Error(`\u5237\u65B0\u8BBF\u95EE\u4EE4\u724C\u5931\u8D25 HTTP ${r.status}: ${r.text.slice(0, 300)}`);
    }
    const j = JSON.parse(r.text);
    this.token = j.access_token;
    this.expiresAt = Date.now() + Number(j.expires_in) * 1e3;
    return this.token;
  }
};
var MIME = {
  md: "text/markdown",
  txt: "text/plain",
  json: "application/json",
  canvas: "application/json",
  csv: "text/csv",
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  mp4: "video/mp4"
};
var mimeFor = (p) => MIME[p.slice(p.lastIndexOf(".") + 1).toLowerCase()] ?? "application/octet-stream";
var toEntry = (j) => ({
  id: j.id,
  md5: j.md5Checksum ?? (j.size === "0" ? EMPTY_MD5 : ""),
  size: Number(j.size ?? 0)
});
var DriveRemote = class {
  constructor(http, tokens, vaultKey, log) {
    this.http = http;
    this.tokens = tokens;
    this.vaultKey = vaultKey;
    this.log = log;
    this.folderIds = /* @__PURE__ */ new Map();
    this.pending = /* @__PURE__ */ new Map();
    /** Ids trashed during this sync: Drive's folder-children query may still list them for a moment. */
    this.trashedIds = /* @__PURE__ */ new Set();
  }
  async req(r, attempt = 0, refreshed = false, allow404 = false) {
    const token = await this.tokens.get();
    const res = await this.http({ ...r, headers: { ...r.headers ?? {}, Authorization: `Bearer ${token}` } });
    if (res.status === 401 && !refreshed) {
      await this.tokens.get(true);
      return this.req(r, attempt, true, allow404);
    }
    const retryable = res.status === 429 || res.status >= 500 || res.status === 403 && /rateLimitExceeded|userRateLimitExceeded/.test(res.text);
    if (retryable && attempt < 4) {
      await sleep(1e3 * 2 ** attempt + Math.random() * 500);
      return this.req(r, attempt + 1, refreshed, allow404);
    }
    if (allow404 && res.status === 404) return res;
    if (res.status < 200 || res.status >= 300) {
      const u = r.url.split("?")[0].replace("https://www.googleapis.com", "");
      throw new Error(`Drive ${r.method} ${u} \u2192 HTTP ${res.status}: ${res.text.slice(0, 300)}`);
    }
    return res;
  }
  async createFolder(name, parentId, props) {
    const meta = { name, mimeType: FOLDER_MIME, appProperties: props };
    if (parentId) meta.parents = [parentId];
    const r = await this.req({ url: `${API}/files?fields=id`, method: "POST", body: JSON.stringify(meta), contentType: "application/json; charset=UTF-8" });
    return JSON.parse(r.text).id;
  }
  async list() {
    const q = `appProperties has { key='${TAG}' and value='${esc(this.vaultKey)}' } and trashed = false`;
    const items = [];
    let pageToken;
    do {
      const params = new URLSearchParams({ q, fields: `nextPageToken,files(${LIST_FIELDS})`, pageSize: "1000", spaces: "drive" });
      if (pageToken) params.set("pageToken", pageToken);
      const r = await this.req({ url: `${API}/files?${params}`, method: "GET" });
      const j = JSON.parse(r.text);
      items.push(...j.files);
      pageToken = j.nextPageToken;
    } while (pageToken);
    const roots = items.filter((i) => i.mimeType === FOLDER_MIME && i.appProperties?.[ROLE] === "root").sort((a, b) => (a.createdTime ?? "").localeCompare(b.createdTime ?? ""));
    let rootId;
    if (roots.length === 0) {
      rootId = await this.createFolder(this.vaultKey, void 0, { [TAG]: this.vaultKey, [ROLE]: "root" });
      this.log(`\u5728 Google Drive \u65B0\u5EFA\u4E86\u6839\u6587\u4EF6\u5939\u300C${this.vaultKey}\u300D`);
    } else {
      rootId = roots[0].id;
      if (roots.length > 1) this.log(`\u8B66\u544A\uFF1A\u53D1\u73B0 ${roots.length} \u4E2A\u6839\u6587\u4EF6\u5939\uFF0C\u4F7F\u7528\u6700\u65E9\u521B\u5EFA\u7684\u90A3\u4E2A`);
    }
    const folders = new Map(items.filter((i) => i.mimeType === FOLDER_MIME && i.appProperties?.[ROLE] !== "root").map((i) => [i.id, i]));
    const cache = /* @__PURE__ */ new Map([[rootId, ""]]);
    const resolve = (id, d = 0) => {
      if (cache.has(id)) return cache.get(id);
      const f = folders.get(id);
      let p = null;
      if (f && f.parents?.length && d < 64 && !f.name.includes("/")) {
        const parent = resolve(f.parents[0], d + 1);
        if (parent !== null) p = joinPath(parent, f.name);
      }
      cache.set(id, p);
      return p;
    };
    this.folderIds = /* @__PURE__ */ new Map([["", rootId]]);
    this.pending.clear();
    const folderPaths = /* @__PURE__ */ new Set();
    for (const f of folders.values()) {
      const p = resolve(f.id);
      if (p === null) continue;
      folderPaths.add(p);
      if (this.folderIds.has(p)) this.log(`\u8B66\u544A\uFF1A\u4E91\u7AEF\u6709\u91CD\u540D\u6587\u4EF6\u5939 ${p}`);
      else this.folderIds.set(p, f.id);
    }
    const byPath = /* @__PURE__ */ new Map();
    const unknown = /* @__PURE__ */ new Set();
    for (const i of items) {
      if (i.mimeType === FOLDER_MIME) continue;
      const parent = i.parents?.length ? resolve(i.parents[0]) : null;
      if (parent === null || i.name.includes("/")) continue;
      const p = joinPath(parent, i.name);
      if (!toEntry(i).md5) {
        unknown.add(p);
        this.log(`\u8B66\u544A\uFF1A\u4E91\u7AEF\u6587\u4EF6\u7F3A\u5C11\u6821\u9A8C\u503C\uFF0C\u8DF3\u8FC7 ${p}`);
        continue;
      }
      if (!byPath.has(p)) byPath.set(p, []);
      byPath.get(p).push(i);
    }
    const files = /* @__PURE__ */ new Map();
    for (const [p, group] of byPath) {
      group.sort((a, b) => (b.modifiedTime ?? "").localeCompare(a.modifiedTime ?? ""));
      files.set(p, toEntry(group[0]));
      for (const [n, dup] of group.slice(1).entries()) {
        try {
          if (dup.md5Checksum === group[0].md5Checksum) {
            await this.trashId(dup.id);
            this.log(`\u6E05\u7406\u4E91\u7AEF\u91CD\u590D\u6587\u4EF6 ${p}\uFF08\u5185\u5BB9\u76F8\u540C\uFF09`);
          } else {
            const dot = dup.name.lastIndexOf(".");
            const [stem, ext] = dot > 0 ? [dup.name.slice(0, dot), dup.name.slice(dot)] : [dup.name, ""];
            const name = `${stem} (\u51B2\u7A81 \u4E91\u7AEF\u526F\u672C ${dup.id.slice(-6)}${n ? ` ${n}` : ""})${ext}`;
            await this.req({ url: `${API}/files/${dup.id}?fields=id`, method: "PATCH", body: JSON.stringify({ name }), contentType: "application/json; charset=UTF-8" });
            files.set(joinPath(dirname(p), name), toEntry(dup));
            this.log(`\u4E91\u7AEF\u6709\u540C\u540D\u4F46\u5185\u5BB9\u4E0D\u540C\u7684\u6587\u4EF6 ${p}\uFF0C\u8F83\u65E7\u7684\u4E00\u4EFD\u6539\u540D\u4E3A ${name}`);
          }
        } catch (e) {
          unknown.add(p);
          this.log(`\u5904\u7406\u4E91\u7AEF\u91CD\u590D\u6587\u4EF6\u5931\u8D25 ${p}: ${e instanceof Error ? e.message : e}`);
        }
      }
    }
    return { rootId, files, folders: folderPaths, unknown };
  }
  async mkdirp(path) {
    const known = this.folderIds.get(path);
    if (known) return known;
    let p = this.pending.get(path);
    if (!p) {
      p = (async () => {
        const parent = await this.mkdirp(dirname(path));
        const id = await this.createFolder(basename(path), parent, { [TAG]: this.vaultKey });
        this.folderIds.set(path, id);
        return id;
      })();
      this.pending.set(path, p);
      p.catch(() => this.pending.delete(path));
    }
    return p;
  }
  async create(path, data) {
    const parentId = await this.mkdirp(dirname(path));
    const meta = { name: basename(path), parents: [parentId], mimeType: mimeFor(path), appProperties: { [TAG]: this.vaultKey } };
    if (data.byteLength > RESUMABLE_THRESHOLD) {
      return toEntry(await this.resumable("POST", `${UPLOAD}/files?uploadType=resumable&fields=${ENTRY_FIELDS}`, meta, data));
    }
    const boundary = "pds" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    const enc = new TextEncoder();
    const head = enc.encode(
      `--${boundary}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(meta)}\r
--${boundary}\r
Content-Type: ${meta.mimeType}\r
\r
`
    );
    const tail = enc.encode(`\r
--${boundary}--`);
    const body = new Uint8Array(head.length + data.byteLength + tail.length);
    body.set(head, 0);
    body.set(new Uint8Array(data), head.length);
    body.set(tail, head.length + data.byteLength);
    const r = await this.req({
      url: `${UPLOAD}/files?uploadType=multipart&fields=${ENTRY_FIELDS}`,
      method: "POST",
      body: body.buffer,
      contentType: `multipart/related; boundary=${boundary}`
    });
    return toEntry(JSON.parse(r.text));
  }
  async update(entry, path, data, md52) {
    const fields = `${ENTRY_FIELDS},trashed`;
    const upload = async () => data.byteLength > RESUMABLE_THRESHOLD ? await this.resumable("PATCH", `${UPLOAD}/files/${entry.id}?uploadType=resumable&fields=${fields}`, {}, data) : JSON.parse((await this.req({
      url: `${UPLOAD}/files/${entry.id}?uploadType=media&fields=${fields}`,
      method: "PATCH",
      body: data,
      contentType: mimeFor(path)
    })).text);
    let j = await upload();
    for (let attempt = 0; toEntry(j).md5 !== md52 && attempt < 2; attempt++) {
      await this.dropHeadRevision(entry.id, toEntry(j).md5);
      if (attempt === 0) j = await upload();
    }
    const result = toEntry(j);
    if (result.md5 !== md52) return result;
    if (j.trashed) {
      await this.setTrashed(entry.id, false);
      this.log(`${path} \u521A\u88AB\u5176\u4ED6\u8BBE\u5907\u5220\u9664\uFF0C\u4F46\u672C\u673A\u6709\u4FEE\u6539\uFF0C\u5DF2\u4ECE\u56DE\u6536\u7AD9\u6062\u590D`);
    }
    try {
      const revs = await this.revisions(entry.id);
      let idx = -1;
      for (let i = revs.length - 1; i >= 0; i--) if (revs[i].md5Checksum === md52) {
        idx = i;
        break;
      }
      const prev = idx > 0 ? revs[idx - 1] : null;
      if (prev?.md5Checksum && prev.md5Checksum !== entry.md5 && prev.md5Checksum !== md52) {
        const r = await this.req({ url: `${API}/files/${entry.id}/revisions/${prev.id}?alt=media`, method: "GET" });
        result.clobbered = r.arrayBuffer;
      }
    } catch (e) {
      this.log(`\u68C0\u67E5 ${path} \u7684\u7248\u672C\u5386\u53F2\u5931\u8D25\uFF08\u4E0D\u5F71\u54CD\u672C\u6B21\u4E0A\u4F20\uFF09\uFF1A${e instanceof Error ? e.message : e}`);
    }
    return result;
  }
  /** Revisions oldest → newest (sorted explicitly; the API does not promise an order). */
  async revisions(id) {
    const out = [];
    let pageToken;
    do {
      const params = new URLSearchParams({ fields: "nextPageToken,revisions(id,md5Checksum,modifiedTime)", pageSize: "1000" });
      if (pageToken) params.set("pageToken", pageToken);
      const j = JSON.parse((await this.req({ url: `${API}/files/${id}/revisions?${params}`, method: "GET" })).text);
      out.push(...j.revisions);
      pageToken = j.nextPageToken;
    } while (pageToken);
    return out.map((r, i) => ({ r, i })).sort((a, b) => (a.r.modifiedTime ?? "").localeCompare(b.r.modifiedTime ?? "") || a.i - b.i).map((x) => x.r);
  }
  /** Undo a corrupted upload so no device downloads it: delete that revision, or restore the previous content. */
  async dropHeadRevision(id, badMd5) {
    try {
      const revs = await this.revisions(id);
      const head = revs[revs.length - 1];
      const prev = revs[revs.length - 2];
      if (!head || head.md5Checksum !== badMd5 || !prev) {
        this.log("\u4E0A\u4F20\u5185\u5BB9\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u4E14\u627E\u4E0D\u5230\u53EF\u4EE5\u9000\u56DE\u7684\u65E7\u7248\u672C");
        return;
      }
      try {
        await this.req({ url: `${API}/files/${id}/revisions/${head.id}`, method: "DELETE" });
        this.log("\u4E0A\u4F20\u5185\u5BB9\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u5220\u9664\u8FD9\u6B21\u4E0A\u4F20\u7684\u7248\u672C");
      } catch {
        const old = (await this.req({ url: `${API}/files/${id}/revisions/${prev.id}?alt=media`, method: "GET" })).arrayBuffer;
        await this.req({ url: `${UPLOAD}/files/${id}?uploadType=media&fields=id`, method: "PATCH", body: old, contentType: "application/octet-stream" });
        this.log("\u4E0A\u4F20\u5185\u5BB9\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u628A\u4E91\u7AEF\u5185\u5BB9\u6062\u590D\u6210\u4E0A\u4E00\u7248");
      }
    } catch (e) {
      this.log(`\u64A4\u9500\u635F\u574F\u7684\u4E0A\u4F20\u5931\u8D25\uFF1A${e instanceof Error ? e.message : e}`);
    }
  }
  async resumable(method, url, meta, data) {
    const init = await this.req({
      url,
      method,
      body: JSON.stringify(meta),
      contentType: "application/json; charset=UTF-8",
      headers: { "X-Upload-Content-Length": String(data.byteLength) }
    });
    const loc = header(init.headers, "location");
    if (!loc) throw new Error("Drive \u6CA1\u6709\u8FD4\u56DE\u7EED\u4F20\u5730\u5740");
    const r = await this.req({ url: loc, method: "PUT", body: data, contentType: "application/octet-stream" });
    return JSON.parse(r.text);
  }
  async download(entry) {
    const r = await this.req({ url: `${API}/files/${entry.id}?alt=media`, method: "GET" });
    return r.arrayBuffer;
  }
  async setTrashed(id, trashed) {
    const r = await this.req({
      url: `${API}/files/${id}?fields=${ENTRY_FIELDS}`,
      method: "PATCH",
      body: JSON.stringify({ trashed }),
      contentType: "application/json; charset=UTF-8"
    });
    if (trashed) this.trashedIds.add(id);
    else this.trashedIds.delete(id);
    return toEntry(JSON.parse(r.text)).md5;
  }
  async trashId(id) {
    await this.setTrashed(id, true);
  }
  async head(id) {
    const r = await this.req({ url: `${API}/files/${id}?fields=md5Checksum,size,trashed`, method: "GET" }, 0, false, true);
    if (r.status === 404) return null;
    const j = JSON.parse(r.text);
    return { md5: toEntry({ id, ...j }).md5, trashed: !!j.trashed };
  }
  trashFile(entry) {
    return this.setTrashed(entry.id, true);
  }
  async untrash(id) {
    await this.setTrashed(id, false);
  }
  async trashFolder(path) {
    const id = this.folderIds.get(path);
    if (!id || !path) return true;
    const q = `'${esc(id)}' in parents and trashed = false`;
    let pageToken;
    do {
      const params = new URLSearchParams({ q, fields: "nextPageToken,files(id)", pageSize: "100", spaces: "drive" });
      if (pageToken) params.set("pageToken", pageToken);
      const j = JSON.parse((await this.req({ url: `${API}/files?${params}`, method: "GET" })).text);
      if (j.files.some((c) => !this.trashedIds.has(c.id))) {
        this.log(`\u4E91\u7AEF\u6587\u4EF6\u5939 ${path} \u91CC\u8FD8\u6709\u4E1C\u897F\uFF0C\u8FD9\u6B21\u4E0D\u5220`);
        return false;
      }
      pageToken = j.nextPageToken;
    } while (pageToken);
    await this.trashId(id);
    for (const p of [...this.folderIds.keys()]) if (p === path || p.startsWith(path + "/")) this.folderIds.delete(p);
    return true;
  }
};

// src/local.ts
var import_obsidian = require("obsidian");
var isHidden = (p) => p.split("/").some((s) => s.startsWith("."));
var norm = (p) => p.replace(/^\/+/, "").replace(/^\.\//, "");
var JUNK = /* @__PURE__ */ new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);
var ObsidianLocalFS = class {
  constructor(app, isExcluded) {
    this.app = app;
    this.isExcluded = isExcluded;
  }
  get adapter() {
    return this.app.vault.adapter;
  }
  async listRoot() {
    const files = /* @__PURE__ */ new Set(), folders = /* @__PURE__ */ new Set();
    let ok = false;
    for (const root of ["/", ""]) {
      try {
        const r = await this.adapter.list(root);
        r.files.forEach((f) => files.add(norm(f)));
        r.folders.forEach((f) => folders.add(norm(f)));
        ok = true;
      } catch {
      }
    }
    if (!ok) throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u77E5\u8BC6\u5E93\u6839\u76EE\u5F55\uFF0C\u672C\u6B21\u4E0D\u540C\u6B65");
    for (const c of this.app.vault.getRoot().children) {
      if (c instanceof import_obsidian.TFile) files.add(c.path);
      else if (c instanceof import_obsidian.TFolder) folders.add(c.path);
    }
    files.delete("");
    folders.delete("");
    return { files, folders };
  }
  async listAll() {
    const files = /* @__PURE__ */ new Map();
    const folders = /* @__PURE__ */ new Set();
    const unreadable = /* @__PURE__ */ new Set();
    const visit = async (fileList, folderList) => {
      for (const f of fileList) {
        const p = norm(f);
        if (!p || this.isExcluded(p)) continue;
        const st = await this.adapter.stat(p);
        if (st?.type === "file") files.set(p, { mtime: st.mtime, size: st.size });
      }
      for (const d of folderList) {
        const p = norm(d);
        if (!p || this.isExcluded(p) || folders.has(p)) continue;
        folders.add(p);
        let r;
        try {
          r = await this.adapter.list(p);
        } catch {
          unreadable.add(p);
          continue;
        }
        await visit(r.files, r.folders);
      }
    };
    const root = await this.listRoot();
    await visit(root.files, root.folders);
    return { files, folders, unreadable };
  }
  async stat(path) {
    const st = await this.adapter.stat(path);
    return st && st.type === "file" ? { mtime: st.mtime, size: st.size } : null;
  }
  read(path) {
    return this.adapter.readBinary(path);
  }
  async ensureDir(dir) {
    if (!dir) return;
    const parts = dir.split("/");
    for (let i = 1; i <= parts.length; i++) {
      const p = parts.slice(0, i).join("/");
      if (await this.adapter.exists(p)) continue;
      if (isHidden(p)) await this.adapter.mkdir(p);
      else {
        try {
          await this.app.vault.createFolder(p);
        } catch (e) {
          if (!await this.adapter.exists(p)) throw e;
        }
      }
    }
  }
  async write(path, data) {
    await this.ensureDir(dirname(path));
    const f = this.app.vault.getAbstractFileByPath(path);
    if (isHidden(path)) await this.adapter.writeBinary(path, data);
    else if (f instanceof import_obsidian.TFile) await this.app.vault.modifyBinary(f, data);
    else if (f) throw new Error("\u540C\u540D\u4F4D\u7F6E\u5DF2\u7ECF\u6709\u4E00\u4E2A\u6587\u4EF6\u5939");
    else {
      try {
        await this.app.vault.createBinary(path, data);
      } catch {
        await this.adapter.writeBinary(path, data);
      }
    }
    const st = await this.adapter.stat(path);
    if (!st) throw new Error("\u5199\u5165\u540E\u627E\u4E0D\u5230\u6587\u4EF6");
    return { mtime: st.mtime, size: st.size };
  }
  mkdir(path) {
    return this.ensureDir(path);
  }
  async trashFile(path) {
    const f = this.app.vault.getAbstractFileByPath(path);
    if (f instanceof import_obsidian.TFile) await this.app.vault.trash(f, false);
    else await this.adapter.trashLocal(path);
  }
  async trashFolder(path) {
    if (!await this.adapter.exists(path)) return true;
    const r = await this.adapter.list(path);
    const leftovers = r.files.map(norm).filter((f2) => !JUNK.has(f2.slice(f2.lastIndexOf("/") + 1)));
    if (leftovers.length || r.folders.length) return false;
    const f = this.app.vault.getAbstractFileByPath(path);
    if (f instanceof import_obsidian.TFolder) await this.app.vault.trash(f, false);
    else await this.adapter.trashLocal(path);
    return true;
  }
};

// src/oauth.ts
var b64url = (bytes) => {
  let s = "";
  bytes.forEach((b) => s += String.fromCharCode(b));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
var escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
var page = (title, msg) => `<!doctype html><meta charset="utf-8"><title>${title}</title><div style="font-family:-apple-system,sans-serif;max-width:480px;margin:80px auto;text-align:center"><h2>${title}</h2><p>${msg}</p></div>`;
async function desktopLogin(clientId, clientSecret, http, openUrl) {
  const nodeHttp = require("http");
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
  const code = await new Promise((resolve, reject) => {
    let redirectUri = "";
    let done = false;
    const server = nodeHttp.createServer((req, res) => {
      const u = new URL(req.url ?? "/", "http://127.0.0.1");
      if (u.pathname !== "/") {
        res.writeHead(404);
        res.end();
        return;
      }
      if (u.searchParams.get("state") !== state) {
        res.writeHead(400);
        res.end();
        return;
      }
      const err = u.searchParams.get("error");
      const c = u.searchParams.get("code");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      if (err || !c) {
        res.end(page("\u6388\u6743\u5931\u8D25", `\u539F\u56E0\uFF1A${escapeHtml(err ?? "\u6CA1\u6709\u62FF\u5230\u6388\u6743\u7801")}\u3002\u56DE\u5230 Obsidian \u91CD\u8BD5\u3002`));
        finish(new Error(`Google \u6388\u6743\u5931\u8D25\uFF1A${err ?? "\u6CA1\u6709\u62FF\u5230\u6388\u6743\u7801"}`));
      } else {
        res.end(page("\u2705 \u6388\u6743\u6210\u529F", "\u53EF\u4EE5\u5173\u95ED\u8FD9\u4E2A\u9875\u9762\uFF0C\u56DE\u5230 Obsidian \u4E86\u3002"));
        finish(null, c);
      }
    });
    const timer = setTimeout(() => finish(new Error("5 \u5206\u949F\u5185\u6CA1\u6709\u5B8C\u6210\u6388\u6743\uFF0C\u5DF2\u53D6\u6D88")), 5 * 6e4);
    function finish(e, c) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      server.close();
      if (e) reject(e);
      else resolve({ code: c, redirectUri });
    }
    server.on("error", (e) => finish(e));
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") return finish(new Error("\u672C\u5730\u56DE\u8C03\u7AEF\u53E3\u542F\u52A8\u5931\u8D25"));
      redirectUri = `http://127.0.0.1:${addr.port}`;
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "code",
        scope: DRIVE_SCOPE,
        access_type: "offline",
        prompt: "consent",
        code_challenge: challenge,
        code_challenge_method: "S256",
        state
      });
      openUrl(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
    });
  });
  const body = new URLSearchParams({
    code: code.code,
    client_id: clientId,
    client_secret: clientSecret,
    code_verifier: verifier,
    redirect_uri: code.redirectUri,
    grant_type: "authorization_code"
  }).toString();
  const r = await http({ url: "https://oauth2.googleapis.com/token", method: "POST", body, contentType: "application/x-www-form-urlencoded" });
  if (r.status !== 200) throw new Error(`\u6362\u53D6\u4EE4\u724C\u5931\u8D25 HTTP ${r.status}: ${r.text.slice(0, 300)}`);
  const j = JSON.parse(r.text);
  if (!j.refresh_token) throw new Error("Google \u6CA1\u6709\u8FD4\u56DE refresh token\uFF0C\u8BF7\u5230 Google \u8D26\u53F7\u7684\u300C\u7B2C\u4E09\u65B9\u5E94\u7528\u300D\u91CC\u79FB\u9664\u8FD9\u4E2A\u5E94\u7528\u540E\u91CD\u8BD5");
  const granted = String(j.scope ?? "");
  if (!granted.includes(DRIVE_SCOPE)) throw new Error(`\u6388\u6743\u65F6\u6CA1\u6709\u52FE\u9009 Google Drive \u6743\u9650\uFF08\u5B9E\u9645\u6388\u4E88\uFF1A${granted || "\u65E0"}\uFF09\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u5E76\u52FE\u9009`);
  return j.refresh_token;
}

// src/main.ts
var DEFAULT_EXCLUDES = [".trash/", ".git/", "node_modules/", ".DS_Store", "Thumbs.db", "desktop.ini"].join("\n");
var SETUP_PREFIX = "PDS1:";
var obsidianHttp = async (r) => {
  const res = await (0, import_obsidian2.requestUrl)({ url: r.url, method: r.method, headers: r.headers, body: r.body, contentType: r.contentType, throw: false });
  return {
    status: res.status,
    headers: res.headers,
    get text() {
      return res.text;
    },
    get arrayBuffer() {
      return res.arrayBuffer;
    }
  };
};
var utf8ToB64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
var b64ToUtf8 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
var errMsg2 = (e) => e instanceof Error ? e.message : String(e);
var hhmm = (d = /* @__PURE__ */ new Date()) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
var PersonalDriveSync = class extends import_obsidian2.Plugin {
  constructor() {
    super(...arguments);
    this.syncing = false;
    this.statusEl = null;
    this.logLines = [];
    this.intervalId = null;
    this.tokens = null;
  }
  async onload() {
    const raw = await this.loadData() ?? {};
    const defaults = {
      clientId: "",
      clientSecret: "",
      refreshToken: "",
      vaultKey: this.app.vault.getName(),
      deviceName: import_obsidian2.Platform.isIosApp ? "iPhone" : import_obsidian2.Platform.isAndroidApp ? "Android" : import_obsidian2.Platform.isMacOS ? "Mac" : "\u7535\u8111",
      autoSyncMinutes: 5,
      syncOnStartup: true,
      excludes: DEFAULT_EXCLUDES,
      maxFileSizeMB: import_obsidian2.Platform.isMobile ? 50 : 0
    };
    this.data = { settings: { ...defaults, ...raw.settings ?? {} }, state: raw.state ?? emptyState() };
    this.addRibbonIcon("refresh-cw", "Drive \u540C\u6B65\uFF1A\u7ACB\u5373\u540C\u6B65", () => this.sync(true));
    this.addCommand({ id: "sync-now", name: "\u7ACB\u5373\u540C\u6B65", callback: () => this.sync(true) });
    this.addCommand({ id: "show-log", name: "\u67E5\u770B\u540C\u6B65\u65E5\u5FD7", callback: () => new LogModal(this.app, this.logLines).open() });
    this.addSettingTab(new SyncSettingTab(this.app, this));
    if (!import_obsidian2.Platform.isMobile) {
      this.statusEl = this.addStatusBarItem();
      this.setStatus(this.configured() ? "\u2601\uFE0F \u5F85\u540C\u6B65" : "\u2601\uFE0F \u672A\u767B\u5F55");
    }
    this.app.workspace.onLayoutReady(() => {
      if (this.data.settings.syncOnStartup && this.configured()) window.setTimeout(() => this.sync(false), 3e3);
    });
    this.resetInterval();
  }
  configured() {
    const s = this.data.settings;
    return !!(s.clientId && s.clientSecret && s.refreshToken && s.vaultKey);
  }
  resetInterval() {
    if (this.intervalId !== null) window.clearInterval(this.intervalId);
    this.intervalId = null;
    const m = this.data.settings.autoSyncMinutes;
    if (m > 0) {
      this.intervalId = window.setInterval(() => this.sync(false), m * 6e4);
      this.registerInterval(this.intervalId);
    }
  }
  async saveAll(credentialsChanged = false) {
    if (credentialsChanged) this.tokens = null;
    await this.saveData(this.data);
  }
  log(msg) {
    const line = `${(/* @__PURE__ */ new Date()).toLocaleString()}  ${msg}`;
    this.logLines.push(line);
    if (this.logLines.length > 500) this.logLines.splice(0, this.logLines.length - 500);
    console.log(`[personal-drive-sync] ${msg}`);
  }
  setStatus(s) {
    this.statusEl?.setText(s);
  }
  getTokens() {
    const s = this.data.settings;
    if (!this.tokens) this.tokens = new TokenManager(obsidianHttp, { clientId: s.clientId, clientSecret: s.clientSecret, refreshToken: s.refreshToken });
    return this.tokens;
  }
  async sync(manual) {
    if (this.syncing) {
      if (manual) new import_obsidian2.Notice("\u6B63\u5728\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u7B49");
      return;
    }
    if (!this.configured()) {
      if (manual) new import_obsidian2.Notice("\u8BF7\u5148\u5728\u300CPersonal Drive Sync\u300D\u8BBE\u7F6E\u91CC\u5B8C\u6210 Google \u6388\u6743");
      return;
    }
    this.syncing = true;
    this.setStatus("\u2601\uFE0F \u540C\u6B65\u4E2D\u2026");
    if (manual) new import_obsidian2.Notice("\u5F00\u59CB\u540C\u6B65\u2026", 2e3);
    this.log(`\u2014\u2014 \u5F00\u59CB\u540C\u6B65\uFF08${manual ? "\u624B\u52A8" : "\u81EA\u52A8"}\uFF09`);
    const s = this.data.settings;
    try {
      const isExcluded = makeExcluder([`${this.app.vault.configDir}/`, ".trash/", ...s.excludes.split("\n")]);
      const remote = new DriveRemote(obsidianHttp, this.getTokens(), s.vaultKey, (m) => this.log(m));
      const local = new ObsidianLocalFS(this.app, isExcluded);
      const { state, result } = await runSync(local, remote, this.data.state, {
        deviceName: s.deviceName,
        isExcluded,
        log: (m) => this.log(m),
        confirmMassDeletion: (n, total, sample) => new ConfirmModal(this.app, n, total, sample).ask(),
        persist: async (st) => {
          this.data.state = st;
          await this.saveData(this.data);
        },
        concurrency: import_obsidian2.Platform.isMobile ? 2 : 4,
        maxFileSize: s.maxFileSizeMB > 0 ? s.maxFileSizeMB * 1024 * 1024 : Infinity
      });
      this.data.state = state;
      await this.saveAll();
      this.report(result, manual);
    } catch (e) {
      const m = errMsg2(e);
      this.log(`\u540C\u6B65\u5931\u8D25\uFF1A${m}`);
      this.setStatus("\u2601\uFE0F \u540C\u6B65\u5931\u8D25");
      new import_obsidian2.Notice(`Drive \u540C\u6B65\u5931\u8D25\uFF1A${m}${e instanceof AuthError ? "" : "\n\uFF08\u547D\u4EE4\u9762\u677F \u2192\u300C\u67E5\u770B\u540C\u6B65\u65E5\u5FD7\u300D\u770B\u8BE6\u60C5\uFF09"}`, 1e4);
    } finally {
      this.syncing = false;
    }
  }
  report(r, manual) {
    if (r.aborted) {
      this.setStatus("\u2601\uFE0F \u5DF2\u53D6\u6D88");
      new import_obsidian2.Notice(r.aborted, 1e4);
      return;
    }
    const parts = [];
    if (r.uploaded) parts.push(`\u4E0A\u4F20 ${r.uploaded}`);
    if (r.downloaded) parts.push(`\u4E0B\u8F7D ${r.downloaded}`);
    if (r.deletedLocal + r.deletedRemote) parts.push(`\u5220\u9664 ${r.deletedLocal + r.deletedRemote}`);
    if (r.conflicts.length) parts.push(`\u51B2\u7A81 ${r.conflicts.length}`);
    if (r.errors.length) parts.push(`\u5931\u8D25 ${r.errors.length}`);
    const summary = parts.length ? parts.join("\uFF0C") : "\u6CA1\u6709\u53D8\u5316";
    this.log(`\u2014\u2014 \u540C\u6B65\u5B8C\u6210\uFF1A${summary}`);
    r.errors.forEach((e) => this.log(`\u9519\u8BEF\uFF1A${e}`));
    this.setStatus(r.errors.length ? `\u2601\uFE0F ${hhmm()} \u90E8\u5206\u5931\u8D25` : `\u2601\uFE0F \u5DF2\u540C\u6B65 ${hhmm()}`);
    if (r.tooLarge.length && manual) {
      new import_obsidian2.Notice(`\u6709 ${r.tooLarge.length} \u4E2A\u6587\u4EF6\u8D85\u8FC7\u5927\u5C0F\u4E0A\u9650\uFF0C\u6CA1\u6709\u540C\u6B65\uFF1A
${r.tooLarge.slice(0, 5).join("\n")}`, 1e4);
    }
    if (r.conflicts.length) {
      new import_obsidian2.Notice(`\u26A0\uFE0F \u6709 ${r.conflicts.length} \u7BC7\u7B14\u8BB0\u4E24\u8FB9\u90FD\u6539\u4E86\uFF0C\u53E6\u4E00\u7248\u5DF2\u53E6\u5B58\u4E3A\uFF1A
${r.conflicts.join("\n")}`, 15e3);
    } else if (r.errors.length) {
      new import_obsidian2.Notice(`\u540C\u6B65\u5B8C\u6210\uFF0C\u4F46\u6709 ${r.errors.length} \u4E2A\u6587\u4EF6\u5931\u8D25\uFF08\u547D\u4EE4\u9762\u677F \u2192\u300C\u67E5\u770B\u540C\u6B65\u65E5\u5FD7\u300D\uFF09`, 1e4);
    } else if (manual) {
      new import_obsidian2.Notice(`\u2705 \u540C\u6B65\u5B8C\u6210\uFF1A${summary}`);
    }
  }
  setupCode() {
    const s = this.data.settings;
    return SETUP_PREFIX + utf8ToB64(JSON.stringify({ c: s.clientId, s: s.clientSecret, r: s.refreshToken, v: s.vaultKey }));
  }
  async importSetupCode(code) {
    const raw = String(code ?? "").replace(/[\s\u200B-\u200D\uFEFF\u00A0]+/g, "");
    const m = raw.match(/PDS1[:：]([A-Za-z0-9+/=_-]+)/i);
    if (!m) {
      const preview = raw.length ? raw.slice(0, 12) : "(\u7A7A)";
      throw new Error(`\u8FD9\u4E0D\u662F\u672C\u63D2\u4EF6\u7684\u8BBE\u7F6E\u7801\uFF08\u6536\u5230\u957F\u5EA6 ${raw.length}\uFF0C\u5F00\u5934 ${preview}\uFF09`);
    }
    let b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const j = JSON.parse(b64ToUtf8(b64));
    if (!j.c || !j.s || !j.r || !j.v) throw new Error("\u8BBE\u7F6E\u7801\u4E0D\u5B8C\u6574");
    const s = this.data.settings;
    const vaultChanged = s.vaultKey !== j.v;
    Object.assign(s, { clientId: j.c, clientSecret: j.s, refreshToken: j.r, vaultKey: j.v });
    if (vaultChanged) this.data.state = emptyState();
    await this.saveAll(true);
  }
};
var SyncSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl: el } = this;
    const p = this.plugin;
    const s = p.data.settings;
    el.empty();
    el.createEl("h3", { text: "Google \u6388\u6743" });
    el.createEl("p", { text: p.configured() ? "\u72B6\u6001\uFF1A\u2705 \u5DF2\u6388\u6743" : "\u72B6\u6001\uFF1A\u672A\u6388\u6743", cls: "setting-item-description" });
    if (import_obsidian2.Platform.isDesktopApp) {
      new import_obsidian2.Setting(el).setName("Client ID").setDesc("Google Cloud \u91CC\u5EFA\u7684\u300C\u684C\u9762\u5E94\u7528\u300DOAuth \u5BA2\u6237\u7AEF ID").addText((t) => t.setValue(s.clientId).onChange(async (v) => {
        s.clientId = v.trim();
        await p.saveAll(true);
      }));
      new import_obsidian2.Setting(el).setName("Client Secret").addText((t) => {
        t.inputEl.type = "password";
        t.setValue(s.clientSecret).onChange(async (v) => {
          s.clientSecret = v.trim();
          await p.saveAll(true);
        });
      });
      new import_obsidian2.Setting(el).setName("\u767B\u5F55 Google").setDesc("\u4F1A\u6253\u5F00\u6D4F\u89C8\u5668\uFF0C\u767B\u5F55\u540E\u52FE\u9009 Google Drive \u6743\u9650\uFF0C\u7136\u540E\u56DE\u5230\u8FD9\u91CC").addButton((b) => b.setButtonText(p.configured() ? "\u91CD\u65B0\u767B\u5F55" : "\u767B\u5F55").setCta().onClick(async () => {
        if (!s.clientId || !s.clientSecret) {
          new import_obsidian2.Notice("\u5148\u586B Client ID \u548C Client Secret");
          return;
        }
        try {
          new import_obsidian2.Notice("\u5DF2\u5728\u6D4F\u89C8\u5668\u6253\u5F00 Google \u767B\u5F55\u9875\u2026");
          s.refreshToken = await desktopLogin(s.clientId, s.clientSecret, obsidianHttp, (u) => window.open(u));
          await p.saveAll(true);
          new import_obsidian2.Notice("\u2705 Google \u6388\u6743\u6210\u529F");
          this.display();
        } catch (e) {
          new import_obsidian2.Notice(`\u767B\u5F55\u5931\u8D25\uFF1A${errMsg2(e)}`, 1e4);
        }
      }));
      new import_obsidian2.Setting(el).setName("\u590D\u5236\u8BBE\u7F6E\u7801\uFF08\u7ED9\u624B\u673A\u7528\uFF09").setDesc("\u5305\u542B\u6388\u6743\u4FE1\u606F\uFF0C\u76F8\u5F53\u4E8E\u8FD9\u4E2A\u77E5\u8BC6\u5E93\u5728 Google Drive \u4E0A\u7684\u94A5\u5319\u3002\u53EA\u5728\u81EA\u5DF1\u7684\u8BBE\u5907\u95F4\u4F20\uFF0C\u522B\u53D1\u7ED9\u522B\u4EBA\u3002").addButton((b) => b.setButtonText("\u590D\u5236").onClick(async () => {
        if (!p.configured()) {
          new import_obsidian2.Notice("\u8BF7\u5148\u767B\u5F55");
          return;
        }
        await navigator.clipboard.writeText(p.setupCode());
        new import_obsidian2.Notice("\u8BBE\u7F6E\u7801\u5DF2\u590D\u5236\u3002iPhone \u4E0A\u53EF\u4EE5\u76F4\u63A5\u7C98\u8D34\uFF08\u540C\u4E00 Apple ID \u7684\u901A\u7528\u526A\u8D34\u677F\uFF09");
      }));
    }
    let codeInput = null;
    new import_obsidian2.Setting(el).setName("\u5BFC\u5165\u8BBE\u7F6E\u7801").setDesc("\u5728\u624B\u673A\u4E0A\u7C98\u8D34\u7535\u8111\u7AEF\u590D\u5236\u7684\u8BBE\u7F6E\u7801\uFF0C\u6216\u76F4\u63A5\u70B9\u300C\u4ECE\u526A\u8D34\u677F\u5BFC\u5165\u300D").addTextArea((t) => {
      codeInput = t;
      t.setPlaceholder("PDS1:\u2026");
      t.inputEl.rows = 3;
    }).addButton((b) => b.setButtonText("\u4ECE\u526A\u8D34\u677F\u5BFC\u5165").onClick(async () => {
      try {
        const clip = await navigator.clipboard.readText();
        if (codeInput) codeInput.setValue(clip);
        await p.importSetupCode(clip);
        new import_obsidian2.Notice("\u2705 \u8BBE\u7F6E\u7801\u5BFC\u5165\u6210\u529F\uFF0C\u53EF\u4EE5\u5F00\u59CB\u540C\u6B65\u4E86");
        this.display();
      } catch (e) {
        new import_obsidian2.Notice(`\u5BFC\u5165\u5931\u8D25\uFF1A${errMsg2(e)}`, 1e4);
      }
    })).addButton((b) => b.setButtonText("\u5BFC\u5165").setCta().onClick(async () => {
      try {
        const val = codeInput ? codeInput.getValue() : "";
        await p.importSetupCode(val);
        new import_obsidian2.Notice("\u2705 \u8BBE\u7F6E\u7801\u5BFC\u5165\u6210\u529F\uFF0C\u53EF\u4EE5\u5F00\u59CB\u540C\u6B65\u4E86");
        this.display();
      } catch (e) {
        new import_obsidian2.Notice(`\u5BFC\u5165\u5931\u8D25\uFF1A${errMsg2(e)}`, 1e4);
      }
    }));
    el.createEl("h3", { text: "\u540C\u6B65" });
    new import_obsidian2.Setting(el).setName("\u7ACB\u5373\u540C\u6B65").addButton((b) => b.setButtonText("\u540C\u6B65").setCta().onClick(() => p.sync(true))).addButton((b) => b.setButtonText("\u67E5\u770B\u65E5\u5FD7").onClick(() => new LogModal(this.app, p.logLines).open()));
    new import_obsidian2.Setting(el).setName("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09").setDesc("0 \u8868\u793A\u5173\u95ED\u5B9A\u65F6\u540C\u6B65").addText((t) => t.setValue(String(s.autoSyncMinutes)).onChange(async (v) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) return;
      s.autoSyncMinutes = n;
      await p.saveAll();
      p.resetInterval();
    }));
    new import_obsidian2.Setting(el).setName("\u6253\u5F00 Obsidian \u65F6\u540C\u6B65").addToggle((t) => t.setValue(s.syncOnStartup).onChange(async (v) => {
      s.syncOnStartup = v;
      await p.saveAll();
    }));
    new import_obsidian2.Setting(el).setName("\u8BBE\u5907\u540D").setDesc("\u51B2\u7A81\u526F\u672C\u7684\u6587\u4EF6\u540D\u91CC\u4F1A\u5E26\u4E0A\u5B83\uFF0C\u65B9\u4FBF\u5206\u8FA8\u662F\u54EA\u53F0\u8BBE\u5907\u7684\u7248\u672C").addText((t) => t.setValue(s.deviceName).onChange(async (v) => {
      s.deviceName = v.trim() || "\u8BBE\u5907";
      await p.saveAll();
    }));
    new import_obsidian2.Setting(el).setName("\u5355\u4E2A\u6587\u4EF6\u5927\u5C0F\u4E0A\u9650\uFF08MB\uFF09").setDesc("\u8D85\u8FC7\u7684\u6587\u4EF6\u4E24\u8FB9\u90FD\u4E0D\u52A8\uFF0C\u907F\u514D\u624B\u673A\u5185\u5B58\u4E0D\u591F\u30020 \u8868\u793A\u4E0D\u9650\u5236").addText((t) => t.setValue(String(s.maxFileSizeMB)).onChange(async (v) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) return;
      s.maxFileSizeMB = n;
      await p.saveAll();
    }));
    new import_obsidian2.Setting(el).setName("\u4E0D\u540C\u6B65\u7684\u6587\u4EF6").setDesc(`\u4E00\u884C\u4E00\u4E2A\u3002\u4EE5 / \u7ED3\u5C3E\u8868\u793A\u6587\u4EF6\u5939\u3002${this.app.vault.configDir}/ \u8BBE\u7F6E\u6587\u4EF6\u5939\u548C .trash/ \u56DE\u6536\u7AD9\u59CB\u7EC8\u4E0D\u540C\u6B65\u3002`).addTextArea((t) => {
      t.inputEl.rows = 6;
      t.setValue(s.excludes).onChange(async (v) => {
        s.excludes = v;
        await p.saveAll();
      });
    });
    el.createEl("h3", { text: "\u9AD8\u7EA7" });
    new import_obsidian2.Setting(el).setName("\u4E91\u7AEF\u77E5\u8BC6\u5E93\u540D").setDesc("Google Drive \u4E0A\u6839\u6587\u4EF6\u5939\u7684\u6807\u8BC6\u3002\u6240\u6709\u8BBE\u5907\u5FC5\u987B\u4E00\u81F4\uFF1B\u9996\u6B21\u540C\u6B65\u540E\u4E0D\u8981\u6539\u3002").addText((t) => t.setValue(s.vaultKey).onChange(async (v) => {
      const nv = v.trim();
      if (!nv || nv === s.vaultKey) return;
      s.vaultKey = nv;
      p.data.state = emptyState();
      await p.saveAll();
    }));
    new import_obsidian2.Setting(el).setName("\u91CD\u7F6E\u540C\u6B65\u8BB0\u5F55").setDesc("\u5FD8\u6389\u4E0A\u6B21\u540C\u6B65\u7684\u72B6\u6001\uFF0C\u4E0B\u6B21\u540C\u6B65\u53EA\u5408\u5E76\u4E24\u8FB9\uFF08\u4E0D\u4F1A\u5220\u9664\u4EFB\u4F55\u4E1C\u897F\uFF0C\u6709\u5DEE\u5F02\u7684\u6587\u4EF6\u4F1A\u751F\u6210\u51B2\u7A81\u526F\u672C\uFF09\u3002\u4E00\u822C\u7528\u4E0D\u5230\u3002").addButton((b) => b.setButtonText("\u91CD\u7F6E").setWarning().onClick(async () => {
      p.data.state = emptyState();
      await p.saveAll();
      new import_obsidian2.Notice("\u5DF2\u91CD\u7F6E\u540C\u6B65\u8BB0\u5F55");
    }));
  }
};
var LogModal = class extends import_obsidian2.Modal {
  constructor(app, lines) {
    super(app);
    this.lines = lines;
  }
  onOpen() {
    this.titleEl.setText("\u540C\u6B65\u65E5\u5FD7");
    const pre = this.contentEl.createEl("pre", { text: this.lines.slice(-200).join("\n") || "\uFF08\u8FD8\u6CA1\u6709\u65E5\u5FD7\uFF09" });
    pre.style.whiteSpace = "pre-wrap";
    pre.style.fontSize = "12px";
    pre.style.maxHeight = "60vh";
    pre.style.overflow = "auto";
  }
  onClose() {
    this.contentEl.empty();
  }
};
var ConfirmModal = class extends import_obsidian2.Modal {
  constructor(app, n, total, sample) {
    super(app);
    this.n = n;
    this.total = total;
    this.sample = sample;
    this.resolve = () => {
    };
    this.answered = false;
  }
  ask() {
    return new Promise((res) => {
      this.resolve = res;
      this.open();
    });
  }
  onOpen() {
    this.titleEl.setText("\u26A0\uFE0F \u8FD9\u6B21\u540C\u6B65\u8981\u5220\u9664\u5F88\u591A\u6587\u4EF6");
    const c = this.contentEl;
    c.createEl("p", { text: `\u8FD9\u6B21\u540C\u6B65\u4F1A\u5220\u9664 ${this.n} \u4E2A\u6587\u4EF6\uFF08\u4E0A\u6B21\u540C\u6B65\u65F6\u5171 ${this.total} \u4E2A\uFF09\u3002\u5982\u679C\u4E0D\u662F\u4F60\u6709\u610F\u5220\u7684\uFF0C\u8BF7\u70B9\u300C\u53D6\u6D88\u300D\uFF0C\u7136\u540E\u67E5\u770B\u65E5\u5FD7\u3002` });
    const ul = c.createEl("ul");
    this.sample.forEach((p) => ul.createEl("li", { text: p }));
    if (this.n > this.sample.length) c.createEl("p", { text: `\u2026\u2026\u8FD8\u6709 ${this.n - this.sample.length} \u4E2A` });
    new import_obsidian2.Setting(c).addButton((b) => b.setButtonText("\u53D6\u6D88\uFF0C\u4E0D\u8981\u5220").setCta().onClick(() => this.answer(false))).addButton((b) => b.setButtonText("\u786E\u8BA4\u5220\u9664").setWarning().onClick(() => this.answer(true)));
  }
  answer(v) {
    this.answered = true;
    this.resolve(v);
    this.close();
  }
  onClose() {
    if (!this.answered) this.resolve(false);
    this.contentEl.empty();
  }
};
