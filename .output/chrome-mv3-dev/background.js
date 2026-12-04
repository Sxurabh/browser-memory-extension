var background = (function() {
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	// node_modules/wxt/dist/utils/define-background.mjs
	function defineBackground(arg) {
		if (arg == null || typeof arg === "function") return { main: arg };
		return arg;
	}
	// node_modules/wxt/dist/browser.mjs
	/**
	* Contains the `browser` export which you should use to access the extension
	* APIs in your project:
	*
	* ```ts
	* import { browser } from 'wxt/browser';
	*
	* browser.runtime.onInstalled.addListener(() => {
	*   // ...
	* });
	* ```
	*
	* @module wxt/browser
	*/
	var browser = globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome;
	// node_modules/dexie/import-wrapper.mjs
	var import_dexie = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
		var define;
		(function(global, factory) {
			typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.Dexie = factory());
		})(this$1, (function() {
			"use strict";
			var extendStatics = function(d, b) {
				extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
					d.__proto__ = b;
				} || function(d, b) {
					for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
				};
				return extendStatics(d, b);
			};
			function __extends(d, b) {
				if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
				extendStatics(d, b);
				function __() {
					this.constructor = d;
				}
				d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
			}
			var __assign = function() {
				__assign = Object.assign || function __assign(t) {
					for (var s, i = 1, n = arguments.length; i < n; i++) {
						s = arguments[i];
						for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
					}
					return t;
				};
				return __assign.apply(this, arguments);
			};
			function __spreadArray(to, from, pack) {
				if (pack || arguments.length === 2) {
					for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
						if (!ar) ar = Array.prototype.slice.call(from, 0, i);
						ar[i] = from[i];
					}
				}
				return to.concat(ar || Array.prototype.slice.call(from));
			}
			var _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
			var keys = Object.keys;
			var isArray = Array.isArray;
			if (typeof Promise !== "undefined" && !_global.Promise) _global.Promise = Promise;
			function extend(obj, extension) {
				if (typeof extension !== "object") return obj;
				keys(extension).forEach(function(key) {
					obj[key] = extension[key];
				});
				return obj;
			}
			var getProto = Object.getPrototypeOf;
			var _hasOwn = {}.hasOwnProperty;
			function hasOwn(obj, prop) {
				return _hasOwn.call(obj, prop);
			}
			function props(proto, extension) {
				if (typeof extension === "function") extension = extension(getProto(proto));
				(typeof Reflect === "undefined" ? keys : Reflect.ownKeys)(extension).forEach(function(key) {
					setProp(proto, key, extension[key]);
				});
			}
			var defineProperty = Object.defineProperty;
			function setProp(obj, prop, functionOrGetSet, options) {
				defineProperty(obj, prop, extend(functionOrGetSet && hasOwn(functionOrGetSet, "get") && typeof functionOrGetSet.get === "function" ? {
					get: functionOrGetSet.get,
					set: functionOrGetSet.set,
					configurable: true
				} : {
					value: functionOrGetSet,
					configurable: true,
					writable: true
				}, options));
			}
			function derive(Child) {
				return { from: function(Parent) {
					Child.prototype = Object.create(Parent.prototype);
					setProp(Child.prototype, "constructor", Child);
					return { extend: props.bind(null, Child.prototype) };
				} };
			}
			var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
			function getPropertyDescriptor(obj, prop) {
				var pd = getOwnPropertyDescriptor(obj, prop);
				var proto;
				return pd || (proto = getProto(obj)) && getPropertyDescriptor(proto, prop);
			}
			var _slice = [].slice;
			function slice(args, start, end) {
				return _slice.call(args, start, end);
			}
			function override(origFunc, overridedFactory) {
				return overridedFactory(origFunc);
			}
			function assert(b) {
				if (!b) throw new Error("Assertion Failed");
			}
			function asap$1(fn) {
				if (_global.setImmediate) setImmediate(fn);
				else setTimeout(fn, 0);
			}
			function arrayToObject(array, extractor) {
				return array.reduce(function(result, item, i) {
					var nameAndValue = extractor(item, i);
					if (nameAndValue) result[nameAndValue[0]] = nameAndValue[1];
					return result;
				}, {});
			}
			function getByKeyPath(obj, keyPath) {
				if (typeof keyPath === "string" && hasOwn(obj, keyPath)) return obj[keyPath];
				if (!keyPath) return obj;
				if (typeof keyPath !== "string") {
					var rv = [];
					for (var i = 0, l = keyPath.length; i < l; ++i) {
						var val = getByKeyPath(obj, keyPath[i]);
						rv.push(val);
					}
					return rv;
				}
				var period = keyPath.indexOf(".");
				if (period !== -1) {
					var innerObj = obj[keyPath.substr(0, period)];
					return innerObj == null ? void 0 : getByKeyPath(innerObj, keyPath.substr(period + 1));
				}
			}
			function setByKeyPath(obj, keyPath, value) {
				if (!obj || keyPath === void 0) return;
				if ("isFrozen" in Object && Object.isFrozen(obj)) return;
				if (typeof keyPath !== "string" && "length" in keyPath) {
					assert(typeof value !== "string" && "length" in value);
					for (var i = 0, l = keyPath.length; i < l; ++i) setByKeyPath(obj, keyPath[i], value[i]);
				} else {
					var period = keyPath.indexOf(".");
					if (period !== -1) {
						var currentKeyPath = keyPath.substr(0, period);
						var remainingKeyPath = keyPath.substr(period + 1);
						if (remainingKeyPath === "") if (value === void 0) {
							if (isArray(obj) && !isNaN(parseInt(currentKeyPath))) obj.splice(currentKeyPath, 1);
							else delete obj[currentKeyPath];
						} else obj[currentKeyPath] = value;
						else {
							var innerObj = obj[currentKeyPath];
							if (!innerObj || !hasOwn(obj, currentKeyPath)) {
								if (value === void 0) return;
								innerObj = obj[currentKeyPath] = {};
							}
							setByKeyPath(innerObj, remainingKeyPath, value);
						}
					} else if (value === void 0) {
						if (isArray(obj) && !isNaN(parseInt(keyPath))) obj.splice(keyPath, 1);
						else delete obj[keyPath];
					} else obj[keyPath] = value;
				}
			}
			function delByKeyPath(obj, keyPath) {
				if (typeof keyPath === "string") setByKeyPath(obj, keyPath, void 0);
				else if ("length" in keyPath) [].map.call(keyPath, function(kp) {
					setByKeyPath(obj, kp, void 0);
				});
			}
			function shallowClone(obj) {
				var rv = {};
				for (var m in obj) if (hasOwn(obj, m)) rv[m] = obj[m];
				return rv;
			}
			var concat = [].concat;
			function flatten(a) {
				return concat.apply([], a);
			}
			var intrinsicTypeNames = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(flatten([
				8,
				16,
				32,
				64
			].map(function(num) {
				return [
					"Int",
					"Uint",
					"Float"
				].map(function(t) {
					return t + num + "Array";
				});
			}))).filter(function(t) {
				return _global[t];
			});
			var intrinsicTypes = new Set(intrinsicTypeNames.map(function(t) {
				return _global[t];
			}));
			function cloneSimpleObjectTree(o) {
				var rv = {};
				for (var k in o) if (hasOwn(o, k)) {
					var v = o[k];
					rv[k] = !v || typeof v !== "object" || intrinsicTypes.has(v.constructor) ? v : cloneSimpleObjectTree(v);
				}
				return rv;
			}
			var circularRefs = null;
			function deepClone(any) {
				circularRefs = /* @__PURE__ */ new WeakMap();
				var rv = innerDeepClone(any);
				circularRefs = null;
				return rv;
			}
			function innerDeepClone(x) {
				if (!x || typeof x !== "object") return x;
				var rv = circularRefs.get(x);
				if (rv) return rv;
				if (isArray(x)) {
					rv = [];
					circularRefs.set(x, rv);
					for (var i = 0, l = x.length; i < l; ++i) rv.push(innerDeepClone(x[i]));
				} else if (intrinsicTypes.has(x.constructor)) rv = x;
				else {
					var proto = getProto(x);
					rv = proto === Object.prototype ? {} : Object.create(proto);
					circularRefs.set(x, rv);
					for (var prop in x) if (hasOwn(x, prop)) rv[prop] = innerDeepClone(x[prop]);
				}
				return rv;
			}
			var toString = {}.toString;
			function toStringTag(o) {
				return toString.call(o).slice(8, -1);
			}
			var iteratorSymbol = typeof Symbol !== "undefined" ? Symbol.iterator : "@@iterator";
			var getIteratorOf = typeof iteratorSymbol === "symbol" ? function(x) {
				var i;
				return x != null && (i = x[iteratorSymbol]) && i.apply(x);
			} : function() {
				return null;
			};
			function delArrayItem(a, x) {
				var i = a.indexOf(x);
				if (i >= 0) a.splice(i, 1);
				return i >= 0;
			}
			var NO_CHAR_ARRAY = {};
			function getArrayOf(arrayLike) {
				var i, a, x, it;
				if (arguments.length === 1) {
					if (isArray(arrayLike)) return arrayLike.slice();
					if (this === NO_CHAR_ARRAY && typeof arrayLike === "string") return [arrayLike];
					if (it = getIteratorOf(arrayLike)) {
						a = [];
						while (x = it.next(), !x.done) a.push(x.value);
						return a;
					}
					if (arrayLike == null) return [arrayLike];
					i = arrayLike.length;
					if (typeof i === "number") {
						a = new Array(i);
						while (i--) a[i] = arrayLike[i];
						return a;
					}
					return [arrayLike];
				}
				i = arguments.length;
				a = new Array(i);
				while (i--) a[i] = arguments[i];
				return a;
			}
			var isAsyncFunction = typeof Symbol !== "undefined" ? function(fn) {
				return fn[Symbol.toStringTag] === "AsyncFunction";
			} : function() {
				return false;
			};
			var dexieErrorNames = [
				"Modify",
				"Bulk",
				"OpenFailed",
				"VersionChange",
				"Schema",
				"Upgrade",
				"InvalidTable",
				"MissingAPI",
				"NoSuchDatabase",
				"InvalidArgument",
				"SubTransaction",
				"Unsupported",
				"Internal",
				"DatabaseClosed",
				"PrematureCommit",
				"ForeignAwait"
			];
			var idbDomErrorNames = [
				"Unknown",
				"Constraint",
				"Data",
				"TransactionInactive",
				"ReadOnly",
				"Version",
				"NotFound",
				"InvalidState",
				"InvalidAccess",
				"Abort",
				"Timeout",
				"QuotaExceeded",
				"Syntax",
				"DataClone"
			];
			var errorList = dexieErrorNames.concat(idbDomErrorNames);
			var defaultTexts = {
				VersionChanged: "Database version changed by other database connection",
				DatabaseClosed: "Database has been closed",
				Abort: "Transaction aborted",
				TransactionInactive: "Transaction has already completed or failed",
				MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
			};
			function DexieError(name, msg) {
				this.name = name;
				this.message = msg;
			}
			derive(DexieError).from(Error).extend({ toString: function() {
				return this.name + ": " + this.message;
			} });
			function getMultiErrorMessage(msg, failures) {
				return msg + ". Errors: " + Object.keys(failures).map(function(key) {
					return failures[key].toString();
				}).filter(function(v, i, s) {
					return s.indexOf(v) === i;
				}).join("\n");
			}
			function ModifyError(msg, failures, successCount, failedKeys) {
				this.failures = failures;
				this.failedKeys = failedKeys;
				this.successCount = successCount;
				this.message = getMultiErrorMessage(msg, failures);
			}
			derive(ModifyError).from(DexieError);
			function BulkError(msg, failures) {
				this.name = "BulkError";
				this.failures = Object.keys(failures).map(function(pos) {
					return failures[pos];
				});
				this.failuresByPos = failures;
				this.message = getMultiErrorMessage(msg, this.failures);
			}
			derive(BulkError).from(DexieError);
			var errnames = errorList.reduce(function(obj, name) {
				return obj[name] = name + "Error", obj;
			}, {});
			var BaseException = DexieError;
			var exceptions = errorList.reduce(function(obj, name) {
				var fullName = name + "Error";
				function DexieError(msgOrInner, inner) {
					this.name = fullName;
					if (!msgOrInner) {
						this.message = defaultTexts[name] || fullName;
						this.inner = null;
					} else if (typeof msgOrInner === "string") {
						this.message = "".concat(msgOrInner).concat(!inner ? "" : "\n " + inner);
						this.inner = inner || null;
					} else if (typeof msgOrInner === "object") {
						this.message = "".concat(msgOrInner.name, " ").concat(msgOrInner.message);
						this.inner = msgOrInner;
					}
				}
				derive(DexieError).from(BaseException);
				obj[name] = DexieError;
				return obj;
			}, {});
			exceptions.Syntax = SyntaxError;
			exceptions.Type = TypeError;
			exceptions.Range = RangeError;
			var exceptionMap = idbDomErrorNames.reduce(function(obj, name) {
				obj[name + "Error"] = exceptions[name];
				return obj;
			}, {});
			function mapError(domError, message) {
				if (!domError || domError instanceof DexieError || domError instanceof TypeError || domError instanceof SyntaxError || !domError.name || !exceptionMap[domError.name]) return domError;
				var rv = new exceptionMap[domError.name](message || domError.message, domError);
				if ("stack" in domError) setProp(rv, "stack", { get: function() {
					return this.inner.stack;
				} });
				return rv;
			}
			var fullNameExceptions = errorList.reduce(function(obj, name) {
				if ([
					"Syntax",
					"Type",
					"Range"
				].indexOf(name) === -1) obj[name + "Error"] = exceptions[name];
				return obj;
			}, {});
			fullNameExceptions.ModifyError = ModifyError;
			fullNameExceptions.DexieError = DexieError;
			fullNameExceptions.BulkError = BulkError;
			function nop() {}
			function mirror(val) {
				return val;
			}
			function pureFunctionChain(f1, f2) {
				if (f1 == null || f1 === mirror) return f2;
				return function(val) {
					return f2(f1(val));
				};
			}
			function callBoth(on1, on2) {
				return function() {
					on1.apply(this, arguments);
					on2.apply(this, arguments);
				};
			}
			function hookCreatingChain(f1, f2) {
				if (f1 === nop) return f2;
				return function() {
					var res = f1.apply(this, arguments);
					if (res !== void 0) arguments[0] = res;
					var onsuccess = this.onsuccess, onerror = this.onerror;
					this.onsuccess = null;
					this.onerror = null;
					var res2 = f2.apply(this, arguments);
					if (onsuccess) this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
					if (onerror) this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
					return res2 !== void 0 ? res2 : res;
				};
			}
			function hookDeletingChain(f1, f2) {
				if (f1 === nop) return f2;
				return function() {
					f1.apply(this, arguments);
					var onsuccess = this.onsuccess, onerror = this.onerror;
					this.onsuccess = this.onerror = null;
					f2.apply(this, arguments);
					if (onsuccess) this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
					if (onerror) this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
				};
			}
			function hookUpdatingChain(f1, f2) {
				if (f1 === nop) return f2;
				return function() {
					var res = f1.apply(this, arguments);
					extend(arguments[0], res);
					var onsuccess = this.onsuccess, onerror = this.onerror;
					this.onsuccess = null;
					this.onerror = null;
					var res2 = f2.apply(this, arguments);
					if (onsuccess) this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
					if (onerror) this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
					return res === void 0 ? res2 === void 0 ? void 0 : res2 : extend(res, res2);
				};
			}
			function reverseStoppableEventChain(f1, f2) {
				if (f1 === nop) return f2;
				return function() {
					if (f2.apply(this, arguments) === false) return false;
					return f1.apply(this, arguments);
				};
			}
			function promisableChain(f1, f2) {
				if (f1 === nop) return f2;
				return function() {
					var res = f1.apply(this, arguments);
					if (res && typeof res.then === "function") {
						var thiz = this, i = arguments.length, args = new Array(i);
						while (i--) args[i] = arguments[i];
						return res.then(function() {
							return f2.apply(thiz, args);
						});
					}
					return f2.apply(this, arguments);
				};
			}
			var debug = typeof location !== "undefined" && /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
			function setDebug(value, filter) {
				debug = value;
			}
			var INTERNAL = {};
			var ZONE_ECHO_LIMIT = 100, _a$1 = typeof Promise === "undefined" ? [] : (function() {
				var globalP = Promise.resolve();
				if (typeof crypto === "undefined" || !crypto.subtle) return [
					globalP,
					getProto(globalP),
					globalP
				];
				var nativeP = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
				return [
					nativeP,
					getProto(nativeP),
					globalP
				];
			})(), resolvedNativePromise = _a$1[0], nativePromiseProto = _a$1[1], resolvedGlobalPromise = _a$1[2], nativePromiseThen = nativePromiseProto && nativePromiseProto.then;
			var NativePromise = resolvedNativePromise && resolvedNativePromise.constructor;
			var patchGlobalPromise = !!resolvedGlobalPromise;
			function schedulePhysicalTick() {
				queueMicrotask(physicalTick);
			}
			var asap = function(callback, args) {
				microtickQueue.push([callback, args]);
				if (needsNewPhysicalTick) {
					schedulePhysicalTick();
					needsNewPhysicalTick = false;
				}
			};
			var isOutsideMicroTick = true, needsNewPhysicalTick = true, unhandledErrors = [], rejectingErrors = [], rejectionMapper = mirror;
			var globalPSD = {
				id: "global",
				global: true,
				ref: 0,
				unhandleds: [],
				onunhandled: nop,
				pgp: false,
				env: {},
				finalize: nop
			};
			var PSD = globalPSD;
			var microtickQueue = [];
			var numScheduledCalls = 0;
			var tickFinalizers = [];
			function DexiePromise(fn) {
				if (typeof this !== "object") throw new TypeError("Promises must be constructed via new");
				this._listeners = [];
				this._lib = false;
				var psd = this._PSD = PSD;
				if (typeof fn !== "function") {
					if (fn !== INTERNAL) throw new TypeError("Not a function");
					this._state = arguments[1];
					this._value = arguments[2];
					if (this._state === false) handleRejection(this, this._value);
					return;
				}
				this._state = null;
				this._value = null;
				++psd.ref;
				executePromiseTask(this, fn);
			}
			var thenProp = {
				get: function() {
					var psd = PSD, microTaskId = totalEchoes;
					function then(onFulfilled, onRejected) {
						var _this = this;
						var possibleAwait = !psd.global && (psd !== PSD || microTaskId !== totalEchoes);
						var cleanup = possibleAwait && !decrementExpectedAwaits();
						var rv = new DexiePromise(function(resolve, reject) {
							propagateToListener(_this, new Listener(nativeAwaitCompatibleWrap(onFulfilled, psd, possibleAwait, cleanup), nativeAwaitCompatibleWrap(onRejected, psd, possibleAwait, cleanup), resolve, reject, psd));
						});
						if (this._consoleTask) rv._consoleTask = this._consoleTask;
						return rv;
					}
					then.prototype = INTERNAL;
					return then;
				},
				set: function(value) {
					setProp(this, "then", value && value.prototype === INTERNAL ? thenProp : {
						get: function() {
							return value;
						},
						set: thenProp.set
					});
				}
			};
			props(DexiePromise.prototype, {
				then: thenProp,
				_then: function(onFulfilled, onRejected) {
					propagateToListener(this, new Listener(null, null, onFulfilled, onRejected, PSD));
				},
				catch: function(onRejected) {
					if (arguments.length === 1) return this.then(null, onRejected);
					var type = arguments[0], handler = arguments[1];
					return typeof type === "function" ? this.then(null, function(err) {
						return err instanceof type ? handler(err) : PromiseReject(err);
					}) : this.then(null, function(err) {
						return err && err.name === type ? handler(err) : PromiseReject(err);
					});
				},
				finally: function(onFinally) {
					return this.then(function(value) {
						return DexiePromise.resolve(onFinally()).then(function() {
							return value;
						});
					}, function(err) {
						return DexiePromise.resolve(onFinally()).then(function() {
							return PromiseReject(err);
						});
					});
				},
				timeout: function(ms, msg) {
					var _this = this;
					return ms < 1e400 ? new DexiePromise(function(resolve, reject) {
						var handle = setTimeout(function() {
							return reject(new exceptions.Timeout(msg));
						}, ms);
						_this.then(resolve, reject).finally(clearTimeout.bind(null, handle));
					}) : this;
				}
			});
			if (typeof Symbol !== "undefined" && Symbol.toStringTag) setProp(DexiePromise.prototype, Symbol.toStringTag, "Dexie.Promise");
			globalPSD.env = snapShot();
			function Listener(onFulfilled, onRejected, resolve, reject, zone) {
				this.onFulfilled = typeof onFulfilled === "function" ? onFulfilled : null;
				this.onRejected = typeof onRejected === "function" ? onRejected : null;
				this.resolve = resolve;
				this.reject = reject;
				this.psd = zone;
			}
			props(DexiePromise, {
				all: function() {
					var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
					return new DexiePromise(function(resolve, reject) {
						if (values.length === 0) resolve([]);
						var remaining = values.length;
						values.forEach(function(a, i) {
							return DexiePromise.resolve(a).then(function(x) {
								values[i] = x;
								if (!--remaining) resolve(values);
							}, reject);
						});
					});
				},
				resolve: function(value) {
					if (value instanceof DexiePromise) return value;
					if (value && typeof value.then === "function") return new DexiePromise(function(resolve, reject) {
						value.then(resolve, reject);
					});
					return new DexiePromise(INTERNAL, true, value);
				},
				reject: PromiseReject,
				race: function() {
					var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
					return new DexiePromise(function(resolve, reject) {
						values.map(function(value) {
							return DexiePromise.resolve(value).then(resolve, reject);
						});
					});
				},
				PSD: {
					get: function() {
						return PSD;
					},
					set: function(value) {
						return PSD = value;
					}
				},
				totalEchoes: { get: function() {
					return totalEchoes;
				} },
				newPSD: newScope,
				usePSD,
				scheduler: {
					get: function() {
						return asap;
					},
					set: function(value) {
						asap = value;
					}
				},
				rejectionMapper: {
					get: function() {
						return rejectionMapper;
					},
					set: function(value) {
						rejectionMapper = value;
					}
				},
				follow: function(fn, zoneProps) {
					return new DexiePromise(function(resolve, reject) {
						return newScope(function(resolve, reject) {
							var psd = PSD;
							psd.unhandleds = [];
							psd.onunhandled = reject;
							psd.finalize = callBoth(function() {
								var _this = this;
								run_at_end_of_this_or_next_physical_tick(function() {
									_this.unhandleds.length === 0 ? resolve() : reject(_this.unhandleds[0]);
								});
							}, psd.finalize);
							fn();
						}, zoneProps, resolve, reject);
					});
				}
			});
			if (NativePromise) {
				if (NativePromise.allSettled) setProp(DexiePromise, "allSettled", function() {
					var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
					return new DexiePromise(function(resolve) {
						if (possiblePromises.length === 0) resolve([]);
						var remaining = possiblePromises.length;
						var results = new Array(remaining);
						possiblePromises.forEach(function(p, i) {
							return DexiePromise.resolve(p).then(function(value) {
								return results[i] = {
									status: "fulfilled",
									value
								};
							}, function(reason) {
								return results[i] = {
									status: "rejected",
									reason
								};
							}).then(function() {
								return --remaining || resolve(results);
							});
						});
					});
				});
				if (NativePromise.any && typeof AggregateError !== "undefined") setProp(DexiePromise, "any", function() {
					var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
					return new DexiePromise(function(resolve, reject) {
						if (possiblePromises.length === 0) reject(/* @__PURE__ */ new AggregateError([]));
						var remaining = possiblePromises.length;
						var failures = new Array(remaining);
						possiblePromises.forEach(function(p, i) {
							return DexiePromise.resolve(p).then(function(value) {
								return resolve(value);
							}, function(failure) {
								failures[i] = failure;
								if (!--remaining) reject(new AggregateError(failures));
							});
						});
					});
				});
				if (NativePromise.withResolvers) DexiePromise.withResolvers = NativePromise.withResolvers;
			}
			function executePromiseTask(promise, fn) {
				try {
					fn(function(value) {
						if (promise._state !== null) return;
						if (value === promise) throw new TypeError("A promise cannot be resolved with itself.");
						var shouldExecuteTick = promise._lib && beginMicroTickScope();
						if (value && typeof value.then === "function") executePromiseTask(promise, function(resolve, reject) {
							value instanceof DexiePromise ? value._then(resolve, reject) : value.then(resolve, reject);
						});
						else {
							promise._state = true;
							promise._value = value;
							propagateAllListeners(promise);
						}
						if (shouldExecuteTick) endMicroTickScope();
					}, handleRejection.bind(null, promise));
				} catch (ex) {
					handleRejection(promise, ex);
				}
			}
			function handleRejection(promise, reason) {
				rejectingErrors.push(reason);
				if (promise._state !== null) return;
				var shouldExecuteTick = promise._lib && beginMicroTickScope();
				reason = rejectionMapper(reason);
				promise._state = false;
				promise._value = reason;
				addPossiblyUnhandledError(promise);
				propagateAllListeners(promise);
				if (shouldExecuteTick) endMicroTickScope();
			}
			function propagateAllListeners(promise) {
				var listeners = promise._listeners;
				promise._listeners = [];
				for (var i = 0, len = listeners.length; i < len; ++i) propagateToListener(promise, listeners[i]);
				var psd = promise._PSD;
				--psd.ref || psd.finalize();
				if (numScheduledCalls === 0) {
					++numScheduledCalls;
					asap(function() {
						if (--numScheduledCalls === 0) finalizePhysicalTick();
					}, []);
				}
			}
			function propagateToListener(promise, listener) {
				if (promise._state === null) {
					promise._listeners.push(listener);
					return;
				}
				var cb = promise._state ? listener.onFulfilled : listener.onRejected;
				if (cb === null) return (promise._state ? listener.resolve : listener.reject)(promise._value);
				++listener.psd.ref;
				++numScheduledCalls;
				asap(callListener, [
					cb,
					promise,
					listener
				]);
			}
			function callListener(cb, promise, listener) {
				try {
					var ret, value = promise._value;
					if (!promise._state && rejectingErrors.length) rejectingErrors = [];
					ret = debug && promise._consoleTask ? promise._consoleTask.run(function() {
						return cb(value);
					}) : cb(value);
					if (!promise._state && rejectingErrors.indexOf(value) === -1) markErrorAsHandled(promise);
					listener.resolve(ret);
				} catch (e) {
					listener.reject(e);
				} finally {
					if (--numScheduledCalls === 0) finalizePhysicalTick();
					--listener.psd.ref || listener.psd.finalize();
				}
			}
			function physicalTick() {
				usePSD(globalPSD, function() {
					beginMicroTickScope() && endMicroTickScope();
				});
			}
			function beginMicroTickScope() {
				var wasRootExec = isOutsideMicroTick;
				isOutsideMicroTick = false;
				needsNewPhysicalTick = false;
				return wasRootExec;
			}
			function endMicroTickScope() {
				var callbacks, i, l;
				do
					while (microtickQueue.length > 0) {
						callbacks = microtickQueue;
						microtickQueue = [];
						l = callbacks.length;
						for (i = 0; i < l; ++i) {
							var item = callbacks[i];
							item[0].apply(null, item[1]);
						}
					}
				while (microtickQueue.length > 0);
				isOutsideMicroTick = true;
				needsNewPhysicalTick = true;
			}
			function finalizePhysicalTick() {
				var unhandledErrs = unhandledErrors;
				unhandledErrors = [];
				unhandledErrs.forEach(function(p) {
					p._PSD.onunhandled.call(null, p._value, p);
				});
				var finalizers = tickFinalizers.slice(0);
				var i = finalizers.length;
				while (i) finalizers[--i]();
			}
			function run_at_end_of_this_or_next_physical_tick(fn) {
				function finalizer() {
					fn();
					tickFinalizers.splice(tickFinalizers.indexOf(finalizer), 1);
				}
				tickFinalizers.push(finalizer);
				++numScheduledCalls;
				asap(function() {
					if (--numScheduledCalls === 0) finalizePhysicalTick();
				}, []);
			}
			function addPossiblyUnhandledError(promise) {
				if (!unhandledErrors.some(function(p) {
					return p._value === promise._value;
				})) unhandledErrors.push(promise);
			}
			function markErrorAsHandled(promise) {
				var i = unhandledErrors.length;
				while (i) if (unhandledErrors[--i]._value === promise._value) {
					unhandledErrors.splice(i, 1);
					return;
				}
			}
			function PromiseReject(reason) {
				return new DexiePromise(INTERNAL, false, reason);
			}
			function wrap(fn, errorCatcher) {
				var psd = PSD;
				return function() {
					var wasRootExec = beginMicroTickScope(), outerScope = PSD;
					try {
						switchToZone(psd, true);
						return fn.apply(this, arguments);
					} catch (e) {
						errorCatcher && errorCatcher(e);
					} finally {
						switchToZone(outerScope, false);
						if (wasRootExec) endMicroTickScope();
					}
				};
			}
			var task = {
				awaits: 0,
				echoes: 0,
				id: 0
			};
			var taskCounter = 0;
			var zoneStack = [];
			var zoneEchoes = 0;
			var totalEchoes = 0;
			var zone_id_counter = 0;
			function newScope(fn, props, a1, a2) {
				var parent = PSD, psd = Object.create(parent);
				psd.parent = parent;
				psd.ref = 0;
				psd.global = false;
				psd.id = ++zone_id_counter;
				globalPSD.env;
				psd.env = patchGlobalPromise ? {
					Promise: DexiePromise,
					PromiseProp: {
						value: DexiePromise,
						configurable: true,
						writable: true
					},
					all: DexiePromise.all,
					race: DexiePromise.race,
					allSettled: DexiePromise.allSettled,
					any: DexiePromise.any,
					resolve: DexiePromise.resolve,
					reject: DexiePromise.reject
				} : {};
				if (props) extend(psd, props);
				++parent.ref;
				psd.finalize = function() {
					--this.parent.ref || this.parent.finalize();
				};
				var rv = usePSD(psd, fn, a1, a2);
				if (psd.ref === 0) psd.finalize();
				return rv;
			}
			function incrementExpectedAwaits() {
				if (!task.id) task.id = ++taskCounter;
				++task.awaits;
				task.echoes += ZONE_ECHO_LIMIT;
				return task.id;
			}
			function decrementExpectedAwaits() {
				if (!task.awaits) return false;
				if (--task.awaits === 0) task.id = 0;
				task.echoes = task.awaits * ZONE_ECHO_LIMIT;
				return true;
			}
			if (("" + nativePromiseThen).indexOf("[native code]") === -1) incrementExpectedAwaits = decrementExpectedAwaits = nop;
			function onPossibleParallellAsync(possiblePromise) {
				if (task.echoes && possiblePromise && possiblePromise.constructor === NativePromise) {
					incrementExpectedAwaits();
					return possiblePromise.then(function(x) {
						decrementExpectedAwaits();
						return x;
					}, function(e) {
						decrementExpectedAwaits();
						return rejection(e);
					});
				}
				return possiblePromise;
			}
			function zoneEnterEcho(targetZone) {
				++totalEchoes;
				if (!task.echoes || --task.echoes === 0) task.echoes = task.awaits = task.id = 0;
				zoneStack.push(PSD);
				switchToZone(targetZone, true);
			}
			function zoneLeaveEcho() {
				var zone = zoneStack[zoneStack.length - 1];
				zoneStack.pop();
				switchToZone(zone, false);
			}
			function switchToZone(targetZone, bEnteringZone) {
				var currentZone = PSD;
				if (bEnteringZone ? task.echoes && (!zoneEchoes++ || targetZone !== PSD) : zoneEchoes && (!--zoneEchoes || targetZone !== PSD)) queueMicrotask(bEnteringZone ? zoneEnterEcho.bind(null, targetZone) : zoneLeaveEcho);
				if (targetZone === PSD) return;
				PSD = targetZone;
				if (currentZone === globalPSD) globalPSD.env = snapShot();
				if (patchGlobalPromise) {
					var GlobalPromise = globalPSD.env.Promise;
					var targetEnv = targetZone.env;
					if (currentZone.global || targetZone.global) {
						Object.defineProperty(_global, "Promise", targetEnv.PromiseProp);
						GlobalPromise.all = targetEnv.all;
						GlobalPromise.race = targetEnv.race;
						GlobalPromise.resolve = targetEnv.resolve;
						GlobalPromise.reject = targetEnv.reject;
						if (targetEnv.allSettled) GlobalPromise.allSettled = targetEnv.allSettled;
						if (targetEnv.any) GlobalPromise.any = targetEnv.any;
					}
				}
			}
			function snapShot() {
				var GlobalPromise = _global.Promise;
				return patchGlobalPromise ? {
					Promise: GlobalPromise,
					PromiseProp: Object.getOwnPropertyDescriptor(_global, "Promise"),
					all: GlobalPromise.all,
					race: GlobalPromise.race,
					allSettled: GlobalPromise.allSettled,
					any: GlobalPromise.any,
					resolve: GlobalPromise.resolve,
					reject: GlobalPromise.reject
				} : {};
			}
			function usePSD(psd, fn, a1, a2, a3) {
				var outerScope = PSD;
				try {
					switchToZone(psd, true);
					return fn(a1, a2, a3);
				} finally {
					switchToZone(outerScope, false);
				}
			}
			function nativeAwaitCompatibleWrap(fn, zone, possibleAwait, cleanup) {
				return typeof fn !== "function" ? fn : function() {
					var outerZone = PSD;
					if (possibleAwait) incrementExpectedAwaits();
					switchToZone(zone, true);
					try {
						return fn.apply(this, arguments);
					} finally {
						switchToZone(outerZone, false);
						if (cleanup) queueMicrotask(decrementExpectedAwaits);
					}
				};
			}
			function execInGlobalContext(cb) {
				if (Promise === NativePromise && task.echoes === 0) {
					if (zoneEchoes === 0) cb();
					else enqueueNativeMicroTask(cb);
				} else setTimeout(cb, 0);
			}
			var rejection = DexiePromise.reject;
			function tempTransaction(db, mode, storeNames, fn) {
				if (!db.idbdb || !db._state.openComplete && !PSD.letThrough && !db._vip) {
					if (db._state.openComplete) return rejection(new exceptions.DatabaseClosed(db._state.dbOpenError));
					if (!db._state.isBeingOpened) {
						if (!db._state.autoOpen) return rejection(new exceptions.DatabaseClosed());
						db.open().catch(nop);
					}
					return db._state.dbReadyPromise.then(function() {
						return tempTransaction(db, mode, storeNames, fn);
					});
				} else {
					var trans = db._createTransaction(mode, storeNames, db._dbSchema);
					try {
						trans.create();
						db._state.PR1398_maxLoop = 3;
					} catch (ex) {
						if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
							console.warn("Dexie: Need to reopen db");
							db.close({ disableAutoOpen: false });
							return db.open().then(function() {
								return tempTransaction(db, mode, storeNames, fn);
							});
						}
						return rejection(ex);
					}
					return trans._promise(mode, function(resolve, reject) {
						return newScope(function() {
							PSD.trans = trans;
							return fn(resolve, reject, trans);
						});
					}).then(function(result) {
						if (mode === "readwrite") try {
							trans.idbtrans.commit();
						} catch (_a) {}
						return mode === "readonly" ? result : trans._completion.then(function() {
							return result;
						});
					});
				}
			}
			var DEXIE_VERSION = "4.4.7";
			var maxString = String.fromCharCode(65535);
			var minKey = -1e400;
			var INVALID_KEY_ARGUMENT = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.";
			var STRING_EXPECTED = "String expected.";
			var DEFAULT_MAX_CONNECTIONS = 1e3;
			var DBNAMES_DB = "__dbnames";
			var READONLY = "readonly";
			var READWRITE = "readwrite";
			function combine(filter1, filter2) {
				return filter1 ? filter2 ? function() {
					return filter1.apply(this, arguments) && filter2.apply(this, arguments);
				} : filter1 : filter2;
			}
			var AnyRange = {
				type: 3,
				lower: -1e400,
				lowerOpen: false,
				upper: [[]],
				upperOpen: false
			};
			function workaroundForUndefinedPrimKey(keyPath) {
				return typeof keyPath === "string" && !/\./.test(keyPath) ? function(obj) {
					if (obj[keyPath] === void 0 && keyPath in obj) {
						obj = deepClone(obj);
						delete obj[keyPath];
					}
					return obj;
				} : function(obj) {
					return obj;
				};
			}
			function Entity() {
				throw exceptions.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
			}
			function cmp(a, b) {
				try {
					var ta = type(a);
					var tb = type(b);
					if (ta !== tb) {
						if (ta === "Array") return 1;
						if (tb === "Array") return -1;
						if (ta === "binary") return 1;
						if (tb === "binary") return -1;
						if (ta === "string") return 1;
						if (tb === "string") return -1;
						if (ta === "Date") return 1;
						if (tb !== "Date") return NaN;
						return -1;
					}
					switch (ta) {
						case "number":
						case "Date":
						case "string": return a > b ? 1 : a < b ? -1 : 0;
						case "binary": return compareUint8Arrays(getUint8Array(a), getUint8Array(b));
						case "Array": return compareArrays(a, b);
					}
				} catch (_a) {}
				return NaN;
			}
			function compareArrays(a, b) {
				var al = a.length;
				var bl = b.length;
				var l = al < bl ? al : bl;
				for (var i = 0; i < l; ++i) {
					var res = cmp(a[i], b[i]);
					if (res !== 0) return res;
				}
				return al === bl ? 0 : al < bl ? -1 : 1;
			}
			function compareUint8Arrays(a, b) {
				var al = a.length;
				var bl = b.length;
				var l = al < bl ? al : bl;
				for (var i = 0; i < l; ++i) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
				return al === bl ? 0 : al < bl ? -1 : 1;
			}
			function type(x) {
				var t = typeof x;
				if (t !== "object") return t;
				if (ArrayBuffer.isView(x)) return "binary";
				var tsTag = toStringTag(x);
				return tsTag === "ArrayBuffer" ? "binary" : tsTag;
			}
			function getUint8Array(a) {
				if (a instanceof Uint8Array) return a;
				if (ArrayBuffer.isView(a)) return new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
				return new Uint8Array(a);
			}
			function builtInDeletionTrigger(table, keys, res) {
				var yProps = table.schema.yProps;
				if (!yProps) return res;
				if (keys && res.numFailures > 0) keys = keys.filter(function(_, i) {
					return !res.failures[i];
				});
				return Promise.all(yProps.map(function(_a) {
					var updatesTable = _a.updatesTable;
					return keys ? table.db.table(updatesTable).where("k").anyOf(keys).delete() : table.db.table(updatesTable).clear();
				})).then(function() {
					return res;
				});
			}
			var PropModification = function() {
				function PropModification(spec) {
					this["@@propmod"] = spec;
				}
				PropModification.prototype.execute = function(value) {
					var _a;
					var spec = this["@@propmod"];
					if (spec.add !== void 0) {
						var term = spec.add;
						if (isArray(term)) return __spreadArray(__spreadArray([], isArray(value) ? value : [], true), term, true).sort();
						if (typeof term === "number") return (Number(value) || 0) + term;
						if (typeof term === "bigint") try {
							return BigInt(value) + term;
						} catch (_b) {
							return BigInt(0) + term;
						}
						throw new TypeError("Invalid term ".concat(term));
					}
					if (spec.remove !== void 0) {
						var subtrahend_1 = spec.remove;
						if (isArray(subtrahend_1)) return isArray(value) ? value.filter(function(item) {
							return !subtrahend_1.includes(item);
						}).sort() : [];
						if (typeof subtrahend_1 === "number") return Number(value) - subtrahend_1;
						if (typeof subtrahend_1 === "bigint") try {
							return BigInt(value) - subtrahend_1;
						} catch (_c) {
							return BigInt(0) - subtrahend_1;
						}
						throw new TypeError("Invalid subtrahend ".concat(subtrahend_1));
					}
					var prefixToReplace = (_a = spec.replacePrefix) === null || _a === void 0 ? void 0 : _a[0];
					if (prefixToReplace && typeof value === "string" && value.startsWith(prefixToReplace)) return spec.replacePrefix[1] + value.substring(prefixToReplace.length);
					return value;
				};
				return PropModification;
			}();
			function applyUpdateSpec(obj, changes) {
				var keyPaths = keys(changes);
				var numKeys = keyPaths.length;
				var anythingModified = false;
				for (var i = 0; i < numKeys; ++i) {
					var keyPath = keyPaths[i];
					var value = changes[keyPath];
					var origValue = getByKeyPath(obj, keyPath);
					if (value instanceof PropModification) {
						setByKeyPath(obj, keyPath, value.execute(origValue));
						anythingModified = true;
					} else if (origValue !== value) {
						setByKeyPath(obj, keyPath, value);
						anythingModified = true;
					}
				}
				return anythingModified;
			}
			var Table = function() {
				function Table() {}
				Table.prototype._trans = function(mode, fn, writeLocked) {
					var trans = this._tx || PSD.trans;
					var tableName = this.name;
					var task = debug && typeof console !== "undefined" && console.createTask && console.createTask("Dexie: ".concat(mode === "readonly" ? "read" : "write", " ").concat(this.name));
					function checkTableInTransaction(resolve, reject, trans) {
						if (!trans.schema[tableName]) throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
						return fn(trans.idbtrans, trans);
					}
					var wasRootExec = beginMicroTickScope();
					try {
						var p = trans && trans.db._novip === this.db._novip ? trans === PSD.trans ? trans._promise(mode, checkTableInTransaction, writeLocked) : newScope(function() {
							return trans._promise(mode, checkTableInTransaction, writeLocked);
						}, {
							trans,
							transless: PSD.transless || PSD
						}) : tempTransaction(this.db, mode, [this.name], checkTableInTransaction);
						if (task) {
							p._consoleTask = task;
							p = p.catch(function(err) {
								console.trace(err);
								return rejection(err);
							});
						}
						return p;
					} finally {
						if (wasRootExec) endMicroTickScope();
					}
				};
				Table.prototype.get = function(keyOrCrit, cb) {
					var _this = this;
					if (keyOrCrit && keyOrCrit.constructor === Object) return this.where(keyOrCrit).first(cb);
					if (keyOrCrit == null) return rejection(new exceptions.Type("Invalid argument to Table.get()"));
					return this._trans("readonly", function(trans) {
						return _this.core.get({
							trans,
							key: keyOrCrit
						}).then(function(res) {
							return _this.hook.reading.fire(res);
						});
					}).then(cb);
				};
				Table.prototype.where = function(indexOrCrit) {
					if (typeof indexOrCrit === "string") return new this.db.WhereClause(this, indexOrCrit);
					if (isArray(indexOrCrit)) return new this.db.WhereClause(this, "[".concat(indexOrCrit.join("+"), "]"));
					var keyPaths = keys(indexOrCrit);
					if (keyPaths.length === 1) return this.where(keyPaths[0]).equals(indexOrCrit[keyPaths[0]]);
					var compoundIndex = this.schema.indexes.concat(this.schema.primKey).filter(function(ix) {
						if (ix.compound && keyPaths.every(function(keyPath) {
							return ix.keyPath.indexOf(keyPath) >= 0;
						})) {
							for (var i = 0; i < keyPaths.length; ++i) if (keyPaths.indexOf(ix.keyPath[i]) === -1) return false;
							return true;
						}
						return false;
					}).sort(function(a, b) {
						return a.keyPath.length - b.keyPath.length;
					})[0];
					if (compoundIndex && this.db._maxKey !== maxString) {
						var keyPathsInValidOrder = compoundIndex.keyPath.slice(0, keyPaths.length);
						return this.where(keyPathsInValidOrder).equals(keyPathsInValidOrder.map(function(kp) {
							return indexOrCrit[kp];
						}));
					}
					if (!compoundIndex && debug) console.warn("The query ".concat(JSON.stringify(indexOrCrit), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(keyPaths.join("+"), "]"));
					var idxByName = this.schema.idxByName;
					function equals(a, b) {
						return cmp(a, b) === 0;
					}
					var _a = keyPaths.reduce(function(_a, keyPath) {
						var prevIndex = _a[0], prevFilterFn = _a[1];
						var index = idxByName[keyPath];
						var value = indexOrCrit[keyPath];
						return [prevIndex || index, prevIndex || !index ? combine(prevFilterFn, index && index.multi ? function(x) {
							var prop = getByKeyPath(x, keyPath);
							return isArray(prop) && prop.some(function(item) {
								return equals(value, item);
							});
						} : function(x) {
							return equals(value, getByKeyPath(x, keyPath));
						}) : prevFilterFn];
					}, [null, null]), idx = _a[0], filterFunction = _a[1];
					return idx ? this.where(idx.name).equals(indexOrCrit[idx.keyPath]).filter(filterFunction) : compoundIndex ? this.filter(filterFunction) : this.where(keyPaths).equals("");
				};
				Table.prototype.filter = function(filterFunction) {
					return this.toCollection().and(filterFunction);
				};
				Table.prototype.count = function(thenShortcut) {
					return this.toCollection().count(thenShortcut);
				};
				Table.prototype.offset = function(offset) {
					return this.toCollection().offset(offset);
				};
				Table.prototype.limit = function(numRows) {
					return this.toCollection().limit(numRows);
				};
				Table.prototype.each = function(callback) {
					return this.toCollection().each(callback);
				};
				Table.prototype.toArray = function(thenShortcut) {
					return this.toCollection().toArray(thenShortcut);
				};
				Table.prototype.toCollection = function() {
					return new this.db.Collection(new this.db.WhereClause(this));
				};
				Table.prototype.orderBy = function(index) {
					return new this.db.Collection(new this.db.WhereClause(this, isArray(index) ? "[".concat(index.join("+"), "]") : index));
				};
				Table.prototype.reverse = function() {
					return this.toCollection().reverse();
				};
				Table.prototype.mapToClass = function(constructor) {
					var _a = this, db = _a.db, tableName = _a.name;
					this.schema.mappedClass = constructor;
					if (constructor.prototype instanceof Entity) constructor = function(_super) {
						__extends(class_1, _super);
						function class_1() {
							return _super !== null && _super.apply(this, arguments) || this;
						}
						Object.defineProperty(class_1.prototype, "db", {
							get: function() {
								return db;
							},
							enumerable: false,
							configurable: true
						});
						class_1.prototype.table = function() {
							return tableName;
						};
						return class_1;
					}(constructor);
					var inheritedProps = /* @__PURE__ */ new Set();
					for (var proto = constructor.prototype; proto; proto = getProto(proto)) Object.getOwnPropertyNames(proto).forEach(function(propName) {
						return inheritedProps.add(propName);
					});
					var readHook = function(obj) {
						if (!obj) return obj;
						var res = Object.create(constructor.prototype);
						for (var m in obj) if (!inheritedProps.has(m)) try {
							res[m] = obj[m];
						} catch (_) {}
						return res;
					};
					if (this.schema.readHook) this.hook.reading.unsubscribe(this.schema.readHook);
					this.schema.readHook = readHook;
					this.hook("reading", readHook);
					return constructor;
				};
				Table.prototype.defineClass = function() {
					function Class(content) {
						extend(this, content);
					}
					return this.mapToClass(Class);
				};
				Table.prototype.add = function(obj, key) {
					var _this = this;
					var _a = this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
					var objToAdd = obj;
					if (keyPath && auto) objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
					return this._trans("readwrite", function(trans) {
						return _this.core.mutate({
							trans,
							type: "add",
							keys: key != null ? [key] : null,
							values: [objToAdd]
						});
					}).then(function(res) {
						return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
					}).then(function(lastResult) {
						if (keyPath) try {
							setByKeyPath(obj, keyPath, lastResult);
						} catch (_) {}
						return lastResult;
					});
				};
				Table.prototype.upsert = function(key, modifications) {
					var _this = this;
					var keyPath = this.schema.primKey.keyPath;
					return this._trans("readwrite", function(trans) {
						return _this.core.get({
							trans,
							key
						}).then(function(existing) {
							var obj = existing !== null && existing !== void 0 ? existing : {};
							applyUpdateSpec(obj, modifications);
							if (keyPath) setByKeyPath(obj, keyPath, key);
							return _this.core.mutate({
								trans,
								type: "put",
								values: [obj],
								keys: [key],
								upsert: true,
								updates: {
									keys: [key],
									changeSpecs: [modifications]
								}
							}).then(function(res) {
								return res.numFailures ? DexiePromise.reject(res.failures[0]) : !!existing;
							});
						});
					});
				};
				Table.prototype.update = function(keyOrObject, modifications) {
					if (typeof keyOrObject === "object" && !isArray(keyOrObject)) {
						var key = getByKeyPath(keyOrObject, this.schema.primKey.keyPath);
						if (key === void 0) return rejection(new exceptions.InvalidArgument("Given object does not contain its primary key"));
						return this.where(":id").equals(key).modify(modifications);
					} else return this.where(":id").equals(keyOrObject).modify(modifications);
				};
				Table.prototype.put = function(obj, key) {
					var _this = this;
					var _a = this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
					var objToAdd = obj;
					if (keyPath && auto) objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
					return this._trans("readwrite", function(trans) {
						return _this.core.mutate({
							trans,
							type: "put",
							values: [objToAdd],
							keys: key != null ? [key] : null
						});
					}).then(function(res) {
						return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
					}).then(function(lastResult) {
						if (keyPath) try {
							setByKeyPath(obj, keyPath, lastResult);
						} catch (_) {}
						return lastResult;
					});
				};
				Table.prototype.delete = function(key) {
					var _this = this;
					return this._trans("readwrite", function(trans) {
						return _this.core.mutate({
							trans,
							type: "delete",
							keys: [key]
						}).then(function(res) {
							return builtInDeletionTrigger(_this, [key], res);
						}).then(function(res) {
							return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
						});
					});
				};
				Table.prototype.clear = function() {
					var _this = this;
					return this._trans("readwrite", function(trans) {
						return _this.core.mutate({
							trans,
							type: "deleteRange",
							range: AnyRange
						}).then(function(res) {
							return builtInDeletionTrigger(_this, null, res);
						});
					}).then(function(res) {
						return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
					});
				};
				Table.prototype.bulkGet = function(keys) {
					var _this = this;
					return this._trans("readonly", function(trans) {
						return _this.core.getMany({
							keys,
							trans
						}).then(function(result) {
							return result.map(function(res) {
								return _this.hook.reading.fire(res);
							});
						});
					});
				};
				Table.prototype.bulkAdd = function(objects, keysOrOptions, options) {
					var _this = this;
					var keys = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
					options = options || (keys ? void 0 : keysOrOptions);
					var wantResults = options ? options.allKeys : void 0;
					return this._trans("readwrite", function(trans) {
						var _a = _this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
						if (keyPath && keys) throw new exceptions.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
						if (keys && keys.length !== objects.length) throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
						var numObjects = objects.length;
						var objectsToAdd = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
						return _this.core.mutate({
							trans,
							type: "add",
							keys,
							values: objectsToAdd,
							wantResults
						}).then(function(_a) {
							var numFailures = _a.numFailures, results = _a.results, lastResult = _a.lastResult, failures = _a.failures;
							var result = wantResults ? results : lastResult;
							if (numFailures === 0) return result;
							throw new BulkError("".concat(_this.name, ".bulkAdd(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
						});
					});
				};
				Table.prototype.bulkPut = function(objects, keysOrOptions, options) {
					var _this = this;
					var keys = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
					options = options || (keys ? void 0 : keysOrOptions);
					var wantResults = options ? options.allKeys : void 0;
					return this._trans("readwrite", function(trans) {
						var _a = _this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
						if (keyPath && keys) throw new exceptions.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
						if (keys && keys.length !== objects.length) throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
						var numObjects = objects.length;
						var objectsToPut = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
						return _this.core.mutate({
							trans,
							type: "put",
							keys,
							values: objectsToPut,
							wantResults
						}).then(function(_a) {
							var numFailures = _a.numFailures, results = _a.results, lastResult = _a.lastResult, failures = _a.failures;
							var result = wantResults ? results : lastResult;
							if (numFailures === 0) return result;
							throw new BulkError("".concat(_this.name, ".bulkPut(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
						});
					});
				};
				Table.prototype.bulkUpdate = function(keysAndChanges) {
					var _this = this;
					var keys = keysAndChanges.map(function(entry) {
						return entry.key;
					});
					var changeSpecs = keysAndChanges.map(function(entry) {
						return entry.changes;
					});
					var offsetMap = [];
					return this._trans("readwrite", function(trans) {
						var coreTable = _this.core;
						return coreTable.getMany({
							trans,
							keys,
							cache: "clone"
						}).then(function(objs) {
							var _a = coreTable.schema.primaryKey, outbound = _a.outbound, extractKey = _a.extractKey;
							var resultKeys = [];
							var resultObjs = [];
							keysAndChanges.forEach(function(_a, idx) {
								var key = _a.key, changes = _a.changes;
								var obj = objs[idx];
								if (obj) {
									for (var _i = 0, _b = Object.keys(changes); _i < _b.length; _i++) {
										var keyPath = _b[_i];
										setByKeyPath(obj, keyPath, changes[keyPath]);
									}
									if (!outbound && cmp(extractKey(obj), key) !== 0) throw new exceptions.Constraint("Cannot update primary key in bulkUpdate()");
									offsetMap.push(idx);
									resultKeys.push(key);
									resultObjs.push(obj);
								}
							});
							var numEntries = resultKeys.length;
							return coreTable.mutate({
								trans,
								type: "put",
								keys: resultKeys,
								values: resultObjs,
								updates: {
									keys,
									changeSpecs
								}
							}).then(function(_a) {
								var numFailures = _a.numFailures, failures = _a.failures;
								if (numFailures === 0) return numEntries;
								for (var _i = 0, _b = Object.keys(failures); _i < _b.length; _i++) {
									var offset = _b[_i];
									var mappedOffset = offsetMap[Number(offset)];
									if (mappedOffset != null) {
										var failure = failures[offset];
										delete failures[offset];
										failures[mappedOffset] = failure;
									}
								}
								throw new BulkError("".concat(_this.name, ".bulkUpdate(): ").concat(numFailures, " of ").concat(numEntries, " operations failed"), failures);
							});
						});
					});
				};
				Table.prototype.bulkDelete = function(keys) {
					var _this = this;
					var numKeys = keys.length;
					return this._trans("readwrite", function(trans) {
						return _this.core.mutate({
							trans,
							type: "delete",
							keys
						}).then(function(res) {
							return builtInDeletionTrigger(_this, keys, res);
						});
					}).then(function(_a) {
						var numFailures = _a.numFailures, lastResult = _a.lastResult, failures = _a.failures;
						if (numFailures === 0) return lastResult;
						throw new BulkError("".concat(_this.name, ".bulkDelete(): ").concat(numFailures, " of ").concat(numKeys, " operations failed"), failures);
					});
				};
				return Table;
			}();
			function Events(ctx) {
				var evs = {};
				var rv = function(eventName, subscriber) {
					if (subscriber) {
						var i = arguments.length, args = new Array(i - 1);
						while (--i) args[i - 1] = arguments[i];
						evs[eventName].subscribe.apply(null, args);
						return ctx;
					} else if (typeof eventName === "string") return evs[eventName];
				};
				rv.addEventType = add;
				for (var i = 1, l = arguments.length; i < l; ++i) add(arguments[i]);
				return rv;
				function add(eventName, chainFunction, defaultFunction) {
					if (typeof eventName === "object") return addConfiguredEvents(eventName);
					if (!chainFunction) chainFunction = reverseStoppableEventChain;
					if (!defaultFunction) defaultFunction = nop;
					var context = {
						subscribers: [],
						fire: defaultFunction,
						subscribe: function(cb) {
							if (context.subscribers.indexOf(cb) === -1) {
								context.subscribers.push(cb);
								context.fire = chainFunction(context.fire, cb);
							}
						},
						unsubscribe: function(cb) {
							context.subscribers = context.subscribers.filter(function(fn) {
								return fn !== cb;
							});
							context.fire = context.subscribers.reduce(chainFunction, defaultFunction);
						}
					};
					evs[eventName] = rv[eventName] = context;
					return context;
				}
				function addConfiguredEvents(cfg) {
					keys(cfg).forEach(function(eventName) {
						var args = cfg[eventName];
						if (isArray(args)) add(eventName, cfg[eventName][0], cfg[eventName][1]);
						else if (args === "asap") var context = add(eventName, mirror, function fire() {
							var i = arguments.length, args = new Array(i);
							while (i--) args[i] = arguments[i];
							context.subscribers.forEach(function(fn) {
								asap$1(function fireEvent() {
									fn.apply(null, args);
								});
							});
						});
						else throw new exceptions.InvalidArgument("Invalid event config");
					});
				}
			}
			function makeClassConstructor(prototype, constructor) {
				derive(constructor).from({ prototype });
				return constructor;
			}
			function createTableConstructor(db) {
				return makeClassConstructor(Table.prototype, function Table(name, tableSchema, trans) {
					this.db = db;
					this._tx = trans;
					this.name = name;
					this.schema = tableSchema;
					this.hook = db._allTables[name] ? db._allTables[name].hook : Events(null, {
						creating: [hookCreatingChain, nop],
						reading: [pureFunctionChain, mirror],
						updating: [hookUpdatingChain, nop],
						deleting: [hookDeletingChain, nop]
					});
				});
			}
			function isPlainKeyRange(ctx, ignoreLimitFilter) {
				return !(ctx.filter || ctx.algorithm || ctx.or) && (ignoreLimitFilter ? ctx.justLimit : !ctx.replayFilter);
			}
			function addFilter(ctx, fn) {
				ctx.filter = combine(ctx.filter, fn);
			}
			function addReplayFilter(ctx, factory, isLimitFilter) {
				var curr = ctx.replayFilter;
				ctx.replayFilter = curr ? function() {
					return combine(curr(), factory());
				} : factory;
				ctx.justLimit = isLimitFilter && !curr;
			}
			function addMatchFilter(ctx, fn) {
				ctx.isMatch = combine(ctx.isMatch, fn);
			}
			function getIndexOrStore(ctx, coreSchema) {
				if (ctx.isPrimKey) return coreSchema.primaryKey;
				var index = coreSchema.getIndexByKeyPath(ctx.index);
				if (!index) throw new exceptions.Schema("KeyPath " + ctx.index + " on object store " + coreSchema.name + " is not indexed");
				return index;
			}
			function openCursor(ctx, coreTable, trans) {
				var index = getIndexOrStore(ctx, coreTable.schema);
				return coreTable.openCursor({
					trans,
					values: !ctx.keysOnly,
					reverse: ctx.dir === "prev",
					unique: !!ctx.unique,
					query: {
						index,
						range: ctx.range
					}
				});
			}
			function iter(ctx, fn, coreTrans, coreTable) {
				var filter = ctx.replayFilter ? combine(ctx.filter, ctx.replayFilter()) : ctx.filter;
				if (!ctx.or) return iterate(openCursor(ctx, coreTable, coreTrans), combine(ctx.algorithm, filter), fn, !ctx.keysOnly && ctx.valueMapper);
				else {
					var set_1 = {};
					var union = function(item, cursor, advance) {
						if (!filter || filter(cursor, advance, function(result) {
							return cursor.stop(result);
						}, function(err) {
							return cursor.fail(err);
						})) {
							var primaryKey = cursor.primaryKey;
							var key = "" + primaryKey;
							if (key === "[object ArrayBuffer]") key = "" + new Uint8Array(primaryKey);
							if (!hasOwn(set_1, key)) {
								set_1[key] = true;
								fn(item, cursor, advance);
							}
						}
					};
					return Promise.all([ctx.or._iterate(union, coreTrans), iterate(openCursor(ctx, coreTable, coreTrans), ctx.algorithm, union, !ctx.keysOnly && ctx.valueMapper)]);
				}
			}
			function iterate(cursorPromise, filter, fn, valueMapper) {
				var wrappedFn = wrap(valueMapper ? function(x, c, a) {
					return fn(valueMapper(x), c, a);
				} : fn);
				return cursorPromise.then(function(cursor) {
					if (cursor) return cursor.start(function() {
						var c = function() {
							return cursor.continue();
						};
						if (!filter || filter(cursor, function(advancer) {
							return c = advancer;
						}, function(val) {
							cursor.stop(val);
							c = nop;
						}, function(e) {
							cursor.fail(e);
							c = nop;
						})) wrappedFn(cursor.value, cursor, function(advancer) {
							return c = advancer;
						});
						c();
					});
				});
			}
			var Collection = function() {
				function Collection() {}
				Collection.prototype._read = function(fn, cb) {
					var ctx = this._ctx;
					return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readonly", fn).then(cb);
				};
				Collection.prototype._write = function(fn) {
					var ctx = this._ctx;
					return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readwrite", fn, "locked");
				};
				Collection.prototype._addAlgorithm = function(fn) {
					var ctx = this._ctx;
					ctx.algorithm = combine(ctx.algorithm, fn);
				};
				Collection.prototype._iterate = function(fn, coreTrans) {
					return iter(this._ctx, fn, coreTrans, this._ctx.table.core);
				};
				Collection.prototype.clone = function(props) {
					var rv = Object.create(this.constructor.prototype), ctx = Object.create(this._ctx);
					if (props) extend(ctx, props);
					rv._ctx = ctx;
					return rv;
				};
				Collection.prototype.raw = function() {
					this._ctx.valueMapper = null;
					return this;
				};
				Collection.prototype.each = function(fn) {
					var ctx = this._ctx;
					return this._read(function(trans) {
						return iter(ctx, fn, trans, ctx.table.core);
					});
				};
				Collection.prototype.count = function(cb) {
					var _this = this;
					return this._read(function(trans) {
						var ctx = _this._ctx;
						var coreTable = ctx.table.core;
						if (isPlainKeyRange(ctx, true)) return coreTable.count({
							trans,
							query: {
								index: getIndexOrStore(ctx, coreTable.schema),
								range: ctx.range
							}
						}).then(function(count) {
							return Math.min(count, ctx.limit);
						});
						else {
							var count = 0;
							return iter(ctx, function() {
								++count;
								return false;
							}, trans, coreTable).then(function() {
								return count;
							});
						}
					}).then(cb);
				};
				Collection.prototype.sortBy = function(keyPath, cb) {
					var parts = keyPath.split(".").reverse(), lastPart = parts[0], lastIndex = parts.length - 1;
					function getval(obj, i) {
						if (i) return getval(obj[parts[i]], i - 1);
						return obj[lastPart];
					}
					var order = this._ctx.dir === "next" ? 1 : -1;
					function sorter(a, b) {
						return cmp(getval(a, lastIndex), getval(b, lastIndex)) * order;
					}
					return this.toArray(function(a) {
						return a.slice().sort(sorter);
					}).then(cb);
				};
				Collection.prototype.toArray = function(cb) {
					var _this = this;
					return this._read(function(trans) {
						var ctx = _this._ctx;
						if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
							var valueMapper_1 = ctx.valueMapper;
							var index = getIndexOrStore(ctx, ctx.table.core.schema);
							return ctx.table.core.query({
								trans,
								limit: ctx.limit,
								values: true,
								direction: ctx.dir === "prev" ? "prev" : void 0,
								query: {
									index,
									range: ctx.range
								}
							}).then(function(_a) {
								var result = _a.result;
								return valueMapper_1 ? result.map(valueMapper_1) : result;
							});
						} else {
							var a_1 = [];
							return iter(ctx, function(item) {
								return a_1.push(item);
							}, trans, ctx.table.core).then(function() {
								return a_1;
							});
						}
					}, cb);
				};
				Collection.prototype.offset = function(offset) {
					var ctx = this._ctx;
					if (offset <= 0) return this;
					ctx.offset += offset;
					if (isPlainKeyRange(ctx)) addReplayFilter(ctx, function() {
						var offsetLeft = offset;
						return function(cursor, advance) {
							if (offsetLeft === 0) return true;
							if (offsetLeft === 1) {
								--offsetLeft;
								return false;
							}
							advance(function() {
								cursor.advance(offsetLeft);
								offsetLeft = 0;
							});
							return false;
						};
					});
					else addReplayFilter(ctx, function() {
						var offsetLeft = offset;
						return function() {
							return --offsetLeft < 0;
						};
					});
					return this;
				};
				Collection.prototype.limit = function(numRows) {
					this._ctx.limit = Math.min(this._ctx.limit, numRows);
					addReplayFilter(this._ctx, function() {
						var rowsLeft = numRows;
						return function(cursor, advance, resolve) {
							if (--rowsLeft <= 0) advance(resolve);
							return rowsLeft >= 0;
						};
					}, true);
					return this;
				};
				Collection.prototype.until = function(filterFunction, bIncludeStopEntry) {
					addFilter(this._ctx, function(cursor, advance, resolve) {
						if (filterFunction(cursor.value)) {
							advance(resolve);
							return bIncludeStopEntry;
						} else return true;
					});
					return this;
				};
				Collection.prototype.first = function(cb) {
					return this.limit(1).toArray(function(a) {
						return a[0];
					}).then(cb);
				};
				Collection.prototype.last = function(cb) {
					return this.reverse().first(cb);
				};
				Collection.prototype.filter = function(filterFunction) {
					addFilter(this._ctx, function(cursor) {
						return filterFunction(cursor.value);
					});
					addMatchFilter(this._ctx, filterFunction);
					return this;
				};
				Collection.prototype.and = function(filter) {
					return this.filter(filter);
				};
				Collection.prototype.or = function(indexName) {
					return new this.db.WhereClause(this._ctx.table, indexName, this);
				};
				Collection.prototype.reverse = function() {
					this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev";
					if (this._ondirectionchange) this._ondirectionchange(this._ctx.dir);
					return this;
				};
				Collection.prototype.desc = function() {
					return this.reverse();
				};
				Collection.prototype.eachKey = function(cb) {
					var ctx = this._ctx;
					ctx.keysOnly = !ctx.isMatch;
					return this.each(function(val, cursor) {
						cb(cursor.key, cursor);
					});
				};
				Collection.prototype.eachUniqueKey = function(cb) {
					this._ctx.unique = "unique";
					return this.eachKey(cb);
				};
				Collection.prototype.eachPrimaryKey = function(cb) {
					var ctx = this._ctx;
					ctx.keysOnly = !ctx.isMatch;
					return this.each(function(val, cursor) {
						cb(cursor.primaryKey, cursor);
					});
				};
				Collection.prototype.keys = function(cb) {
					var ctx = this._ctx;
					ctx.keysOnly = !ctx.isMatch;
					var a = [];
					return this.each(function(item, cursor) {
						a.push(cursor.key);
					}).then(function() {
						return a;
					}).then(cb);
				};
				Collection.prototype.primaryKeys = function(cb) {
					var ctx = this._ctx;
					if (isPlainKeyRange(ctx, true) && ctx.limit > 0) return this._read(function(trans) {
						var index = getIndexOrStore(ctx, ctx.table.core.schema);
						return ctx.table.core.query({
							trans,
							values: false,
							limit: ctx.limit,
							direction: ctx.dir === "prev" ? "prev" : void 0,
							query: {
								index,
								range: ctx.range
							}
						});
					}).then(function(_a) {
						return _a.result;
					}).then(cb);
					ctx.keysOnly = !ctx.isMatch;
					var a = [];
					return this.each(function(item, cursor) {
						a.push(cursor.primaryKey);
					}).then(function() {
						return a;
					}).then(cb);
				};
				Collection.prototype.uniqueKeys = function(cb) {
					this._ctx.unique = "unique";
					return this.keys(cb);
				};
				Collection.prototype.firstKey = function(cb) {
					return this.limit(1).keys(function(a) {
						return a[0];
					}).then(cb);
				};
				Collection.prototype.lastKey = function(cb) {
					return this.reverse().firstKey(cb);
				};
				Collection.prototype.distinct = function() {
					var ctx = this._ctx, idx = ctx.index && ctx.table.schema.idxByName[ctx.index];
					if (!idx || !idx.multi) return this;
					var set = {};
					addFilter(this._ctx, function(cursor) {
						var strKey = cursor.primaryKey.toString();
						var found = hasOwn(set, strKey);
						set[strKey] = true;
						return !found;
					});
					return this;
				};
				Collection.prototype.modify = function(changes) {
					var _this = this;
					var ctx = this._ctx;
					return this._write(function(trans) {
						var modifyer;
						if (typeof changes === "function") modifyer = changes;
						else modifyer = function(item) {
							return applyUpdateSpec(item, changes);
						};
						var coreTable = ctx.table.core;
						var _a = coreTable.schema.primaryKey, outbound = _a.outbound, extractKey = _a.extractKey;
						var limit = 200;
						var modifyChunkSize = _this.db._options.modifyChunkSize;
						if (modifyChunkSize) {
							if (typeof modifyChunkSize == "object") limit = modifyChunkSize[coreTable.name] || modifyChunkSize["*"] || 200;
							else limit = modifyChunkSize;
						}
						var totalFailures = [];
						var successCount = 0;
						var failedKeys = [];
						var applyMutateResult = function(expectedCount, res) {
							var failures = res.failures, numFailures = res.numFailures;
							successCount += expectedCount - numFailures;
							for (var _i = 0, _a = keys(failures); _i < _a.length; _i++) {
								var pos = _a[_i];
								totalFailures.push(failures[pos]);
							}
						};
						var isUnconditionalDelete = changes === deleteCallback;
						return _this.clone().primaryKeys().then(function(keys) {
							var criteria = isPlainKeyRange(ctx) && ctx.limit === 1e400 && (typeof changes !== "function" || isUnconditionalDelete) && {
								index: ctx.index,
								range: ctx.range
							};
							var nextChunk = function(offset) {
								var count = Math.min(limit, keys.length - offset);
								var keysInChunk = keys.slice(offset, offset + count);
								return (isUnconditionalDelete ? Promise.resolve([]) : coreTable.getMany({
									trans,
									keys: keysInChunk,
									cache: "immutable"
								})).then(function(values) {
									var addValues = [];
									var putValues = [];
									var putKeys = outbound ? [] : null;
									var deleteKeys = isUnconditionalDelete ? keysInChunk : [];
									if (!isUnconditionalDelete) for (var i = 0; i < count; ++i) {
										var origValue = values[i];
										var ctx_1 = {
											value: deepClone(origValue),
											primKey: keys[offset + i]
										};
										if (modifyer.call(ctx_1, ctx_1.value, ctx_1) !== false) {
											if (ctx_1.value == null) deleteKeys.push(keys[offset + i]);
											else if (!outbound && cmp(extractKey(origValue), extractKey(ctx_1.value)) !== 0) {
												deleteKeys.push(keys[offset + i]);
												addValues.push(ctx_1.value);
											} else {
												putValues.push(ctx_1.value);
												if (outbound) putKeys.push(keys[offset + i]);
											}
										}
									}
									return Promise.resolve(addValues.length > 0 && coreTable.mutate({
										trans,
										type: "add",
										values: addValues
									}).then(function(res) {
										for (var pos in res.failures) deleteKeys.splice(parseInt(pos), 1);
										applyMutateResult(addValues.length, res);
									})).then(function() {
										return (putValues.length > 0 || criteria && typeof changes === "object") && coreTable.mutate({
											trans,
											type: "put",
											keys: putKeys,
											values: putValues,
											criteria,
											changeSpec: typeof changes !== "function" && changes,
											isAdditionalChunk: offset > 0
										}).then(function(res) {
											return applyMutateResult(putValues.length, res);
										});
									}).then(function() {
										return (deleteKeys.length > 0 || criteria && isUnconditionalDelete) && coreTable.mutate({
											trans,
											type: "delete",
											keys: deleteKeys,
											criteria,
											isAdditionalChunk: offset > 0
										}).then(function(res) {
											return builtInDeletionTrigger(ctx.table, deleteKeys, res);
										}).then(function(res) {
											return applyMutateResult(deleteKeys.length, res);
										});
									}).then(function() {
										return keys.length > offset + count && nextChunk(offset + limit);
									});
								});
							};
							return nextChunk(0).then(function() {
								if (totalFailures.length > 0) throw new ModifyError("Error modifying one or more objects", totalFailures, successCount, failedKeys);
								return keys.length;
							});
						});
					});
				};
				Collection.prototype.delete = function() {
					var ctx = this._ctx, range = ctx.range;
					if (isPlainKeyRange(ctx) && !ctx.table.schema.yProps && (ctx.isPrimKey || range.type === 3)) return this._write(function(trans) {
						var primaryKey = ctx.table.core.schema.primaryKey;
						var coreRange = range;
						return ctx.table.core.count({
							trans,
							query: {
								index: primaryKey,
								range: coreRange
							}
						}).then(function(count) {
							return ctx.table.core.mutate({
								trans,
								type: "deleteRange",
								range: coreRange
							}).then(function(_a) {
								var failures = _a.failures, numFailures = _a.numFailures;
								if (numFailures) throw new ModifyError("Could not delete some values", Object.keys(failures).map(function(pos) {
									return failures[pos];
								}), count - numFailures);
								return count - numFailures;
							});
						});
					});
					return this.modify(deleteCallback);
				};
				return Collection;
			}();
			var deleteCallback = function(value, ctx) {
				return ctx.value = null;
			};
			function createCollectionConstructor(db) {
				return makeClassConstructor(Collection.prototype, function Collection(whereClause, keyRangeGenerator) {
					this.db = db;
					var keyRange = AnyRange, error = null;
					if (keyRangeGenerator) try {
						keyRange = keyRangeGenerator();
					} catch (ex) {
						error = ex;
					}
					var whereCtx = whereClause._ctx;
					var table = whereCtx.table;
					var readingHook = table.hook.reading.fire;
					this._ctx = {
						table,
						index: whereCtx.index,
						isPrimKey: !whereCtx.index || table.schema.primKey.keyPath && whereCtx.index === table.schema.primKey.name,
						range: keyRange,
						keysOnly: false,
						dir: "next",
						unique: "",
						algorithm: null,
						filter: null,
						replayFilter: null,
						justLimit: true,
						isMatch: null,
						offset: 0,
						limit: 1e400,
						error,
						or: whereCtx.or,
						valueMapper: readingHook !== mirror ? readingHook : null
					};
				});
			}
			function simpleCompare(a, b) {
				return a < b ? -1 : a === b ? 0 : 1;
			}
			function simpleCompareReverse(a, b) {
				return a > b ? -1 : a === b ? 0 : 1;
			}
			function fail(collectionOrWhereClause, err, T) {
				var collection = collectionOrWhereClause instanceof WhereClause ? new collectionOrWhereClause.Collection(collectionOrWhereClause) : collectionOrWhereClause;
				collection._ctx.error = T ? new T(err) : new TypeError(err);
				return collection;
			}
			function emptyCollection(whereClause) {
				var collection = new whereClause.Collection(whereClause, function() {
					return rangeEqual("");
				});
				collection._addAlgorithm(function() {
					return false;
				});
				return collection;
			}
			function upperFactory(dir) {
				return dir === "next" ? function(s) {
					return s.toUpperCase();
				} : function(s) {
					return s.toLowerCase();
				};
			}
			function lowerFactory(dir) {
				return dir === "next" ? function(s) {
					return s.toLowerCase();
				} : function(s) {
					return s.toUpperCase();
				};
			}
			function nextCasing(key, lowerKey, upperNeedle, lowerNeedle, cmp, dir) {
				var length = Math.min(key.length, lowerNeedle.length);
				var llp = -1;
				for (var i = 0; i < length; ++i) {
					var lwrKeyChar = lowerKey[i];
					if (lwrKeyChar !== lowerNeedle[i]) {
						if (cmp(key[i], upperNeedle[i]) < 0) return key.substr(0, i) + upperNeedle[i] + upperNeedle.substr(i + 1);
						if (cmp(key[i], lowerNeedle[i]) < 0) return key.substr(0, i) + lowerNeedle[i] + upperNeedle.substr(i + 1);
						if (llp >= 0) return key.substr(0, llp) + lowerKey[llp] + upperNeedle.substr(llp + 1);
						return null;
					}
					if (cmp(key[i], lwrKeyChar) < 0) llp = i;
				}
				if (length < lowerNeedle.length && dir === "next") return key + upperNeedle.substr(key.length);
				if (length < key.length && dir === "prev") return key.substr(0, upperNeedle.length);
				return llp < 0 ? null : key.substr(0, llp) + lowerNeedle[llp] + upperNeedle.substr(llp + 1);
			}
			function addIgnoreCaseAlgorithm(whereClause, match, needles, suffix) {
				var upper, lower, compare, upperNeedles, lowerNeedles, direction, nextKeySuffix, needlesLen = needles.length;
				if (!needles.every(function(s) {
					return typeof s === "string";
				})) return fail(whereClause, STRING_EXPECTED);
				function initDirection(dir) {
					upper = upperFactory(dir);
					lower = lowerFactory(dir);
					compare = dir === "next" ? simpleCompare : simpleCompareReverse;
					var needleBounds = needles.map(function(needle) {
						return {
							lower: lower(needle),
							upper: upper(needle)
						};
					}).sort(function(a, b) {
						return compare(a.lower, b.lower);
					});
					upperNeedles = needleBounds.map(function(nb) {
						return nb.upper;
					});
					lowerNeedles = needleBounds.map(function(nb) {
						return nb.lower;
					});
					direction = dir;
					nextKeySuffix = dir === "next" ? "" : suffix;
				}
				initDirection("next");
				var c = new whereClause.Collection(whereClause, function() {
					return createRange(upperNeedles[0], lowerNeedles[needlesLen - 1] + suffix);
				});
				c._ondirectionchange = function(direction) {
					initDirection(direction);
				};
				var firstPossibleNeedle = 0;
				c._addAlgorithm(function(cursor, advance, resolve) {
					var key = cursor.key;
					if (typeof key !== "string") return false;
					var lowerKey = lower(key);
					if (match(lowerKey, lowerNeedles, firstPossibleNeedle)) return true;
					else {
						var lowestPossibleCasing = null;
						for (var i = firstPossibleNeedle; i < needlesLen; ++i) {
							var casing = nextCasing(key, lowerKey, upperNeedles[i], lowerNeedles[i], compare, direction);
							if (casing === null && lowestPossibleCasing === null) firstPossibleNeedle = i + 1;
							else if (lowestPossibleCasing === null || compare(lowestPossibleCasing, casing) > 0) lowestPossibleCasing = casing;
						}
						if (lowestPossibleCasing !== null) advance(function() {
							cursor.continue(lowestPossibleCasing + nextKeySuffix);
						});
						else advance(resolve);
						return false;
					}
				});
				return c;
			}
			function createRange(lower, upper, lowerOpen, upperOpen) {
				return {
					type: 2,
					lower,
					upper,
					lowerOpen,
					upperOpen
				};
			}
			function rangeEqual(value) {
				return {
					type: 1,
					lower: value,
					upper: value
				};
			}
			var WhereClause = function() {
				function WhereClause() {}
				Object.defineProperty(WhereClause.prototype, "Collection", {
					get: function() {
						return this._ctx.table.db.Collection;
					},
					enumerable: false,
					configurable: true
				});
				WhereClause.prototype.between = function(lower, upper, includeLower, includeUpper) {
					includeLower = includeLower !== false;
					includeUpper = includeUpper === true;
					try {
						if (this._cmp(lower, upper) > 0 || this._cmp(lower, upper) === 0 && (includeLower || includeUpper) && !(includeLower && includeUpper)) return emptyCollection(this);
						return new this.Collection(this, function() {
							return createRange(lower, upper, !includeLower, !includeUpper);
						});
					} catch (e) {
						return fail(this, INVALID_KEY_ARGUMENT);
					}
				};
				WhereClause.prototype.equals = function(value) {
					if (value == null) return fail(this, INVALID_KEY_ARGUMENT);
					return new this.Collection(this, function() {
						return rangeEqual(value);
					});
				};
				WhereClause.prototype.above = function(value) {
					if (value == null) return fail(this, INVALID_KEY_ARGUMENT);
					return new this.Collection(this, function() {
						return createRange(value, void 0, true);
					});
				};
				WhereClause.prototype.aboveOrEqual = function(value) {
					if (value == null) return fail(this, INVALID_KEY_ARGUMENT);
					return new this.Collection(this, function() {
						return createRange(value, void 0, false);
					});
				};
				WhereClause.prototype.below = function(value) {
					if (value == null) return fail(this, INVALID_KEY_ARGUMENT);
					return new this.Collection(this, function() {
						return createRange(void 0, value, false, true);
					});
				};
				WhereClause.prototype.belowOrEqual = function(value) {
					if (value == null) return fail(this, INVALID_KEY_ARGUMENT);
					return new this.Collection(this, function() {
						return createRange(void 0, value);
					});
				};
				WhereClause.prototype.startsWith = function(str) {
					if (typeof str !== "string") return fail(this, STRING_EXPECTED);
					return this.between(str, str + maxString, true, true);
				};
				WhereClause.prototype.startsWithIgnoreCase = function(str) {
					if (str === "") return this.startsWith(str);
					return addIgnoreCaseAlgorithm(this, function(x, a) {
						return x.indexOf(a[0]) === 0;
					}, [str], maxString);
				};
				WhereClause.prototype.equalsIgnoreCase = function(str) {
					return addIgnoreCaseAlgorithm(this, function(x, a) {
						return x === a[0];
					}, [str], "");
				};
				WhereClause.prototype.anyOfIgnoreCase = function() {
					var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
					if (set.length === 0) return emptyCollection(this);
					return addIgnoreCaseAlgorithm(this, function(x, a) {
						return a.indexOf(x) !== -1;
					}, set, "");
				};
				WhereClause.prototype.startsWithAnyOfIgnoreCase = function() {
					var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
					if (set.length === 0) return emptyCollection(this);
					return addIgnoreCaseAlgorithm(this, function(x, a) {
						return a.some(function(n) {
							return x.indexOf(n) === 0;
						});
					}, set, maxString);
				};
				WhereClause.prototype.anyOf = function() {
					var _this = this;
					var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
					var compare = this._cmp;
					try {
						set.sort(compare);
					} catch (e) {
						return fail(this, INVALID_KEY_ARGUMENT);
					}
					if (set.length === 0) return emptyCollection(this);
					var c = new this.Collection(this, function() {
						return createRange(set[0], set[set.length - 1]);
					});
					c._ondirectionchange = function(direction) {
						compare = direction === "next" ? _this._ascending : _this._descending;
						set.sort(compare);
					};
					var i = 0;
					c._addAlgorithm(function(cursor, advance, resolve) {
						var key = cursor.key;
						while (compare(key, set[i]) > 0) {
							++i;
							if (i === set.length) {
								advance(resolve);
								return false;
							}
						}
						if (compare(key, set[i]) === 0) return true;
						else {
							advance(function() {
								cursor.continue(set[i]);
							});
							return false;
						}
					});
					return c;
				};
				WhereClause.prototype.notEqual = function(value) {
					return this.inAnyRange([[minKey, value], [value, this.db._maxKey]], {
						includeLowers: false,
						includeUppers: false
					});
				};
				WhereClause.prototype.noneOf = function() {
					var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
					if (set.length === 0) return new this.Collection(this);
					try {
						set.sort(this._ascending);
					} catch (e) {
						return fail(this, INVALID_KEY_ARGUMENT);
					}
					var ranges = set.reduce(function(res, val) {
						return res ? res.concat([[res[res.length - 1][1], val]]) : [[minKey, val]];
					}, null);
					ranges.push([set[set.length - 1], this.db._maxKey]);
					return this.inAnyRange(ranges, {
						includeLowers: false,
						includeUppers: false
					});
				};
				WhereClause.prototype.inAnyRange = function(ranges, options) {
					var _this = this;
					var cmp = this._cmp, ascending = this._ascending, descending = this._descending, min = this._min, max = this._max;
					if (ranges.length === 0) return emptyCollection(this);
					if (!ranges.every(function(range) {
						return range[0] !== void 0 && range[1] !== void 0 && ascending(range[0], range[1]) <= 0;
					})) return fail(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", exceptions.InvalidArgument);
					var includeLowers = !options || options.includeLowers !== false;
					var includeUppers = options && options.includeUppers === true;
					function addRange(ranges, newRange) {
						var i = 0, l = ranges.length;
						for (; i < l; ++i) {
							var range = ranges[i];
							if (cmp(newRange[0], range[1]) < 0 && cmp(newRange[1], range[0]) > 0) {
								range[0] = min(range[0], newRange[0]);
								range[1] = max(range[1], newRange[1]);
								break;
							}
						}
						if (i === l) ranges.push(newRange);
						return ranges;
					}
					var sortDirection = ascending;
					function rangeSorter(a, b) {
						return sortDirection(a[0], b[0]);
					}
					var set;
					try {
						set = ranges.reduce(addRange, []);
						set.sort(rangeSorter);
					} catch (ex) {
						return fail(this, INVALID_KEY_ARGUMENT);
					}
					var rangePos = 0;
					var keyIsBeyondCurrentEntry = includeUppers ? function(key) {
						return ascending(key, set[rangePos][1]) > 0;
					} : function(key) {
						return ascending(key, set[rangePos][1]) >= 0;
					};
					var keyIsBeforeCurrentEntry = includeLowers ? function(key) {
						return descending(key, set[rangePos][0]) > 0;
					} : function(key) {
						return descending(key, set[rangePos][0]) >= 0;
					};
					function keyWithinCurrentRange(key) {
						return !keyIsBeyondCurrentEntry(key) && !keyIsBeforeCurrentEntry(key);
					}
					var checkKey = keyIsBeyondCurrentEntry;
					var c = new this.Collection(this, function() {
						return createRange(set[0][0], set[set.length - 1][1], !includeLowers, !includeUppers);
					});
					c._ondirectionchange = function(direction) {
						if (direction === "next") {
							checkKey = keyIsBeyondCurrentEntry;
							sortDirection = ascending;
						} else {
							checkKey = keyIsBeforeCurrentEntry;
							sortDirection = descending;
						}
						set.sort(rangeSorter);
					};
					c._addAlgorithm(function(cursor, advance, resolve) {
						var key = cursor.key;
						while (checkKey(key)) {
							++rangePos;
							if (rangePos === set.length) {
								advance(resolve);
								return false;
							}
						}
						if (keyWithinCurrentRange(key)) return true;
						else if (_this._cmp(key, set[rangePos][1]) === 0 || _this._cmp(key, set[rangePos][0]) === 0) return false;
						else {
							advance(function() {
								if (sortDirection === ascending) cursor.continue(set[rangePos][0]);
								else cursor.continue(set[rangePos][1]);
							});
							return false;
						}
					});
					return c;
				};
				WhereClause.prototype.startsWithAnyOf = function() {
					var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
					if (!set.every(function(s) {
						return typeof s === "string";
					})) return fail(this, "startsWithAnyOf() only works with strings");
					if (set.length === 0) return emptyCollection(this);
					return this.inAnyRange(set.map(function(str) {
						return [str, str + maxString];
					}));
				};
				return WhereClause;
			}();
			function createWhereClauseConstructor(db) {
				return makeClassConstructor(WhereClause.prototype, function WhereClause(table, index, orCollection) {
					this.db = db;
					this._ctx = {
						table,
						index: index === ":id" ? null : index,
						or: orCollection
					};
					this._cmp = this._ascending = cmp;
					this._descending = function(a, b) {
						return cmp(b, a);
					};
					this._max = function(a, b) {
						return cmp(a, b) > 0 ? a : b;
					};
					this._min = function(a, b) {
						return cmp(a, b) < 0 ? a : b;
					};
					this._IDBKeyRange = db._deps.IDBKeyRange;
					if (!this._IDBKeyRange) throw new exceptions.MissingAPI();
				});
			}
			function eventRejectHandler(reject) {
				return wrap(function(event) {
					preventDefault(event);
					reject(event.target.error);
					return false;
				});
			}
			function preventDefault(event) {
				if (event.stopPropagation) event.stopPropagation();
				if (event.preventDefault) event.preventDefault();
			}
			var DEXIE_STORAGE_MUTATED_EVENT_NAME = "storagemutated";
			var STORAGE_MUTATED_DOM_EVENT_NAME = "x-storagemutated-1";
			var globalEvents = Events(null, DEXIE_STORAGE_MUTATED_EVENT_NAME);
			var Transaction = function() {
				function Transaction() {}
				Transaction.prototype._lock = function() {
					assert(!PSD.global);
					++this._reculock;
					if (this._reculock === 1 && !PSD.global) PSD.lockOwnerFor = this;
					return this;
				};
				Transaction.prototype._unlock = function() {
					assert(!PSD.global);
					if (--this._reculock === 0) {
						if (!PSD.global) PSD.lockOwnerFor = null;
						while (this._blockedFuncs.length > 0 && !this._locked()) {
							var fnAndPSD = this._blockedFuncs.shift();
							try {
								usePSD(fnAndPSD[1], fnAndPSD[0]);
							} catch (e) {}
						}
					}
					return this;
				};
				Transaction.prototype._locked = function() {
					return this._reculock && PSD.lockOwnerFor !== this;
				};
				Transaction.prototype.create = function(idbtrans) {
					var _this = this;
					if (!this.mode) return this;
					var idbdb = this.db.idbdb;
					var dbOpenError = this.db._state.dbOpenError;
					assert(!this.idbtrans);
					if (!idbtrans && !idbdb) switch (dbOpenError && dbOpenError.name) {
						case "DatabaseClosedError": throw new exceptions.DatabaseClosed(dbOpenError);
						case "MissingAPIError": throw new exceptions.MissingAPI(dbOpenError.message, dbOpenError);
						default: throw new exceptions.OpenFailed(dbOpenError);
					}
					if (!this.active) throw new exceptions.TransactionInactive();
					assert(this._completion._state === null);
					idbtrans = this.idbtrans = idbtrans || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : idbdb.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }));
					idbtrans.onerror = wrap(function(ev) {
						preventDefault(ev);
						_this._reject(idbtrans.error);
					});
					idbtrans.onabort = wrap(function(ev) {
						preventDefault(ev);
						_this.active && _this._reject(new exceptions.Abort(idbtrans.error));
						_this.active = false;
						_this.on("abort").fire(ev);
					});
					idbtrans.oncomplete = wrap(function() {
						_this.active = false;
						_this._resolve();
						if ("mutatedParts" in idbtrans) globalEvents.storagemutated.fire(idbtrans["mutatedParts"]);
					});
					return this;
				};
				Transaction.prototype._promise = function(mode, fn, bWriteLock) {
					var _this = this;
					if (mode === "readwrite" && this.mode !== "readwrite") return rejection(new exceptions.ReadOnly("Transaction is readonly"));
					if (!this.active) return rejection(new exceptions.TransactionInactive());
					if (this._locked()) return new DexiePromise(function(resolve, reject) {
						_this._blockedFuncs.push([function() {
							_this._promise(mode, fn, bWriteLock).then(resolve, reject);
						}, PSD]);
					});
					else if (bWriteLock) return newScope(function() {
						var p = new DexiePromise(function(resolve, reject) {
							_this._lock();
							var rv = fn(resolve, reject, _this);
							if (rv && rv.then) rv.then(resolve, reject);
						});
						p.finally(function() {
							return _this._unlock();
						});
						p._lib = true;
						return p;
					});
					else {
						var p = new DexiePromise(function(resolve, reject) {
							var rv = fn(resolve, reject, _this);
							if (rv && rv.then) rv.then(resolve, reject);
						});
						p._lib = true;
						return p;
					}
				};
				Transaction.prototype._root = function() {
					return this.parent ? this.parent._root() : this;
				};
				Transaction.prototype.waitFor = function(promiseLike) {
					var root = this._root();
					var promise = DexiePromise.resolve(promiseLike);
					if (root._waitingFor) root._waitingFor = root._waitingFor.then(function() {
						return promise;
					});
					else {
						root._waitingFor = promise;
						root._waitingQueue = [];
						var store = root.idbtrans.objectStore(root.storeNames[0]);
						(function spin() {
							++root._spinCount;
							while (root._waitingQueue.length) root._waitingQueue.shift()();
							if (root._waitingFor) store.get(-1e400).onsuccess = spin;
						})();
					}
					var currentWaitPromise = root._waitingFor;
					return new DexiePromise(function(resolve, reject) {
						promise.then(function(res) {
							return root._waitingQueue.push(wrap(resolve.bind(null, res)));
						}, function(err) {
							return root._waitingQueue.push(wrap(reject.bind(null, err)));
						}).finally(function() {
							if (root._waitingFor === currentWaitPromise) root._waitingFor = null;
						});
					});
				};
				Transaction.prototype.abort = function() {
					if (this.active) {
						this.active = false;
						if (this.idbtrans) this.idbtrans.abort();
						this._reject(new exceptions.Abort());
					}
				};
				Transaction.prototype.table = function(tableName) {
					var memoizedTables = this._memoizedTables || (this._memoizedTables = {});
					if (hasOwn(memoizedTables, tableName)) return memoizedTables[tableName];
					var tableSchema = this.schema[tableName];
					if (!tableSchema) throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
					var transactionBoundTable = new this.db.Table(tableName, tableSchema, this);
					transactionBoundTable.core = this.db.core.table(tableName);
					memoizedTables[tableName] = transactionBoundTable;
					return transactionBoundTable;
				};
				return Transaction;
			}();
			function createTransactionConstructor(db) {
				return makeClassConstructor(Transaction.prototype, function Transaction(mode, storeNames, dbschema, chromeTransactionDurability, parent) {
					var _this = this;
					if (mode !== "readonly") storeNames.forEach(function(storeName) {
						var _a;
						var yProps = (_a = dbschema[storeName]) === null || _a === void 0 ? void 0 : _a.yProps;
						if (yProps) storeNames = storeNames.concat(yProps.map(function(p) {
							return p.updatesTable;
						}));
					});
					this.db = db;
					this.mode = mode;
					this.storeNames = storeNames;
					this.schema = dbschema;
					this.chromeTransactionDurability = chromeTransactionDurability;
					this.idbtrans = null;
					this.on = Events(this, "complete", "error", "abort");
					this.parent = parent || null;
					this.active = true;
					this._reculock = 0;
					this._blockedFuncs = [];
					this._resolve = null;
					this._reject = null;
					this._waitingFor = null;
					this._waitingQueue = null;
					this._spinCount = 0;
					this._completion = new DexiePromise(function(resolve, reject) {
						_this._resolve = resolve;
						_this._reject = reject;
					});
					this._completion.then(function() {
						_this.active = false;
						_this.on.complete.fire();
					}, function(e) {
						var wasActive = _this.active;
						_this.active = false;
						_this.on.error.fire(e);
						_this.parent ? _this.parent._reject(e) : wasActive && _this.idbtrans && _this.idbtrans.abort();
						return rejection(e);
					});
				});
			}
			function createIndexSpec(name, keyPath, unique, multi, auto, compound, isPrimKey, type) {
				return {
					name,
					keyPath,
					unique,
					multi,
					auto,
					compound,
					src: (unique && !isPrimKey ? "&" : "") + (multi ? "*" : "") + (auto ? "++" : "") + nameFromKeyPath(keyPath),
					type
				};
			}
			function nameFromKeyPath(keyPath) {
				return typeof keyPath === "string" ? keyPath : keyPath ? "[" + [].join.call(keyPath, "+") + "]" : "";
			}
			function createTableSchema(name, primKey, indexes) {
				return {
					name,
					primKey,
					indexes,
					mappedClass: null,
					idxByName: arrayToObject(indexes, function(index) {
						return [index.name, index];
					})
				};
			}
			function safariMultiStoreFix(storeNames) {
				return storeNames.length === 1 ? storeNames[0] : storeNames;
			}
			var getMaxKey = function(IdbKeyRange) {
				try {
					IdbKeyRange.only([[]]);
					getMaxKey = function() {
						return [[]];
					};
					return [[]];
				} catch (e) {
					getMaxKey = function() {
						return maxString;
					};
					return maxString;
				}
			};
			function getKeyExtractor(keyPath) {
				if (keyPath == null) return function() {};
				else if (typeof keyPath === "string") return getSinglePathKeyExtractor(keyPath);
				else return function(obj) {
					return getByKeyPath(obj, keyPath);
				};
			}
			function getSinglePathKeyExtractor(keyPath) {
				if (keyPath.split(".").length === 1) return function(obj) {
					return obj[keyPath];
				};
				else return function(obj) {
					return getByKeyPath(obj, keyPath);
				};
			}
			function arrayify(arrayLike) {
				return [].slice.call(arrayLike);
			}
			var _id_counter = 0;
			function getKeyPathAlias(keyPath) {
				return keyPath == null ? ":id" : typeof keyPath === "string" ? keyPath : "[".concat(keyPath.join("+"), "]");
			}
			function createDBCore(db, IdbKeyRange, tmpTrans) {
				function extractSchema(db, trans) {
					var tables = arrayify(db.objectStoreNames);
					var tempStore = tables.length > 0 ? trans.objectStore(tables[0]) : {};
					return {
						schema: {
							name: db.name,
							tables: tables.map(function(table) {
								return trans.objectStore(table);
							}).map(function(store) {
								var keyPath = store.keyPath, autoIncrement = store.autoIncrement;
								var compound = isArray(keyPath);
								var outbound = keyPath == null;
								var indexByKeyPath = {};
								var result = {
									name: store.name,
									primaryKey: {
										name: null,
										isPrimaryKey: true,
										outbound,
										compound,
										keyPath,
										autoIncrement,
										unique: true,
										extractKey: getKeyExtractor(keyPath)
									},
									indexes: arrayify(store.indexNames).map(function(indexName) {
										return store.index(indexName);
									}).map(function(index) {
										var name = index.name, unique = index.unique, multiEntry = index.multiEntry, keyPath = index.keyPath;
										var result = {
											name,
											compound: isArray(keyPath),
											keyPath,
											unique,
											multiEntry,
											extractKey: getKeyExtractor(keyPath)
										};
										indexByKeyPath[getKeyPathAlias(keyPath)] = result;
										return result;
									}),
									getIndexByKeyPath: function(keyPath) {
										return indexByKeyPath[getKeyPathAlias(keyPath)];
									}
								};
								indexByKeyPath[":id"] = result.primaryKey;
								if (keyPath != null) indexByKeyPath[getKeyPathAlias(keyPath)] = result.primaryKey;
								return result;
							})
						},
						hasGetAll: tables.length > 0 && "getAll" in tempStore && !(typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604),
						hasIdb3Features: "getAllRecords" in tempStore
					};
				}
				function makeIDBKeyRange(range) {
					if (range.type === 3) return null;
					if (range.type === 4) throw new Error("Cannot convert never type to IDBKeyRange");
					var lower = range.lower, upper = range.upper, lowerOpen = range.lowerOpen, upperOpen = range.upperOpen;
					return lower === void 0 ? upper === void 0 ? null : IdbKeyRange.upperBound(upper, !!upperOpen) : upper === void 0 ? IdbKeyRange.lowerBound(lower, !!lowerOpen) : IdbKeyRange.bound(lower, upper, !!lowerOpen, !!upperOpen);
				}
				function createDbCoreTable(tableSchema) {
					var tableName = tableSchema.name;
					function mutate(_a) {
						var trans = _a.trans, type = _a.type, keys = _a.keys, values = _a.values, range = _a.range;
						return new Promise(function(resolve, reject) {
							resolve = wrap(resolve);
							var store = trans.objectStore(tableName);
							var outbound = store.keyPath == null;
							var isAddOrPut = type === "put" || type === "add";
							if (!isAddOrPut && type !== "delete" && type !== "deleteRange") throw new Error("Invalid operation type: " + type);
							var length = (keys || values || { length: 1 }).length;
							if (keys && values && keys.length !== values.length) throw new Error("Given keys array must have same length as given values array.");
							if (length === 0) return resolve({
								numFailures: 0,
								failures: {},
								results: [],
								lastResult: void 0
							});
							var req;
							var reqs = [];
							var failures = [];
							var numFailures = 0;
							var errorHandler = function(event) {
								++numFailures;
								preventDefault(event);
							};
							if (type === "deleteRange") {
								if (range.type === 4) return resolve({
									numFailures,
									failures,
									results: [],
									lastResult: void 0
								});
								if (range.type === 3) reqs.push(req = store.clear());
								else reqs.push(req = store.delete(makeIDBKeyRange(range)));
							} else {
								var _a = isAddOrPut ? outbound ? [values, keys] : [values, null] : [keys, null], args1 = _a[0], args2 = _a[1];
								if (isAddOrPut) for (var i = 0; i < length; ++i) {
									reqs.push(req = args2 && args2[i] !== void 0 ? store[type](args1[i], args2[i]) : store[type](args1[i]));
									req.onerror = errorHandler;
								}
								else for (var i = 0; i < length; ++i) {
									reqs.push(req = store[type](args1[i]));
									req.onerror = errorHandler;
								}
							}
							var done = function(event) {
								var lastResult = event.target.result;
								reqs.forEach(function(req, i) {
									return req.error != null && (failures[i] = req.error);
								});
								resolve({
									numFailures,
									failures,
									results: type === "delete" ? keys : reqs.map(function(req) {
										return req.result;
									}),
									lastResult
								});
							};
							req.onerror = function(event) {
								errorHandler(event);
								done(event);
							};
							req.onsuccess = done;
						});
					}
					function openCursor(_a) {
						var trans = _a.trans, values = _a.values, query = _a.query, reverse = _a.reverse, unique = _a.unique;
						return new Promise(function(resolve, reject) {
							resolve = wrap(resolve);
							var index = query.index, range = query.range;
							var store = trans.objectStore(tableName);
							var source = index.isPrimaryKey ? store : store.index(index.name);
							var direction = reverse ? unique ? "prevunique" : "prev" : unique ? "nextunique" : "next";
							var req = values || !("openKeyCursor" in source) ? source.openCursor(makeIDBKeyRange(range), direction) : source.openKeyCursor(makeIDBKeyRange(range), direction);
							req.onerror = eventRejectHandler(reject);
							req.onsuccess = wrap(function(ev) {
								var cursor = req.result;
								if (!cursor) {
									resolve(null);
									return;
								}
								cursor.___id = ++_id_counter;
								cursor.done = false;
								var _cursorContinue = cursor.continue.bind(cursor);
								var _cursorContinuePrimaryKey = cursor.continuePrimaryKey;
								if (_cursorContinuePrimaryKey) _cursorContinuePrimaryKey = _cursorContinuePrimaryKey.bind(cursor);
								var _cursorAdvance = cursor.advance.bind(cursor);
								var doThrowCursorIsNotStarted = function() {
									throw new Error("Cursor not started");
								};
								var doThrowCursorIsStopped = function() {
									throw new Error("Cursor not stopped");
								};
								cursor.trans = trans;
								cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsNotStarted;
								cursor.fail = wrap(reject);
								cursor.next = function() {
									var _this = this;
									var gotOne = 1;
									return this.start(function() {
										return gotOne-- ? _this.continue() : _this.stop();
									}).then(function() {
										return _this;
									});
								};
								cursor.start = function(callback) {
									var iterationPromise = new Promise(function(resolveIteration, rejectIteration) {
										resolveIteration = wrap(resolveIteration);
										req.onerror = eventRejectHandler(rejectIteration);
										cursor.fail = rejectIteration;
										cursor.stop = function(value) {
											cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsStopped;
											resolveIteration(value);
										};
									});
									var guardedCallback = function() {
										if (req.result) try {
											callback();
										} catch (err) {
											cursor.fail(err);
										}
										else {
											cursor.done = true;
											cursor.start = function() {
												throw new Error("Cursor behind last entry");
											};
											cursor.stop();
										}
									};
									req.onsuccess = wrap(function(ev) {
										req.onsuccess = guardedCallback;
										guardedCallback();
									});
									cursor.continue = _cursorContinue;
									cursor.continuePrimaryKey = _cursorContinuePrimaryKey;
									cursor.advance = _cursorAdvance;
									guardedCallback();
									return iterationPromise;
								};
								resolve(cursor);
							}, reject);
						});
					}
					function query(hasGetAll, hasIdb3Features) {
						return function(request) {
							return new Promise(function(resolve, reject) {
								var _a;
								resolve = wrap(resolve);
								var trans = request.trans, values = request.values, limit = request.limit, query = request.query;
								var direction = (_a = request.direction) !== null && _a !== void 0 ? _a : "next";
								var nonInfinitLimit = limit === 1e400 ? void 0 : limit;
								var index = query.index, range = query.range;
								var store = trans.objectStore(tableName);
								var source = index.isPrimaryKey ? store : store.index(index.name);
								var idbKeyRange = makeIDBKeyRange(range);
								if (limit === 0) return resolve({ result: [] });
								if (hasIdb3Features) {
									var options = {
										query: idbKeyRange,
										count: nonInfinitLimit,
										direction
									};
									var req = values ? source.getAll(options) : source.getAllKeys(options);
									req.onsuccess = function(event) {
										return resolve({ result: event.target.result });
									};
									req.onerror = eventRejectHandler(reject);
								} else if (hasGetAll && direction === "next") {
									var req = values ? source.getAll(idbKeyRange, nonInfinitLimit) : source.getAllKeys(idbKeyRange, nonInfinitLimit);
									req.onsuccess = function(event) {
										return resolve({ result: event.target.result });
									};
									req.onerror = eventRejectHandler(reject);
								} else {
									var count_1 = 0;
									var req_1 = values || !("openKeyCursor" in source) ? source.openCursor(idbKeyRange, direction) : source.openKeyCursor(idbKeyRange, direction);
									var result_1 = [];
									req_1.onsuccess = function() {
										var cursor = req_1.result;
										if (!cursor) return resolve({ result: result_1 });
										result_1.push(values ? cursor.value : cursor.primaryKey);
										if (++count_1 === limit) return resolve({ result: result_1 });
										cursor.continue();
									};
									req_1.onerror = eventRejectHandler(reject);
								}
							});
						};
					}
					return {
						name: tableName,
						schema: tableSchema,
						mutate,
						getMany: function(_a) {
							var trans = _a.trans, keys = _a.keys;
							return new Promise(function(resolve, reject) {
								resolve = wrap(resolve);
								var store = trans.objectStore(tableName);
								var length = keys.length;
								var result = new Array(length);
								var keyCount = 0;
								var callbackCount = 0;
								var req;
								var successHandler = function(event) {
									var req = event.target;
									if ((result[req._pos] = req.result) != null);
									if (++callbackCount === keyCount) resolve(result);
								};
								var errorHandler = eventRejectHandler(reject);
								for (var i = 0; i < length; ++i) if (keys[i] != null) {
									req = store.get(keys[i]);
									req._pos = i;
									req.onsuccess = successHandler;
									req.onerror = errorHandler;
									++keyCount;
								}
								if (keyCount === 0) resolve(result);
							});
						},
						get: function(_a) {
							var trans = _a.trans, key = _a.key;
							return new Promise(function(resolve, reject) {
								resolve = wrap(resolve);
								var req = trans.objectStore(tableName).get(key);
								req.onsuccess = function(event) {
									return resolve(event.target.result);
								};
								req.onerror = eventRejectHandler(reject);
							});
						},
						query: query(hasGetAll, hasIdb3Features),
						openCursor,
						count: function(_a) {
							var query = _a.query, trans = _a.trans;
							var index = query.index, range = query.range;
							return new Promise(function(resolve, reject) {
								var store = trans.objectStore(tableName);
								var source = index.isPrimaryKey ? store : store.index(index.name);
								var idbKeyRange = makeIDBKeyRange(range);
								var req = idbKeyRange ? source.count(idbKeyRange) : source.count();
								req.onsuccess = wrap(function(ev) {
									return resolve(ev.target.result);
								});
								req.onerror = eventRejectHandler(reject);
							});
						}
					};
				}
				var _a = extractSchema(db, tmpTrans), schema = _a.schema, hasGetAll = _a.hasGetAll, hasIdb3Features = _a.hasIdb3Features;
				var tables = schema.tables.map(function(tableSchema) {
					return createDbCoreTable(tableSchema);
				});
				var tableMap = {};
				tables.forEach(function(table) {
					return tableMap[table.name] = table;
				});
				return {
					stack: "dbcore",
					transaction: db.transaction.bind(db),
					table: function(name) {
						if (!tableMap[name]) throw new Error("Table '".concat(name, "' not found"));
						return tableMap[name];
					},
					MIN_KEY: -1e400,
					MAX_KEY: getMaxKey(IdbKeyRange),
					schema
				};
			}
			function createMiddlewareStack(stackImpl, middlewares) {
				return middlewares.reduce(function(down, _a) {
					var create = _a.create;
					return __assign(__assign({}, down), create(down));
				}, stackImpl);
			}
			function createMiddlewareStacks(middlewares, idbdb, _a, tmpTrans) {
				var IDBKeyRange = _a.IDBKeyRange;
				_a.indexedDB;
				return { dbcore: createMiddlewareStack(createDBCore(idbdb, IDBKeyRange, tmpTrans), middlewares.dbcore) };
			}
			function generateMiddlewareStacks(db, tmpTrans) {
				var idbdb = tmpTrans.db;
				db.core = createMiddlewareStacks(db._middlewares, idbdb, db._deps, tmpTrans).dbcore;
				db.tables.forEach(function(table) {
					var tableName = table.name;
					if (db.core.schema.tables.some(function(tbl) {
						return tbl.name === tableName;
					})) {
						table.core = db.core.table(tableName);
						if (db[tableName] instanceof db.Table) db[tableName].core = table.core;
					}
				});
			}
			function setApiOnPlace(db, objs, tableNames, dbschema) {
				tableNames.forEach(function(tableName) {
					var schema = dbschema[tableName];
					objs.forEach(function(obj) {
						var propDesc = getPropertyDescriptor(obj, tableName);
						if (!propDesc || "value" in propDesc && propDesc.value === void 0) {
							if (obj === db.Transaction.prototype || obj instanceof db.Transaction) setProp(obj, tableName, {
								get: function() {
									return this.table(tableName);
								},
								set: function(value) {
									defineProperty(this, tableName, {
										value,
										writable: true,
										configurable: true,
										enumerable: true
									});
								}
							});
							else obj[tableName] = new db.Table(tableName, schema);
						}
					});
				});
			}
			function removeTablesApi(db, objs) {
				objs.forEach(function(obj) {
					for (var key in obj) if (obj[key] instanceof db.Table) delete obj[key];
				});
			}
			function lowerVersionFirst(a, b) {
				return a._cfg.version - b._cfg.version;
			}
			function runUpgraders(db, oldVersion, idbUpgradeTrans, reject) {
				var globalSchema = db._dbSchema;
				if (idbUpgradeTrans.objectStoreNames.contains("$meta") && !globalSchema.$meta) {
					globalSchema.$meta = createTableSchema("$meta", parseIndexSyntax("")[0], []);
					db._storeNames.push("$meta");
				}
				var trans = db._createTransaction("readwrite", db._storeNames, globalSchema);
				trans.create(idbUpgradeTrans);
				trans._completion.catch(reject);
				var rejectTransaction = trans._reject.bind(trans);
				var transless = PSD.transless || PSD;
				newScope(function() {
					PSD.trans = trans;
					PSD.transless = transless;
					if (oldVersion === 0) {
						keys(globalSchema).forEach(function(tableName) {
							createTable(idbUpgradeTrans, tableName, globalSchema[tableName].primKey, globalSchema[tableName].indexes);
						});
						generateMiddlewareStacks(db, idbUpgradeTrans);
						DexiePromise.follow(function() {
							return db.on.populate.fire(trans);
						}).catch(rejectTransaction);
					} else {
						generateMiddlewareStacks(db, idbUpgradeTrans);
						return getExistingVersion(db, trans, oldVersion).then(function(oldVersion) {
							return updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans);
						}).catch(rejectTransaction);
					}
				});
			}
			function patchCurrentVersion(db, idbUpgradeTrans) {
				createMissingTables(db._dbSchema, idbUpgradeTrans);
				if (idbUpgradeTrans.db.version % 10 === 0 && !idbUpgradeTrans.objectStoreNames.contains("$meta")) idbUpgradeTrans.db.createObjectStore("$meta").add(Math.ceil(idbUpgradeTrans.db.version / 10 - 1), "version");
				var globalSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
				adjustToExistingIndexNames(db, db._dbSchema, idbUpgradeTrans);
				var diff = getSchemaDiff(globalSchema, db._dbSchema);
				var _loop_1 = function(tableChange) {
					if (tableChange.change.length || tableChange.recreate) {
						console.warn("Unable to patch indexes of table ".concat(tableChange.name, " because it has changes on the type of index or primary key."));
						return { value: void 0 };
					}
					var store = idbUpgradeTrans.objectStore(tableChange.name);
					tableChange.add.forEach(function(idx) {
						if (debug) console.debug("Dexie upgrade patch: Creating missing index ".concat(tableChange.name, ".").concat(idx.src));
						addIndex(store, idx);
					});
				};
				for (var _i = 0, _a = diff.change; _i < _a.length; _i++) {
					var state_1 = _loop_1(_a[_i]);
					if (typeof state_1 === "object") return state_1.value;
				}
			}
			function getExistingVersion(db, trans, oldVersion) {
				if (trans.storeNames.includes("$meta")) return trans.table("$meta").get("version").then(function(metaVersion) {
					return metaVersion != null ? metaVersion : oldVersion;
				});
				else return DexiePromise.resolve(oldVersion);
			}
			function updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans) {
				var queue = [];
				var versions = db._versions;
				var globalSchema = db._dbSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
				var versToRun = versions.filter(function(v) {
					return v._cfg.version >= oldVersion;
				});
				if (versToRun.length === 0) return DexiePromise.resolve();
				versToRun.forEach(function(version) {
					queue.push(function() {
						var oldSchema = globalSchema;
						var newSchema = version._cfg.dbschema;
						adjustToExistingIndexNames(db, oldSchema, idbUpgradeTrans);
						adjustToExistingIndexNames(db, newSchema, idbUpgradeTrans);
						globalSchema = db._dbSchema = newSchema;
						var diff = getSchemaDiff(oldSchema, newSchema);
						diff.add.forEach(function(tuple) {
							createTable(idbUpgradeTrans, tuple[0], tuple[1].primKey, tuple[1].indexes);
						});
						diff.change.forEach(function(change) {
							if (change.recreate) throw new exceptions.Upgrade("Not yet support for changing primary key");
							else {
								var store_1 = idbUpgradeTrans.objectStore(change.name);
								change.add.forEach(function(idx) {
									return addIndex(store_1, idx);
								});
								change.change.forEach(function(idx) {
									store_1.deleteIndex(idx.name);
									addIndex(store_1, idx);
								});
								change.del.forEach(function(idxName) {
									return store_1.deleteIndex(idxName);
								});
							}
						});
						var contentUpgrade = version._cfg.contentUpgrade;
						if (contentUpgrade && version._cfg.version > oldVersion) {
							generateMiddlewareStacks(db, idbUpgradeTrans);
							trans._memoizedTables = {};
							var upgradeSchema_1 = shallowClone(newSchema);
							diff.del.forEach(function(table) {
								upgradeSchema_1[table] = oldSchema[table];
							});
							removeTablesApi(db, [db.Transaction.prototype]);
							setApiOnPlace(db, [db.Transaction.prototype], keys(upgradeSchema_1), upgradeSchema_1);
							trans.schema = upgradeSchema_1;
							var contentUpgradeIsAsync_1 = isAsyncFunction(contentUpgrade);
							if (contentUpgradeIsAsync_1) incrementExpectedAwaits();
							var returnValue_1;
							var promiseFollowed = DexiePromise.follow(function() {
								returnValue_1 = contentUpgrade(trans);
								if (returnValue_1) {
									if (contentUpgradeIsAsync_1) {
										var decrementor = decrementExpectedAwaits.bind(null, null);
										returnValue_1.then(decrementor, decrementor);
									}
								}
							});
							return returnValue_1 && typeof returnValue_1.then === "function" ? DexiePromise.resolve(returnValue_1) : promiseFollowed.then(function() {
								return returnValue_1;
							});
						}
					});
					queue.push(function(idbtrans) {
						deleteRemovedTables(version._cfg.dbschema, idbtrans);
						removeTablesApi(db, [db.Transaction.prototype]);
						setApiOnPlace(db, [db.Transaction.prototype], db._storeNames, db._dbSchema);
						trans.schema = db._dbSchema;
					});
					queue.push(function(idbtrans) {
						if (db.idbdb.objectStoreNames.contains("$meta")) {
							if (Math.ceil(db.idbdb.version / 10) === version._cfg.version) {
								db.idbdb.deleteObjectStore("$meta");
								delete db._dbSchema.$meta;
								db._storeNames = db._storeNames.filter(function(name) {
									return name !== "$meta";
								});
							} else idbtrans.objectStore("$meta").put(version._cfg.version, "version");
						}
					});
				});
				function runQueue() {
					return queue.length ? DexiePromise.resolve(queue.shift()(trans.idbtrans)).then(runQueue) : DexiePromise.resolve();
				}
				return runQueue().then(function() {
					createMissingTables(globalSchema, idbUpgradeTrans);
				});
			}
			function getSchemaDiff(oldSchema, newSchema) {
				var diff = {
					del: [],
					add: [],
					change: []
				};
				var table;
				for (table in oldSchema) if (!newSchema[table]) diff.del.push(table);
				for (table in newSchema) {
					var oldDef = oldSchema[table], newDef = newSchema[table];
					if (!oldDef) diff.add.push([table, newDef]);
					else {
						var change = {
							name: table,
							def: newDef,
							recreate: false,
							del: [],
							add: [],
							change: []
						};
						if ("" + (oldDef.primKey.keyPath || "") !== "" + (newDef.primKey.keyPath || "") || oldDef.primKey.auto !== newDef.primKey.auto) {
							change.recreate = true;
							diff.change.push(change);
						} else {
							var oldIndexes = oldDef.idxByName;
							var newIndexes = newDef.idxByName;
							var idxName = void 0;
							for (idxName in oldIndexes) if (!newIndexes[idxName]) change.del.push(idxName);
							for (idxName in newIndexes) {
								var oldIdx = oldIndexes[idxName], newIdx = newIndexes[idxName];
								if (!oldIdx) change.add.push(newIdx);
								else if (oldIdx.src !== newIdx.src) change.change.push(newIdx);
							}
							if (change.del.length > 0 || change.add.length > 0 || change.change.length > 0) diff.change.push(change);
						}
					}
				}
				return diff;
			}
			function createTable(idbtrans, tableName, primKey, indexes) {
				var store = idbtrans.db.createObjectStore(tableName, primKey.keyPath ? {
					keyPath: primKey.keyPath,
					autoIncrement: primKey.auto
				} : { autoIncrement: primKey.auto });
				indexes.forEach(function(idx) {
					return addIndex(store, idx);
				});
				return store;
			}
			function createMissingTables(newSchema, idbtrans) {
				keys(newSchema).forEach(function(tableName) {
					if (!idbtrans.db.objectStoreNames.contains(tableName)) {
						if (debug) console.debug("Dexie: Creating missing table", tableName);
						createTable(idbtrans, tableName, newSchema[tableName].primKey, newSchema[tableName].indexes);
					}
				});
			}
			function deleteRemovedTables(newSchema, idbtrans) {
				[].slice.call(idbtrans.db.objectStoreNames).forEach(function(storeName) {
					return newSchema[storeName] == null && idbtrans.db.deleteObjectStore(storeName);
				});
			}
			function addIndex(store, idx) {
				store.createIndex(idx.name, idx.keyPath, {
					unique: idx.unique,
					multiEntry: idx.multi
				});
			}
			function buildGlobalSchema(db, idbdb, tmpTrans) {
				var globalSchema = {};
				slice(idbdb.objectStoreNames, 0).forEach(function(storeName) {
					var store = tmpTrans.objectStore(storeName);
					var keyPath = store.keyPath;
					var primKey = createIndexSpec(nameFromKeyPath(keyPath), keyPath || "", true, false, !!store.autoIncrement, keyPath && typeof keyPath !== "string", true);
					var indexes = [];
					for (var j = 0; j < store.indexNames.length; ++j) {
						var idbindex = store.index(store.indexNames[j]);
						keyPath = idbindex.keyPath;
						var index = createIndexSpec(idbindex.name, keyPath, !!idbindex.unique, !!idbindex.multiEntry, false, keyPath && typeof keyPath !== "string", false);
						indexes.push(index);
					}
					globalSchema[storeName] = createTableSchema(storeName, primKey, indexes);
				});
				return globalSchema;
			}
			function readGlobalSchema(db, idbdb, tmpTrans) {
				db.verno = idbdb.version / 10;
				var globalSchema = db._dbSchema = buildGlobalSchema(db, idbdb, tmpTrans);
				db._storeNames = slice(idbdb.objectStoreNames, 0);
				setApiOnPlace(db, [db._allTables], keys(globalSchema), globalSchema);
			}
			function verifyInstalledSchema(db, tmpTrans) {
				var diff = getSchemaDiff(buildGlobalSchema(db, db.idbdb, tmpTrans), db._dbSchema);
				return !(diff.add.length || diff.change.some(function(ch) {
					return ch.add.length || ch.change.length;
				}));
			}
			function adjustToExistingIndexNames(db, schema, idbtrans) {
				var storeNames = idbtrans.db.objectStoreNames;
				for (var i = 0; i < storeNames.length; ++i) {
					var storeName = storeNames[i];
					var store = idbtrans.objectStore(storeName);
					db._hasGetAll = "getAll" in store;
					for (var j = 0; j < store.indexNames.length; ++j) {
						var indexName = store.indexNames[j];
						var keyPath = store.index(indexName).keyPath;
						var dexieName = typeof keyPath === "string" ? keyPath : "[" + slice(keyPath).join("+") + "]";
						if (schema[storeName]) {
							var indexSpec = schema[storeName].idxByName[dexieName];
							if (indexSpec) {
								indexSpec.name = indexName;
								delete schema[storeName].idxByName[dexieName];
								schema[storeName].idxByName[indexName] = indexSpec;
							}
						}
					}
				}
				if (typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && _global.WorkerGlobalScope && _global instanceof _global.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604) db._hasGetAll = false;
			}
			function parseIndexSyntax(primKeyAndIndexes) {
				return primKeyAndIndexes.split(",").map(function(index, indexNum) {
					var _a;
					var typeSplit = index.split(":");
					var type = (_a = typeSplit[1]) === null || _a === void 0 ? void 0 : _a.trim();
					index = typeSplit[0].trim();
					var name = index.replace(/([&*]|\+\+)/g, "");
					var keyPath = /^\[/.test(name) ? name.match(/^\[(.*)\]$/)[1].split("+") : name;
					return createIndexSpec(name, keyPath || null, /\&/.test(index), /\*/.test(index), /\+\+/.test(index), isArray(keyPath), indexNum === 0, type);
				});
			}
			var Version = function() {
				function Version() {}
				Version.prototype._createTableSchema = function(name, primKey, indexes) {
					return createTableSchema(name, primKey, indexes);
				};
				Version.prototype._parseIndexSyntax = function(primKeyAndIndexes) {
					return parseIndexSyntax(primKeyAndIndexes);
				};
				Version.prototype._parseStoresSpec = function(stores, outSchema) {
					var _this = this;
					keys(stores).forEach(function(tableName) {
						if (stores[tableName] !== null) {
							var indexes = _this._parseIndexSyntax(stores[tableName]);
							var primKey = indexes.shift();
							if (!primKey) throw new exceptions.Schema("Invalid schema for table " + tableName + ": " + stores[tableName]);
							primKey.unique = true;
							if (primKey.multi) throw new exceptions.Schema("Primary key cannot be multiEntry*");
							indexes.forEach(function(idx) {
								if (idx.auto) throw new exceptions.Schema("Only primary key can be marked as autoIncrement (++)");
								if (!idx.keyPath) throw new exceptions.Schema("Index must have a name and cannot be an empty string");
							});
							outSchema[tableName] = _this._createTableSchema(tableName, primKey, indexes);
						}
					});
				};
				Version.prototype.stores = function(stores) {
					var db = this.db;
					this._cfg.storesSource = this._cfg.storesSource ? extend(this._cfg.storesSource, stores) : stores;
					var versions = db._versions;
					var storesSpec = {};
					var dbschema = {};
					versions.forEach(function(version) {
						extend(storesSpec, version._cfg.storesSource);
						dbschema = version._cfg.dbschema = {};
						version._parseStoresSpec(storesSpec, dbschema);
					});
					db._dbSchema = dbschema;
					removeTablesApi(db, [
						db._allTables,
						db,
						db.Transaction.prototype
					]);
					setApiOnPlace(db, [
						db._allTables,
						db,
						db.Transaction.prototype,
						this._cfg.tables
					], keys(dbschema), dbschema);
					db._storeNames = keys(dbschema);
					return this;
				};
				Version.prototype.upgrade = function(upgradeFunction) {
					this._cfg.contentUpgrade = promisableChain(this._cfg.contentUpgrade || nop, upgradeFunction);
					return this;
				};
				return Version;
			}();
			function createVersionConstructor(db) {
				return makeClassConstructor(Version.prototype, function Version(versionNumber) {
					this.db = db;
					this._cfg = {
						version: versionNumber,
						storesSource: null,
						dbschema: {},
						tables: {},
						contentUpgrade: null
					};
				});
			}
			var connections = createConnectionsManager();
			function createConnectionsManager() {
				if (typeof FinalizationRegistry !== "undefined" && typeof WeakRef !== "undefined") {
					var _refs_1 = /* @__PURE__ */ new Set();
					var _registry_1 = new FinalizationRegistry(function(ref) {
						_refs_1.delete(ref);
					});
					var toArray = function() {
						return Array.from(_refs_1).map(function(ref) {
							return ref.deref();
						}).filter(function(db) {
							return db !== void 0;
						});
					};
					var add = function(db) {
						var ref = new WeakRef(db._novip);
						_refs_1.add(ref);
						_registry_1.register(db._novip, ref, ref);
						if (_refs_1.size > db._options.maxConnections) {
							var oldestRef = _refs_1.values().next().value;
							_refs_1.delete(oldestRef);
							_registry_1.unregister(oldestRef);
						}
					};
					var remove = function(db) {
						if (!db) return;
						var iterator = _refs_1.values();
						var result = iterator.next();
						while (!result.done) {
							var ref = result.value;
							if (ref.deref() === db._novip) {
								_refs_1.delete(ref);
								_registry_1.unregister(ref);
								return;
							}
							result = iterator.next();
						}
					};
					return {
						toArray,
						add,
						remove
					};
				} else {
					var connections_1 = [];
					var toArray = function() {
						return connections_1;
					};
					var add = function(db) {
						connections_1.push(db._novip);
					};
					var remove = function(db) {
						if (!db) return;
						var index = connections_1.indexOf(db._novip);
						if (index !== -1) connections_1.splice(index, 1);
					};
					return {
						toArray,
						add,
						remove
					};
				}
			}
			function getDbNamesTable(indexedDB, IDBKeyRange) {
				var dbNamesDB = indexedDB["_dbNamesDB"];
				if (!dbNamesDB) {
					dbNamesDB = indexedDB["_dbNamesDB"] = new Dexie$1(DBNAMES_DB, {
						addons: [],
						indexedDB,
						IDBKeyRange
					});
					dbNamesDB.version(1).stores({ dbnames: "name" });
				}
				return dbNamesDB.table("dbnames");
			}
			function hasDatabasesNative(indexedDB) {
				return indexedDB && typeof indexedDB.databases === "function";
			}
			function getDatabaseNames(_a) {
				var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
				return hasDatabasesNative(indexedDB) ? Promise.resolve(indexedDB.databases()).then(function(infos) {
					return infos.map(function(info) {
						return info.name;
					}).filter(function(name) {
						return name !== DBNAMES_DB;
					});
				}) : getDbNamesTable(indexedDB, IDBKeyRange).toCollection().primaryKeys();
			}
			function _onDatabaseCreated(_a, name) {
				var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
				!hasDatabasesNative(indexedDB) && name !== DBNAMES_DB && getDbNamesTable(indexedDB, IDBKeyRange).put({ name }).catch(nop);
			}
			function _onDatabaseDeleted(_a, name) {
				var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
				!hasDatabasesNative(indexedDB) && name !== DBNAMES_DB && getDbNamesTable(indexedDB, IDBKeyRange).delete(name).catch(nop);
			}
			function vip(fn) {
				return newScope(function() {
					PSD.letThrough = true;
					return fn();
				});
			}
			function idbReady() {
				if (!(!navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent)) || !indexedDB.databases) return Promise.resolve();
				var intervalId;
				return new Promise(function(resolve) {
					var tryIdb = function() {
						return indexedDB.databases().finally(resolve);
					};
					intervalId = setInterval(tryIdb, 100);
					tryIdb();
				}).finally(function() {
					return clearInterval(intervalId);
				});
			}
			var _a;
			function isEmptyRange(node) {
				return !("from" in node);
			}
			var RangeSet = function(fromOrTree, to) {
				if (this) extend(this, arguments.length ? {
					d: 1,
					from: fromOrTree,
					to: arguments.length > 1 ? to : fromOrTree
				} : { d: 0 });
				else {
					var rv = new RangeSet();
					if (fromOrTree && "d" in fromOrTree) extend(rv, fromOrTree);
					return rv;
				}
			};
			props(RangeSet.prototype, (_a = {
				add: function(rangeSet) {
					mergeRanges(this, rangeSet);
					return this;
				},
				addKey: function(key) {
					addRange(this, key, key);
					return this;
				},
				addKeys: function(keys) {
					var _this = this;
					keys.forEach(function(key) {
						return addRange(_this, key, key);
					});
					return this;
				},
				hasKey: function(key) {
					var node = getRangeSetIterator(this).next(key).value;
					return node && cmp(node.from, key) <= 0 && cmp(node.to, key) >= 0;
				}
			}, _a[iteratorSymbol] = function() {
				return getRangeSetIterator(this);
			}, _a));
			function addRange(target, from, to) {
				var diff = cmp(from, to);
				if (isNaN(diff)) return;
				if (diff > 0) throw RangeError();
				if (isEmptyRange(target)) return extend(target, {
					from,
					to,
					d: 1
				});
				var left = target.l;
				var right = target.r;
				if (cmp(to, target.from) < 0) {
					left ? addRange(left, from, to) : target.l = {
						from,
						to,
						d: 1,
						l: null,
						r: null
					};
					return rebalance(target);
				}
				if (cmp(from, target.to) > 0) {
					right ? addRange(right, from, to) : target.r = {
						from,
						to,
						d: 1,
						l: null,
						r: null
					};
					return rebalance(target);
				}
				if (cmp(from, target.from) < 0) {
					target.from = from;
					target.l = null;
					target.d = right ? right.d + 1 : 1;
				}
				if (cmp(to, target.to) > 0) {
					target.to = to;
					target.r = null;
					target.d = target.l ? target.l.d + 1 : 1;
				}
				var rightWasCutOff = !target.r;
				if (left && !target.l) mergeRanges(target, left);
				if (right && rightWasCutOff) mergeRanges(target, right);
			}
			function mergeRanges(target, newSet) {
				function _addRangeSet(target, _a) {
					var from = _a.from, to = _a.to, l = _a.l, r = _a.r;
					addRange(target, from, to);
					if (l) _addRangeSet(target, l);
					if (r) _addRangeSet(target, r);
				}
				if (!isEmptyRange(newSet)) _addRangeSet(target, newSet);
			}
			function rangesOverlap(rangeSet1, rangeSet2) {
				var i1 = getRangeSetIterator(rangeSet2);
				var nextResult1 = i1.next();
				if (nextResult1.done) return false;
				var a = nextResult1.value;
				var i2 = getRangeSetIterator(rangeSet1);
				var nextResult2 = i2.next(a.from);
				var b = nextResult2.value;
				while (!nextResult1.done && !nextResult2.done) {
					if (cmp(b.from, a.to) <= 0 && cmp(b.to, a.from) >= 0) return true;
					cmp(a.from, b.from) < 0 ? a = (nextResult1 = i1.next(b.from)).value : b = (nextResult2 = i2.next(a.from)).value;
				}
				return false;
			}
			function getRangeSetIterator(node) {
				var state = isEmptyRange(node) ? null : {
					s: 0,
					n: node
				};
				return { next: function(key) {
					var keyProvided = arguments.length > 0;
					while (state) switch (state.s) {
						case 0:
							state.s = 1;
							if (keyProvided) while (state.n.l && cmp(key, state.n.from) < 0) state = {
								up: state,
								n: state.n.l,
								s: 1
							};
							else while (state.n.l) state = {
								up: state,
								n: state.n.l,
								s: 1
							};
						case 1:
							state.s = 2;
							if (!keyProvided || cmp(key, state.n.to) <= 0) return {
								value: state.n,
								done: false
							};
						case 2: if (state.n.r) {
							state.s = 3;
							state = {
								up: state,
								n: state.n.r,
								s: 0
							};
							continue;
						}
						case 3: state = state.up;
					}
					return { done: true };
				} };
			}
			function rebalance(target) {
				var _a, _b;
				var diff = (((_a = target.r) === null || _a === void 0 ? void 0 : _a.d) || 0) - (((_b = target.l) === null || _b === void 0 ? void 0 : _b.d) || 0);
				var r = diff > 1 ? "r" : diff < -1 ? "l" : "";
				if (r) {
					var l = r === "r" ? "l" : "r";
					var rootClone = __assign({}, target);
					var oldRootRight = target[r];
					target.from = oldRootRight.from;
					target.to = oldRootRight.to;
					target[r] = oldRootRight[r];
					rootClone[r] = oldRootRight[l];
					target[l] = rootClone;
					rootClone.d = computeDepth(rootClone);
				}
				target.d = computeDepth(target);
			}
			function computeDepth(_a) {
				var r = _a.r, l = _a.l;
				return (r ? l ? Math.max(r.d, l.d) : r.d : l ? l.d : 0) + 1;
			}
			function extendObservabilitySet(target, newSet) {
				keys(newSet).forEach(function(part) {
					if (target[part]) mergeRanges(target[part], newSet[part]);
					else target[part] = cloneSimpleObjectTree(newSet[part]);
				});
				return target;
			}
			function obsSetsOverlap(os1, os2) {
				return os1.all || os2.all || Object.keys(os1).some(function(key) {
					return os2[key] && rangesOverlap(os2[key], os1[key]);
				});
			}
			var cache = {};
			var unsignaledParts = {};
			var isTaskEnqueued = false;
			function signalSubscribersLazily(part, optimistic) {
				extendObservabilitySet(unsignaledParts, part);
				if (!isTaskEnqueued) {
					isTaskEnqueued = true;
					setTimeout(function() {
						isTaskEnqueued = false;
						var parts = unsignaledParts;
						unsignaledParts = {};
						signalSubscribersNow(parts, false);
					}, 0);
				}
			}
			function signalSubscribersNow(updatedParts, deleteAffectedCacheEntries) {
				if (deleteAffectedCacheEntries === void 0) deleteAffectedCacheEntries = false;
				var queriesToSignal = /* @__PURE__ */ new Set();
				if (updatedParts.all) for (var _i = 0, _a = Object.values(cache); _i < _a.length; _i++) {
					var tblCache = _a[_i];
					collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
				}
				else for (var key in updatedParts) {
					var parts = /^idb\:\/\/(.*)\/(.*)\//.exec(key);
					if (parts) {
						var dbName = parts[1], tableName = parts[2];
						var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
						if (tblCache) collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
					}
				}
				queriesToSignal.forEach(function(requery) {
					return requery();
				});
			}
			function collectTableSubscribers(tblCache, updatedParts, outQueriesToSignal, deleteAffectedCacheEntries) {
				var updatedEntryLists = [];
				for (var _i = 0, _a = Object.entries(tblCache.queries.query); _i < _a.length; _i++) {
					var _b = _a[_i], indexName = _b[0], entries = _b[1];
					var filteredEntries = [];
					for (var _c = 0, entries_1 = entries; _c < entries_1.length; _c++) {
						var entry = entries_1[_c];
						if (obsSetsOverlap(updatedParts, entry.obsSet)) entry.subscribers.forEach(function(requery) {
							return outQueriesToSignal.add(requery);
						});
						else if (deleteAffectedCacheEntries) filteredEntries.push(entry);
					}
					if (deleteAffectedCacheEntries) updatedEntryLists.push([indexName, filteredEntries]);
				}
				if (deleteAffectedCacheEntries) for (var _d = 0, updatedEntryLists_1 = updatedEntryLists; _d < updatedEntryLists_1.length; _d++) {
					var _e = updatedEntryLists_1[_d], indexName = _e[0], filteredEntries = _e[1];
					tblCache.queries.query[indexName] = filteredEntries;
				}
			}
			function dexieOpen(db) {
				var state = db._state;
				var indexedDB = db._deps.indexedDB;
				if (state.isBeingOpened || db.idbdb) return state.dbReadyPromise.then(function() {
					return state.dbOpenError ? rejection(state.dbOpenError) : db;
				});
				state.isBeingOpened = true;
				state.dbOpenError = null;
				state.openComplete = false;
				var openCanceller = state.openCanceller;
				var nativeVerToOpen = Math.round(db.verno * 10);
				var schemaPatchMode = false;
				function throwIfCancelled() {
					if (state.openCanceller !== openCanceller) throw new exceptions.DatabaseClosed("db.open() was cancelled");
				}
				var resolveDbReady = state.dbReadyResolve, upgradeTransaction = null, wasCreated = false;
				var tryOpenDB = function() {
					return new DexiePromise(function(resolve, reject) {
						throwIfCancelled();
						if (!indexedDB) throw new exceptions.MissingAPI();
						var dbName = db.name;
						var req = state.autoSchema || !nativeVerToOpen ? indexedDB.open(dbName) : indexedDB.open(dbName, nativeVerToOpen);
						if (!req) throw new exceptions.MissingAPI();
						req.onerror = eventRejectHandler(reject);
						req.onblocked = wrap(db._fireOnBlocked);
						req.onupgradeneeded = wrap(function(e) {
							upgradeTransaction = req.transaction;
							if (state.autoSchema && !db._options.allowEmptyDB) {
								req.onerror = preventDefault;
								upgradeTransaction.abort();
								req.result.close();
								var delreq = indexedDB.deleteDatabase(dbName);
								delreq.onsuccess = delreq.onerror = wrap(function() {
									reject(new exceptions.NoSuchDatabase("Database ".concat(dbName, " doesnt exist")));
								});
							} else {
								upgradeTransaction.onerror = eventRejectHandler(reject);
								var oldVer = e.oldVersion > Math.pow(2, 62) ? 0 : e.oldVersion;
								wasCreated = oldVer < 1;
								db.idbdb = req.result;
								if (schemaPatchMode) patchCurrentVersion(db, upgradeTransaction);
								runUpgraders(db, oldVer / 10, upgradeTransaction, reject);
							}
						}, reject);
						req.onsuccess = wrap(function() {
							upgradeTransaction = null;
							var idbdb = db.idbdb = req.result;
							var objectStoreNames = slice(idbdb.objectStoreNames);
							if (objectStoreNames.length > 0) try {
								var tmpTrans = idbdb.transaction(safariMultiStoreFix(objectStoreNames), "readonly");
								if (state.autoSchema) readGlobalSchema(db, idbdb, tmpTrans);
								else {
									adjustToExistingIndexNames(db, db._dbSchema, tmpTrans);
									if (!verifyInstalledSchema(db, tmpTrans) && !schemaPatchMode) {
										console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.");
										idbdb.close();
										nativeVerToOpen = idbdb.version + 1;
										schemaPatchMode = true;
										return resolve(tryOpenDB());
									}
								}
								generateMiddlewareStacks(db, tmpTrans);
							} catch (e) {}
							connections.add(db);
							idbdb.onversionchange = wrap(function(ev) {
								state.vcFired = true;
								db.on("versionchange").fire(ev);
							});
							idbdb.onclose = wrap(function() {
								db.close({ disableAutoOpen: false });
							});
							if (wasCreated) _onDatabaseCreated(db._deps, dbName);
							resolve();
						}, reject);
					}).catch(function(err) {
						switch (err === null || err === void 0 ? void 0 : err.name) {
							case "UnknownError":
								if (state.PR1398_maxLoop > 0) {
									state.PR1398_maxLoop--;
									console.warn("Dexie: Workaround for Chrome UnknownError on open()");
									return tryOpenDB();
								}
								break;
							case "VersionError": if (nativeVerToOpen > 0) {
								nativeVerToOpen = 0;
								return tryOpenDB();
							}
						}
						return DexiePromise.reject(err);
					});
				};
				var useSafari14Workaround = typeof navigator !== "undefined" && !!indexedDB && indexedDB === _global.indexedDB;
				return DexiePromise.race([openCanceller, (useSafari14Workaround ? idbReady() : DexiePromise.resolve()).then(tryOpenDB)]).then(function() {
					throwIfCancelled();
					state.onReadyBeingFired = [];
					return DexiePromise.resolve(vip(function() {
						return db.on.ready.fire(db.vip);
					})).then(function fireRemainders() {
						if (state.onReadyBeingFired.length > 0) {
							var remainders_1 = state.onReadyBeingFired.reduce(promisableChain, nop);
							state.onReadyBeingFired = [];
							return DexiePromise.resolve(vip(function() {
								return remainders_1(db.vip);
							})).then(fireRemainders);
						}
					});
				}).finally(function() {
					if (state.openCanceller === openCanceller) {
						state.onReadyBeingFired = null;
						state.isBeingOpened = false;
					}
				}).catch(function(err) {
					state.dbOpenError = err;
					try {
						upgradeTransaction && upgradeTransaction.abort();
					} catch (_a) {}
					if (openCanceller === state.openCanceller) db._close();
					return rejection(err);
				}).finally(function() {
					state.openComplete = true;
					resolveDbReady();
				}).then(function() {
					if (wasCreated) {
						var everything_1 = {};
						db.tables.forEach(function(table) {
							table.schema.indexes.forEach(function(idx) {
								if (idx.name) everything_1["idb://".concat(db.name, "/").concat(table.name, "/").concat(idx.name)] = new RangeSet(-1e400, [[[]]]);
							});
							everything_1["idb://".concat(db.name, "/").concat(table.name, "/")] = everything_1["idb://".concat(db.name, "/").concat(table.name, "/:dels")] = new RangeSet(-1e400, [[[]]]);
						});
						globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME).fire(everything_1);
						signalSubscribersNow(everything_1, true);
					}
					return db;
				});
			}
			function awaitIterator(iterator) {
				var callNext = function(result) {
					return iterator.next(result);
				}, doThrow = function(error) {
					return iterator.throw(error);
				}, onSuccess = step(callNext), onError = step(doThrow);
				function step(getNext) {
					return function(val) {
						var next = getNext(val), value = next.value;
						return next.done ? value : !value || typeof value.then !== "function" ? isArray(value) ? Promise.all(value).then(onSuccess, onError) : onSuccess(value) : value.then(onSuccess, onError);
					};
				}
				return step(callNext)();
			}
			function extractTransactionArgs(mode, _tableArgs_, scopeFunc) {
				var i = arguments.length;
				if (i < 2) throw new exceptions.InvalidArgument("Too few arguments");
				var args = new Array(i - 1);
				while (--i) args[i - 1] = arguments[i];
				scopeFunc = args.pop();
				return [
					mode,
					flatten(args),
					scopeFunc
				];
			}
			function enterTransactionScope(db, mode, storeNames, parentTransaction, scopeFunc) {
				return DexiePromise.resolve().then(function() {
					var transless = PSD.transless || PSD;
					var trans = db._createTransaction(mode, storeNames, db._dbSchema, parentTransaction);
					trans.explicit = true;
					var zoneProps = {
						trans,
						transless
					};
					if (parentTransaction) trans.idbtrans = parentTransaction.idbtrans;
					else try {
						trans.create();
						trans.idbtrans._explicit = true;
						db._state.PR1398_maxLoop = 3;
					} catch (ex) {
						if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
							console.warn("Dexie: Need to reopen db");
							db.close({ disableAutoOpen: false });
							return db.open().then(function() {
								return enterTransactionScope(db, mode, storeNames, null, scopeFunc);
							});
						}
						return rejection(ex);
					}
					var scopeFuncIsAsync = isAsyncFunction(scopeFunc);
					if (scopeFuncIsAsync) incrementExpectedAwaits();
					var returnValue;
					var promiseFollowed = DexiePromise.follow(function() {
						returnValue = scopeFunc.call(trans, trans);
						if (returnValue) {
							if (scopeFuncIsAsync) {
								var decrementor = decrementExpectedAwaits.bind(null, null);
								returnValue.then(decrementor, decrementor);
							} else if (typeof returnValue.next === "function" && typeof returnValue.throw === "function") returnValue = awaitIterator(returnValue);
						}
					}, zoneProps);
					return (returnValue && typeof returnValue.then === "function" ? DexiePromise.resolve(returnValue).then(function(x) {
						return trans.active ? x : rejection(new exceptions.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
					}) : promiseFollowed.then(function() {
						return returnValue;
					})).then(function(x) {
						if (parentTransaction) trans._resolve();
						return trans._completion.then(function() {
							return x;
						});
					}).catch(function(e) {
						trans._reject(e);
						return rejection(e);
					});
				});
			}
			function pad(a, value, count) {
				var result = isArray(a) ? a.slice() : [a];
				for (var i = 0; i < count; ++i) result.push(value);
				return result;
			}
			function createVirtualIndexMiddleware(down) {
				return __assign(__assign({}, down), { table: function(tableName) {
					var table = down.table(tableName);
					var schema = table.schema;
					var indexLookup = Object.create(null);
					var allVirtualIndexes = [];
					function addVirtualIndexes(keyPath, keyTail, lowLevelIndex) {
						var keyPathAlias = getKeyPathAlias(keyPath);
						var indexList = indexLookup[keyPathAlias] = indexLookup[keyPathAlias] || [];
						var keyLength = keyPath == null ? 0 : typeof keyPath === "string" ? 1 : keyPath.length;
						var isVirtual = keyTail > 0;
						var virtualIndex = __assign(__assign({}, lowLevelIndex), {
							name: isVirtual ? "".concat(keyPathAlias, "(virtual-from:").concat(lowLevelIndex.name, ")") : lowLevelIndex.name,
							lowLevelIndex,
							isVirtual,
							keyTail,
							keyLength,
							extractKey: getKeyExtractor(keyPath),
							unique: !isVirtual && lowLevelIndex.unique
						});
						indexList.push(virtualIndex);
						if (!virtualIndex.isPrimaryKey) allVirtualIndexes.push(virtualIndex);
						if (keyLength > 1) addVirtualIndexes(keyLength === 2 ? keyPath[0] : keyPath.slice(0, keyLength - 1), keyTail + 1, lowLevelIndex);
						indexList.sort(function(a, b) {
							return a.keyTail - b.keyTail;
						});
						return virtualIndex;
					}
					var primaryKey = addVirtualIndexes(schema.primaryKey.keyPath, 0, schema.primaryKey);
					indexLookup[":id"] = [primaryKey];
					for (var _i = 0, _a = schema.indexes; _i < _a.length; _i++) {
						var index = _a[_i];
						addVirtualIndexes(index.keyPath, 0, index);
					}
					function findBestIndex(keyPath) {
						var result = indexLookup[getKeyPathAlias(keyPath)];
						return result && result[0];
					}
					function translateRange(range, keyTail) {
						return {
							type: range.type === 1 ? 2 : range.type,
							lower: pad(range.lower, range.lowerOpen ? down.MAX_KEY : down.MIN_KEY, keyTail),
							lowerOpen: true,
							upper: pad(range.upper, range.upperOpen ? down.MIN_KEY : down.MAX_KEY, keyTail),
							upperOpen: true
						};
					}
					function translateRequest(req) {
						var index = req.query.index;
						return index.isVirtual ? __assign(__assign({}, req), { query: {
							index: index.lowLevelIndex,
							range: translateRange(req.query.range, index.keyTail)
						} }) : req;
					}
					return __assign(__assign({}, table), {
						schema: __assign(__assign({}, schema), {
							primaryKey,
							indexes: allVirtualIndexes,
							getIndexByKeyPath: findBestIndex
						}),
						count: function(req) {
							return table.count(translateRequest(req));
						},
						query: function(req) {
							return table.query(translateRequest(req));
						},
						openCursor: function(req) {
							var _a = req.query.index, keyTail = _a.keyTail, isVirtual = _a.isVirtual, keyLength = _a.keyLength;
							if (!isVirtual) return table.openCursor(req);
							function createVirtualCursor(cursor) {
								function _continue(key) {
									key != null ? cursor.continue(pad(key, req.reverse ? down.MAX_KEY : down.MIN_KEY, keyTail)) : req.unique ? cursor.continue(cursor.key.slice(0, keyLength).concat(req.reverse ? down.MIN_KEY : down.MAX_KEY, keyTail)) : cursor.continue();
								}
								return Object.create(cursor, {
									continue: { value: _continue },
									continuePrimaryKey: { value: function(key, primaryKey) {
										cursor.continuePrimaryKey(pad(key, down.MAX_KEY, keyTail), primaryKey);
									} },
									primaryKey: { get: function() {
										return cursor.primaryKey;
									} },
									key: { get: function() {
										var key = cursor.key;
										return keyLength === 1 ? key[0] : key.slice(0, keyLength);
									} },
									value: { get: function() {
										return cursor.value;
									} }
								});
							}
							return table.openCursor(translateRequest(req)).then(function(cursor) {
								return cursor && createVirtualCursor(cursor);
							});
						}
					});
				} });
			}
			var virtualIndexMiddleware = {
				stack: "dbcore",
				name: "VirtualIndexMiddleware",
				level: 1,
				create: createVirtualIndexMiddleware
			};
			function getObjectDiff(a, b, rv, prfx) {
				rv = rv || {};
				prfx = prfx || "";
				keys(a).forEach(function(prop) {
					if (!hasOwn(b, prop)) rv[prfx + prop] = void 0;
					else {
						var ap = a[prop], bp = b[prop];
						if (typeof ap === "object" && typeof bp === "object" && ap && bp) {
							var apTypeName = toStringTag(ap);
							if (apTypeName !== toStringTag(bp)) rv[prfx + prop] = b[prop];
							else if (apTypeName === "Object") getObjectDiff(ap, bp, rv, prfx + prop + ".");
							else if (ap !== bp) rv[prfx + prop] = b[prop];
						} else if (ap !== bp) rv[prfx + prop] = b[prop];
					}
				});
				keys(b).forEach(function(prop) {
					if (!hasOwn(a, prop)) rv[prfx + prop] = b[prop];
				});
				return rv;
			}
			function getEffectiveKeys(primaryKey, req) {
				if (req.type === "delete") return req.keys;
				return req.keys || req.values.map(primaryKey.extractKey);
			}
			var hooksMiddleware = {
				stack: "dbcore",
				name: "HooksMiddleware",
				level: 2,
				create: function(downCore) {
					return __assign(__assign({}, downCore), { table: function(tableName) {
						var downTable = downCore.table(tableName);
						var primaryKey = downTable.schema.primaryKey;
						return __assign(__assign({}, downTable), { mutate: function(req) {
							var dxTrans = PSD.trans;
							var _a = dxTrans.table(tableName).hook, deleting = _a.deleting, creating = _a.creating, updating = _a.updating;
							switch (req.type) {
								case "add":
									if (creating.fire === nop) break;
									return dxTrans._promise("readwrite", function() {
										return addPutOrDelete(req);
									}, true);
								case "put":
									if (creating.fire === nop && updating.fire === nop) break;
									return dxTrans._promise("readwrite", function() {
										return addPutOrDelete(req);
									}, true);
								case "delete":
									if (deleting.fire === nop) break;
									return dxTrans._promise("readwrite", function() {
										return addPutOrDelete(req);
									}, true);
								case "deleteRange":
									if (deleting.fire === nop) break;
									return dxTrans._promise("readwrite", function() {
										return deleteRange(req);
									}, true);
							}
							return downTable.mutate(req);
							function addPutOrDelete(req) {
								var dxTrans = PSD.trans;
								var keys = req.keys || getEffectiveKeys(primaryKey, req);
								if (!keys) throw new Error("Keys missing");
								req = req.type === "add" || req.type === "put" ? __assign(__assign({}, req), { keys }) : __assign({}, req);
								if (req.type !== "delete") req.values = __spreadArray([], req.values, true);
								if (req.keys) req.keys = __spreadArray([], req.keys, true);
								return getExistingValues(downTable, req, keys).then(function(existingValues) {
									var contexts = keys.map(function(key, i) {
										var existingValue = existingValues[i];
										var ctx = {
											onerror: null,
											onsuccess: null
										};
										if (req.type === "delete") deleting.fire.call(ctx, key, existingValue, dxTrans);
										else if (req.type === "add" || existingValue === void 0) {
											var generatedPrimaryKey = creating.fire.call(ctx, key, req.values[i], dxTrans);
											if (key == null && generatedPrimaryKey != null) {
												key = generatedPrimaryKey;
												req.keys[i] = key;
												if (!primaryKey.outbound) setByKeyPath(req.values[i], primaryKey.keyPath, key);
											}
										} else {
											var objectDiff = getObjectDiff(existingValue, req.values[i]);
											var additionalChanges_1 = updating.fire.call(ctx, objectDiff, key, existingValue, dxTrans);
											if (additionalChanges_1) {
												var requestedValue_1 = req.values[i];
												Object.keys(additionalChanges_1).forEach(function(keyPath) {
													if (hasOwn(requestedValue_1, keyPath)) requestedValue_1[keyPath] = additionalChanges_1[keyPath];
													else setByKeyPath(requestedValue_1, keyPath, additionalChanges_1[keyPath]);
												});
											}
										}
										return ctx;
									});
									return downTable.mutate(req).then(function(_a) {
										var failures = _a.failures, results = _a.results, numFailures = _a.numFailures, lastResult = _a.lastResult;
										for (var i = 0; i < keys.length; ++i) {
											var primKey = results ? results[i] : keys[i];
											var ctx = contexts[i];
											if (primKey == null) ctx.onerror && ctx.onerror(failures[i]);
											else ctx.onsuccess && ctx.onsuccess(req.type === "put" && existingValues[i] ? req.values[i] : primKey);
										}
										return {
											failures,
											results,
											numFailures,
											lastResult
										};
									}).catch(function(error) {
										contexts.forEach(function(ctx) {
											return ctx.onerror && ctx.onerror(error);
										});
										return Promise.reject(error);
									});
								});
							}
							function deleteRange(req) {
								return deleteNextChunk(req.trans, req.range, 1e4);
							}
							function deleteNextChunk(trans, range, limit) {
								return downTable.query({
									trans,
									values: false,
									query: {
										index: primaryKey,
										range
									},
									limit
								}).then(function(_a) {
									var result = _a.result;
									return addPutOrDelete({
										type: "delete",
										keys: result,
										trans
									}).then(function(res) {
										if (res.numFailures > 0) return Promise.reject(res.failures[0]);
										if (result.length < limit) return {
											failures: [],
											numFailures: 0,
											lastResult: void 0
										};
										else return deleteNextChunk(trans, __assign(__assign({}, range), {
											lower: result[result.length - 1],
											lowerOpen: true
										}), limit);
									});
								});
							}
						} });
					} });
				}
			};
			function getExistingValues(table, req, effectiveKeys) {
				return req.type === "add" ? Promise.resolve([]) : table.getMany({
					trans: req.trans,
					keys: effectiveKeys,
					cache: "immutable"
				});
			}
			function getFromTransactionCache(keys, cache, clone) {
				try {
					if (!cache) return null;
					if (cache.keys.length < keys.length) return null;
					var result = [];
					for (var i = 0, j = 0; i < cache.keys.length && j < keys.length; ++i) {
						if (cmp(cache.keys[i], keys[j]) !== 0) continue;
						result.push(clone ? deepClone(cache.values[i]) : cache.values[i]);
						++j;
					}
					return result.length === keys.length ? result : null;
				} catch (_a) {
					return null;
				}
			}
			var cacheExistingValuesMiddleware = {
				stack: "dbcore",
				level: -1,
				create: function(core) {
					return { table: function(tableName) {
						var table = core.table(tableName);
						return __assign(__assign({}, table), {
							getMany: function(req) {
								if (!req.cache) return table.getMany(req);
								var cachedResult = getFromTransactionCache(req.keys, req.trans["_cache"], req.cache === "clone");
								if (cachedResult) return DexiePromise.resolve(cachedResult);
								return table.getMany(req).then(function(res) {
									req.trans["_cache"] = {
										keys: req.keys,
										values: req.cache === "clone" ? deepClone(res) : res
									};
									return res;
								});
							},
							mutate: function(req) {
								if (req.type !== "add") req.trans["_cache"] = null;
								return table.mutate(req);
							}
						});
					} };
				}
			};
			function isCachableContext(ctx, table) {
				return ctx.trans.mode === "readonly" && !!ctx.subscr && !ctx.trans.explicit && ctx.trans.db._options.cache !== "disabled" && !table.schema.primaryKey.outbound;
			}
			function isCachableRequest(type, req) {
				switch (type) {
					case "query": return req.values && !req.unique;
					case "get": return false;
					case "getMany": return false;
					case "count": return false;
					case "openCursor": return false;
				}
			}
			var observabilityMiddleware = {
				stack: "dbcore",
				level: 0,
				name: "Observability",
				create: function(core) {
					var dbName = core.schema.name;
					var FULL_RANGE = new RangeSet(core.MIN_KEY, core.MAX_KEY);
					return __assign(__assign({}, core), {
						transaction: function(stores, mode, options) {
							if (PSD.subscr && mode !== "readonly") throw new exceptions.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(PSD.querier));
							return core.transaction(stores, mode, options);
						},
						table: function(tableName) {
							var table = core.table(tableName);
							var schema = table.schema;
							var primaryKey = schema.primaryKey, indexes = schema.indexes;
							var extractKey = primaryKey.extractKey, outbound = primaryKey.outbound;
							var indexesWithAutoIncPK = primaryKey.autoIncrement && indexes.filter(function(index) {
								return index.compound && index.keyPath.includes(primaryKey.keyPath);
							});
							var tableClone = __assign(__assign({}, table), { mutate: function(req) {
								var _a, _b;
								var trans = req.trans;
								var mutatedParts = req.mutatedParts || (req.mutatedParts = {});
								var getRangeSet = function(indexName) {
									var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
									return mutatedParts[part] || (mutatedParts[part] = new RangeSet());
								};
								var pkRangeSet = getRangeSet("");
								var delsRangeSet = getRangeSet(":dels");
								var type = req.type;
								var _c = req.type === "deleteRange" ? [req.range] : req.type === "delete" ? [req.keys] : req.values.length < 50 ? [getEffectiveKeys(primaryKey, req).filter(function(id) {
									return id != null;
								}), req.values] : [], keys = _c[0], newObjs = _c[1];
								var oldCache = req.trans["_cache"];
								if (isArray(keys)) {
									pkRangeSet.addKeys(keys);
									var oldObjs = type === "delete" || keys.length === newObjs.length ? getFromTransactionCache(keys, oldCache) : null;
									if (!oldObjs) delsRangeSet.addKeys(keys);
									if (oldObjs || newObjs) trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs);
								} else if (keys) {
									var range = {
										from: (_a = keys.lower) !== null && _a !== void 0 ? _a : core.MIN_KEY,
										to: (_b = keys.upper) !== null && _b !== void 0 ? _b : core.MAX_KEY
									};
									delsRangeSet.add(range);
									pkRangeSet.add(range);
								} else {
									pkRangeSet.add(FULL_RANGE);
									delsRangeSet.add(FULL_RANGE);
									schema.indexes.forEach(function(idx) {
										return getRangeSet(idx.name).add(FULL_RANGE);
									});
								}
								return table.mutate(req).then(function(res) {
									if (keys && (req.type === "add" || req.type === "put")) {
										pkRangeSet.addKeys(res.results);
										if (indexesWithAutoIncPK) indexesWithAutoIncPK.forEach(function(idx) {
											var idxVals = req.values.map(function(v) {
												return idx.extractKey(v);
											});
											var pkPos = idx.keyPath.findIndex(function(prop) {
												return prop === primaryKey.keyPath;
											});
											for (var i = 0, len = res.results.length; i < len; ++i) idxVals[i][pkPos] = res.results[i];
											getRangeSet(idx.name).addKeys(idxVals);
										});
									}
									trans.mutatedParts = extendObservabilitySet(trans.mutatedParts || {}, mutatedParts);
									return res;
								});
							} });
							var getRange = function(_a) {
								var _b, _c;
								var _d = _a.query, index = _d.index, range = _d.range;
								return [index, new RangeSet((_b = range.lower) !== null && _b !== void 0 ? _b : core.MIN_KEY, (_c = range.upper) !== null && _c !== void 0 ? _c : core.MAX_KEY)];
							};
							var readSubscribers = {
								get: function(req) {
									return [primaryKey, new RangeSet(req.key)];
								},
								getMany: function(req) {
									return [primaryKey, new RangeSet().addKeys(req.keys)];
								},
								count: getRange,
								query: getRange,
								openCursor: getRange
							};
							keys(readSubscribers).forEach(function(method) {
								tableClone[method] = function(req) {
									var subscr = PSD.subscr;
									var isLiveQuery = !!subscr;
									var obsSet = isCachableContext(PSD, table) && isCachableRequest(method, req) ? req.obsSet = {} : subscr;
									if (isLiveQuery) {
										var getRangeSet = function(indexName) {
											var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
											return obsSet[part] || (obsSet[part] = new RangeSet());
										};
										var pkRangeSet_1 = getRangeSet("");
										var delsRangeSet_1 = getRangeSet(":dels");
										var _a = readSubscribers[method](req), queriedIndex = _a[0], queriedRanges = _a[1];
										if (method === "query" && queriedIndex.isPrimaryKey && !req.values) delsRangeSet_1.add(queriedRanges);
										else getRangeSet(queriedIndex.name || "").add(queriedRanges);
										if (!queriedIndex.isPrimaryKey) {
											if (method === "count") delsRangeSet_1.add(FULL_RANGE);
											else {
												var keysPromise_1 = method === "query" && outbound && req.values && table.query(__assign(__assign({}, req), { values: false }));
												return table[method].apply(this, arguments).then(function(res) {
													if (method === "query") {
														if (outbound && req.values) return keysPromise_1.then(function(_a) {
															var resultingKeys = _a.result;
															pkRangeSet_1.addKeys(resultingKeys);
															return res;
														});
														var pKeys = req.values ? res.result.map(extractKey) : res.result;
														if (req.values) pkRangeSet_1.addKeys(pKeys);
														else delsRangeSet_1.addKeys(pKeys);
													} else if (method === "openCursor") {
														var cursor_1 = res;
														var wantValues_1 = req.values;
														return cursor_1 && Object.create(cursor_1, {
															key: { get: function() {
																delsRangeSet_1.addKey(cursor_1.primaryKey);
																return cursor_1.key;
															} },
															primaryKey: { get: function() {
																var pkey = cursor_1.primaryKey;
																delsRangeSet_1.addKey(pkey);
																return pkey;
															} },
															value: { get: function() {
																wantValues_1 && pkRangeSet_1.addKey(cursor_1.primaryKey);
																return cursor_1.value;
															} }
														});
													}
													return res;
												});
											}
										}
									}
									return table[method].apply(this, arguments);
								};
							});
							return tableClone;
						}
					});
				}
			};
			function trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs) {
				function addAffectedIndex(ix) {
					var rangeSet = getRangeSet(ix.name || "");
					function extractKey(obj) {
						return obj != null ? ix.extractKey(obj) : null;
					}
					var addKeyOrKeys = function(key) {
						return ix.multiEntry && isArray(key) ? key.forEach(function(key) {
							return rangeSet.addKey(key);
						}) : rangeSet.addKey(key);
					};
					(oldObjs || newObjs).forEach(function(_, i) {
						var oldKey = oldObjs && extractKey(oldObjs[i]);
						var newKey = newObjs && extractKey(newObjs[i]);
						if (cmp(oldKey, newKey) !== 0) {
							if (oldKey != null) addKeyOrKeys(oldKey);
							if (newKey != null) addKeyOrKeys(newKey);
						}
					});
				}
				schema.indexes.forEach(addAffectedIndex);
			}
			function adjustOptimisticFromFailures(tblCache, req, res) {
				if (res.numFailures === 0) return req;
				if (req.type === "deleteRange") return null;
				var numBulkOps = req.keys ? req.keys.length : "values" in req && req.values ? req.values.length : 1;
				if (res.numFailures === numBulkOps) return null;
				var clone = __assign({}, req);
				if (isArray(clone.keys)) clone.keys = clone.keys.filter(function(_, i) {
					return !(i in res.failures);
				});
				if ("values" in clone && isArray(clone.values)) clone.values = clone.values.filter(function(_, i) {
					return !(i in res.failures);
				});
				return clone;
			}
			function isAboveLower(key, range) {
				return range.lower === void 0 ? true : range.lowerOpen ? cmp(key, range.lower) > 0 : cmp(key, range.lower) >= 0;
			}
			function isBelowUpper(key, range) {
				return range.upper === void 0 ? true : range.upperOpen ? cmp(key, range.upper) < 0 : cmp(key, range.upper) <= 0;
			}
			function isWithinRange(key, range) {
				return isAboveLower(key, range) && isBelowUpper(key, range);
			}
			function applyOptimisticOps(result, req, ops, table, cacheEntry, immutable) {
				if (!ops || ops.length === 0) return result;
				var index = req.query.index;
				var multiEntry = index.multiEntry;
				var queryRange = req.query.range;
				var extractPrimKey = table.schema.primaryKey.extractKey;
				var extractIndex = index.extractKey;
				var extractLowLevelIndex = (index.lowLevelIndex || index).extractKey;
				var finalResult = ops.reduce(function(result, op) {
					var modifedResult = result;
					var includedValues = [];
					if (op.type === "add" || op.type === "put") {
						var includedPKs = new RangeSet();
						for (var i = op.values.length - 1; i >= 0; --i) {
							var value = op.values[i];
							var pk = extractPrimKey(value);
							if (includedPKs.hasKey(pk)) continue;
							var key = extractIndex(value);
							if (multiEntry && isArray(key) ? key.some(function(k) {
								return isWithinRange(k, queryRange);
							}) : isWithinRange(key, queryRange)) {
								includedPKs.addKey(pk);
								includedValues.push(value);
							}
						}
					}
					switch (op.type) {
						case "add":
							var existingKeys_1 = new RangeSet().addKeys(req.values ? result.map(function(v) {
								return extractPrimKey(v);
							}) : result);
							modifedResult = result.concat(req.values ? includedValues.filter(function(v) {
								var key = extractPrimKey(v);
								if (existingKeys_1.hasKey(key)) return false;
								existingKeys_1.addKey(key);
								return true;
							}) : includedValues.map(function(v) {
								return extractPrimKey(v);
							}).filter(function(k) {
								if (existingKeys_1.hasKey(k)) return false;
								existingKeys_1.addKey(k);
								return true;
							}));
							break;
						case "put":
							var keySet_1 = new RangeSet().addKeys(op.values.map(function(v) {
								return extractPrimKey(v);
							}));
							modifedResult = result.filter(function(item) {
								return !keySet_1.hasKey(req.values ? extractPrimKey(item) : item);
							}).concat(req.values ? includedValues : includedValues.map(function(v) {
								return extractPrimKey(v);
							}));
							break;
						case "delete":
							var keysToDelete_1 = new RangeSet().addKeys(op.keys);
							modifedResult = result.filter(function(item) {
								return !keysToDelete_1.hasKey(req.values ? extractPrimKey(item) : item);
							});
							break;
						case "deleteRange":
							var range_1 = op.range;
							modifedResult = result.filter(function(item) {
								return !isWithinRange(extractPrimKey(item), range_1);
							});
					}
					return modifedResult;
				}, result);
				if (finalResult === result) return result;
				var sorter = function(a, b) {
					return cmp(extractLowLevelIndex(a), extractLowLevelIndex(b)) || cmp(extractPrimKey(a), extractPrimKey(b));
				};
				finalResult.sort(req.direction === "prev" || req.direction === "prevunique" ? function(a, b) {
					return sorter(b, a);
				} : sorter);
				if (req.limit && req.limit < 1e400) {
					if (finalResult.length > req.limit) finalResult.length = req.limit;
					else if (result.length === req.limit && finalResult.length < req.limit) cacheEntry.dirty = true;
				}
				return immutable ? Object.freeze(finalResult) : finalResult;
			}
			function areRangesEqual(r1, r2) {
				return cmp(r1.lower, r2.lower) === 0 && cmp(r1.upper, r2.upper) === 0 && !!r1.lowerOpen === !!r2.lowerOpen && !!r1.upperOpen === !!r2.upperOpen;
			}
			function compareLowers(lower1, lower2, lowerOpen1, lowerOpen2) {
				if (lower1 === void 0) return lower2 !== void 0 ? -1 : 0;
				if (lower2 === void 0) return 1;
				var c = cmp(lower1, lower2);
				if (c === 0) {
					if (lowerOpen1 && lowerOpen2) return 0;
					if (lowerOpen1) return 1;
					if (lowerOpen2) return -1;
				}
				return c;
			}
			function compareUppers(upper1, upper2, upperOpen1, upperOpen2) {
				if (upper1 === void 0) return upper2 !== void 0 ? 1 : 0;
				if (upper2 === void 0) return -1;
				var c = cmp(upper1, upper2);
				if (c === 0) {
					if (upperOpen1 && upperOpen2) return 0;
					if (upperOpen1) return -1;
					if (upperOpen2) return 1;
				}
				return c;
			}
			function isSuperRange(r1, r2) {
				return compareLowers(r1.lower, r2.lower, r1.lowerOpen, r2.lowerOpen) <= 0 && compareUppers(r1.upper, r2.upper, r1.upperOpen, r2.upperOpen) >= 0;
			}
			function findCompatibleQuery(dbName, tableName, type, req) {
				var _a;
				var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
				if (!tblCache) return [];
				var queries = tblCache.queries[type];
				if (!queries) return [
					null,
					false,
					tblCache,
					null
				];
				var entries = queries[(req.query ? req.query.index.name : null) || ""];
				if (!entries) return [
					null,
					false,
					tblCache,
					null
				];
				switch (type) {
					case "query":
						var reqDirection_1 = (_a = req.direction) !== null && _a !== void 0 ? _a : "next";
						var equalEntry = entries.find(function(entry) {
							var _a;
							return entry.req.limit === req.limit && entry.req.values === req.values && ((_a = entry.req.direction) !== null && _a !== void 0 ? _a : "next") === reqDirection_1 && areRangesEqual(entry.req.query.range, req.query.range);
						});
						if (equalEntry) return [
							equalEntry,
							true,
							tblCache,
							entries
						];
						return [
							entries.find(function(entry) {
								var _a;
								return ("limit" in entry.req ? entry.req.limit : 1e400) >= req.limit && ((_a = entry.req.direction) !== null && _a !== void 0 ? _a : "next") === reqDirection_1 && (req.values ? entry.req.values : true) && isSuperRange(entry.req.query.range, req.query.range);
							}),
							false,
							tblCache,
							entries
						];
					case "count":
						var countQuery = entries.find(function(entry) {
							return areRangesEqual(entry.req.query.range, req.query.range);
						});
						return [
							countQuery,
							!!countQuery,
							tblCache,
							entries
						];
				}
			}
			function subscribeToCacheEntry(cacheEntry, container, requery, signal) {
				cacheEntry.subscribers.add(requery);
				signal.addEventListener("abort", function() {
					cacheEntry.subscribers.delete(requery);
					if (cacheEntry.subscribers.size === 0) enqueForDeletion(cacheEntry, container);
				});
			}
			function enqueForDeletion(cacheEntry, container) {
				setTimeout(function() {
					if (cacheEntry.subscribers.size === 0) delArrayItem(container, cacheEntry);
				}, 3e3);
			}
			var cacheMiddleware = {
				stack: "dbcore",
				level: 0,
				name: "Cache",
				create: function(core) {
					var dbName = core.schema.name;
					return __assign(__assign({}, core), {
						transaction: function(stores, mode, options) {
							var idbtrans = core.transaction(stores, mode, options);
							if (mode === "readwrite") {
								var ac_1 = new AbortController();
								var signal = ac_1.signal;
								var endTransaction = function(wasCommitted) {
									return function() {
										ac_1.abort();
										if (mode === "readwrite") {
											var affectedSubscribers_1 = /* @__PURE__ */ new Set();
											for (var _i = 0, stores_1 = stores; _i < stores_1.length; _i++) {
												var storeName = stores_1[_i];
												var tblCache = cache["idb://".concat(dbName, "/").concat(storeName)];
												if (tblCache) {
													var table = core.table(storeName);
													var ops = tblCache.optimisticOps.filter(function(op) {
														return op.trans === idbtrans;
													});
													if (idbtrans._explicit && wasCommitted && idbtrans.mutatedParts) for (var _a = 0, _b = Object.values(tblCache.queries.query); _a < _b.length; _a++) {
														var entries = _b[_a];
														for (var _c = 0, _d = entries.slice(); _c < _d.length; _c++) {
															var entry = _d[_c];
															if (obsSetsOverlap(entry.obsSet, idbtrans.mutatedParts)) {
																delArrayItem(entries, entry);
																entry.subscribers.forEach(function(requery) {
																	return affectedSubscribers_1.add(requery);
																});
															}
														}
													}
													else if (ops.length > 0) {
														tblCache.optimisticOps = tblCache.optimisticOps.filter(function(op) {
															return op.trans !== idbtrans;
														});
														for (var _e = 0, _f = Object.values(tblCache.queries.query); _e < _f.length; _e++) {
															var entries = _f[_e];
															for (var _g = 0, _h = entries.slice(); _g < _h.length; _g++) {
																var entry = _h[_g];
																if (entry.res != null && idbtrans.mutatedParts) {
																	if (wasCommitted && !entry.dirty) {
																		var freezeResults = Object.isFrozen(entry.res);
																		var modRes = applyOptimisticOps(entry.res, entry.req, ops, table, entry, freezeResults);
																		if (entry.dirty) {
																			delArrayItem(entries, entry);
																			entry.subscribers.forEach(function(requery) {
																				return affectedSubscribers_1.add(requery);
																			});
																		} else if (modRes !== entry.res) {
																			entry.res = modRes;
																			entry.promise = DexiePromise.resolve({ result: modRes });
																		}
																	} else {
																		if (entry.dirty) delArrayItem(entries, entry);
																		entry.subscribers.forEach(function(requery) {
																			return affectedSubscribers_1.add(requery);
																		});
																	}
																}
															}
														}
													}
												}
											}
											affectedSubscribers_1.forEach(function(requery) {
												return requery();
											});
										}
									};
								};
								idbtrans.addEventListener("abort", endTransaction(false), { signal });
								idbtrans.addEventListener("error", endTransaction(false), { signal });
								idbtrans.addEventListener("complete", endTransaction(true), { signal });
							}
							return idbtrans;
						},
						table: function(tableName) {
							var downTable = core.table(tableName);
							var primKey = downTable.schema.primaryKey;
							return __assign(__assign({}, downTable), {
								mutate: function(req) {
									var trans = PSD.trans;
									if (primKey.outbound || trans.db._options.cache === "disabled" || trans.explicit || trans.idbtrans.mode !== "readwrite") return downTable.mutate(req);
									var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
									if (!tblCache) return downTable.mutate(req);
									var promise = downTable.mutate(req);
									if ((req.type === "add" || req.type === "put") && (req.values.length >= 50 || getEffectiveKeys(primKey, req).some(function(key) {
										return key == null;
									}))) promise.then(function(res) {
										var adjustedReq = adjustOptimisticFromFailures(tblCache, __assign(__assign({}, req), { values: req.values.map(function(value, i) {
											var _a;
											if (res.failures[i]) return value;
											var valueWithKey = ((_a = primKey.keyPath) === null || _a === void 0 ? void 0 : _a.includes(".")) ? deepClone(value) : __assign({}, value);
											setByKeyPath(valueWithKey, primKey.keyPath, res.results[i]);
											return valueWithKey;
										}) }), res);
										tblCache.optimisticOps.push(adjustedReq);
										queueMicrotask(function() {
											return req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
										});
									});
									else {
										tblCache.optimisticOps.push(req);
										req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
										promise.then(function(res) {
											if (res.numFailures > 0) {
												delArrayItem(tblCache.optimisticOps, req);
												var adjustedReq = adjustOptimisticFromFailures(tblCache, req, res);
												if (adjustedReq) tblCache.optimisticOps.push(adjustedReq);
												req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
											}
										});
										promise.catch(function() {
											delArrayItem(tblCache.optimisticOps, req);
											req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
										});
									}
									return promise;
								},
								query: function(req) {
									var _a;
									if (!isCachableContext(PSD, downTable) || !isCachableRequest("query", req)) return downTable.query(req);
									var freezeResults = ((_a = PSD.trans) === null || _a === void 0 ? void 0 : _a.db._options.cache) === "immutable";
									var _b = PSD, requery = _b.requery, signal = _b.signal;
									var _c = findCompatibleQuery(dbName, tableName, "query", req), cacheEntry = _c[0], exactMatch = _c[1], tblCache = _c[2], container = _c[3];
									if (cacheEntry && exactMatch) cacheEntry.obsSet = req.obsSet;
									else {
										var promise = downTable.query(req).then(function(res) {
											var result = res.result;
											if (cacheEntry) cacheEntry.res = result;
											if (freezeResults) {
												for (var i = 0, l = result.length; i < l; ++i) Object.freeze(result[i]);
												Object.freeze(result);
											}
											return res;
										}).catch(function(error) {
											if (container && cacheEntry) delArrayItem(container, cacheEntry);
											return Promise.reject(error);
										});
										cacheEntry = {
											obsSet: req.obsSet,
											promise,
											subscribers: /* @__PURE__ */ new Set(),
											type: "query",
											req,
											dirty: false
										};
										if (container) container.push(cacheEntry);
										else {
											container = [cacheEntry];
											if (!tblCache) tblCache = cache["idb://".concat(dbName, "/").concat(tableName)] = {
												queries: {
													query: {},
													count: {}
												},
												objs: /* @__PURE__ */ new Map(),
												optimisticOps: [],
												unsignaledParts: {}
											};
											tblCache.queries.query[req.query.index.name || ""] = container;
										}
									}
									subscribeToCacheEntry(cacheEntry, container, requery, signal);
									return cacheEntry.promise.then(function(res) {
										var result = applyOptimisticOps(res.result, req, tblCache === null || tblCache === void 0 ? void 0 : tblCache.optimisticOps, downTable, cacheEntry, freezeResults);
										return { result: freezeResults ? result : deepClone(result) };
									});
								}
							});
						}
					});
				}
			};
			function vipify(target, vipDb) {
				return new Proxy(target, { get: function(target, prop, receiver) {
					if (prop === "db") return vipDb;
					return Reflect.get(target, prop, receiver);
				} });
			}
			var Dexie$1 = function() {
				function Dexie(name, options) {
					var _this = this;
					this._middlewares = {};
					this.verno = 0;
					var deps = Dexie.dependencies;
					this._options = options = __assign({
						addons: Dexie.addons,
						autoOpen: true,
						indexedDB: deps.indexedDB,
						IDBKeyRange: deps.IDBKeyRange,
						cache: "cloned",
						maxConnections: DEFAULT_MAX_CONNECTIONS
					}, options);
					this._deps = {
						indexedDB: options.indexedDB,
						IDBKeyRange: options.IDBKeyRange
					};
					var addons = options.addons;
					this._dbSchema = {};
					this._versions = [];
					this._storeNames = [];
					this._allTables = {};
					this.idbdb = null;
					this._novip = this;
					var state = {
						dbOpenError: null,
						isBeingOpened: false,
						onReadyBeingFired: null,
						openComplete: false,
						dbReadyResolve: nop,
						dbReadyPromise: null,
						cancelOpen: nop,
						openCanceller: null,
						autoSchema: true,
						PR1398_maxLoop: 3,
						autoOpen: options.autoOpen
					};
					state.dbReadyPromise = new DexiePromise(function(resolve) {
						state.dbReadyResolve = resolve;
					});
					state.openCanceller = new DexiePromise(function(_, reject) {
						state.cancelOpen = reject;
					});
					this._state = state;
					this.name = name;
					this.on = Events(this, "populate", "blocked", "versionchange", "close", { ready: [promisableChain, nop] });
					this.once = function(event, callback) {
						var fn = function() {
							var args = [];
							for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
							_this.on(event).unsubscribe(fn);
							callback.apply(_this, args);
						};
						return _this.on(event, fn);
					};
					this.on.ready.subscribe = override(this.on.ready.subscribe, function(subscribe) {
						return function(subscriber, bSticky) {
							Dexie.vip(function() {
								var state = _this._state;
								if (state.openComplete) {
									if (!state.dbOpenError) DexiePromise.resolve().then(subscriber);
									if (bSticky) subscribe(subscriber);
								} else if (state.onReadyBeingFired) {
									state.onReadyBeingFired.push(subscriber);
									if (bSticky) subscribe(subscriber);
								} else {
									subscribe(subscriber);
									var db_1 = _this;
									if (!bSticky) subscribe(function unsubscribe() {
										db_1.on.ready.unsubscribe(subscriber);
										db_1.on.ready.unsubscribe(unsubscribe);
									});
								}
							});
						};
					});
					this.Collection = createCollectionConstructor(this);
					this.Table = createTableConstructor(this);
					this.Transaction = createTransactionConstructor(this);
					this.Version = createVersionConstructor(this);
					this.WhereClause = createWhereClauseConstructor(this);
					this.on("versionchange", function(ev) {
						if (ev.newVersion > 0) console.warn("Another connection wants to upgrade database '".concat(_this.name, "'. Closing db now to resume the upgrade."));
						else console.warn("Another connection wants to delete database '".concat(_this.name, "'. Closing db now to resume the delete request."));
						_this.close({ disableAutoOpen: false });
					});
					this.on("blocked", function(ev) {
						if (!ev.newVersion || ev.newVersion < ev.oldVersion) console.warn("Dexie.delete('".concat(_this.name, "') was blocked"));
						else console.warn("Upgrade '".concat(_this.name, "' blocked by other connection holding version ").concat(ev.oldVersion / 10));
					});
					this._maxKey = getMaxKey(options.IDBKeyRange);
					this._createTransaction = function(mode, storeNames, dbschema, parentTransaction) {
						return new _this.Transaction(mode, storeNames, dbschema, _this._options.chromeTransactionDurability, parentTransaction);
					};
					this._fireOnBlocked = function(ev) {
						_this.on("blocked").fire(ev);
						connections.toArray().filter(function(c) {
							return c.name === _this.name && c !== _this && !c._state.vcFired;
						}).map(function(c) {
							return c.on("versionchange").fire(ev);
						});
					};
					this.use(cacheExistingValuesMiddleware);
					this.use(cacheMiddleware);
					this.use(observabilityMiddleware);
					this.use(virtualIndexMiddleware);
					this.use(hooksMiddleware);
					var vipDB = new Proxy(this, { get: function(_, prop, receiver) {
						if (prop === "_vip") return true;
						if (prop === "table") return function(tableName) {
							return vipify(_this.table(tableName), vipDB);
						};
						var rv = Reflect.get(_, prop, receiver);
						if (rv instanceof Table) return vipify(rv, vipDB);
						if (prop === "tables") return rv.map(function(t) {
							return vipify(t, vipDB);
						});
						if (prop === "_createTransaction") return function() {
							return vipify(rv.apply(this, arguments), vipDB);
						};
						return rv;
					} });
					this.vip = vipDB;
					addons.forEach(function(addon) {
						return addon(_this);
					});
				}
				Dexie.prototype.version = function(versionNumber) {
					if (isNaN(versionNumber) || versionNumber < .1) throw new exceptions.Type("Given version is not a positive number");
					versionNumber = Math.round(versionNumber * 10) / 10;
					if (this.idbdb || this._state.isBeingOpened) throw new exceptions.Schema("Cannot add version when database is open");
					this.verno = Math.max(this.verno, versionNumber);
					var versions = this._versions;
					var versionInstance = versions.filter(function(v) {
						return v._cfg.version === versionNumber;
					})[0];
					if (versionInstance) return versionInstance;
					versionInstance = new this.Version(versionNumber);
					versions.push(versionInstance);
					versions.sort(lowerVersionFirst);
					versionInstance.stores({});
					this._state.autoSchema = false;
					return versionInstance;
				};
				Dexie.prototype._whenReady = function(fn) {
					var _this = this;
					return this.idbdb && (this._state.openComplete || PSD.letThrough || this._vip) ? fn() : new DexiePromise(function(resolve, reject) {
						if (_this._state.openComplete) return reject(new exceptions.DatabaseClosed(_this._state.dbOpenError));
						if (!_this._state.isBeingOpened) {
							if (!_this._state.autoOpen) {
								reject(new exceptions.DatabaseClosed());
								return;
							}
							_this.open().catch(nop);
						}
						_this._state.dbReadyPromise.then(resolve, reject);
					}).then(fn);
				};
				Dexie.prototype.use = function(_a) {
					var stack = _a.stack, create = _a.create, level = _a.level, name = _a.name;
					if (name) this.unuse({
						stack,
						name
					});
					var middlewares = this._middlewares[stack] || (this._middlewares[stack] = []);
					middlewares.push({
						stack,
						create,
						level: level == null ? 10 : level,
						name
					});
					middlewares.sort(function(a, b) {
						return a.level - b.level;
					});
					return this;
				};
				Dexie.prototype.unuse = function(_a) {
					var stack = _a.stack, name = _a.name, create = _a.create;
					if (stack && this._middlewares[stack]) this._middlewares[stack] = this._middlewares[stack].filter(function(mw) {
						return create ? mw.create !== create : name ? mw.name !== name : false;
					});
					return this;
				};
				Dexie.prototype.open = function() {
					var _this = this;
					return usePSD(globalPSD, function() {
						return dexieOpen(_this);
					});
				};
				Dexie.prototype._close = function() {
					this.on.close.fire(new CustomEvent("close"));
					var state = this._state;
					connections.remove(this);
					if (this.idbdb) {
						try {
							this.idbdb.close();
						} catch (e) {}
						this.idbdb = null;
					}
					if (!state.isBeingOpened) {
						state.dbReadyPromise = new DexiePromise(function(resolve) {
							state.dbReadyResolve = resolve;
						});
						state.openCanceller = new DexiePromise(function(_, reject) {
							state.cancelOpen = reject;
						});
					}
				};
				Dexie.prototype.close = function(_a) {
					var disableAutoOpen = (_a === void 0 ? { disableAutoOpen: true } : _a).disableAutoOpen;
					var state = this._state;
					if (disableAutoOpen) {
						if (state.isBeingOpened) state.cancelOpen(new exceptions.DatabaseClosed());
						this._close();
						state.autoOpen = false;
						state.dbOpenError = new exceptions.DatabaseClosed();
					} else {
						this._close();
						state.autoOpen = this._options.autoOpen || state.isBeingOpened;
						state.openComplete = false;
						state.dbOpenError = null;
					}
				};
				Dexie.prototype.delete = function(closeOptions) {
					var _this = this;
					if (closeOptions === void 0) closeOptions = { disableAutoOpen: true };
					var hasInvalidArguments = arguments.length > 0 && typeof arguments[0] !== "object";
					var state = this._state;
					return new DexiePromise(function(resolve, reject) {
						var doDelete = function() {
							_this.close(closeOptions);
							var req = _this._deps.indexedDB.deleteDatabase(_this.name);
							req.onsuccess = wrap(function() {
								_onDatabaseDeleted(_this._deps, _this.name);
								resolve();
							});
							req.onerror = eventRejectHandler(reject);
							req.onblocked = _this._fireOnBlocked;
						};
						if (hasInvalidArguments) throw new exceptions.InvalidArgument("Invalid closeOptions argument to db.delete()");
						if (state.isBeingOpened) state.dbReadyPromise.then(doDelete);
						else doDelete();
					});
				};
				Dexie.prototype.backendDB = function() {
					return this.idbdb;
				};
				Dexie.prototype.isOpen = function() {
					return this.idbdb !== null;
				};
				Dexie.prototype.hasBeenClosed = function() {
					var dbOpenError = this._state.dbOpenError;
					return dbOpenError && dbOpenError.name === "DatabaseClosedError";
				};
				Dexie.prototype.hasFailed = function() {
					return this._state.dbOpenError !== null;
				};
				Dexie.prototype.dynamicallyOpened = function() {
					return this._state.autoSchema;
				};
				Object.defineProperty(Dexie.prototype, "tables", {
					get: function() {
						var _this = this;
						return keys(this._allTables).map(function(name) {
							return _this._allTables[name];
						});
					},
					enumerable: false,
					configurable: true
				});
				Dexie.prototype.transaction = function() {
					var args = extractTransactionArgs.apply(this, arguments);
					return this._transaction.apply(this, args);
				};
				Dexie.prototype._transaction = function(mode, tables, scopeFunc) {
					var _this = this;
					var parentTransaction = PSD.trans;
					if (!parentTransaction || parentTransaction.db !== this || mode.indexOf("!") !== -1) parentTransaction = null;
					var onlyIfCompatible = mode.indexOf("?") !== -1;
					mode = mode.replace("!", "").replace("?", "");
					var idbMode, storeNames;
					try {
						storeNames = tables.map(function(table) {
							var storeName = table instanceof _this.Table ? table.name : table;
							if (typeof storeName !== "string") throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
							return storeName;
						});
						if (mode == "r" || mode === READONLY) idbMode = READONLY;
						else if (mode == "rw" || mode == READWRITE) idbMode = READWRITE;
						else throw new exceptions.InvalidArgument("Invalid transaction mode: " + mode);
						if (parentTransaction) {
							if (parentTransaction.mode === READONLY && idbMode === READWRITE) {
								if (onlyIfCompatible) parentTransaction = null;
								else throw new exceptions.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
							}
							if (parentTransaction) storeNames.forEach(function(storeName) {
								if (parentTransaction && parentTransaction.storeNames.indexOf(storeName) === -1) {
									if (onlyIfCompatible) parentTransaction = null;
									else throw new exceptions.SubTransaction("Table " + storeName + " not included in parent transaction.");
								}
							});
							if (onlyIfCompatible && parentTransaction && !parentTransaction.active) parentTransaction = null;
						}
					} catch (e) {
						return parentTransaction ? parentTransaction._promise(null, function(_, reject) {
							reject(e);
						}) : rejection(e);
					}
					var enterTransaction = enterTransactionScope.bind(null, this, idbMode, storeNames, parentTransaction, scopeFunc);
					return parentTransaction ? parentTransaction._promise(idbMode, enterTransaction, "lock") : PSD.trans ? usePSD(PSD.transless, function() {
						return _this._whenReady(enterTransaction);
					}) : this._whenReady(enterTransaction);
				};
				Dexie.prototype.table = function(tableName) {
					if (!hasOwn(this._allTables, tableName)) throw new exceptions.InvalidTable("Table ".concat(tableName, " does not exist"));
					return this._allTables[tableName];
				};
				return Dexie;
			}();
			var symbolObservable = typeof Symbol !== "undefined" && "observable" in Symbol ? Symbol.observable : "@@observable";
			var Observable = function() {
				function Observable(subscribe) {
					this._subscribe = subscribe;
				}
				Observable.prototype.subscribe = function(x, error, complete) {
					return this._subscribe(!x || typeof x === "function" ? {
						next: x,
						error,
						complete
					} : x);
				};
				Observable.prototype[symbolObservable] = function() {
					return this;
				};
				return Observable;
			}();
			var domDeps;
			try {
				domDeps = {
					indexedDB: _global.indexedDB || _global.mozIndexedDB || _global.webkitIndexedDB || _global.msIndexedDB,
					IDBKeyRange: _global.IDBKeyRange || _global.webkitIDBKeyRange
				};
			} catch (e) {
				domDeps = {
					indexedDB: null,
					IDBKeyRange: null
				};
			}
			function liveQuery(querier) {
				var hasValue = false;
				var currentValue;
				var observable = new Observable(function(observer) {
					var scopeFuncIsAsync = isAsyncFunction(querier);
					function execute(ctx) {
						var wasRootExec = beginMicroTickScope();
						try {
							if (scopeFuncIsAsync) incrementExpectedAwaits();
							var rv = newScope(querier, ctx);
							if (scopeFuncIsAsync) rv = rv.finally(decrementExpectedAwaits);
							return rv;
						} finally {
							wasRootExec && endMicroTickScope();
						}
					}
					var closed = false;
					var abortController;
					var accumMuts = {};
					var currentObs = {};
					var subscription = {
						get closed() {
							return closed;
						},
						unsubscribe: function() {
							if (closed) return;
							closed = true;
							if (abortController) abortController.abort();
							if (startedListening) globalEvents.storagemutated.unsubscribe(mutationListener);
						}
					};
					observer.start && observer.start(subscription);
					var startedListening = false;
					var doQuery = function() {
						return execInGlobalContext(_doQuery);
					};
					function shouldNotify() {
						return obsSetsOverlap(currentObs, accumMuts);
					}
					var mutationListener = function(parts) {
						extendObservabilitySet(accumMuts, parts);
						if (shouldNotify()) doQuery();
					};
					var _doQuery = function() {
						if (closed || !domDeps.indexedDB) return;
						accumMuts = {};
						var subscr = {};
						if (abortController) abortController.abort();
						abortController = new AbortController();
						var ctx = {
							subscr,
							signal: abortController.signal,
							requery: doQuery,
							querier,
							trans: null
						};
						var ret = execute(ctx);
						if (!startedListening) {
							globalEvents.storagemutated.subscribe(mutationListener);
							startedListening = true;
						}
						Promise.resolve(ret).then(function(result) {
							hasValue = true;
							currentValue = result;
							if (closed || ctx.signal.aborted) return;
							if (shouldNotify()) doQuery();
							else {
								currentObs = subscr;
								if (shouldNotify()) doQuery();
								else {
									accumMuts = {};
									execInGlobalContext(function() {
										return !closed && observer.next && observer.next(result);
									});
								}
							}
						}, function(err) {
							if (closed || ctx.signal.aborted) return;
							hasValue = false;
							if (!["DatabaseClosedError", "AbortError"].includes(err === null || err === void 0 ? void 0 : err.name)) {
								if (!closed) execInGlobalContext(function() {
									if (closed) return;
									observer.error && observer.error(err);
								});
							}
						});
					};
					setTimeout(doQuery, 0);
					return subscription;
				});
				observable.hasValue = function() {
					return hasValue;
				};
				observable.getValue = function() {
					return currentValue;
				};
				return observable;
			}
			var Dexie = Dexie$1;
			props(Dexie, __assign(__assign({}, fullNameExceptions), {
				delete: function(databaseName) {
					return new Dexie(databaseName, { addons: [] }).delete();
				},
				exists: function(name) {
					return new Dexie(name, { addons: [] }).open().then(function(db) {
						db.close();
						return true;
					}).catch("NoSuchDatabaseError", function() {
						return false;
					});
				},
				getDatabaseNames: function(cb) {
					try {
						return getDatabaseNames(Dexie.dependencies).then(cb);
					} catch (_a) {
						return rejection(new exceptions.MissingAPI());
					}
				},
				defineClass: function() {
					function Class(content) {
						extend(this, content);
					}
					return Class;
				},
				ignoreTransaction: function(scopeFunc) {
					return PSD.trans ? usePSD(PSD.transless || globalPSD, scopeFunc) : scopeFunc();
				},
				vip,
				async: function(generatorFn) {
					return function() {
						try {
							var rv = awaitIterator(generatorFn.apply(this, arguments));
							if (!rv || typeof rv.then !== "function") return DexiePromise.resolve(rv);
							return rv;
						} catch (e) {
							return rejection(e);
						}
					};
				},
				spawn: function(generatorFn, args, thiz) {
					try {
						var rv = awaitIterator(generatorFn.apply(thiz, args || []));
						if (!rv || typeof rv.then !== "function") return DexiePromise.resolve(rv);
						return rv;
					} catch (e) {
						return rejection(e);
					}
				},
				currentTransaction: { get: function() {
					return PSD.trans || null;
				} },
				waitFor: function(promiseOrFunction, optionalTimeout) {
					var promise = DexiePromise.resolve(typeof promiseOrFunction === "function" ? Dexie.ignoreTransaction(promiseOrFunction) : promiseOrFunction).timeout(optionalTimeout || 6e4);
					return PSD.trans ? PSD.trans.waitFor(promise) : promise;
				},
				Promise: DexiePromise,
				debug: {
					get: function() {
						return debug;
					},
					set: function(value) {
						setDebug(value);
					}
				},
				derive,
				extend,
				props,
				override,
				Events,
				on: globalEvents,
				liveQuery,
				extendObservabilitySet,
				getByKeyPath,
				setByKeyPath,
				delByKeyPath,
				shallowClone,
				deepClone,
				getObjectDiff,
				cmp,
				asap: asap$1,
				minKey,
				addons: [],
				connections: { get: connections.toArray },
				errnames,
				dependencies: domDeps,
				cache,
				semVer: DEXIE_VERSION,
				version: DEXIE_VERSION.split(".").map(function(n) {
					return parseInt(n);
				}).reduce(function(p, c, i) {
					return p + c / Math.pow(10, i * 2);
				})
			}));
			Dexie.maxKey = getMaxKey(Dexie.dependencies.IDBKeyRange);
			if (typeof dispatchEvent !== "undefined" && typeof addEventListener !== "undefined") {
				globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(updatedParts) {
					if (!propagatingLocally) {
						var event_1 = new CustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, { detail: updatedParts });
						propagatingLocally = true;
						dispatchEvent(event_1);
						propagatingLocally = false;
					}
				});
				addEventListener(STORAGE_MUTATED_DOM_EVENT_NAME, function(_a) {
					var detail = _a.detail;
					if (!propagatingLocally) propagateLocally(detail);
				});
			}
			function propagateLocally(updateParts) {
				var wasMe = propagatingLocally;
				try {
					propagatingLocally = true;
					globalEvents.storagemutated.fire(updateParts);
					signalSubscribersNow(updateParts, true);
				} finally {
					propagatingLocally = wasMe;
				}
			}
			var propagatingLocally = false;
			var bc;
			var createBC = function() {};
			if (typeof BroadcastChannel !== "undefined") {
				createBC = function() {
					bc = new BroadcastChannel(STORAGE_MUTATED_DOM_EVENT_NAME);
					bc.onmessage = function(ev) {
						return ev.data && propagateLocally(ev.data);
					};
				};
				createBC();
				if (typeof bc.unref === "function") bc.unref();
				globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(changedParts) {
					if (!propagatingLocally) bc.postMessage(changedParts);
				});
			}
			if (typeof addEventListener !== "undefined") {
				addEventListener("pagehide", function(event) {
					if (!Dexie$1.disableBfCache && event.persisted) {
						if (debug) console.debug("Dexie: handling persisted pagehide");
						bc === null || bc === void 0 || bc.close();
						for (var _i = 0, _a = connections.toArray(); _i < _a.length; _i++) _a[_i].close({ disableAutoOpen: false });
					}
				});
				addEventListener("pageshow", function(event) {
					if (!Dexie$1.disableBfCache && event.persisted) {
						if (debug) console.debug("Dexie: handling persisted pageshow");
						createBC();
						propagateLocally({ all: new RangeSet(-1e400, [[]]) });
					}
				});
			}
			function add(value) {
				return new PropModification({ add: value });
			}
			function remove(value) {
				return new PropModification({ remove: value });
			}
			function replacePrefix(a, b) {
				return new PropModification({ replacePrefix: [a, b] });
			}
			DexiePromise.rejectionMapper = mapError;
			setDebug(debug);
			__assign(Dexie$1, /* @__PURE__ */ Object.freeze({
				__proto__: null,
				DEFAULT_MAX_CONNECTIONS,
				Dexie: Dexie$1,
				Entity,
				PropModification,
				RangeSet,
				add,
				cmp,
				default: Dexie$1,
				liveQuery,
				mergeRanges,
				rangesOverlap,
				remove,
				replacePrefix
			}), { default: Dexie$1 });
			return Dexie$1;
		}));
	})))(), 1);
	var DexieSymbol = Symbol.for("Dexie");
	var Dexie = globalThis[DexieSymbol] || (globalThis[DexieSymbol] = import_dexie.default);
	if (import_dexie.default.semVer !== Dexie.semVer) throw new Error(`Two different versions of Dexie loaded in the same app: ${import_dexie.default.semVer} and ${Dexie.semVer}`);
	var { liveQuery, mergeRanges, rangesOverlap, RangeSet, cmp, Entity, PropModification, replacePrefix, add, remove, DexieYProvider } = Dexie;
	// src/shared/defaults.ts
	var DEFAULT_SETTINGS = {
		enabled: true,
		excludedDomains: [],
		collectPageContent: true,
		collectClicks: true,
		collectScroll: true,
		collectSearches: true,
		collectMedia: true,
		maxPageCharacters: 5e4
	};
	var DB_NAME = "BrowserMemoryDB";
	var SESSION_STORAGE_KEY = "browserMemory.sessionId";
	var SETTINGS_STORAGE_KEY = "browserMemory.settings";
	function getDomain(url) {
		if (!url) return void 0;
		try {
			return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
		} catch {
			return;
		}
	}
	function isSupportedPage(url) {
		if (!url) return false;
		try {
			const parsed = new URL(url);
			return parsed.protocol === "http:" || parsed.protocol === "https:";
		} catch {
			return false;
		}
	}
	function isExcluded(url, excludedDomains) {
		const domain = getDomain(url);
		if (!domain) return true;
		return excludedDomains.some((excluded) => {
			const normalized = excluded.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
			return normalized.length > 0 && (domain === normalized || domain.endsWith(`.${normalized}`));
		});
	}
	// src/db/database.ts
	var BrowserMemoryDatabase = class extends Dexie {
		events;
		pages;
		downloads;
		bookmarks;
		visits;
		highlights;
		bridgeOutbox;
		constructor() {
			super(DB_NAME);
			this.version(1).stores({
				events: "&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]",
				pages: "&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount",
				downloads: "&id,downloadId,startedAt,filename,state",
				bookmarks: "&id,bookmarkId,title,url,dateAdded,removedAt"
			});
			this.version(2).stores({
				events: "&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]",
				pages: "&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount",
				downloads: "&id,downloadId,startedAt,filename,state",
				bookmarks: "&id,bookmarkId,title,url,dateAdded,removedAt",
				visits: "&id,sessionId,tabId,windowId,url,canonicalUrl,domain,title,startedAt,endedAt,[domain+startedAt],[sessionId+startedAt]",
				highlights: "&id,url,canonicalUrl,domain,title,createdAt,*tags"
			});
			this.version(3).stores({
				events: "&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]",
				pages: "&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount",
				downloads: "&id,downloadId,startedAt,filename,state",
				bookmarks: "&id,bookmarkId,title,url,dateAdded,removedAt",
				visits: "&id,sessionId,tabId,windowId,url,canonicalUrl,domain,title,startedAt,endedAt,[domain+startedAt],[sessionId+startedAt]",
				highlights: "&id,url,canonicalUrl,domain,title,createdAt,*tags",
				bridgeOutbox: "++id,store,operation,recordId,queuedAt"
			});
		}
	};
	var db = new BrowserMemoryDatabase();
	// src/background/bridge.ts
	var NATIVE_HOST_ID = "com.browsermemory.hermes";
	var MIRRORED_STORES = [
		"events",
		"pages",
		"visits",
		"downloads",
		"bookmarks"
	];
	var timer;
	var flushing = false;
	var flushAgain = false;
	var initializing = false;
	async function putAndQueue(store, record) {
		const table = db.table(store);
		await db.transaction("rw", table, db.bridgeOutbox, async () => {
			await table.put(record);
			await db.bridgeOutbox.add({
				store,
				operation: "upsert",
				recordId: record.id,
				payload: record,
				queuedAt: Date.now()
			});
		});
		scheduleBridgeFlush();
	}
	async function enqueueFullSnapshot() {
		let queued = 0;
		for (const store of MIRRORED_STORES) {
			const table = db.table(store);
			let offset = 0;
			while (true) {
				const records = await table.orderBy("id").offset(offset).limit(50).toArray();
				if (!records.length) break;
				const changes = records.map((payload) => ({
					store,
					operation: "upsert",
					recordId: payload.id,
					payload,
					queuedAt: Date.now()
				}));
				await db.bridgeOutbox.bulkAdd(changes);
				queued += changes.length;
				offset += records.length;
			}
		}
		const synced = await flushBridgeOutbox();
		return {
			queued,
			synced
		};
	}
	/** Bootstrap the mirror once, then keep it current from the durable outbox. */
	async function initializeBridge() {
		if (initializing) return;
		initializing = true;
		try {
			try {
				const status = await browser.runtime.sendNativeMessage(NATIVE_HOST_ID, { operation: "get_status" });
				if (status?.ok) {
					const [events, pages, visits, downloads, bookmarks] = await Promise.all([
						db.events.count(),
						db.pages.count(),
						db.visits.count(),
						db.downloads.count(),
						db.bookmarks.count()
					]);
					const localCount = events + pages + visits + downloads + bookmarks;
					if (status.record_count === 0 && localCount > 0) {
						await enqueueFullSnapshot();
						return;
					}
				}
			} catch {}
			await flushBridgeOutbox();
		} finally {
			initializing = false;
		}
	}
	async function flushBridgeOutbox() {
		if (flushing) {
			flushAgain = true;
			return false;
		}
		flushing = true;
		let success = true;
		try {
			do {
				flushAgain = false;
				while (true) {
					const batch = await db.bridgeOutbox.orderBy("id").limit(8).toArray();
					if (!batch.length) break;
					try {
						const response = await browser.runtime.sendNativeMessage(NATIVE_HOST_ID, {
							operation: "apply_changes",
							changes: batch.map(({ id: _id, ...change }) => change)
						});
						if (!response?.ok || response.acknowledged !== batch.length) {
							success = false;
							break;
						}
						await db.bridgeOutbox.bulkDelete(batch.map((change) => change.id));
					} catch {
						success = false;
						break;
					}
				}
			} while (flushAgain && success);
		} finally {
			flushing = false;
		}
		return success;
	}
	function scheduleBridgeFlush() {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			timer = void 0;
			flushBridgeOutbox();
		}, 300);
	}
	// src/background/recorder.ts
	async function getSettings() {
		const saved = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
		return {
			...DEFAULT_SETTINGS,
			...saved[SETTINGS_STORAGE_KEY]
		};
	}
	async function getSessionId() {
		let sessionId = (await browser.storage.local.get(SESSION_STORAGE_KEY))[SESSION_STORAGE_KEY];
		if (!sessionId) {
			sessionId = crypto.randomUUID();
			await browser.storage.local.set({ [SESSION_STORAGE_KEY]: sessionId });
		}
		return sessionId;
	}
	async function shouldCapture(url) {
		if (!url || !isSupportedPage(url)) return false;
		const settings = await getSettings();
		return settings.enabled && !isExcluded(url, settings.excludedDomains);
	}
	async function recordEvent(type, details = {}) {
		const settings = await getSettings();
		if (!settings.enabled) return;
		if (details.url && (!isSupportedPage(details.url) || isExcluded(details.url, settings.excludedDomains))) return;
		await putAndQueue("events", {
			id: details.id ?? crypto.randomUUID(),
			type,
			occurredAt: details.occurredAt ?? Date.now(),
			url: details.url,
			domain: getDomain(details.url),
			title: details.title,
			tabId: details.tabId,
			windowId: details.windowId,
			sessionId: await getSessionId(),
			details: details.details
		});
	}
	async function savePageSnapshot(payload, tabId) {
		const settings = await getSettings();
		if (!settings.enabled || !settings.collectPageContent || isExcluded(payload.url, settings.excludedDomains)) return;
		const now = Date.now();
		const existing = await db.pages.where("url").equals(payload.url).first();
		await putAndQueue("pages", {
			...payload,
			textContent: payload.textContent?.slice(0, settings.maxPageCharacters),
			id: existing?.id ?? crypto.randomUUID(),
			firstSeenAt: existing?.firstSeenAt ?? now,
			lastSeenAt: now,
			visitCount: (existing?.visitCount ?? 0) + 1
		});
		const active = (await browser.storage.local.get("browserMemory.activeTab"))["browserMemory.activeTab"];
		if (active?.visitId && active.url === payload.url) {
			const visit = await db.visits.get(active.visitId);
			if (visit) await putAndQueue("visits", {
				...visit,
				title: payload.title,
				canonicalUrl: payload.canonicalUrl
			});
		}
		await recordEvent("page-snapshot", {
			url: payload.url,
			title: payload.title,
			tabId,
			details: {
				characters: payload.textContent?.length ?? 0,
				headings: payload.headings.length
			}
		});
	}
	async function handleContentMessage(message, tabId) {
		switch (message.type) {
			case "PAGE_SNAPSHOT":
				await savePageSnapshot(message.payload, tabId);
				break;
			case "CLICK":
				if ((await getSettings()).collectClicks) await recordEvent("click", {
					...message.payload,
					tabId
				});
				break;
			case "SCROLL":
				if ((await getSettings()).collectScroll) await recordEvent("scroll", {
					url: message.payload.url,
					title: message.payload.title,
					tabId,
					details: { percent: message.payload.percent }
				});
				break;
			case "SEARCH":
				if ((await getSettings()).collectSearches) await recordEvent("search", {
					url: message.payload.url,
					title: message.payload.title,
					tabId,
					details: {
						query: message.payload.query,
						engine: message.payload.engine
					}
				});
				break;
			case "MEDIA": if ((await getSettings()).collectMedia) await recordEvent(`media-${message.payload.action}`, {
				url: message.payload.url,
				title: message.payload.title,
				tabId,
				details: {
					currentTime: message.payload.currentTime,
					duration: message.payload.duration
				}
			});
		}
	}
	async function trackActiveTab(tabId, windowId, url, focused = true, idle = false) {
		const previous = (await browser.storage.local.get("browserMemory.activeTab"))["browserMemory.activeTab"];
		const now = Date.now();
		const captureAllowed = url ? await shouldCapture(url) : false;
		if (previous && previous.tabId === tabId && previous.windowId === windowId && previous.url === url && previous.focused === focused && previous.idle === idle && Boolean(previous.visitId) === (captureAllowed && focused && !idle)) return;
		if (previous && previous.focused && !previous.idle && now > previous.startedAt) await recordEvent("time-segment", {
			url: previous.url,
			tabId: previous.tabId,
			windowId: previous.windowId,
			occurredAt: now,
			details: {
				startedAt: previous.startedAt,
				endedAt: now,
				activeMs: now - previous.startedAt
			}
		});
		if (previous?.visitId) {
			const elapsed = previous.focused && !previous.idle ? Math.max(0, now - previous.startedAt) : 0;
			const savedVisit = await db.visits.get(previous.visitId);
			if (savedVisit) await putAndQueue("visits", {
				...savedVisit,
				endedAt: now,
				activeMs: savedVisit.activeMs + elapsed
			});
		}
		let visitId;
		const sessionId = await getSessionId();
		if (url && focused && !idle && captureAllowed) {
			visitId = crypto.randomUUID();
			const tab = tabId === void 0 ? void 0 : await browser.tabs.get(tabId).catch(() => void 0);
			await putAndQueue("visits", {
				id: visitId,
				sessionId,
				tabId,
				windowId,
				url,
				domain: getDomain(url) ?? "",
				title: tab?.title ?? "",
				startedAt: now,
				activeMs: 0
			});
		}
		const state = {
			tabId,
			windowId,
			url,
			domain: getDomain(url),
			startedAt: now,
			focused,
			idle,
			visitId
		};
		await browser.storage.local.set({ "browserMemory.activeTab": state });
		if (url) {
			if (visitId) await recordEvent("tab-activated", {
				url,
				tabId,
				windowId,
				details: {
					focused,
					idle,
					visitId
				}
			});
			const page = await db.pages.where("url").equals(url).first();
			if (page && visitId) {
				const visit = await db.visits.get(visitId);
				if (visit) await putAndQueue("visits", {
					...visit,
					title: page.title,
					canonicalUrl: page.canonicalUrl
				});
			}
		}
	}
	async function checkpointActiveVisit() {
		const active = (await browser.storage.local.get("browserMemory.activeTab"))["browserMemory.activeTab"];
		if (!active?.visitId || !active.focused || active.idle) return;
		if (!await shouldCapture(active.url)) {
			await trackActiveTab(active.tabId, active.windowId, active.url, active.focused, active.idle);
			return;
		}
		const now = Date.now();
		const elapsed = Math.max(0, now - active.startedAt);
		if (!elapsed) return;
		const visit = await db.visits.get(active.visitId);
		if (!visit) return;
		await putAndQueue("visits", {
			...visit,
			activeMs: visit.activeMs + elapsed
		});
		await recordEvent("time-segment", {
			url: active.url,
			tabId: active.tabId,
			windowId: active.windowId,
			occurredAt: now,
			details: {
				startedAt: active.startedAt,
				endedAt: now,
				activeMs: elapsed,
				visitId: active.visitId
			}
		});
		await browser.storage.local.set({ "browserMemory.activeTab": {
			...active,
			startedAt: now
		} });
	}
	// entrypoints/background.ts
	var background_default = defineBackground(() => {
		browser.alarms.create("browser-memory-checkpoint", { periodInMinutes: 1 });
		browser.alarms.onAlarm.addListener((alarm) => {
			if (alarm.name === "browser-memory-checkpoint") {
				checkpointActiveVisit();
				flushBridgeOutbox();
			}
		});
		browser.storage.onChanged.addListener((changes, areaName) => {
			if (areaName !== "local" || !changes["browserMemory.settings"]) return;
			browser.storage.local.get("browserMemory.activeTab").then(async (saved) => {
				const active = saved["browserMemory.activeTab"];
				if (active) await trackActiveTab(active.tabId, active.windowId, active.url, active.focused ?? true, active.idle ?? false);
			});
		});
		browser.runtime.onInstalled.addListener(async (details) => {
			await browser.contextMenus.removeAll();
			if (details.reason === "install") await browser.storage.local.set({ "browserMemory.settings": {
				enabled: true,
				excludedDomains: [],
				collectPageContent: true,
				collectClicks: true,
				collectScroll: true,
				collectSearches: true,
				collectMedia: true,
				maxPageCharacters: 5e4
			} });
		});
		browser.webNavigation.onCommitted.addListener((details) => {
			if (details.frameId !== 0 || !isSupportedPage(details.url)) return;
			recordEvent("navigation", {
				url: details.url,
				tabId: details.tabId,
				details: {
					transitionType: details.transitionType,
					transitionQualifiers: details.transitionQualifiers
				}
			});
		});
		browser.webNavigation.onHistoryStateUpdated.addListener((details) => {
			if (details.frameId !== 0 || !isSupportedPage(details.url)) return;
			recordEvent("navigation", {
				url: details.url,
				tabId: details.tabId,
				details: {
					sameDocument: true,
					navigationType: "history-state"
				}
			});
		});
		browser.tabs.onCreated.addListener((tab) => {
			recordEvent("tab-created", {
				url: tab.url,
				title: tab.title,
				tabId: tab.id,
				windowId: tab.windowId
			});
		});
		browser.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
			try {
				await trackActiveTab(tabId, windowId, (await browser.tabs.get(tabId)).url, true, false);
			} catch {
				await trackActiveTab(tabId, windowId);
			}
		});
		browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
			if (changeInfo.url && isSupportedPage(changeInfo.url)) recordEvent("tab-updated", {
				url: changeInfo.url,
				title: tab.title,
				tabId,
				windowId: tab.windowId
			});
		});
		browser.tabs.onRemoved.addListener((tabId, removeInfo) => {
			recordEvent("tab-closed", {
				tabId,
				windowId: removeInfo.windowId
			});
			browser.storage.local.get("browserMemory.activeTab").then(async (saved) => {
				if (saved["browserMemory.activeTab"]?.tabId === tabId) await trackActiveTab(void 0, removeInfo.windowId, void 0, false, false);
			});
		});
		browser.downloads.onCreated.addListener((item) => {
			const url = item.url;
			(async () => {
				if (url && !await shouldCapture(url)) return;
				await putAndQueue("downloads", {
					id: String(item.id),
					downloadId: item.id,
					url,
					filename: item.filename.split(/[\\/]/).pop() || item.filename,
					mime: item.mime,
					startedAt: item.startTime ? Date.parse(item.startTime) : Date.now(),
					state: item.state
				});
				const safeFilename = item.filename.split(/[\\/]/).pop() || item.filename;
				await recordEvent("download", {
					url,
					title: safeFilename,
					details: {
						downloadId: item.id,
						filename: safeFilename,
						mime: item.mime,
						fileSize: item.fileSize
					}
				});
			})();
		});
		browser.bookmarks.onCreated.addListener((id, node) => {
			if (node.url) shouldCapture(node.url).then((allowed) => {
				if (allowed) return putAndQueue("bookmarks", {
					id,
					bookmarkId: id,
					title: node.title,
					url: node.url,
					dateAdded: node.dateAdded
				});
			});
			recordEvent("bookmark-created", {
				url: node.url,
				title: node.title,
				details: { bookmarkId: id }
			});
		});
		browser.bookmarks.onRemoved.addListener((id, removeInfo) => {
			db.bookmarks.get(id).then((bookmark) => {
				if (bookmark) return putAndQueue("bookmarks", {
					...bookmark,
					removedAt: Date.now()
				});
			});
			recordEvent("bookmark-removed", {
				url: removeInfo.node.url,
				title: removeInfo.node.title,
				details: { bookmarkId: id }
			});
		});
		browser.bookmarks.onChanged.addListener((id, changeInfo) => {
			(async () => {
				if (!changeInfo.url || await shouldCapture(changeInfo.url)) {
					const bookmark = await db.bookmarks.get(id);
					if (bookmark) await putAndQueue("bookmarks", {
						...bookmark,
						title: changeInfo.title,
						url: changeInfo.url
					});
				}
			})();
			recordEvent("bookmark-changed", {
				url: changeInfo.url,
				title: changeInfo.title,
				details: { bookmarkId: id }
			});
		});
		browser.idle.setDetectionInterval(60);
		browser.idle.onStateChanged.addListener((state) => {
			recordEvent("idle-state", { details: { state } });
			browser.storage.local.get("browserMemory.activeTab").then((saved) => {
				const active = saved["browserMemory.activeTab"];
				if (active) trackActiveTab(active.tabId, active.windowId, active.url, active.focused ?? true, state !== "active");
			});
		});
		browser.windows.onFocusChanged.addListener((windowId) => {
			browser.storage.local.get("browserMemory.activeTab").then(async (saved) => {
				const previous = saved["browserMemory.activeTab"];
				if (windowId === -1) {
					if (previous) await trackActiveTab(previous.tabId, previous.windowId, previous.url, false, previous.idle ?? false);
					return;
				}
				const tab = (await browser.tabs.query({
					active: true,
					windowId
				}))[0];
				await trackActiveTab(tab?.id, windowId, tab?.url, true, previous?.idle ?? false);
			});
		});
		async function importExistingData() {
			const cutoff = Date.now() - 2592e6;
			let historyCount = 0;
			let downloadCount = 0;
			let bookmarkCount = 0;
			const historyItems = await browser.history.search({
				text: "",
				startTime: cutoff,
				maxResults: 5e3
			});
			for (const item of historyItems) {
				if (!item.url || !isSupportedPage(item.url) || !await shouldCapture(item.url)) continue;
				const occurredAt = item.lastVisitTime ?? Date.now();
				const id = `history-backfill-${await stableHash(`${item.url}|${occurredAt}`)}`;
				const isNew = !await db.events.get(id);
				await recordEvent("history-backfill", {
					id,
					url: item.url,
					title: item.title,
					occurredAt,
					details: {
						lastVisitTime: item.lastVisitTime,
						visitCount: item.visitCount,
						typedCount: item.typedCount
					}
				});
				if (isNew) historyCount += 1;
			}
			const downloads = await browser.downloads.search({
				startedAfter: new Date(cutoff).toISOString(),
				limit: 5e3
			});
			for (const item of downloads) {
				if (item.url && !await shouldCapture(item.url)) continue;
				const isNew = !await db.downloads.get(String(item.id));
				const safeFilename = item.filename.split(/[\\/]/).pop() || item.filename;
				await putAndQueue("downloads", {
					id: String(item.id),
					downloadId: item.id,
					url: item.url,
					filename: safeFilename,
					mime: item.mime,
					startedAt: item.startTime ? Date.parse(item.startTime) : Date.now(),
					state: item.state
				});
				if (isNew) downloadCount += 1;
			}
			const tree = await browser.bookmarks.getTree();
			const visitNodes = async (nodes) => {
				for (const node of nodes) {
					if (node.url && await shouldCapture(node.url)) {
						const isNew = !await db.bookmarks.get(node.id);
						await putAndQueue("bookmarks", {
							id: node.id,
							bookmarkId: node.id,
							title: node.title,
							url: node.url,
							dateAdded: node.dateAdded
						});
						if (isNew) bookmarkCount += 1;
					}
					if (node.children?.length) await visitNodes(node.children);
				}
			};
			await visitNodes(tree);
			return {
				history: historyCount,
				downloads: downloadCount,
				bookmarks: bookmarkCount
			};
		}
		browser.runtime.onMessage.addListener((message, sender) => {
			if (typeof message === "object" && message !== null && "type" in message && message.type === "GET_STATS") return Promise.all([
				db.events.count(),
				db.pages.count(),
				db.downloads.count(),
				db.bookmarks.count(),
				db.visits.count()
			]).then(([events, pages, downloads, bookmarks, visits]) => ({
				events,
				pages,
				downloads,
				bookmarks,
				visits
			}));
			if (typeof message === "object" && message !== null && "type" in message && message.type === "GET_ARCHIVE") {
				if (!sender.url?.startsWith(browser.runtime.getURL("/"))) return Promise.resolve({ error: "Extension pages only." });
				const since = "since" in message && typeof message.since === "number" && Number.isFinite(message.since) ? message.since : void 0;
				return Promise.all([
					db.events.toArray(),
					db.pages.toArray(),
					db.visits.toArray(),
					db.downloads.toArray(),
					db.bookmarks.toArray()
				]).then(([events, pages, visits, downloads, bookmarks]) => ({
					schema: "browser-memory-archive",
					schemaVersion: 1,
					exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
					since: since !== void 0 ? new Date(since).toISOString() : null,
					events: events.filter((item) => !since || item.occurredAt >= since),
					pages: pages.filter((item) => !since || item.lastSeenAt >= since),
					visits: visits.filter((item) => !since || item.startedAt >= since),
					downloads: downloads.filter((item) => !since || item.startedAt >= since),
					bookmarks: bookmarks.filter((item) => !since || (item.dateAdded ?? 0) >= since)
				}));
			}
			if (typeof message === "object" && message !== null && "type" in message && message.type === "BRIDGE_SYNC_ALL") {
				if (!sender.url?.startsWith(browser.runtime.getURL("/"))) return Promise.resolve({ error: "Extension pages only." });
				return enqueueFullSnapshot();
			}
			if (typeof message === "object" && message !== null && "type" in message && message.type === "IMPORT_EXISTING") {
				if (!sender.url?.startsWith(browser.runtime.getURL("/"))) return Promise.resolve({ error: "Extension pages only." });
				return importExistingData();
			}
			return handleContentMessage(message, sender.tab?.id).then(() => ({ ok: true })).catch((error) => {
				console.error("[Browser Memory] Message failed", error);
				return { ok: false };
			});
		});
		browser.runtime.onStartup.addListener(async () => {
			initializeBridge();
			const tab = (await browser.tabs.query({
				active: true,
				lastFocusedWindow: true
			}))[0];
			if (tab?.id !== void 0) await trackActiveTab(tab.id, tab.windowId, tab.url, true, false);
		});
		initializeBridge();
		console.info("[Browser Memory] Local recorder started");
	});
	async function stableHash(value) {
		const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
		return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	// node_modules/@webext-core/match-patterns/dist/index.mjs
	/**
	* Class for parsing and performing operations on match patterns.
	*
	* @example
	*   const pattern = new MatchPattern('*://google.com/*');
	*
	*   pattern.includes('https://google.com'); // true
	*   pattern.includes('http://youtube.com/watch?v=123'); // false
	*/
	var MatchPattern = class MatchPattern {
		static {
			this.PROTOCOLS = [
				"http",
				"https",
				"file",
				"ftp",
				"urn",
				"ws",
				"wss"
			];
		}
		/**
		* Parse a match pattern string. If it is invalid, the constructor will throw an
		* `InvalidMatchPattern` error.
		*
		* @param matchPattern The match pattern to parse.
		*/
		constructor(matchPattern) {
			if (matchPattern === "<all_urls>") {
				this.isAllUrls = true;
				this.protocolMatches = [...MatchPattern.PROTOCOLS];
				this.hostnameMatch = "*";
				this.pathnameMatch = "*";
			} else {
				const groups = /(.*):\/\/(.*?)(\/.*)/.exec(matchPattern);
				if (groups == null) throw new InvalidMatchPattern(matchPattern, "Incorrect format");
				const [_, protocol, hostname, pathname] = groups;
				validateProtocol(matchPattern, protocol);
				validateHostname(matchPattern, hostname);
				this.protocolMatches = protocol === "*" ? ["http", "https"] : [protocol];
				this.hostnameMatch = hostname;
				this.pathnameMatch = pathname;
			}
		}
		/** Check if a URL is included in a pattern. */
		includes(url) {
			const u = typeof url === "string" ? new URL(url) : url instanceof Location ? new URL(url.href) : url;
			if (this.isAllUrls) return !this.isUnknownProtocol(u);
			return !!this.protocolMatches.find((protocol) => {
				if (protocol === "http") return this.isHttpMatch(u);
				if (protocol === "https") return this.isHttpsMatch(u);
				if (protocol === "file") return this.isFileMatch(u);
				if (protocol === "ftp") return this.isFtpMatch(u);
				if (protocol === "urn") return this.isUrnMatch(u);
			});
		}
		isHttpMatch(url) {
			return url.protocol === "http:" && this.isHostPathMatch(url);
		}
		isHttpsMatch(url) {
			return url.protocol === "https:" && this.isHostPathMatch(url);
		}
		isHostPathMatch(url) {
			if (!this.hostnameMatch || !this.pathnameMatch) return false;
			const hostnameMatchRegexs = [this.convertPatternToRegex(this.hostnameMatch), this.convertPatternToRegex(this.hostnameMatch.replace(/^\*\./, ""))];
			const pathnameMatchRegex = this.convertPatternToRegex(this.pathnameMatch);
			return !!hostnameMatchRegexs.find((regex) => regex.test(url.hostname)) && pathnameMatchRegex.test(url.pathname);
		}
		isUnknownProtocol(url) {
			return !this.protocolMatches.includes(url.protocol.slice(0, -1));
		}
		isPathMatch(url) {
			if (!this.pathnameMatch) return false;
			return this.convertPatternToRegex(this.pathnameMatch).test(url.pathname);
		}
		isFileMatch(url) {
			return url.protocol === "file:" && this.isPathMatch(url);
		}
		isFtpMatch(_url) {
			throw Error("Not implemented: ftp:// pattern matching. Open a PR to add support");
		}
		isUrnMatch(_url) {
			throw Error("Not implemented: urn:// pattern matching. Open a PR to add support");
		}
		convertPatternToRegex(pattern) {
			const starsReplaced = this.escapeForRegex(pattern).replace(/\\\*/g, ".*");
			return RegExp(`^${starsReplaced}$`);
		}
		escapeForRegex(string) {
			return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}
	};
	var InvalidMatchPattern = class extends Error {
		constructor(matchPattern, reason) {
			super(`Invalid match pattern "${matchPattern}": ${reason}`);
		}
	};
	function validateProtocol(matchPattern, protocol) {
		if (!MatchPattern.PROTOCOLS.includes(protocol) && protocol !== "*") throw new InvalidMatchPattern(matchPattern, `${protocol} not a valid protocol (${MatchPattern.PROTOCOLS.join(", ")})`);
	}
	function validateHostname(matchPattern, hostname) {
		if (hostname.includes(":")) throw new InvalidMatchPattern(matchPattern, `Hostname cannot include a port`);
		if (hostname.includes("*") && hostname.length > 1 && !hostname.startsWith("*.")) throw new InvalidMatchPattern(matchPattern, `If using a wildcard (*), it must go at the start of the hostname`);
	}
	// \0virtual:wxt-background-entrypoint?/Users/berz/GitHub Projects/browser-memory-extension/entrypoints/background.ts
	function print(method, ...args) {
		if (typeof args[0] === "string") method(`[wxt] ${args.shift()}`, ...args);
		else method("[wxt]", ...args);
	}
	/** Wrapper around `console` with a "[wxt]" prefix */
	var logger = {
		debug: (...args) => print(console.debug, ...args),
		log: (...args) => print(console.log, ...args),
		warn: (...args) => print(console.warn, ...args),
		error: (...args) => print(console.error, ...args)
	};
	var ws;
	/** Connect to the websocket and listen for messages. */
	function getDevServerWebSocket() {
		if (ws == null) {
			const serverUrl = "ws://localhost:3001";
			logger.debug("Connecting to dev server @", serverUrl);
			ws = new WebSocket(serverUrl, "vite-hmr");
			ws.addWxtEventListener = ws.addEventListener.bind(ws);
			ws.sendCustom = (event, payload) => ws?.send(JSON.stringify({
				type: "custom",
				event,
				payload
			}));
			ws.addEventListener("open", () => {
				logger.debug("Connected to dev server");
			});
			ws.addEventListener("close", () => {
				logger.debug("Disconnected from dev server");
			});
			ws.addEventListener("error", (event) => {
				logger.error("Failed to connect to dev server", event);
			});
			ws.addEventListener("message", (e) => {
				try {
					const message = JSON.parse(e.data);
					if (message.type === "custom") ws?.dispatchEvent(new CustomEvent(message.event, { detail: message.data }));
				} catch (err) {
					logger.error("Failed to handle message", err);
				}
			});
		}
		return ws;
	}
	/** https://developer.chrome.com/blog/longer-esw-lifetimes/ */
	function keepServiceWorkerAlive() {
		setInterval(async () => {
			await browser.runtime.getPlatformInfo();
		}, 5e3);
	}
	function reloadContentScript(payload) {
		if (browser.runtime.getManifest().manifest_version == 2) reloadContentScriptMv2(payload);
		else reloadContentScriptMv3(payload);
	}
	async function reloadContentScriptMv3({ registration, contentScript }) {
		if (registration === "runtime") await reloadRuntimeContentScriptMv3(contentScript);
		else await reloadManifestContentScriptMv3(contentScript);
	}
	/**
	* Reloads of one script run one after another. Two reloads that overlap can
	* both read an empty registration list and both register, and the second
	* registration throws "Duplicate script ID".
	*/
	var manifestReloads = /* @__PURE__ */ new Map();
	async function reloadManifestContentScriptMv3(contentScript) {
		const id = `wxt:${contentScript.js[0]}`;
		const reload = (manifestReloads.get(id) ?? Promise.resolve()).then(() => reloadManifestContentScriptNow(id, contentScript));
		manifestReloads.set(id, reload.catch(() => {}));
		return reload;
	}
	async function reloadManifestContentScriptNow(id, contentScript) {
		logger.log("Reloading content script:", contentScript);
		const registered = await browser.scripting.getRegisteredContentScripts();
		logger.debug("Existing scripts:", registered);
		const existing = registered.find((cs) => cs.id === id);
		if (existing) {
			logger.debug("Updating content script", existing);
			await browser.scripting.updateContentScripts([{
				...contentScript,
				id,
				css: contentScript.css ?? []
			}]);
		} else {
			logger.debug("Registering new content script...");
			await browser.scripting.registerContentScripts([{
				...contentScript,
				id,
				css: contentScript.css ?? []
			}]);
		}
		await reloadTabsForContentScript(contentScript);
	}
	async function reloadRuntimeContentScriptMv3(contentScript) {
		logger.log("Reloading content script:", contentScript);
		const registered = await browser.scripting.getRegisteredContentScripts();
		logger.debug("Existing scripts:", registered);
		const matches = registered.filter((cs) => {
			const hasJs = contentScript.js?.find((js) => cs.js?.includes(js));
			const hasCss = contentScript.css?.find((css) => cs.css?.includes(css));
			return hasJs || hasCss;
		});
		if (matches.length === 0) {
			logger.log("Content script is not registered yet, nothing to reload", contentScript);
			return;
		}
		await browser.scripting.updateContentScripts(matches);
		await reloadTabsForContentScript(contentScript);
	}
	async function reloadTabsForContentScript(contentScript) {
		const allTabs = await browser.tabs.query({});
		const matchPatterns = contentScript.matches.map((match) => new MatchPattern(match));
		const matchingTabs = allTabs.filter((tab) => {
			const url = tab.url;
			if (!url) return false;
			return !!matchPatterns.find((pattern) => pattern.includes(url));
		});
		await Promise.all(matchingTabs.map(async (tab) => {
			try {
				await browser.tabs.reload(tab.id);
			} catch (err) {
				logger.warn("Failed to reload tab:", err);
			}
		}));
	}
	async function reloadContentScriptMv2(_payload) {
		throw Error("TODO: reloadContentScriptMv2");
	}
	try {
		const ws = getDevServerWebSocket();
		ws.addWxtEventListener("wxt:reload-extension", () => {
			browser.runtime.reload();
		});
		ws.addWxtEventListener("wxt:reload-content-script", (event) => {
			reloadContentScript(event.detail);
		});
		ws.addEventListener("open", () => ws.sendCustom("wxt:background-initialized"));
		keepServiceWorkerAlive();
	} catch (err) {
		logger.error("Failed to setup web socket connection with dev server", err);
	}
	browser.commands.onCommand.addListener((command) => {
		if (command === "wxt:reload-extension") browser.runtime.reload();
	});
	var result;
	try {
		result = background_default.main();
		if (result instanceof Promise) console.warn("The background's main() function return a promise, but it must be synchronous");
	} catch (err) {
		logger.error("The background crashed on startup!");
		throw err;
	}
	return result;
})();

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFja2dyb3VuZC5qcyIsIm5hbWVzIjpbImJyb3dzZXIiLCJfRGV4aWUiLCJiYWNrZ3JvdW5kX2VudHJ5cG9pbnRfZGVmYXVsdCJdLCJzb3VyY2VzIjpbIi4uLy4uL25vZGVfbW9kdWxlcy93eHQvZGlzdC91dGlscy9kZWZpbmUtYmFja2dyb3VuZC5tanMiLCIuLi8uLi9ub2RlX21vZHVsZXMvQHd4dC1kZXYvYnJvd3Nlci9zcmMvaW5kZXgubWpzIiwiLi4vLi4vbm9kZV9tb2R1bGVzL3d4dC9kaXN0L2Jyb3dzZXIubWpzIiwiLi4vLi4vbm9kZV9tb2R1bGVzL2RleGllL2Rpc3QvZGV4aWUuanMiLCIuLi8uLi9ub2RlX21vZHVsZXMvZGV4aWUvaW1wb3J0LXdyYXBwZXIubWpzIiwiLi4vLi4vc3JjL3NoYXJlZC9kZWZhdWx0cy50cyIsIi4uLy4uL3NyYy9kYi9kYXRhYmFzZS50cyIsIi4uLy4uL3NyYy9iYWNrZ3JvdW5kL2JyaWRnZS50cyIsIi4uLy4uL3NyYy9iYWNrZ3JvdW5kL3JlY29yZGVyLnRzIiwiLi4vLi4vZW50cnlwb2ludHMvYmFja2dyb3VuZC50cyIsIi4uLy4uL25vZGVfbW9kdWxlcy9Ad2ViZXh0LWNvcmUvbWF0Y2gtcGF0dGVybnMvZGlzdC9pbmRleC5tanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8jcmVnaW9uIHNyYy91dGlscy9kZWZpbmUtYmFja2dyb3VuZC50c1xuZnVuY3Rpb24gZGVmaW5lQmFja2dyb3VuZChhcmcpIHtcblx0aWYgKGFyZyA9PSBudWxsIHx8IHR5cGVvZiBhcmcgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIHsgbWFpbjogYXJnIH07XG5cdHJldHVybiBhcmc7XG59XG4vLyNlbmRyZWdpb25cbmV4cG9ydCB7IGRlZmluZUJhY2tncm91bmQgfTtcbiIsIi8vICNyZWdpb24gc25pcHBldFxuZXhwb3J0IGNvbnN0IGJyb3dzZXIgPSBnbG9iYWxUaGlzLmJyb3dzZXI/LnJ1bnRpbWU/LmlkXG4gID8gZ2xvYmFsVGhpcy5icm93c2VyXG4gIDogZ2xvYmFsVGhpcy5jaHJvbWU7XG4vLyAjZW5kcmVnaW9uIHNuaXBwZXRcbiIsImltcG9ydCB7IGJyb3dzZXIgYXMgYnJvd3NlciQxIH0gZnJvbSBcIkB3eHQtZGV2L2Jyb3dzZXJcIjtcbi8vI3JlZ2lvbiBzcmMvYnJvd3Nlci50c1xuLyoqXG4qIENvbnRhaW5zIHRoZSBgYnJvd3NlcmAgZXhwb3J0IHdoaWNoIHlvdSBzaG91bGQgdXNlIHRvIGFjY2VzcyB0aGUgZXh0ZW5zaW9uXG4qIEFQSXMgaW4geW91ciBwcm9qZWN0OlxuKlxuKiBgYGB0c1xuKiBpbXBvcnQgeyBicm93c2VyIH0gZnJvbSAnd3h0L2Jyb3dzZXInO1xuKlxuKiBicm93c2VyLnJ1bnRpbWUub25JbnN0YWxsZWQuYWRkTGlzdGVuZXIoKCkgPT4ge1xuKiAgIC8vIC4uLlxuKiB9KTtcbiogYGBgXG4qXG4qIEBtb2R1bGUgd3h0L2Jyb3dzZXJcbiovXG5jb25zdCBicm93c2VyID0gYnJvd3NlciQxO1xuLy8jZW5kcmVnaW9uXG5leHBvcnQgeyBicm93c2VyIH07XG4iLCIvKlxuICogRGV4aWUuanMgLSBhIG1pbmltYWxpc3RpYyB3cmFwcGVyIGZvciBJbmRleGVkREJcbiAqID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gKlxuICogQnkgRGF2aWQgRmFobGFuZGVyLCBkYXZpZC5mYWhsYW5kZXJAZ21haWwuY29tXG4gKlxuICogVmVyc2lvbiA0LjQuNywgTW9uIE9jdCAxOSAyMDI2XG4gKlxuICogaHR0cHM6Ly9kZXhpZS5vcmdcbiAqXG4gKiBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCwgSmFudWFyeSAyMDA0LCBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvXG4gKi9cbiBcbihmdW5jdGlvbiAoZ2xvYmFsLCBmYWN0b3J5KSB7XG4gIHR5cGVvZiBleHBvcnRzID09PSAnb2JqZWN0JyAmJiB0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJyA/IG1vZHVsZS5leHBvcnRzID0gZmFjdG9yeSgpIDpcbiAgdHlwZW9mIGRlZmluZSA9PT0gJ2Z1bmN0aW9uJyAmJiBkZWZpbmUuYW1kID8gZGVmaW5lKGZhY3RvcnkpIDpcbiAgKGdsb2JhbCA9IHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyA/IGdsb2JhbFRoaXMgOiBnbG9iYWwgfHwgc2VsZiwgZ2xvYmFsLkRleGllID0gZmFjdG9yeSgpKTtcbn0pKHRoaXMsIChmdW5jdGlvbiAoKSB7ICd1c2Ugc3RyaWN0JztcblxuICB2YXIgZXh0ZW5kU3RhdGljcyA9IGZ1bmN0aW9uKGQsIGIpIHtcbiAgICBleHRlbmRTdGF0aWNzID0gT2JqZWN0LnNldFByb3RvdHlwZU9mIHx8XG4gICAgICAgICh7IF9fcHJvdG9fXzogW10gfSBpbnN0YW5jZW9mIEFycmF5ICYmIGZ1bmN0aW9uIChkLCBiKSB7IGQuX19wcm90b19fID0gYjsgfSkgfHxcbiAgICAgICAgZnVuY3Rpb24gKGQsIGIpIHsgZm9yICh2YXIgcCBpbiBiKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGIsIHApKSBkW3BdID0gYltwXTsgfTtcbiAgICByZXR1cm4gZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgfTtcbiAgZnVuY3Rpb24gX19leHRlbmRzKGQsIGIpIHtcbiAgICBpZiAodHlwZW9mIGIgIT09IFwiZnVuY3Rpb25cIiAmJiBiICE9PSBudWxsKVxuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQ2xhc3MgZXh0ZW5kcyB2YWx1ZSBcIiArIFN0cmluZyhiKSArIFwiIGlzIG5vdCBhIGNvbnN0cnVjdG9yIG9yIG51bGxcIik7XG4gICAgZXh0ZW5kU3RhdGljcyhkLCBiKTtcbiAgICBmdW5jdGlvbiBfXygpIHsgdGhpcy5jb25zdHJ1Y3RvciA9IGQ7IH1cbiAgICBkLnByb3RvdHlwZSA9IGIgPT09IG51bGwgPyBPYmplY3QuY3JlYXRlKGIpIDogKF9fLnByb3RvdHlwZSA9IGIucHJvdG90eXBlLCBuZXcgX18oKSk7XG4gIH1cbiAgdmFyIF9fYXNzaWduID0gZnVuY3Rpb24oKSB7XG4gICAgX19hc3NpZ24gPSBPYmplY3QuYXNzaWduIHx8IGZ1bmN0aW9uIF9fYXNzaWduKHQpIHtcbiAgICAgICAgZm9yICh2YXIgcywgaSA9IDEsIG4gPSBhcmd1bWVudHMubGVuZ3RoOyBpIDwgbjsgaSsrKSB7XG4gICAgICAgICAgICBzID0gYXJndW1lbnRzW2ldO1xuICAgICAgICAgICAgZm9yICh2YXIgcCBpbiBzKSBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHMsIHApKSB0W3BdID0gc1twXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdDtcbiAgICB9O1xuICAgIHJldHVybiBfX2Fzc2lnbi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICB9O1xuICBmdW5jdGlvbiBfX3NwcmVhZEFycmF5KHRvLCBmcm9tLCBwYWNrKSB7XG4gICAgaWYgKHBhY2sgfHwgYXJndW1lbnRzLmxlbmd0aCA9PT0gMikgZm9yICh2YXIgaSA9IDAsIGwgPSBmcm9tLmxlbmd0aCwgYXI7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgaWYgKGFyIHx8ICEoaSBpbiBmcm9tKSkge1xuICAgICAgICAgICAgaWYgKCFhcikgYXIgPSBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbChmcm9tLCAwLCBpKTtcbiAgICAgICAgICAgIGFyW2ldID0gZnJvbVtpXTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdG8uY29uY2F0KGFyIHx8IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGZyb20pKTtcbiAgfVxuICB0eXBlb2YgU3VwcHJlc3NlZEVycm9yID09PSBcImZ1bmN0aW9uXCIgPyBTdXBwcmVzc2VkRXJyb3IgOiBmdW5jdGlvbiAoZXJyb3IsIHN1cHByZXNzZWQsIG1lc3NhZ2UpIHtcbiAgICB2YXIgZSA9IG5ldyBFcnJvcihtZXNzYWdlKTtcbiAgICByZXR1cm4gZS5uYW1lID0gXCJTdXBwcmVzc2VkRXJyb3JcIiwgZS5lcnJvciA9IGVycm9yLCBlLnN1cHByZXNzZWQgPSBzdXBwcmVzc2VkLCBlO1xuICB9O1xuXG4gIHZhciBfZ2xvYmFsID0gdHlwZW9mIGdsb2JhbFRoaXMgIT09ICd1bmRlZmluZWQnXG4gICAgICA/IGdsb2JhbFRoaXNcbiAgICAgIDogdHlwZW9mIHNlbGYgIT09ICd1bmRlZmluZWQnXG4gICAgICAgICAgPyBzZWxmXG4gICAgICAgICAgOiB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJ1xuICAgICAgICAgICAgICA/IHdpbmRvd1xuICAgICAgICAgICAgICA6IGdsb2JhbDtcblxuICB2YXIga2V5cyA9IE9iamVjdC5rZXlzO1xuICB2YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG4gIGlmICh0eXBlb2YgUHJvbWlzZSAhPT0gJ3VuZGVmaW5lZCcgJiYgIV9nbG9iYWwuUHJvbWlzZSkge1xuICAgICAgX2dsb2JhbC5Qcm9taXNlID0gUHJvbWlzZTtcbiAgfVxuICBmdW5jdGlvbiBleHRlbmQob2JqLCBleHRlbnNpb24pIHtcbiAgICAgIGlmICh0eXBlb2YgZXh0ZW5zaW9uICE9PSAnb2JqZWN0JylcbiAgICAgICAgICByZXR1cm4gb2JqO1xuICAgICAga2V5cyhleHRlbnNpb24pLmZvckVhY2goZnVuY3Rpb24gKGtleSkge1xuICAgICAgICAgIG9ialtrZXldID0gZXh0ZW5zaW9uW2tleV07XG4gICAgICB9KTtcbiAgICAgIHJldHVybiBvYmo7XG4gIH1cbiAgdmFyIGdldFByb3RvID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xuICB2YXIgX2hhc093biA9IHt9Lmhhc093blByb3BlcnR5O1xuICBmdW5jdGlvbiBoYXNPd24ob2JqLCBwcm9wKSB7XG4gICAgICByZXR1cm4gX2hhc093bi5jYWxsKG9iaiwgcHJvcCk7XG4gIH1cbiAgZnVuY3Rpb24gcHJvcHMocHJvdG8sIGV4dGVuc2lvbikge1xuICAgICAgaWYgKHR5cGVvZiBleHRlbnNpb24gPT09ICdmdW5jdGlvbicpXG4gICAgICAgICAgZXh0ZW5zaW9uID0gZXh0ZW5zaW9uKGdldFByb3RvKHByb3RvKSk7XG4gICAgICAodHlwZW9mIFJlZmxlY3QgPT09ICd1bmRlZmluZWQnID8ga2V5cyA6IFJlZmxlY3Qub3duS2V5cykoZXh0ZW5zaW9uKS5mb3JFYWNoKGZ1bmN0aW9uIChrZXkpIHtcbiAgICAgICAgICBzZXRQcm9wKHByb3RvLCBrZXksIGV4dGVuc2lvbltrZXldKTtcbiAgICAgIH0pO1xuICB9XG4gIHZhciBkZWZpbmVQcm9wZXJ0eSA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcbiAgZnVuY3Rpb24gc2V0UHJvcChvYmosIHByb3AsIGZ1bmN0aW9uT3JHZXRTZXQsIG9wdGlvbnMpIHtcbiAgICAgIGRlZmluZVByb3BlcnR5KG9iaiwgcHJvcCwgZXh0ZW5kKGZ1bmN0aW9uT3JHZXRTZXQgJiZcbiAgICAgICAgICBoYXNPd24oZnVuY3Rpb25PckdldFNldCwgJ2dldCcpICYmXG4gICAgICAgICAgdHlwZW9mIGZ1bmN0aW9uT3JHZXRTZXQuZ2V0ID09PSAnZnVuY3Rpb24nXG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIGdldDogZnVuY3Rpb25PckdldFNldC5nZXQsXG4gICAgICAgICAgICAgIHNldDogZnVuY3Rpb25PckdldFNldC5zZXQsXG4gICAgICAgICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICAgICAgICB9XG4gICAgICAgICAgOiB7IHZhbHVlOiBmdW5jdGlvbk9yR2V0U2V0LCBjb25maWd1cmFibGU6IHRydWUsIHdyaXRhYmxlOiB0cnVlIH0sIG9wdGlvbnMpKTtcbiAgfVxuICBmdW5jdGlvbiBkZXJpdmUoQ2hpbGQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgICAgZnJvbTogZnVuY3Rpb24gKFBhcmVudCkge1xuICAgICAgICAgICAgICBDaGlsZC5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKFBhcmVudC5wcm90b3R5cGUpO1xuICAgICAgICAgICAgICBzZXRQcm9wKENoaWxkLnByb3RvdHlwZSwgJ2NvbnN0cnVjdG9yJywgQ2hpbGQpO1xuICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgZXh0ZW5kOiBwcm9wcy5iaW5kKG51bGwsIENoaWxkLnByb3RvdHlwZSksXG4gICAgICAgICAgICAgIH07XG4gICAgICAgICAgfSxcbiAgICAgIH07XG4gIH1cbiAgdmFyIGdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG4gIGZ1bmN0aW9uIGdldFByb3BlcnR5RGVzY3JpcHRvcihvYmosIHByb3ApIHtcbiAgICAgIHZhciBwZCA9IGdldE93blByb3BlcnR5RGVzY3JpcHRvcihvYmosIHByb3ApO1xuICAgICAgdmFyIHByb3RvO1xuICAgICAgcmV0dXJuIHBkIHx8ICgocHJvdG8gPSBnZXRQcm90byhvYmopKSAmJiBnZXRQcm9wZXJ0eURlc2NyaXB0b3IocHJvdG8sIHByb3ApKTtcbiAgfVxuICB2YXIgX3NsaWNlID0gW10uc2xpY2U7XG4gIGZ1bmN0aW9uIHNsaWNlKGFyZ3MsIHN0YXJ0LCBlbmQpIHtcbiAgICAgIHJldHVybiBfc2xpY2UuY2FsbChhcmdzLCBzdGFydCwgZW5kKTtcbiAgfVxuICBmdW5jdGlvbiBvdmVycmlkZShvcmlnRnVuYywgb3ZlcnJpZGVkRmFjdG9yeSkge1xuICAgICAgcmV0dXJuIG92ZXJyaWRlZEZhY3Rvcnkob3JpZ0Z1bmMpO1xuICB9XG4gIGZ1bmN0aW9uIGFzc2VydChiKSB7XG4gICAgICBpZiAoIWIpXG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdBc3NlcnRpb24gRmFpbGVkJyk7XG4gIH1cbiAgZnVuY3Rpb24gYXNhcCQxKGZuKSB7XG4gICAgICBpZiAoX2dsb2JhbC5zZXRJbW1lZGlhdGUpXG4gICAgICAgICAgc2V0SW1tZWRpYXRlKGZuKTtcbiAgICAgIGVsc2VcbiAgICAgICAgICBzZXRUaW1lb3V0KGZuLCAwKTtcbiAgfVxuICBmdW5jdGlvbiBhcnJheVRvT2JqZWN0KGFycmF5LCBleHRyYWN0b3IpIHtcbiAgICAgIHJldHVybiBhcnJheS5yZWR1Y2UoZnVuY3Rpb24gKHJlc3VsdCwgaXRlbSwgaSkge1xuICAgICAgICAgIHZhciBuYW1lQW5kVmFsdWUgPSBleHRyYWN0b3IoaXRlbSwgaSk7XG4gICAgICAgICAgaWYgKG5hbWVBbmRWYWx1ZSlcbiAgICAgICAgICAgICAgcmVzdWx0W25hbWVBbmRWYWx1ZVswXV0gPSBuYW1lQW5kVmFsdWVbMV07XG4gICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgIH0sIHt9KTtcbiAgfVxuICBmdW5jdGlvbiBnZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoKSB7XG4gICAgICBpZiAodHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnICYmIGhhc093bihvYmosIGtleVBhdGgpKVxuICAgICAgICAgIHJldHVybiBvYmpba2V5UGF0aF07XG4gICAgICBpZiAoIWtleVBhdGgpXG4gICAgICAgICAgcmV0dXJuIG9iajtcbiAgICAgIGlmICh0eXBlb2Yga2V5UGF0aCAhPT0gJ3N0cmluZycpIHtcbiAgICAgICAgICB2YXIgcnYgPSBbXTtcbiAgICAgICAgICBmb3IgKHZhciBpID0gMCwgbCA9IGtleVBhdGgubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICAgIHZhciB2YWwgPSBnZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoW2ldKTtcbiAgICAgICAgICAgICAgcnYucHVzaCh2YWwpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICB9XG4gICAgICB2YXIgcGVyaW9kID0ga2V5UGF0aC5pbmRleE9mKCcuJyk7XG4gICAgICBpZiAocGVyaW9kICE9PSAtMSkge1xuICAgICAgICAgIHZhciBpbm5lck9iaiA9IG9ialtrZXlQYXRoLnN1YnN0cigwLCBwZXJpb2QpXTtcbiAgICAgICAgICByZXR1cm4gaW5uZXJPYmogPT0gbnVsbFxuICAgICAgICAgICAgICA/IHVuZGVmaW5lZFxuICAgICAgICAgICAgICA6IGdldEJ5S2V5UGF0aChpbm5lck9iaiwga2V5UGF0aC5zdWJzdHIocGVyaW9kICsgMSkpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICBmdW5jdGlvbiBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoLCB2YWx1ZSkge1xuICAgICAgaWYgKCFvYmogfHwga2V5UGF0aCA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgIHJldHVybjtcbiAgICAgIGlmICgnaXNGcm96ZW4nIGluIE9iamVjdCAmJiBPYmplY3QuaXNGcm96ZW4ob2JqKSlcbiAgICAgICAgICByZXR1cm47XG4gICAgICBpZiAodHlwZW9mIGtleVBhdGggIT09ICdzdHJpbmcnICYmICdsZW5ndGgnIGluIGtleVBhdGgpIHtcbiAgICAgICAgICBhc3NlcnQodHlwZW9mIHZhbHVlICE9PSAnc3RyaW5nJyAmJiAnbGVuZ3RoJyBpbiB2YWx1ZSk7XG4gICAgICAgICAgZm9yICh2YXIgaSA9IDAsIGwgPSBrZXlQYXRoLmxlbmd0aDsgaSA8IGw7ICsraSkge1xuICAgICAgICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoW2ldLCB2YWx1ZVtpXSk7XG4gICAgICAgICAgfVxuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgICAgdmFyIHBlcmlvZCA9IGtleVBhdGguaW5kZXhPZignLicpO1xuICAgICAgICAgIGlmIChwZXJpb2QgIT09IC0xKSB7XG4gICAgICAgICAgICAgIHZhciBjdXJyZW50S2V5UGF0aCA9IGtleVBhdGguc3Vic3RyKDAsIHBlcmlvZCk7XG4gICAgICAgICAgICAgIHZhciByZW1haW5pbmdLZXlQYXRoID0ga2V5UGF0aC5zdWJzdHIocGVyaW9kICsgMSk7XG4gICAgICAgICAgICAgIGlmIChyZW1haW5pbmdLZXlQYXRoID09PSAnJylcbiAgICAgICAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKGlzQXJyYXkob2JqKSAmJiAhaXNOYU4ocGFyc2VJbnQoY3VycmVudEtleVBhdGgpKSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgb2JqLnNwbGljZShjdXJyZW50S2V5UGF0aCwgMSk7XG4gICAgICAgICAgICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxldGUgb2JqW2N1cnJlbnRLZXlQYXRoXTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICBvYmpbY3VycmVudEtleVBhdGhdID0gdmFsdWU7XG4gICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgdmFyIGlubmVyT2JqID0gb2JqW2N1cnJlbnRLZXlQYXRoXTtcbiAgICAgICAgICAgICAgICAgIGlmICghaW5uZXJPYmogfHwgIWhhc093bihvYmosIGN1cnJlbnRLZXlQYXRoKSkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgICAgaW5uZXJPYmogPSBvYmpbY3VycmVudEtleVBhdGhdID0ge307XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgoaW5uZXJPYmosIHJlbWFpbmluZ0tleVBhdGgsIHZhbHVlKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICAgIGlmIChpc0FycmF5KG9iaikgJiYgIWlzTmFOKHBhcnNlSW50KGtleVBhdGgpKSlcbiAgICAgICAgICAgICAgICAgICAgICBvYmouc3BsaWNlKGtleVBhdGgsIDEpO1xuICAgICAgICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgICAgICAgIGRlbGV0ZSBvYmpba2V5UGF0aF07XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgICAgb2JqW2tleVBhdGhdID0gdmFsdWU7XG4gICAgICAgICAgfVxuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIGRlbEJ5S2V5UGF0aChvYmosIGtleVBhdGgpIHtcbiAgICAgIGlmICh0eXBlb2Yga2V5UGF0aCA9PT0gJ3N0cmluZycpXG4gICAgICAgICAgc2V0QnlLZXlQYXRoKG9iaiwga2V5UGF0aCwgdW5kZWZpbmVkKTtcbiAgICAgIGVsc2UgaWYgKCdsZW5ndGgnIGluIGtleVBhdGgpXG4gICAgICAgICAgW10ubWFwLmNhbGwoa2V5UGF0aCwgZnVuY3Rpb24gKGtwKSB7XG4gICAgICAgICAgICAgIHNldEJ5S2V5UGF0aChvYmosIGtwLCB1bmRlZmluZWQpO1xuICAgICAgICAgIH0pO1xuICB9XG4gIGZ1bmN0aW9uIHNoYWxsb3dDbG9uZShvYmopIHtcbiAgICAgIHZhciBydiA9IHt9O1xuICAgICAgZm9yICh2YXIgbSBpbiBvYmopIHtcbiAgICAgICAgICBpZiAoaGFzT3duKG9iaiwgbSkpXG4gICAgICAgICAgICAgIHJ2W21dID0gb2JqW21dO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJ2O1xuICB9XG4gIHZhciBjb25jYXQgPSBbXS5jb25jYXQ7XG4gIGZ1bmN0aW9uIGZsYXR0ZW4oYSkge1xuICAgICAgcmV0dXJuIGNvbmNhdC5hcHBseShbXSwgYSk7XG4gIH1cbiAgdmFyIGludHJpbnNpY1R5cGVOYW1lcyA9ICdCaWdVaW50NjRBcnJheSxCaWdJbnQ2NEFycmF5LEFycmF5LEJvb2xlYW4sU3RyaW5nLERhdGUsUmVnRXhwLEJsb2IsRmlsZSxGaWxlTGlzdCxGaWxlU3lzdGVtRmlsZUhhbmRsZSxGaWxlU3lzdGVtRGlyZWN0b3J5SGFuZGxlLEFycmF5QnVmZmVyLERhdGFWaWV3LFVpbnQ4Q2xhbXBlZEFycmF5LEltYWdlQml0bWFwLEltYWdlRGF0YSxNYXAsU2V0LENyeXB0b0tleSdcbiAgICAgIC5zcGxpdCgnLCcpXG4gICAgICAuY29uY2F0KGZsYXR0ZW4oWzgsIDE2LCAzMiwgNjRdLm1hcChmdW5jdGlvbiAobnVtKSB7XG4gICAgICByZXR1cm4gWydJbnQnLCAnVWludCcsICdGbG9hdCddLm1hcChmdW5jdGlvbiAodCkgeyByZXR1cm4gdCArIG51bSArICdBcnJheSc7IH0pO1xuICB9KSkpXG4gICAgICAuZmlsdGVyKGZ1bmN0aW9uICh0KSB7IHJldHVybiBfZ2xvYmFsW3RdOyB9KTtcbiAgdmFyIGludHJpbnNpY1R5cGVzID0gbmV3IFNldChpbnRyaW5zaWNUeXBlTmFtZXMubWFwKGZ1bmN0aW9uICh0KSB7IHJldHVybiBfZ2xvYmFsW3RdOyB9KSk7XG4gIGZ1bmN0aW9uIGNsb25lU2ltcGxlT2JqZWN0VHJlZShvKSB7XG4gICAgICB2YXIgcnYgPSB7fTtcbiAgICAgIGZvciAodmFyIGsgaW4gbylcbiAgICAgICAgICBpZiAoaGFzT3duKG8sIGspKSB7XG4gICAgICAgICAgICAgIHZhciB2ID0gb1trXTtcbiAgICAgICAgICAgICAgcnZba10gPVxuICAgICAgICAgICAgICAgICAgIXYgfHwgdHlwZW9mIHYgIT09ICdvYmplY3QnIHx8IGludHJpbnNpY1R5cGVzLmhhcyh2LmNvbnN0cnVjdG9yKVxuICAgICAgICAgICAgICAgICAgICAgID8gdlxuICAgICAgICAgICAgICAgICAgICAgIDogY2xvbmVTaW1wbGVPYmplY3RUcmVlKHYpO1xuICAgICAgICAgIH1cbiAgICAgIHJldHVybiBydjtcbiAgfVxuICB2YXIgY2lyY3VsYXJSZWZzID0gbnVsbDtcbiAgZnVuY3Rpb24gZGVlcENsb25lKGFueSkge1xuICAgICAgY2lyY3VsYXJSZWZzID0gbmV3IFdlYWtNYXAoKTtcbiAgICAgIHZhciBydiA9IGlubmVyRGVlcENsb25lKGFueSk7XG4gICAgICBjaXJjdWxhclJlZnMgPSBudWxsO1xuICAgICAgcmV0dXJuIHJ2O1xuICB9XG4gIGZ1bmN0aW9uIGlubmVyRGVlcENsb25lKHgpIHtcbiAgICAgIGlmICgheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpXG4gICAgICAgICAgcmV0dXJuIHg7XG4gICAgICB2YXIgcnYgPSBjaXJjdWxhclJlZnMuZ2V0KHgpO1xuICAgICAgaWYgKHJ2KVxuICAgICAgICAgIHJldHVybiBydjtcbiAgICAgIGlmIChpc0FycmF5KHgpKSB7XG4gICAgICAgICAgcnYgPSBbXTtcbiAgICAgICAgICBjaXJjdWxhclJlZnMuc2V0KHgsIHJ2KTtcbiAgICAgICAgICBmb3IgKHZhciBpID0gMCwgbCA9IHgubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICAgIHJ2LnB1c2goaW5uZXJEZWVwQ2xvbmUoeFtpXSkpO1xuICAgICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKGludHJpbnNpY1R5cGVzLmhhcyh4LmNvbnN0cnVjdG9yKSkge1xuICAgICAgICAgIHJ2ID0geDtcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICAgIHZhciBwcm90byA9IGdldFByb3RvKHgpO1xuICAgICAgICAgIHJ2ID0gcHJvdG8gPT09IE9iamVjdC5wcm90b3R5cGUgPyB7fSA6IE9iamVjdC5jcmVhdGUocHJvdG8pO1xuICAgICAgICAgIGNpcmN1bGFyUmVmcy5zZXQoeCwgcnYpO1xuICAgICAgICAgIGZvciAodmFyIHByb3AgaW4geCkge1xuICAgICAgICAgICAgICBpZiAoaGFzT3duKHgsIHByb3ApKSB7XG4gICAgICAgICAgICAgICAgICBydltwcm9wXSA9IGlubmVyRGVlcENsb25lKHhbcHJvcF0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIHJ2O1xuICB9XG4gIHZhciB0b1N0cmluZyA9IHt9LnRvU3RyaW5nO1xuICBmdW5jdGlvbiB0b1N0cmluZ1RhZyhvKSB7XG4gICAgICByZXR1cm4gdG9TdHJpbmcuY2FsbChvKS5zbGljZSg4LCAtMSk7XG4gIH1cbiAgdmFyIGl0ZXJhdG9yU3ltYm9sID0gdHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgPyBTeW1ib2wuaXRlcmF0b3IgOiAnQEBpdGVyYXRvcic7XG4gIHZhciBnZXRJdGVyYXRvck9mID0gdHlwZW9mIGl0ZXJhdG9yU3ltYm9sID09PSAnc3ltYm9sJ1xuICAgICAgPyBmdW5jdGlvbiAoeCkge1xuICAgICAgICAgIHZhciBpO1xuICAgICAgICAgIHJldHVybiB4ICE9IG51bGwgJiYgKGkgPSB4W2l0ZXJhdG9yU3ltYm9sXSkgJiYgaS5hcHBseSh4KTtcbiAgICAgIH1cbiAgICAgIDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfTtcbiAgZnVuY3Rpb24gZGVsQXJyYXlJdGVtKGEsIHgpIHtcbiAgICAgIHZhciBpID0gYS5pbmRleE9mKHgpO1xuICAgICAgaWYgKGkgPj0gMClcbiAgICAgICAgICBhLnNwbGljZShpLCAxKTtcbiAgICAgIHJldHVybiBpID49IDA7XG4gIH1cbiAgdmFyIE5PX0NIQVJfQVJSQVkgPSB7fTtcbiAgZnVuY3Rpb24gZ2V0QXJyYXlPZihhcnJheUxpa2UpIHtcbiAgICAgIHZhciBpLCBhLCB4LCBpdDtcbiAgICAgIGlmIChhcmd1bWVudHMubGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgaWYgKGlzQXJyYXkoYXJyYXlMaWtlKSlcbiAgICAgICAgICAgICAgcmV0dXJuIGFycmF5TGlrZS5zbGljZSgpO1xuICAgICAgICAgIGlmICh0aGlzID09PSBOT19DSEFSX0FSUkFZICYmIHR5cGVvZiBhcnJheUxpa2UgPT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgICByZXR1cm4gW2FycmF5TGlrZV07XG4gICAgICAgICAgaWYgKChpdCA9IGdldEl0ZXJhdG9yT2YoYXJyYXlMaWtlKSkpIHtcbiAgICAgICAgICAgICAgYSA9IFtdO1xuICAgICAgICAgICAgICB3aGlsZSAoKCh4ID0gaXQubmV4dCgpKSwgIXguZG9uZSkpXG4gICAgICAgICAgICAgICAgICBhLnB1c2goeC52YWx1ZSk7XG4gICAgICAgICAgICAgIHJldHVybiBhO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoYXJyYXlMaWtlID09IG51bGwpXG4gICAgICAgICAgICAgIHJldHVybiBbYXJyYXlMaWtlXTtcbiAgICAgICAgICBpID0gYXJyYXlMaWtlLmxlbmd0aDtcbiAgICAgICAgICBpZiAodHlwZW9mIGkgPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICAgIGEgPSBuZXcgQXJyYXkoaSk7XG4gICAgICAgICAgICAgIHdoaWxlIChpLS0pXG4gICAgICAgICAgICAgICAgICBhW2ldID0gYXJyYXlMaWtlW2ldO1xuICAgICAgICAgICAgICByZXR1cm4gYTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIFthcnJheUxpa2VdO1xuICAgICAgfVxuICAgICAgaSA9IGFyZ3VtZW50cy5sZW5ndGg7XG4gICAgICBhID0gbmV3IEFycmF5KGkpO1xuICAgICAgd2hpbGUgKGktLSlcbiAgICAgICAgICBhW2ldID0gYXJndW1lbnRzW2ldO1xuICAgICAgcmV0dXJuIGE7XG4gIH1cbiAgdmFyIGlzQXN5bmNGdW5jdGlvbiA9IHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnXG4gICAgICA/IGZ1bmN0aW9uIChmbikgeyByZXR1cm4gZm5bU3ltYm9sLnRvU3RyaW5nVGFnXSA9PT0gJ0FzeW5jRnVuY3Rpb24nOyB9XG4gICAgICA6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGZhbHNlOyB9O1xuXG4gIHZhciBkZXhpZUVycm9yTmFtZXMgPSBbXG4gICAgICAnTW9kaWZ5JyxcbiAgICAgICdCdWxrJyxcbiAgICAgICdPcGVuRmFpbGVkJyxcbiAgICAgICdWZXJzaW9uQ2hhbmdlJyxcbiAgICAgICdTY2hlbWEnLFxuICAgICAgJ1VwZ3JhZGUnLFxuICAgICAgJ0ludmFsaWRUYWJsZScsXG4gICAgICAnTWlzc2luZ0FQSScsXG4gICAgICAnTm9TdWNoRGF0YWJhc2UnLFxuICAgICAgJ0ludmFsaWRBcmd1bWVudCcsXG4gICAgICAnU3ViVHJhbnNhY3Rpb24nLFxuICAgICAgJ1Vuc3VwcG9ydGVkJyxcbiAgICAgICdJbnRlcm5hbCcsXG4gICAgICAnRGF0YWJhc2VDbG9zZWQnLFxuICAgICAgJ1ByZW1hdHVyZUNvbW1pdCcsXG4gICAgICAnRm9yZWlnbkF3YWl0JyxcbiAgXTtcbiAgdmFyIGlkYkRvbUVycm9yTmFtZXMgPSBbXG4gICAgICAnVW5rbm93bicsXG4gICAgICAnQ29uc3RyYWludCcsXG4gICAgICAnRGF0YScsXG4gICAgICAnVHJhbnNhY3Rpb25JbmFjdGl2ZScsXG4gICAgICAnUmVhZE9ubHknLFxuICAgICAgJ1ZlcnNpb24nLFxuICAgICAgJ05vdEZvdW5kJyxcbiAgICAgICdJbnZhbGlkU3RhdGUnLFxuICAgICAgJ0ludmFsaWRBY2Nlc3MnLFxuICAgICAgJ0Fib3J0JyxcbiAgICAgICdUaW1lb3V0JyxcbiAgICAgICdRdW90YUV4Y2VlZGVkJyxcbiAgICAgICdTeW50YXgnLFxuICAgICAgJ0RhdGFDbG9uZScsXG4gIF07XG4gIHZhciBlcnJvckxpc3QgPSBkZXhpZUVycm9yTmFtZXMuY29uY2F0KGlkYkRvbUVycm9yTmFtZXMpO1xuICB2YXIgZGVmYXVsdFRleHRzID0ge1xuICAgICAgVmVyc2lvbkNoYW5nZWQ6ICdEYXRhYmFzZSB2ZXJzaW9uIGNoYW5nZWQgYnkgb3RoZXIgZGF0YWJhc2UgY29ubmVjdGlvbicsXG4gICAgICBEYXRhYmFzZUNsb3NlZDogJ0RhdGFiYXNlIGhhcyBiZWVuIGNsb3NlZCcsXG4gICAgICBBYm9ydDogJ1RyYW5zYWN0aW9uIGFib3J0ZWQnLFxuICAgICAgVHJhbnNhY3Rpb25JbmFjdGl2ZTogJ1RyYW5zYWN0aW9uIGhhcyBhbHJlYWR5IGNvbXBsZXRlZCBvciBmYWlsZWQnLFxuICAgICAgTWlzc2luZ0FQSTogJ0luZGV4ZWREQiBBUEkgbWlzc2luZy4gUGxlYXNlIHZpc2l0IGh0dHBzOi8vdGlueXVybC5jb20veTJ1dXZza2InLFxuICB9O1xuICBmdW5jdGlvbiBEZXhpZUVycm9yKG5hbWUsIG1zZykge1xuICAgICAgdGhpcy5uYW1lID0gbmFtZTtcbiAgICAgIHRoaXMubWVzc2FnZSA9IG1zZztcbiAgfVxuICBkZXJpdmUoRGV4aWVFcnJvcilcbiAgICAgIC5mcm9tKEVycm9yKVxuICAgICAgLmV4dGVuZCh7XG4gICAgICB0b1N0cmluZzogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiB0aGlzLm5hbWUgKyAnOiAnICsgdGhpcy5tZXNzYWdlO1xuICAgICAgfSxcbiAgfSk7XG4gIGZ1bmN0aW9uIGdldE11bHRpRXJyb3JNZXNzYWdlKG1zZywgZmFpbHVyZXMpIHtcbiAgICAgIHJldHVybiAobXNnICtcbiAgICAgICAgICAnLiBFcnJvcnM6ICcgK1xuICAgICAgICAgIE9iamVjdC5rZXlzKGZhaWx1cmVzKVxuICAgICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChrZXkpIHsgcmV0dXJuIGZhaWx1cmVzW2tleV0udG9TdHJpbmcoKTsgfSlcbiAgICAgICAgICAgICAgLmZpbHRlcihmdW5jdGlvbiAodiwgaSwgcykgeyByZXR1cm4gcy5pbmRleE9mKHYpID09PSBpOyB9KVxuICAgICAgICAgICAgICAuam9pbignXFxuJykpO1xuICB9XG4gIGZ1bmN0aW9uIE1vZGlmeUVycm9yKG1zZywgZmFpbHVyZXMsIHN1Y2Nlc3NDb3VudCwgZmFpbGVkS2V5cykge1xuICAgICAgdGhpcy5mYWlsdXJlcyA9IGZhaWx1cmVzO1xuICAgICAgdGhpcy5mYWlsZWRLZXlzID0gZmFpbGVkS2V5cztcbiAgICAgIHRoaXMuc3VjY2Vzc0NvdW50ID0gc3VjY2Vzc0NvdW50O1xuICAgICAgdGhpcy5tZXNzYWdlID0gZ2V0TXVsdGlFcnJvck1lc3NhZ2UobXNnLCBmYWlsdXJlcyk7XG4gIH1cbiAgZGVyaXZlKE1vZGlmeUVycm9yKS5mcm9tKERleGllRXJyb3IpO1xuICBmdW5jdGlvbiBCdWxrRXJyb3IobXNnLCBmYWlsdXJlcykge1xuICAgICAgdGhpcy5uYW1lID0gJ0J1bGtFcnJvcic7XG4gICAgICB0aGlzLmZhaWx1cmVzID0gT2JqZWN0LmtleXMoZmFpbHVyZXMpLm1hcChmdW5jdGlvbiAocG9zKSB7IHJldHVybiBmYWlsdXJlc1twb3NdOyB9KTtcbiAgICAgIHRoaXMuZmFpbHVyZXNCeVBvcyA9IGZhaWx1cmVzO1xuICAgICAgdGhpcy5tZXNzYWdlID0gZ2V0TXVsdGlFcnJvck1lc3NhZ2UobXNnLCB0aGlzLmZhaWx1cmVzKTtcbiAgfVxuICBkZXJpdmUoQnVsa0Vycm9yKS5mcm9tKERleGllRXJyb3IpO1xuICB2YXIgZXJybmFtZXMgPSBlcnJvckxpc3QucmVkdWNlKGZ1bmN0aW9uIChvYmosIG5hbWUpIHsgcmV0dXJuICgob2JqW25hbWVdID0gbmFtZSArICdFcnJvcicpLCBvYmopOyB9LCB7fSk7XG4gIHZhciBCYXNlRXhjZXB0aW9uID0gRGV4aWVFcnJvcjtcbiAgdmFyIGV4Y2VwdGlvbnMgPSBlcnJvckxpc3QucmVkdWNlKGZ1bmN0aW9uIChvYmosIG5hbWUpIHtcbiAgICAgIHZhciBmdWxsTmFtZSA9IG5hbWUgKyAnRXJyb3InO1xuICAgICAgZnVuY3Rpb24gRGV4aWVFcnJvcihtc2dPcklubmVyLCBpbm5lcikge1xuICAgICAgICAgIHRoaXMubmFtZSA9IGZ1bGxOYW1lO1xuICAgICAgICAgIGlmICghbXNnT3JJbm5lcikge1xuICAgICAgICAgICAgICB0aGlzLm1lc3NhZ2UgPSBkZWZhdWx0VGV4dHNbbmFtZV0gfHwgZnVsbE5hbWU7XG4gICAgICAgICAgICAgIHRoaXMuaW5uZXIgPSBudWxsO1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIGlmICh0eXBlb2YgbXNnT3JJbm5lciA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICAgICAgdGhpcy5tZXNzYWdlID0gXCJcIi5jb25jYXQobXNnT3JJbm5lcikuY29uY2F0KCFpbm5lciA/ICcnIDogJ1xcbiAnICsgaW5uZXIpO1xuICAgICAgICAgICAgICB0aGlzLmlubmVyID0gaW5uZXIgfHwgbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSBpZiAodHlwZW9mIG1zZ09ySW5uZXIgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgIHRoaXMubWVzc2FnZSA9IFwiXCIuY29uY2F0KG1zZ09ySW5uZXIubmFtZSwgXCIgXCIpLmNvbmNhdChtc2dPcklubmVyLm1lc3NhZ2UpO1xuICAgICAgICAgICAgICB0aGlzLmlubmVyID0gbXNnT3JJbm5lcjtcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICBkZXJpdmUoRGV4aWVFcnJvcikuZnJvbShCYXNlRXhjZXB0aW9uKTtcbiAgICAgIG9ialtuYW1lXSA9IERleGllRXJyb3I7XG4gICAgICByZXR1cm4gb2JqO1xuICB9LCB7fSk7XG4gIGV4Y2VwdGlvbnMuU3ludGF4ID0gU3ludGF4RXJyb3I7XG4gIGV4Y2VwdGlvbnMuVHlwZSA9IFR5cGVFcnJvcjtcbiAgZXhjZXB0aW9ucy5SYW5nZSA9IFJhbmdlRXJyb3I7XG4gIHZhciBleGNlcHRpb25NYXAgPSBpZGJEb21FcnJvck5hbWVzLnJlZHVjZShmdW5jdGlvbiAob2JqLCBuYW1lKSB7XG4gICAgICBvYmpbbmFtZSArICdFcnJvciddID0gZXhjZXB0aW9uc1tuYW1lXTtcbiAgICAgIHJldHVybiBvYmo7XG4gIH0sIHt9KTtcbiAgZnVuY3Rpb24gbWFwRXJyb3IoZG9tRXJyb3IsIG1lc3NhZ2UpIHtcbiAgICAgIGlmICghZG9tRXJyb3IgfHxcbiAgICAgICAgICBkb21FcnJvciBpbnN0YW5jZW9mIERleGllRXJyb3IgfHxcbiAgICAgICAgICBkb21FcnJvciBpbnN0YW5jZW9mIFR5cGVFcnJvciB8fFxuICAgICAgICAgIGRvbUVycm9yIGluc3RhbmNlb2YgU3ludGF4RXJyb3IgfHxcbiAgICAgICAgICAhZG9tRXJyb3IubmFtZSB8fFxuICAgICAgICAgICFleGNlcHRpb25NYXBbZG9tRXJyb3IubmFtZV0pXG4gICAgICAgICAgcmV0dXJuIGRvbUVycm9yO1xuICAgICAgdmFyIHJ2ID0gbmV3IGV4Y2VwdGlvbk1hcFtkb21FcnJvci5uYW1lXShtZXNzYWdlIHx8IGRvbUVycm9yLm1lc3NhZ2UsIGRvbUVycm9yKTtcbiAgICAgIGlmICgnc3RhY2snIGluIGRvbUVycm9yKSB7XG4gICAgICAgICAgc2V0UHJvcChydiwgJ3N0YWNrJywge1xuICAgICAgICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLmlubmVyLnN0YWNrO1xuICAgICAgICAgICAgICB9LFxuICAgICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJ2O1xuICB9XG4gIHZhciBmdWxsTmFtZUV4Y2VwdGlvbnMgPSBlcnJvckxpc3QucmVkdWNlKGZ1bmN0aW9uIChvYmosIG5hbWUpIHtcbiAgICAgIGlmIChbJ1N5bnRheCcsICdUeXBlJywgJ1JhbmdlJ10uaW5kZXhPZihuYW1lKSA9PT0gLTEpXG4gICAgICAgICAgb2JqW25hbWUgKyAnRXJyb3InXSA9IGV4Y2VwdGlvbnNbbmFtZV07XG4gICAgICByZXR1cm4gb2JqO1xuICB9LCB7fSk7XG4gIGZ1bGxOYW1lRXhjZXB0aW9ucy5Nb2RpZnlFcnJvciA9IE1vZGlmeUVycm9yO1xuICBmdWxsTmFtZUV4Y2VwdGlvbnMuRGV4aWVFcnJvciA9IERleGllRXJyb3I7XG4gIGZ1bGxOYW1lRXhjZXB0aW9ucy5CdWxrRXJyb3IgPSBCdWxrRXJyb3I7XG5cbiAgZnVuY3Rpb24gbm9wKCkgeyB9XG4gIGZ1bmN0aW9uIG1pcnJvcih2YWwpIHtcbiAgICAgIHJldHVybiB2YWw7XG4gIH1cbiAgZnVuY3Rpb24gcHVyZUZ1bmN0aW9uQ2hhaW4oZjEsIGYyKSB7XG4gICAgICBpZiAoZjEgPT0gbnVsbCB8fCBmMSA9PT0gbWlycm9yKVxuICAgICAgICAgIHJldHVybiBmMjtcbiAgICAgIHJldHVybiBmdW5jdGlvbiAodmFsKSB7XG4gICAgICAgICAgcmV0dXJuIGYyKGYxKHZhbCkpO1xuICAgICAgfTtcbiAgfVxuICBmdW5jdGlvbiBjYWxsQm90aChvbjEsIG9uMikge1xuICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBvbjEuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICBvbjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gaG9va0NyZWF0aW5nQ2hhaW4oZjEsIGYyKSB7XG4gICAgICBpZiAoZjEgPT09IG5vcClcbiAgICAgICAgICByZXR1cm4gZjI7XG4gICAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciByZXMgPSBmMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICAgIGlmIChyZXMgIT09IHVuZGVmaW5lZClcbiAgICAgICAgICAgICAgYXJndW1lbnRzWzBdID0gcmVzO1xuICAgICAgICAgIHZhciBvbnN1Y2Nlc3MgPSB0aGlzLm9uc3VjY2VzcyxcbiAgICAgICAgICBvbmVycm9yID0gdGhpcy5vbmVycm9yO1xuICAgICAgICAgIHRoaXMub25zdWNjZXNzID0gbnVsbDtcbiAgICAgICAgICB0aGlzLm9uZXJyb3IgPSBudWxsO1xuICAgICAgICAgIHZhciByZXMyID0gZjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICBpZiAob25zdWNjZXNzKVxuICAgICAgICAgICAgICB0aGlzLm9uc3VjY2VzcyA9IHRoaXMub25zdWNjZXNzXG4gICAgICAgICAgICAgICAgICA/IGNhbGxCb3RoKG9uc3VjY2VzcywgdGhpcy5vbnN1Y2Nlc3MpXG4gICAgICAgICAgICAgICAgICA6IG9uc3VjY2VzcztcbiAgICAgICAgICBpZiAob25lcnJvcilcbiAgICAgICAgICAgICAgdGhpcy5vbmVycm9yID0gdGhpcy5vbmVycm9yID8gY2FsbEJvdGgob25lcnJvciwgdGhpcy5vbmVycm9yKSA6IG9uZXJyb3I7XG4gICAgICAgICAgcmV0dXJuIHJlczIgIT09IHVuZGVmaW5lZCA/IHJlczIgOiByZXM7XG4gICAgICB9O1xuICB9XG4gIGZ1bmN0aW9uIGhvb2tEZWxldGluZ0NoYWluKGYxLCBmMikge1xuICAgICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgICAgcmV0dXJuIGYyO1xuICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBmMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICAgIHZhciBvbnN1Y2Nlc3MgPSB0aGlzLm9uc3VjY2VzcyxcbiAgICAgICAgICBvbmVycm9yID0gdGhpcy5vbmVycm9yO1xuICAgICAgICAgIHRoaXMub25zdWNjZXNzID0gdGhpcy5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgICBmMi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICAgIGlmIChvbnN1Y2Nlc3MpXG4gICAgICAgICAgICAgIHRoaXMub25zdWNjZXNzID0gdGhpcy5vbnN1Y2Nlc3NcbiAgICAgICAgICAgICAgICAgID8gY2FsbEJvdGgob25zdWNjZXNzLCB0aGlzLm9uc3VjY2VzcylcbiAgICAgICAgICAgICAgICAgIDogb25zdWNjZXNzO1xuICAgICAgICAgIGlmIChvbmVycm9yKVxuICAgICAgICAgICAgICB0aGlzLm9uZXJyb3IgPSB0aGlzLm9uZXJyb3IgPyBjYWxsQm90aChvbmVycm9yLCB0aGlzLm9uZXJyb3IpIDogb25lcnJvcjtcbiAgICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gaG9va1VwZGF0aW5nQ2hhaW4oZjEsIGYyKSB7XG4gICAgICBpZiAoZjEgPT09IG5vcClcbiAgICAgICAgICByZXR1cm4gZjI7XG4gICAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciByZXMgPSBmMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICAgIHZhciBtb2RpZmljYXRpb25zID0gYXJndW1lbnRzWzBdO1xuICAgICAgICAgIGV4dGVuZChtb2RpZmljYXRpb25zLCByZXMpO1xuICAgICAgICAgIHZhciBvbnN1Y2Nlc3MgPSB0aGlzLm9uc3VjY2VzcyxcbiAgICAgICAgICBvbmVycm9yID0gdGhpcy5vbmVycm9yO1xuICAgICAgICAgIHRoaXMub25zdWNjZXNzID0gbnVsbDtcbiAgICAgICAgICB0aGlzLm9uZXJyb3IgPSBudWxsO1xuICAgICAgICAgIHZhciByZXMyID0gZjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICBpZiAob25zdWNjZXNzKVxuICAgICAgICAgICAgICB0aGlzLm9uc3VjY2VzcyA9IHRoaXMub25zdWNjZXNzXG4gICAgICAgICAgICAgICAgICA/IGNhbGxCb3RoKG9uc3VjY2VzcywgdGhpcy5vbnN1Y2Nlc3MpXG4gICAgICAgICAgICAgICAgICA6IG9uc3VjY2VzcztcbiAgICAgICAgICBpZiAob25lcnJvcilcbiAgICAgICAgICAgICAgdGhpcy5vbmVycm9yID0gdGhpcy5vbmVycm9yID8gY2FsbEJvdGgob25lcnJvciwgdGhpcy5vbmVycm9yKSA6IG9uZXJyb3I7XG4gICAgICAgICAgcmV0dXJuIHJlcyA9PT0gdW5kZWZpbmVkXG4gICAgICAgICAgICAgID8gcmVzMiA9PT0gdW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgICA/IHVuZGVmaW5lZFxuICAgICAgICAgICAgICAgICAgOiByZXMyXG4gICAgICAgICAgICAgIDogZXh0ZW5kKHJlcywgcmVzMik7XG4gICAgICB9O1xuICB9XG4gIGZ1bmN0aW9uIHJldmVyc2VTdG9wcGFibGVFdmVudENoYWluKGYxLCBmMikge1xuICAgICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgICAgcmV0dXJuIGYyO1xuICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBpZiAoZjIuYXBwbHkodGhpcywgYXJndW1lbnRzKSA9PT0gZmFsc2UpXG4gICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICByZXR1cm4gZjEuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gcHJvbWlzYWJsZUNoYWluKGYxLCBmMikge1xuICAgICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgICAgcmV0dXJuIGYyO1xuICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgcmVzID0gZjEuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICBpZiAocmVzICYmIHR5cGVvZiByZXMudGhlbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICB2YXIgdGhpeiA9IHRoaXMsIGkgPSBhcmd1bWVudHMubGVuZ3RoLCBhcmdzID0gbmV3IEFycmF5KGkpO1xuICAgICAgICAgICAgICB3aGlsZSAoaS0tKVxuICAgICAgICAgICAgICAgICAgYXJnc1tpXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlcy50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBmMi5hcHBseSh0aGl6LCBhcmdzKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiBmMi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgfTtcbiAgfVxuXG4gIHZhciBkZWJ1ZyA9IHR5cGVvZiBsb2NhdGlvbiAhPT0gJ3VuZGVmaW5lZCcgJiZcbiAgICAgIC9eKGh0dHB8aHR0cHMpOlxcL1xcLyhsb2NhbGhvc3R8MTI3XFwuMFxcLjBcXC4xKS8udGVzdChsb2NhdGlvbi5ocmVmKTtcbiAgZnVuY3Rpb24gc2V0RGVidWcodmFsdWUsIGZpbHRlcikge1xuICAgICAgZGVidWcgPSB2YWx1ZTtcbiAgfVxuXG4gIHZhciBJTlRFUk5BTCA9IHt9O1xuICB2YXIgWk9ORV9FQ0hPX0xJTUlUID0gMTAwLCBfYSQxID0gdHlwZW9mIFByb21pc2UgPT09ICd1bmRlZmluZWQnXG4gICAgICA/IFtdXG4gICAgICA6IChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIGdsb2JhbFAgPSBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgICAgICBpZiAodHlwZW9mIGNyeXB0byA9PT0gJ3VuZGVmaW5lZCcgfHwgIWNyeXB0by5zdWJ0bGUpXG4gICAgICAgICAgICAgIHJldHVybiBbZ2xvYmFsUCwgZ2V0UHJvdG8oZ2xvYmFsUCksIGdsb2JhbFBdO1xuICAgICAgICAgIHZhciBuYXRpdmVQID0gY3J5cHRvLnN1YnRsZS5kaWdlc3QoJ1NIQS01MTInLCBuZXcgVWludDhBcnJheShbMF0pKTtcbiAgICAgICAgICByZXR1cm4gW25hdGl2ZVAsIGdldFByb3RvKG5hdGl2ZVApLCBnbG9iYWxQXTtcbiAgICAgIH0pKCksIHJlc29sdmVkTmF0aXZlUHJvbWlzZSA9IF9hJDFbMF0sIG5hdGl2ZVByb21pc2VQcm90byA9IF9hJDFbMV0sIHJlc29sdmVkR2xvYmFsUHJvbWlzZSA9IF9hJDFbMl0sIG5hdGl2ZVByb21pc2VUaGVuID0gbmF0aXZlUHJvbWlzZVByb3RvICYmIG5hdGl2ZVByb21pc2VQcm90by50aGVuO1xuICB2YXIgTmF0aXZlUHJvbWlzZSA9IHJlc29sdmVkTmF0aXZlUHJvbWlzZSAmJiByZXNvbHZlZE5hdGl2ZVByb21pc2UuY29uc3RydWN0b3I7XG4gIHZhciBwYXRjaEdsb2JhbFByb21pc2UgPSAhIXJlc29sdmVkR2xvYmFsUHJvbWlzZTtcbiAgZnVuY3Rpb24gc2NoZWR1bGVQaHlzaWNhbFRpY2soKSB7XG4gICAgICBxdWV1ZU1pY3JvdGFzayhwaHlzaWNhbFRpY2spO1xuICB9XG4gIHZhciBhc2FwID0gZnVuY3Rpb24gKGNhbGxiYWNrLCBhcmdzKSB7XG4gICAgICBtaWNyb3RpY2tRdWV1ZS5wdXNoKFtjYWxsYmFjaywgYXJnc10pO1xuICAgICAgaWYgKG5lZWRzTmV3UGh5c2ljYWxUaWNrKSB7XG4gICAgICAgICAgc2NoZWR1bGVQaHlzaWNhbFRpY2soKTtcbiAgICAgICAgICBuZWVkc05ld1BoeXNpY2FsVGljayA9IGZhbHNlO1xuICAgICAgfVxuICB9O1xuICB2YXIgaXNPdXRzaWRlTWljcm9UaWNrID0gdHJ1ZSxcbiAgbmVlZHNOZXdQaHlzaWNhbFRpY2sgPSB0cnVlLFxuICB1bmhhbmRsZWRFcnJvcnMgPSBbXSxcbiAgcmVqZWN0aW5nRXJyb3JzID0gW10sXG4gIHJlamVjdGlvbk1hcHBlciA9IG1pcnJvcjtcbiAgdmFyIGdsb2JhbFBTRCA9IHtcbiAgICAgIGlkOiAnZ2xvYmFsJyxcbiAgICAgIGdsb2JhbDogdHJ1ZSxcbiAgICAgIHJlZjogMCxcbiAgICAgIHVuaGFuZGxlZHM6IFtdLFxuICAgICAgb251bmhhbmRsZWQ6IG5vcCxcbiAgICAgIHBncDogZmFsc2UsXG4gICAgICBlbnY6IHt9LFxuICAgICAgZmluYWxpemU6IG5vcCxcbiAgfTtcbiAgdmFyIFBTRCA9IGdsb2JhbFBTRDtcbiAgdmFyIG1pY3JvdGlja1F1ZXVlID0gW107XG4gIHZhciBudW1TY2hlZHVsZWRDYWxscyA9IDA7XG4gIHZhciB0aWNrRmluYWxpemVycyA9IFtdO1xuICBmdW5jdGlvbiBEZXhpZVByb21pc2UoZm4pIHtcbiAgICAgIGlmICh0eXBlb2YgdGhpcyAhPT0gJ29iamVjdCcpXG4gICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignUHJvbWlzZXMgbXVzdCBiZSBjb25zdHJ1Y3RlZCB2aWEgbmV3Jyk7XG4gICAgICB0aGlzLl9saXN0ZW5lcnMgPSBbXTtcbiAgICAgIHRoaXMuX2xpYiA9IGZhbHNlO1xuICAgICAgdmFyIHBzZCA9ICh0aGlzLl9QU0QgPSBQU0QpO1xuICAgICAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGlmIChmbiAhPT0gSU5URVJOQUwpXG4gICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ05vdCBhIGZ1bmN0aW9uJyk7XG4gICAgICAgICAgdGhpcy5fc3RhdGUgPSBhcmd1bWVudHNbMV07XG4gICAgICAgICAgdGhpcy5fdmFsdWUgPSBhcmd1bWVudHNbMl07XG4gICAgICAgICAgaWYgKHRoaXMuX3N0YXRlID09PSBmYWxzZSlcbiAgICAgICAgICAgICAgaGFuZGxlUmVqZWN0aW9uKHRoaXMsIHRoaXMuX3ZhbHVlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLl9zdGF0ZSA9IG51bGw7XG4gICAgICB0aGlzLl92YWx1ZSA9IG51bGw7XG4gICAgICArK3BzZC5yZWY7XG4gICAgICBleGVjdXRlUHJvbWlzZVRhc2sodGhpcywgZm4pO1xuICB9XG4gIHZhciB0aGVuUHJvcCA9IHtcbiAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciBwc2QgPSBQU0QsIG1pY3JvVGFza0lkID0gdG90YWxFY2hvZXM7XG4gICAgICAgICAgZnVuY3Rpb24gdGhlbihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgICAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgICAgICB2YXIgcG9zc2libGVBd2FpdCA9ICFwc2QuZ2xvYmFsICYmIChwc2QgIT09IFBTRCB8fCBtaWNyb1Rhc2tJZCAhPT0gdG90YWxFY2hvZXMpO1xuICAgICAgICAgICAgICB2YXIgY2xlYW51cCA9IHBvc3NpYmxlQXdhaXQgJiYgIWRlY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgICAgIHZhciBydiA9IG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICAgICAgcHJvcGFnYXRlVG9MaXN0ZW5lcihfdGhpcywgbmV3IExpc3RlbmVyKG5hdGl2ZUF3YWl0Q29tcGF0aWJsZVdyYXAob25GdWxmaWxsZWQsIHBzZCwgcG9zc2libGVBd2FpdCwgY2xlYW51cCksIG5hdGl2ZUF3YWl0Q29tcGF0aWJsZVdyYXAob25SZWplY3RlZCwgcHNkLCBwb3NzaWJsZUF3YWl0LCBjbGVhbnVwKSwgcmVzb2x2ZSwgcmVqZWN0LCBwc2QpKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIGlmICh0aGlzLl9jb25zb2xlVGFzaylcbiAgICAgICAgICAgICAgICAgIHJ2Ll9jb25zb2xlVGFzayA9IHRoaXMuX2NvbnNvbGVUYXNrO1xuICAgICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoZW4ucHJvdG90eXBlID0gSU5URVJOQUw7XG4gICAgICAgICAgcmV0dXJuIHRoZW47XG4gICAgICB9LFxuICAgICAgc2V0OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICBzZXRQcm9wKHRoaXMsICd0aGVuJywgdmFsdWUgJiYgdmFsdWUucHJvdG90eXBlID09PSBJTlRFUk5BTFxuICAgICAgICAgICAgICA/IHRoZW5Qcm9wXG4gICAgICAgICAgICAgIDoge1xuICAgICAgICAgICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIHNldDogdGhlblByb3Auc2V0LFxuICAgICAgICAgICAgICB9KTtcbiAgICAgIH0sXG4gIH07XG4gIHByb3BzKERleGllUHJvbWlzZS5wcm90b3R5cGUsIHtcbiAgICAgIHRoZW46IHRoZW5Qcm9wLFxuICAgICAgX3RoZW46IGZ1bmN0aW9uIChvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgICAgICAgIHByb3BhZ2F0ZVRvTGlzdGVuZXIodGhpcywgbmV3IExpc3RlbmVyKG51bGwsIG51bGwsIG9uRnVsZmlsbGVkLCBvblJlamVjdGVkLCBQU0QpKTtcbiAgICAgIH0sXG4gICAgICBjYXRjaDogZnVuY3Rpb24gKG9uUmVqZWN0ZWQpIHtcbiAgICAgICAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA9PT0gMSlcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXMudGhlbihudWxsLCBvblJlamVjdGVkKTtcbiAgICAgICAgICB2YXIgdHlwZSA9IGFyZ3VtZW50c1swXSwgaGFuZGxlciA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICByZXR1cm4gdHlwZW9mIHR5cGUgPT09ICdmdW5jdGlvbidcbiAgICAgICAgICAgICAgPyB0aGlzLnRoZW4obnVsbCwgZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGVyciBpbnN0YW5jZW9mIHR5cGUgPyBoYW5kbGVyKGVycikgOiBQcm9taXNlUmVqZWN0KGVycik7XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIDogdGhpcy50aGVuKG51bGwsIGZ1bmN0aW9uIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBlcnIgJiYgZXJyLm5hbWUgPT09IHR5cGUgPyBoYW5kbGVyKGVycikgOiBQcm9taXNlUmVqZWN0KGVycik7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgfSxcbiAgICAgIGZpbmFsbHk6IGZ1bmN0aW9uIChvbkZpbmFsbHkpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy50aGVuKGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUob25GaW5hbGx5KCkpLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gdmFsdWU7IH0pO1xuICAgICAgICAgIH0sIGZ1bmN0aW9uIChlcnIpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKG9uRmluYWxseSgpKS50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIFByb21pc2VSZWplY3QoZXJyKTsgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9LFxuICAgICAgdGltZW91dDogZnVuY3Rpb24gKG1zLCBtc2cpIHtcbiAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgIHJldHVybiBtcyA8IEluZmluaXR5XG4gICAgICAgICAgICAgID8gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICB2YXIgaGFuZGxlID0gc2V0VGltZW91dChmdW5jdGlvbiAoKSB7IHJldHVybiByZWplY3QobmV3IGV4Y2VwdGlvbnMuVGltZW91dChtc2cpKTsgfSwgbXMpO1xuICAgICAgICAgICAgICAgICAgX3RoaXMudGhlbihyZXNvbHZlLCByZWplY3QpLmZpbmFsbHkoY2xlYXJUaW1lb3V0LmJpbmQobnVsbCwgaGFuZGxlKSk7XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIDogdGhpcztcbiAgICAgIH0sXG4gIH0pO1xuICBpZiAodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKVxuICAgICAgc2V0UHJvcChEZXhpZVByb21pc2UucHJvdG90eXBlLCBTeW1ib2wudG9TdHJpbmdUYWcsICdEZXhpZS5Qcm9taXNlJyk7XG4gIGdsb2JhbFBTRC5lbnYgPSBzbmFwU2hvdCgpO1xuICBmdW5jdGlvbiBMaXN0ZW5lcihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCwgcmVzb2x2ZSwgcmVqZWN0LCB6b25lKSB7XG4gICAgICB0aGlzLm9uRnVsZmlsbGVkID0gdHlwZW9mIG9uRnVsZmlsbGVkID09PSAnZnVuY3Rpb24nID8gb25GdWxmaWxsZWQgOiBudWxsO1xuICAgICAgdGhpcy5vblJlamVjdGVkID0gdHlwZW9mIG9uUmVqZWN0ZWQgPT09ICdmdW5jdGlvbicgPyBvblJlamVjdGVkIDogbnVsbDtcbiAgICAgIHRoaXMucmVzb2x2ZSA9IHJlc29sdmU7XG4gICAgICB0aGlzLnJlamVjdCA9IHJlamVjdDtcbiAgICAgIHRoaXMucHNkID0gem9uZTtcbiAgfVxuICBwcm9wcyhEZXhpZVByb21pc2UsIHtcbiAgICAgIGFsbDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciB2YWx1ZXMgPSBnZXRBcnJheU9mXG4gICAgICAgICAgICAgIC5hcHBseShudWxsLCBhcmd1bWVudHMpXG4gICAgICAgICAgICAgIC5tYXAob25Qb3NzaWJsZVBhcmFsbGVsbEFzeW5jKTtcbiAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgIGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgICAgICAgcmVzb2x2ZShbXSk7XG4gICAgICAgICAgICAgIHZhciByZW1haW5pbmcgPSB2YWx1ZXMubGVuZ3RoO1xuICAgICAgICAgICAgICB2YWx1ZXMuZm9yRWFjaChmdW5jdGlvbiAoYSwgaSkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKGEpLnRoZW4oZnVuY3Rpb24gKHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXNbaV0gPSB4O1xuICAgICAgICAgICAgICAgICAgICAgIGlmICghLS1yZW1haW5pbmcpXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUodmFsdWVzKTtcbiAgICAgICAgICAgICAgICAgIH0sIHJlamVjdCk7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0pO1xuICAgICAgfSxcbiAgICAgIHJlc29sdmU6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgIGlmICh2YWx1ZSBpbnN0YW5jZW9mIERleGllUHJvbWlzZSlcbiAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICAgIGlmICh2YWx1ZSAmJiB0eXBlb2YgdmFsdWUudGhlbiA9PT0gJ2Z1bmN0aW9uJylcbiAgICAgICAgICAgICAgcmV0dXJuIG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICAgICAgdmFsdWUudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB2YXIgcnYgPSBuZXcgRGV4aWVQcm9taXNlKElOVEVSTkFMLCB0cnVlLCB2YWx1ZSk7XG4gICAgICAgICAgcmV0dXJuIHJ2O1xuICAgICAgfSxcbiAgICAgIHJlamVjdDogUHJvbWlzZVJlamVjdCxcbiAgICAgIHJhY2U6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgdmFsdWVzID0gZ2V0QXJyYXlPZlxuICAgICAgICAgICAgICAuYXBwbHkobnVsbCwgYXJndW1lbnRzKVxuICAgICAgICAgICAgICAubWFwKG9uUG9zc2libGVQYXJhbGxlbGxBc3luYyk7XG4gICAgICAgICAgcmV0dXJuIG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICB2YWx1ZXMubWFwKGZ1bmN0aW9uICh2YWx1ZSkgeyByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUodmFsdWUpLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTsgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9LFxuICAgICAgUFNEOiB7XG4gICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBQU0Q7IH0sXG4gICAgICAgICAgc2V0OiBmdW5jdGlvbiAodmFsdWUpIHsgcmV0dXJuIChQU0QgPSB2YWx1ZSk7IH0sXG4gICAgICB9LFxuICAgICAgdG90YWxFY2hvZXM6IHsgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0b3RhbEVjaG9lczsgfSB9LFxuICAgICAgbmV3UFNEOiBuZXdTY29wZSxcbiAgICAgIHVzZVBTRDogdXNlUFNELFxuICAgICAgc2NoZWR1bGVyOiB7XG4gICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhc2FwOyB9LFxuICAgICAgICAgIHNldDogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICAgIGFzYXAgPSB2YWx1ZTtcbiAgICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHJlamVjdGlvbk1hcHBlcjoge1xuICAgICAgICAgIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gcmVqZWN0aW9uTWFwcGVyOyB9LFxuICAgICAgICAgIHNldDogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICAgIHJlamVjdGlvbk1hcHBlciA9IHZhbHVlO1xuICAgICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgZm9sbG93OiBmdW5jdGlvbiAoZm4sIHpvbmVQcm9wcykge1xuICAgICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIG5ld1Njb3BlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBwc2QgPSBQU0Q7XG4gICAgICAgICAgICAgICAgICBwc2QudW5oYW5kbGVkcyA9IFtdO1xuICAgICAgICAgICAgICAgICAgcHNkLm9udW5oYW5kbGVkID0gcmVqZWN0O1xuICAgICAgICAgICAgICAgICAgcHNkLmZpbmFsaXplID0gY2FsbEJvdGgoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgICAgICAgICAgICAgcnVuX2F0X2VuZF9vZl90aGlzX29yX25leHRfcGh5c2ljYWxfdGljayhmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIF90aGlzLnVuaGFuZGxlZHMubGVuZ3RoID09PSAwXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IHJlc29sdmUoKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZWplY3QoX3RoaXMudW5oYW5kbGVkc1swXSk7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9LCBwc2QuZmluYWxpemUpO1xuICAgICAgICAgICAgICAgICAgZm4oKTtcbiAgICAgICAgICAgICAgfSwgem9uZVByb3BzLCByZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgIH0pO1xuICAgICAgfSxcbiAgfSk7XG4gIGlmIChOYXRpdmVQcm9taXNlKSB7XG4gICAgICBpZiAoTmF0aXZlUHJvbWlzZS5hbGxTZXR0bGVkKVxuICAgICAgICAgIHNldFByb3AoRGV4aWVQcm9taXNlLCAnYWxsU2V0dGxlZCcsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgdmFyIHBvc3NpYmxlUHJvbWlzZXMgPSBnZXRBcnJheU9mXG4gICAgICAgICAgICAgICAgICAuYXBwbHkobnVsbCwgYXJndW1lbnRzKVxuICAgICAgICAgICAgICAgICAgLm1hcChvblBvc3NpYmxlUGFyYWxsZWxsQXN5bmMpO1xuICAgICAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSkge1xuICAgICAgICAgICAgICAgICAgaWYgKHBvc3NpYmxlUHJvbWlzZXMubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoW10pO1xuICAgICAgICAgICAgICAgICAgdmFyIHJlbWFpbmluZyA9IHBvc3NpYmxlUHJvbWlzZXMubGVuZ3RoO1xuICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdHMgPSBuZXcgQXJyYXkocmVtYWluaW5nKTtcbiAgICAgICAgICAgICAgICAgIHBvc3NpYmxlUHJvbWlzZXMuZm9yRWFjaChmdW5jdGlvbiAocCwgaSkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZShwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAodmFsdWUpIHsgcmV0dXJuIChyZXN1bHRzW2ldID0geyBzdGF0dXM6ICdmdWxmaWxsZWQnLCB2YWx1ZTogdmFsdWUgfSk7IH0sIGZ1bmN0aW9uIChyZWFzb24pIHsgcmV0dXJuIChyZXN1bHRzW2ldID0geyBzdGF0dXM6ICdyZWplY3RlZCcsIHJlYXNvbjogcmVhc29uIH0pOyB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiAtLXJlbWFpbmluZyB8fCByZXNvbHZlKHJlc3VsdHMpOyB9KTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIGlmIChOYXRpdmVQcm9taXNlLmFueSAmJiB0eXBlb2YgQWdncmVnYXRlRXJyb3IgIT09ICd1bmRlZmluZWQnKVxuICAgICAgICAgIHNldFByb3AoRGV4aWVQcm9taXNlLCAnYW55JywgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICB2YXIgcG9zc2libGVQcm9taXNlcyA9IGdldEFycmF5T2ZcbiAgICAgICAgICAgICAgICAgIC5hcHBseShudWxsLCBhcmd1bWVudHMpXG4gICAgICAgICAgICAgICAgICAubWFwKG9uUG9zc2libGVQYXJhbGxlbGxBc3luYyk7XG4gICAgICAgICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgIGlmIChwb3NzaWJsZVByb21pc2VzLmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgICAgICAgICByZWplY3QobmV3IEFnZ3JlZ2F0ZUVycm9yKFtdKSk7XG4gICAgICAgICAgICAgICAgICB2YXIgcmVtYWluaW5nID0gcG9zc2libGVQcm9taXNlcy5sZW5ndGg7XG4gICAgICAgICAgICAgICAgICB2YXIgZmFpbHVyZXMgPSBuZXcgQXJyYXkocmVtYWluaW5nKTtcbiAgICAgICAgICAgICAgICAgIHBvc3NpYmxlUHJvbWlzZXMuZm9yRWFjaChmdW5jdGlvbiAocCwgaSkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZShwKS50aGVuKGZ1bmN0aW9uICh2YWx1ZSkgeyByZXR1cm4gcmVzb2x2ZSh2YWx1ZSk7IH0sIGZ1bmN0aW9uIChmYWlsdXJlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZhaWx1cmVzW2ldID0gZmFpbHVyZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCEtLXJlbWFpbmluZylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlamVjdChuZXcgQWdncmVnYXRlRXJyb3IoZmFpbHVyZXMpKTtcbiAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIGlmIChOYXRpdmVQcm9taXNlLndpdGhSZXNvbHZlcnMpXG4gICAgICAgICAgRGV4aWVQcm9taXNlLndpdGhSZXNvbHZlcnMgPSBOYXRpdmVQcm9taXNlLndpdGhSZXNvbHZlcnM7XG4gIH1cbiAgZnVuY3Rpb24gZXhlY3V0ZVByb21pc2VUYXNrKHByb21pc2UsIGZuKSB7XG4gICAgICB0cnkge1xuICAgICAgICAgIGZuKGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICBpZiAocHJvbWlzZS5fc3RhdGUgIT09IG51bGwpXG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gcHJvbWlzZSlcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0EgcHJvbWlzZSBjYW5ub3QgYmUgcmVzb2x2ZWQgd2l0aCBpdHNlbGYuJyk7XG4gICAgICAgICAgICAgIHZhciBzaG91bGRFeGVjdXRlVGljayA9IHByb21pc2UuX2xpYiAmJiBiZWdpbk1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgICAgICAgIGlmICh2YWx1ZSAmJiB0eXBlb2YgdmFsdWUudGhlbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgICAgZXhlY3V0ZVByb21pc2VUYXNrKHByb21pc2UsIGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZSBpbnN0YW5jZW9mIERleGllUHJvbWlzZVxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IHZhbHVlLl90aGVuKHJlc29sdmUsIHJlamVjdClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiB2YWx1ZS50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIHByb21pc2UuX3N0YXRlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIHByb21pc2UuX3ZhbHVlID0gdmFsdWU7XG4gICAgICAgICAgICAgICAgICBwcm9wYWdhdGVBbGxMaXN0ZW5lcnMocHJvbWlzZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgaWYgKHNob3VsZEV4ZWN1dGVUaWNrKVxuICAgICAgICAgICAgICAgICAgZW5kTWljcm9UaWNrU2NvcGUoKTtcbiAgICAgICAgICB9LCBoYW5kbGVSZWplY3Rpb24uYmluZChudWxsLCBwcm9taXNlKSk7XG4gICAgICB9XG4gICAgICBjYXRjaCAoZXgpIHtcbiAgICAgICAgICBoYW5kbGVSZWplY3Rpb24ocHJvbWlzZSwgZXgpO1xuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIGhhbmRsZVJlamVjdGlvbihwcm9taXNlLCByZWFzb24pIHtcbiAgICAgIHJlamVjdGluZ0Vycm9ycy5wdXNoKHJlYXNvbik7XG4gICAgICBpZiAocHJvbWlzZS5fc3RhdGUgIT09IG51bGwpXG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgdmFyIHNob3VsZEV4ZWN1dGVUaWNrID0gcHJvbWlzZS5fbGliICYmIGJlZ2luTWljcm9UaWNrU2NvcGUoKTtcbiAgICAgIHJlYXNvbiA9IHJlamVjdGlvbk1hcHBlcihyZWFzb24pO1xuICAgICAgcHJvbWlzZS5fc3RhdGUgPSBmYWxzZTtcbiAgICAgIHByb21pc2UuX3ZhbHVlID0gcmVhc29uO1xuICAgICAgYWRkUG9zc2libHlVbmhhbmRsZWRFcnJvcihwcm9taXNlKTtcbiAgICAgIHByb3BhZ2F0ZUFsbExpc3RlbmVycyhwcm9taXNlKTtcbiAgICAgIGlmIChzaG91bGRFeGVjdXRlVGljaylcbiAgICAgICAgICBlbmRNaWNyb1RpY2tTY29wZSgpO1xuICB9XG4gIGZ1bmN0aW9uIHByb3BhZ2F0ZUFsbExpc3RlbmVycyhwcm9taXNlKSB7XG4gICAgICB2YXIgbGlzdGVuZXJzID0gcHJvbWlzZS5fbGlzdGVuZXJzO1xuICAgICAgcHJvbWlzZS5fbGlzdGVuZXJzID0gW107XG4gICAgICBmb3IgKHZhciBpID0gMCwgbGVuID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbjsgKytpKSB7XG4gICAgICAgICAgcHJvcGFnYXRlVG9MaXN0ZW5lcihwcm9taXNlLCBsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgICAgdmFyIHBzZCA9IHByb21pc2UuX1BTRDtcbiAgICAgIC0tcHNkLnJlZiB8fCBwc2QuZmluYWxpemUoKTtcbiAgICAgIGlmIChudW1TY2hlZHVsZWRDYWxscyA9PT0gMCkge1xuICAgICAgICAgICsrbnVtU2NoZWR1bGVkQ2FsbHM7XG4gICAgICAgICAgYXNhcChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIGlmICgtLW51bVNjaGVkdWxlZENhbGxzID09PSAwKVxuICAgICAgICAgICAgICAgICAgZmluYWxpemVQaHlzaWNhbFRpY2soKTtcbiAgICAgICAgICB9LCBbXSk7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gcHJvcGFnYXRlVG9MaXN0ZW5lcihwcm9taXNlLCBsaXN0ZW5lcikge1xuICAgICAgaWYgKHByb21pc2UuX3N0YXRlID09PSBudWxsKSB7XG4gICAgICAgICAgcHJvbWlzZS5fbGlzdGVuZXJzLnB1c2gobGlzdGVuZXIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHZhciBjYiA9IHByb21pc2UuX3N0YXRlID8gbGlzdGVuZXIub25GdWxmaWxsZWQgOiBsaXN0ZW5lci5vblJlamVjdGVkO1xuICAgICAgaWYgKGNiID09PSBudWxsKSB7XG4gICAgICAgICAgcmV0dXJuIChwcm9taXNlLl9zdGF0ZSA/IGxpc3RlbmVyLnJlc29sdmUgOiBsaXN0ZW5lci5yZWplY3QpKHByb21pc2UuX3ZhbHVlKTtcbiAgICAgIH1cbiAgICAgICsrbGlzdGVuZXIucHNkLnJlZjtcbiAgICAgICsrbnVtU2NoZWR1bGVkQ2FsbHM7XG4gICAgICBhc2FwKGNhbGxMaXN0ZW5lciwgW2NiLCBwcm9taXNlLCBsaXN0ZW5lcl0pO1xuICB9XG4gIGZ1bmN0aW9uIGNhbGxMaXN0ZW5lcihjYiwgcHJvbWlzZSwgbGlzdGVuZXIpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgICAgdmFyIHJldCwgdmFsdWUgPSBwcm9taXNlLl92YWx1ZTtcbiAgICAgICAgICBpZiAoIXByb21pc2UuX3N0YXRlICYmIHJlamVjdGluZ0Vycm9ycy5sZW5ndGgpXG4gICAgICAgICAgICAgIHJlamVjdGluZ0Vycm9ycyA9IFtdO1xuICAgICAgICAgIHJldCA9XG4gICAgICAgICAgICAgIGRlYnVnICYmIHByb21pc2UuX2NvbnNvbGVUYXNrXG4gICAgICAgICAgICAgICAgICA/IHByb21pc2UuX2NvbnNvbGVUYXNrLnJ1bihmdW5jdGlvbiAoKSB7IHJldHVybiBjYih2YWx1ZSk7IH0pXG4gICAgICAgICAgICAgICAgICA6IGNiKHZhbHVlKTtcbiAgICAgICAgICBpZiAoIXByb21pc2UuX3N0YXRlICYmIHJlamVjdGluZ0Vycm9ycy5pbmRleE9mKHZhbHVlKSA9PT0gLTEpIHtcbiAgICAgICAgICAgICAgbWFya0Vycm9yQXNIYW5kbGVkKHByb21pc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBsaXN0ZW5lci5yZXNvbHZlKHJldCk7XG4gICAgICB9XG4gICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgIGxpc3RlbmVyLnJlamVjdChlKTtcbiAgICAgIH1cbiAgICAgIGZpbmFsbHkge1xuICAgICAgICAgIGlmICgtLW51bVNjaGVkdWxlZENhbGxzID09PSAwKVxuICAgICAgICAgICAgICBmaW5hbGl6ZVBoeXNpY2FsVGljaygpO1xuICAgICAgICAgIC0tbGlzdGVuZXIucHNkLnJlZiB8fCBsaXN0ZW5lci5wc2QuZmluYWxpemUoKTtcbiAgICAgIH1cbiAgfVxuICBmdW5jdGlvbiBwaHlzaWNhbFRpY2soKSB7XG4gICAgICB1c2VQU0QoZ2xvYmFsUFNELCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgYmVnaW5NaWNyb1RpY2tTY29wZSgpICYmIGVuZE1pY3JvVGlja1Njb3BlKCk7XG4gICAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBiZWdpbk1pY3JvVGlja1Njb3BlKCkge1xuICAgICAgdmFyIHdhc1Jvb3RFeGVjID0gaXNPdXRzaWRlTWljcm9UaWNrO1xuICAgICAgaXNPdXRzaWRlTWljcm9UaWNrID0gZmFsc2U7XG4gICAgICBuZWVkc05ld1BoeXNpY2FsVGljayA9IGZhbHNlO1xuICAgICAgcmV0dXJuIHdhc1Jvb3RFeGVjO1xuICB9XG4gIGZ1bmN0aW9uIGVuZE1pY3JvVGlja1Njb3BlKCkge1xuICAgICAgdmFyIGNhbGxiYWNrcywgaSwgbDtcbiAgICAgIGRvIHtcbiAgICAgICAgICB3aGlsZSAobWljcm90aWNrUXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICBjYWxsYmFja3MgPSBtaWNyb3RpY2tRdWV1ZTtcbiAgICAgICAgICAgICAgbWljcm90aWNrUXVldWUgPSBbXTtcbiAgICAgICAgICAgICAgbCA9IGNhbGxiYWNrcy5sZW5ndGg7XG4gICAgICAgICAgICAgIGZvciAoaSA9IDA7IGkgPCBsOyArK2kpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBpdGVtID0gY2FsbGJhY2tzW2ldO1xuICAgICAgICAgICAgICAgICAgaXRlbVswXS5hcHBseShudWxsLCBpdGVtWzFdKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgIH0gd2hpbGUgKG1pY3JvdGlja1F1ZXVlLmxlbmd0aCA+IDApO1xuICAgICAgaXNPdXRzaWRlTWljcm9UaWNrID0gdHJ1ZTtcbiAgICAgIG5lZWRzTmV3UGh5c2ljYWxUaWNrID0gdHJ1ZTtcbiAgfVxuICBmdW5jdGlvbiBmaW5hbGl6ZVBoeXNpY2FsVGljaygpIHtcbiAgICAgIHZhciB1bmhhbmRsZWRFcnJzID0gdW5oYW5kbGVkRXJyb3JzO1xuICAgICAgdW5oYW5kbGVkRXJyb3JzID0gW107XG4gICAgICB1bmhhbmRsZWRFcnJzLmZvckVhY2goZnVuY3Rpb24gKHApIHtcbiAgICAgICAgICBwLl9QU0Qub251bmhhbmRsZWQuY2FsbChudWxsLCBwLl92YWx1ZSwgcCk7XG4gICAgICB9KTtcbiAgICAgIHZhciBmaW5hbGl6ZXJzID0gdGlja0ZpbmFsaXplcnMuc2xpY2UoMCk7XG4gICAgICB2YXIgaSA9IGZpbmFsaXplcnMubGVuZ3RoO1xuICAgICAgd2hpbGUgKGkpXG4gICAgICAgICAgZmluYWxpemVyc1stLWldKCk7XG4gIH1cbiAgZnVuY3Rpb24gcnVuX2F0X2VuZF9vZl90aGlzX29yX25leHRfcGh5c2ljYWxfdGljayhmbikge1xuICAgICAgZnVuY3Rpb24gZmluYWxpemVyKCkge1xuICAgICAgICAgIGZuKCk7XG4gICAgICAgICAgdGlja0ZpbmFsaXplcnMuc3BsaWNlKHRpY2tGaW5hbGl6ZXJzLmluZGV4T2YoZmluYWxpemVyKSwgMSk7XG4gICAgICB9XG4gICAgICB0aWNrRmluYWxpemVycy5wdXNoKGZpbmFsaXplcik7XG4gICAgICArK251bVNjaGVkdWxlZENhbGxzO1xuICAgICAgYXNhcChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgaWYgKC0tbnVtU2NoZWR1bGVkQ2FsbHMgPT09IDApXG4gICAgICAgICAgICAgIGZpbmFsaXplUGh5c2ljYWxUaWNrKCk7XG4gICAgICB9LCBbXSk7XG4gIH1cbiAgZnVuY3Rpb24gYWRkUG9zc2libHlVbmhhbmRsZWRFcnJvcihwcm9taXNlKSB7XG4gICAgICBpZiAoIXVuaGFuZGxlZEVycm9ycy5zb21lKGZ1bmN0aW9uIChwKSB7IHJldHVybiBwLl92YWx1ZSA9PT0gcHJvbWlzZS5fdmFsdWU7IH0pKVxuICAgICAgICAgIHVuaGFuZGxlZEVycm9ycy5wdXNoKHByb21pc2UpO1xuICB9XG4gIGZ1bmN0aW9uIG1hcmtFcnJvckFzSGFuZGxlZChwcm9taXNlKSB7XG4gICAgICB2YXIgaSA9IHVuaGFuZGxlZEVycm9ycy5sZW5ndGg7XG4gICAgICB3aGlsZSAoaSlcbiAgICAgICAgICBpZiAodW5oYW5kbGVkRXJyb3JzWy0taV0uX3ZhbHVlID09PSBwcm9taXNlLl92YWx1ZSkge1xuICAgICAgICAgICAgICB1bmhhbmRsZWRFcnJvcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIFByb21pc2VSZWplY3QocmVhc29uKSB7XG4gICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShJTlRFUk5BTCwgZmFsc2UsIHJlYXNvbik7XG4gIH1cbiAgZnVuY3Rpb24gd3JhcChmbiwgZXJyb3JDYXRjaGVyKSB7XG4gICAgICB2YXIgcHNkID0gUFNEO1xuICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgd2FzUm9vdEV4ZWMgPSBiZWdpbk1pY3JvVGlja1Njb3BlKCksIG91dGVyU2NvcGUgPSBQU0Q7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgc3dpdGNoVG9ab25lKHBzZCwgdHJ1ZSk7XG4gICAgICAgICAgICAgIHJldHVybiBmbi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICBlcnJvckNhdGNoZXIgJiYgZXJyb3JDYXRjaGVyKGUpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBmaW5hbGx5IHtcbiAgICAgICAgICAgICAgc3dpdGNoVG9ab25lKG91dGVyU2NvcGUsIGZhbHNlKTtcbiAgICAgICAgICAgICAgaWYgKHdhc1Jvb3RFeGVjKVxuICAgICAgICAgICAgICAgICAgZW5kTWljcm9UaWNrU2NvcGUoKTtcbiAgICAgICAgICB9XG4gICAgICB9O1xuICB9XG4gIHZhciB0YXNrID0geyBhd2FpdHM6IDAsIGVjaG9lczogMCwgaWQ6IDAgfTtcbiAgdmFyIHRhc2tDb3VudGVyID0gMDtcbiAgdmFyIHpvbmVTdGFjayA9IFtdO1xuICB2YXIgem9uZUVjaG9lcyA9IDA7XG4gIHZhciB0b3RhbEVjaG9lcyA9IDA7XG4gIHZhciB6b25lX2lkX2NvdW50ZXIgPSAwO1xuICBmdW5jdGlvbiBuZXdTY29wZShmbiwgcHJvcHMsIGExLCBhMikge1xuICAgICAgdmFyIHBhcmVudCA9IFBTRCwgcHNkID0gT2JqZWN0LmNyZWF0ZShwYXJlbnQpO1xuICAgICAgcHNkLnBhcmVudCA9IHBhcmVudDtcbiAgICAgIHBzZC5yZWYgPSAwO1xuICAgICAgcHNkLmdsb2JhbCA9IGZhbHNlO1xuICAgICAgcHNkLmlkID0gKyt6b25lX2lkX2NvdW50ZXI7XG4gICAgICBnbG9iYWxQU0QuZW52O1xuICAgICAgcHNkLmVudiA9IHBhdGNoR2xvYmFsUHJvbWlzZVxuICAgICAgICAgID8ge1xuICAgICAgICAgICAgICBQcm9taXNlOiBEZXhpZVByb21pc2UsXG4gICAgICAgICAgICAgIFByb21pc2VQcm9wOiB7XG4gICAgICAgICAgICAgICAgICB2YWx1ZTogRGV4aWVQcm9taXNlLFxuICAgICAgICAgICAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgd3JpdGFibGU6IHRydWUsXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIGFsbDogRGV4aWVQcm9taXNlLmFsbCxcbiAgICAgICAgICAgICAgcmFjZTogRGV4aWVQcm9taXNlLnJhY2UsXG4gICAgICAgICAgICAgIGFsbFNldHRsZWQ6IERleGllUHJvbWlzZS5hbGxTZXR0bGVkLFxuICAgICAgICAgICAgICBhbnk6IERleGllUHJvbWlzZS5hbnksXG4gICAgICAgICAgICAgIHJlc29sdmU6IERleGllUHJvbWlzZS5yZXNvbHZlLFxuICAgICAgICAgICAgICByZWplY3Q6IERleGllUHJvbWlzZS5yZWplY3QsXG4gICAgICAgICAgfVxuICAgICAgICAgIDoge307XG4gICAgICBpZiAocHJvcHMpXG4gICAgICAgICAgZXh0ZW5kKHBzZCwgcHJvcHMpO1xuICAgICAgKytwYXJlbnQucmVmO1xuICAgICAgcHNkLmZpbmFsaXplID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIC0tdGhpcy5wYXJlbnQucmVmIHx8IHRoaXMucGFyZW50LmZpbmFsaXplKCk7XG4gICAgICB9O1xuICAgICAgdmFyIHJ2ID0gdXNlUFNEKHBzZCwgZm4sIGExLCBhMik7XG4gICAgICBpZiAocHNkLnJlZiA9PT0gMClcbiAgICAgICAgICBwc2QuZmluYWxpemUoKTtcbiAgICAgIHJldHVybiBydjtcbiAgfVxuICBmdW5jdGlvbiBpbmNyZW1lbnRFeHBlY3RlZEF3YWl0cygpIHtcbiAgICAgIGlmICghdGFzay5pZClcbiAgICAgICAgICB0YXNrLmlkID0gKyt0YXNrQ291bnRlcjtcbiAgICAgICsrdGFzay5hd2FpdHM7XG4gICAgICB0YXNrLmVjaG9lcyArPSBaT05FX0VDSE9fTElNSVQ7XG4gICAgICByZXR1cm4gdGFzay5pZDtcbiAgfVxuICBmdW5jdGlvbiBkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cygpIHtcbiAgICAgIGlmICghdGFzay5hd2FpdHMpXG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKC0tdGFzay5hd2FpdHMgPT09IDApXG4gICAgICAgICAgdGFzay5pZCA9IDA7XG4gICAgICB0YXNrLmVjaG9lcyA9IHRhc2suYXdhaXRzICogWk9ORV9FQ0hPX0xJTUlUO1xuICAgICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaWYgKCgnJyArIG5hdGl2ZVByb21pc2VUaGVuKS5pbmRleE9mKCdbbmF0aXZlIGNvZGVdJykgPT09IC0xKSB7XG4gICAgICBpbmNyZW1lbnRFeHBlY3RlZEF3YWl0cyA9IGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzID0gbm9wO1xuICB9XG4gIGZ1bmN0aW9uIG9uUG9zc2libGVQYXJhbGxlbGxBc3luYyhwb3NzaWJsZVByb21pc2UpIHtcbiAgICAgIGlmICh0YXNrLmVjaG9lcyAmJlxuICAgICAgICAgIHBvc3NpYmxlUHJvbWlzZSAmJlxuICAgICAgICAgIHBvc3NpYmxlUHJvbWlzZS5jb25zdHJ1Y3RvciA9PT0gTmF0aXZlUHJvbWlzZSkge1xuICAgICAgICAgIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgcmV0dXJuIHBvc3NpYmxlUHJvbWlzZS50aGVuKGZ1bmN0aW9uICh4KSB7XG4gICAgICAgICAgICAgIGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgICAgIHJldHVybiB4O1xuICAgICAgICAgIH0sIGZ1bmN0aW9uIChlKSB7XG4gICAgICAgICAgICAgIGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm4gcG9zc2libGVQcm9taXNlO1xuICB9XG4gIGZ1bmN0aW9uIHpvbmVFbnRlckVjaG8odGFyZ2V0Wm9uZSkge1xuICAgICAgKyt0b3RhbEVjaG9lcztcbiAgICAgIGlmICghdGFzay5lY2hvZXMgfHwgLS10YXNrLmVjaG9lcyA9PT0gMCkge1xuICAgICAgICAgIHRhc2suZWNob2VzID0gdGFzay5hd2FpdHMgPSB0YXNrLmlkID0gMDtcbiAgICAgIH1cbiAgICAgIHpvbmVTdGFjay5wdXNoKFBTRCk7XG4gICAgICBzd2l0Y2hUb1pvbmUodGFyZ2V0Wm9uZSwgdHJ1ZSk7XG4gIH1cbiAgZnVuY3Rpb24gem9uZUxlYXZlRWNobygpIHtcbiAgICAgIHZhciB6b25lID0gem9uZVN0YWNrW3pvbmVTdGFjay5sZW5ndGggLSAxXTtcbiAgICAgIHpvbmVTdGFjay5wb3AoKTtcbiAgICAgIHN3aXRjaFRvWm9uZSh6b25lLCBmYWxzZSk7XG4gIH1cbiAgZnVuY3Rpb24gc3dpdGNoVG9ab25lKHRhcmdldFpvbmUsIGJFbnRlcmluZ1pvbmUpIHtcbiAgICAgIHZhciBjdXJyZW50Wm9uZSA9IFBTRDtcbiAgICAgIGlmIChiRW50ZXJpbmdab25lXG4gICAgICAgICAgPyB0YXNrLmVjaG9lcyAmJiAoIXpvbmVFY2hvZXMrKyB8fCB0YXJnZXRab25lICE9PSBQU0QpXG4gICAgICAgICAgOiB6b25lRWNob2VzICYmICghLS16b25lRWNob2VzIHx8IHRhcmdldFpvbmUgIT09IFBTRCkpIHtcbiAgICAgICAgICBxdWV1ZU1pY3JvdGFzayhiRW50ZXJpbmdab25lID8gem9uZUVudGVyRWNoby5iaW5kKG51bGwsIHRhcmdldFpvbmUpIDogem9uZUxlYXZlRWNobyk7XG4gICAgICB9XG4gICAgICBpZiAodGFyZ2V0Wm9uZSA9PT0gUFNEKVxuICAgICAgICAgIHJldHVybjtcbiAgICAgIFBTRCA9IHRhcmdldFpvbmU7XG4gICAgICBpZiAoY3VycmVudFpvbmUgPT09IGdsb2JhbFBTRClcbiAgICAgICAgICBnbG9iYWxQU0QuZW52ID0gc25hcFNob3QoKTtcbiAgICAgIGlmIChwYXRjaEdsb2JhbFByb21pc2UpIHtcbiAgICAgICAgICB2YXIgR2xvYmFsUHJvbWlzZSA9IGdsb2JhbFBTRC5lbnYuUHJvbWlzZTtcbiAgICAgICAgICB2YXIgdGFyZ2V0RW52ID0gdGFyZ2V0Wm9uZS5lbnY7XG4gICAgICAgICAgaWYgKGN1cnJlbnRab25lLmdsb2JhbCB8fCB0YXJnZXRab25lLmdsb2JhbCkge1xuICAgICAgICAgICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoX2dsb2JhbCwgJ1Byb21pc2UnLCB0YXJnZXRFbnYuUHJvbWlzZVByb3ApO1xuICAgICAgICAgICAgICBHbG9iYWxQcm9taXNlLmFsbCA9IHRhcmdldEVudi5hbGw7XG4gICAgICAgICAgICAgIEdsb2JhbFByb21pc2UucmFjZSA9IHRhcmdldEVudi5yYWNlO1xuICAgICAgICAgICAgICBHbG9iYWxQcm9taXNlLnJlc29sdmUgPSB0YXJnZXRFbnYucmVzb2x2ZTtcbiAgICAgICAgICAgICAgR2xvYmFsUHJvbWlzZS5yZWplY3QgPSB0YXJnZXRFbnYucmVqZWN0O1xuICAgICAgICAgICAgICBpZiAodGFyZ2V0RW52LmFsbFNldHRsZWQpXG4gICAgICAgICAgICAgICAgICBHbG9iYWxQcm9taXNlLmFsbFNldHRsZWQgPSB0YXJnZXRFbnYuYWxsU2V0dGxlZDtcbiAgICAgICAgICAgICAgaWYgKHRhcmdldEVudi5hbnkpXG4gICAgICAgICAgICAgICAgICBHbG9iYWxQcm9taXNlLmFueSA9IHRhcmdldEVudi5hbnk7XG4gICAgICAgICAgfVxuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIHNuYXBTaG90KCkge1xuICAgICAgdmFyIEdsb2JhbFByb21pc2UgPSBfZ2xvYmFsLlByb21pc2U7XG4gICAgICByZXR1cm4gcGF0Y2hHbG9iYWxQcm9taXNlXG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIFByb21pc2U6IEdsb2JhbFByb21pc2UsXG4gICAgICAgICAgICAgIFByb21pc2VQcm9wOiBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKF9nbG9iYWwsICdQcm9taXNlJyksXG4gICAgICAgICAgICAgIGFsbDogR2xvYmFsUHJvbWlzZS5hbGwsXG4gICAgICAgICAgICAgIHJhY2U6IEdsb2JhbFByb21pc2UucmFjZSxcbiAgICAgICAgICAgICAgYWxsU2V0dGxlZDogR2xvYmFsUHJvbWlzZS5hbGxTZXR0bGVkLFxuICAgICAgICAgICAgICBhbnk6IEdsb2JhbFByb21pc2UuYW55LFxuICAgICAgICAgICAgICByZXNvbHZlOiBHbG9iYWxQcm9taXNlLnJlc29sdmUsXG4gICAgICAgICAgICAgIHJlamVjdDogR2xvYmFsUHJvbWlzZS5yZWplY3QsXG4gICAgICAgICAgfVxuICAgICAgICAgIDoge307XG4gIH1cbiAgZnVuY3Rpb24gdXNlUFNEKHBzZCwgZm4sIGExLCBhMiwgYTMpIHtcbiAgICAgIHZhciBvdXRlclNjb3BlID0gUFNEO1xuICAgICAgdHJ5IHtcbiAgICAgICAgICBzd2l0Y2hUb1pvbmUocHNkLCB0cnVlKTtcbiAgICAgICAgICByZXR1cm4gZm4oYTEsIGEyLCBhMyk7XG4gICAgICB9XG4gICAgICBmaW5hbGx5IHtcbiAgICAgICAgICBzd2l0Y2hUb1pvbmUob3V0ZXJTY29wZSwgZmFsc2UpO1xuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIG5hdGl2ZUF3YWl0Q29tcGF0aWJsZVdyYXAoZm4sIHpvbmUsIHBvc3NpYmxlQXdhaXQsIGNsZWFudXApIHtcbiAgICAgIHJldHVybiB0eXBlb2YgZm4gIT09ICdmdW5jdGlvbidcbiAgICAgICAgICA/IGZuXG4gICAgICAgICAgOiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHZhciBvdXRlclpvbmUgPSBQU0Q7XG4gICAgICAgICAgICAgIGlmIChwb3NzaWJsZUF3YWl0KVxuICAgICAgICAgICAgICAgICAgaW5jcmVtZW50RXhwZWN0ZWRBd2FpdHMoKTtcbiAgICAgICAgICAgICAgc3dpdGNoVG9ab25lKHpvbmUsIHRydWUpO1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGZuLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZmluYWxseSB7XG4gICAgICAgICAgICAgICAgICBzd2l0Y2hUb1pvbmUob3V0ZXJab25lLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICBpZiAoY2xlYW51cClcbiAgICAgICAgICAgICAgICAgICAgICBxdWV1ZU1pY3JvdGFzayhkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cyk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9O1xuICB9XG4gIGZ1bmN0aW9uIGV4ZWNJbkdsb2JhbENvbnRleHQoY2IpIHtcbiAgICAgIGlmIChQcm9taXNlID09PSBOYXRpdmVQcm9taXNlICYmIHRhc2suZWNob2VzID09PSAwKSB7XG4gICAgICAgICAgaWYgKHpvbmVFY2hvZXMgPT09IDApIHtcbiAgICAgICAgICAgICAgY2IoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIGVucXVldWVOYXRpdmVNaWNyb1Rhc2soY2IpO1xuICAgICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICAgIHNldFRpbWVvdXQoY2IsIDApO1xuICAgICAgfVxuICB9XG4gIHZhciByZWplY3Rpb24gPSBEZXhpZVByb21pc2UucmVqZWN0O1xuXG4gIGZ1bmN0aW9uIHRlbXBUcmFuc2FjdGlvbihkYiwgbW9kZSwgc3RvcmVOYW1lcywgZm4pIHtcbiAgICAgIGlmICghZGIuaWRiZGIgfHwgKCFkYi5fc3RhdGUub3BlbkNvbXBsZXRlICYmICFQU0QubGV0VGhyb3VnaCAmJiAhZGIuX3ZpcCkpIHtcbiAgICAgICAgICBpZiAoZGIuX3N0YXRlLm9wZW5Db21wbGV0ZSkge1xuICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKGRiLl9zdGF0ZS5kYk9wZW5FcnJvcikpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoIWRiLl9zdGF0ZS5pc0JlaW5nT3BlbmVkKSB7XG4gICAgICAgICAgICAgIGlmICghZGIuX3N0YXRlLmF1dG9PcGVuKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCgpKTtcbiAgICAgICAgICAgICAgZGIub3BlbigpLmNhdGNoKG5vcCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiBkYi5fc3RhdGUuZGJSZWFkeVByb21pc2UudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHJldHVybiB0ZW1wVHJhbnNhY3Rpb24oZGIsIG1vZGUsIHN0b3JlTmFtZXMsIGZuKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICAgIHZhciB0cmFucyA9IGRiLl9jcmVhdGVUcmFuc2FjdGlvbihtb2RlLCBzdG9yZU5hbWVzLCBkYi5fZGJTY2hlbWEpO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHRyYW5zLmNyZWF0ZSgpO1xuICAgICAgICAgICAgICBkYi5fc3RhdGUuUFIxMzk4X21heExvb3AgPSAzO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjYXRjaCAoZXgpIHtcbiAgICAgICAgICAgICAgaWYgKGV4Lm5hbWUgPT09IGVycm5hbWVzLkludmFsaWRTdGF0ZSAmJlxuICAgICAgICAgICAgICAgICAgZGIuaXNPcGVuKCkgJiZcbiAgICAgICAgICAgICAgICAgIC0tZGIuX3N0YXRlLlBSMTM5OF9tYXhMb29wID4gMCkge1xuICAgICAgICAgICAgICAgICAgY29uc29sZS53YXJuKCdEZXhpZTogTmVlZCB0byByZW9wZW4gZGInKTtcbiAgICAgICAgICAgICAgICAgIGRiLmNsb3NlKHsgZGlzYWJsZUF1dG9PcGVuOiBmYWxzZSB9KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBkYi5vcGVuKCkudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiB0ZW1wVHJhbnNhY3Rpb24oZGIsIG1vZGUsIHN0b3JlTmFtZXMsIGZuKTsgfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihleCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0cmFuc1xuICAgICAgICAgICAgICAuX3Byb21pc2UobW9kZSwgZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICByZXR1cm4gbmV3U2NvcGUoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgUFNELnRyYW5zID0gdHJhbnM7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gZm4ocmVzb2x2ZSwgcmVqZWN0LCB0cmFucyk7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChyZXN1bHQpIHtcbiAgICAgICAgICAgICAgaWYgKG1vZGUgPT09ICdyZWFkd3JpdGUnKVxuICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICB0cmFucy5pZGJ0cmFucy5jb21taXQoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGNhdGNoIChfYSkgeyB9XG4gICAgICAgICAgICAgIHJldHVybiBtb2RlID09PSAncmVhZG9ubHknXG4gICAgICAgICAgICAgICAgICA/IHJlc3VsdFxuICAgICAgICAgICAgICAgICAgOiB0cmFucy5fY29tcGxldGlvbi50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHJlc3VsdDsgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9XG4gIH1cblxuICB2YXIgREVYSUVfVkVSU0lPTiA9ICc0LjQuNyc7XG4gIHZhciBtYXhTdHJpbmcgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDY1NTM1KTtcbiAgdmFyIG1pbktleSA9IC1JbmZpbml0eTtcbiAgdmFyIElOVkFMSURfS0VZX0FSR1VNRU5UID0gJ0ludmFsaWQga2V5IHByb3ZpZGVkLiBLZXlzIG11c3QgYmUgb2YgdHlwZSBzdHJpbmcsIG51bWJlciwgRGF0ZSBvciBBcnJheTxzdHJpbmcgfCBudW1iZXIgfCBEYXRlPi4nO1xuICB2YXIgU1RSSU5HX0VYUEVDVEVEID0gJ1N0cmluZyBleHBlY3RlZC4nO1xuICB2YXIgREVGQVVMVF9NQVhfQ09OTkVDVElPTlMgPSAxMDAwO1xuICB2YXIgREJOQU1FU19EQiA9ICdfX2RibmFtZXMnO1xuICB2YXIgUkVBRE9OTFkgPSAncmVhZG9ubHknO1xuICB2YXIgUkVBRFdSSVRFID0gJ3JlYWR3cml0ZSc7XG5cbiAgZnVuY3Rpb24gY29tYmluZShmaWx0ZXIxLCBmaWx0ZXIyKSB7XG4gICAgICByZXR1cm4gZmlsdGVyMVxuICAgICAgICAgID8gZmlsdGVyMlxuICAgICAgICAgICAgICA/IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiAoZmlsdGVyMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpICYmIGZpbHRlcjIuYXBwbHkodGhpcywgYXJndW1lbnRzKSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgOiBmaWx0ZXIxXG4gICAgICAgICAgOiBmaWx0ZXIyO1xuICB9XG5cbiAgdmFyIEFueVJhbmdlID0ge1xuICAgICAgdHlwZTogMyAsXG4gICAgICBsb3dlcjogLUluZmluaXR5LFxuICAgICAgbG93ZXJPcGVuOiBmYWxzZSxcbiAgICAgIHVwcGVyOiBbW11dLFxuICAgICAgdXBwZXJPcGVuOiBmYWxzZSxcbiAgfTtcblxuICBmdW5jdGlvbiB3b3JrYXJvdW5kRm9yVW5kZWZpbmVkUHJpbUtleShrZXlQYXRoKSB7XG4gICAgICByZXR1cm4gdHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnICYmICEvXFwuLy50ZXN0KGtleVBhdGgpXG4gICAgICAgICAgPyBmdW5jdGlvbiAob2JqKSB7XG4gICAgICAgICAgICAgIGlmIChvYmpba2V5UGF0aF0gPT09IHVuZGVmaW5lZCAmJiBrZXlQYXRoIGluIG9iaikge1xuICAgICAgICAgICAgICAgICAgb2JqID0gZGVlcENsb25lKG9iaik7XG4gICAgICAgICAgICAgICAgICBkZWxldGUgb2JqW2tleVBhdGhdO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHJldHVybiBvYmo7XG4gICAgICAgICAgfVxuICAgICAgICAgIDogZnVuY3Rpb24gKG9iaikgeyByZXR1cm4gb2JqOyB9O1xuICB9XG5cbiAgZnVuY3Rpb24gRW50aXR5KCkge1xuICAgICAgdGhyb3cgZXhjZXB0aW9ucy5UeXBlKFwiRW50aXR5IGluc3RhbmNlcyBtdXN0IG5ldmVyIGJlIG5ldzplZC4gSW5zdGFuY2VzIGFyZSBnZW5lcmF0ZWQgYnkgdGhlIGZyYW1ld29yayBieXBhc3NpbmcgdGhlIGNvbnN0cnVjdG9yLlwiKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGNtcChhLCBiKSB7XG4gICAgICB0cnkge1xuICAgICAgICAgIHZhciB0YSA9IHR5cGUoYSk7XG4gICAgICAgICAgdmFyIHRiID0gdHlwZShiKTtcbiAgICAgICAgICBpZiAodGEgIT09IHRiKSB7XG4gICAgICAgICAgICAgIGlmICh0YSA9PT0gJ0FycmF5JylcbiAgICAgICAgICAgICAgICAgIHJldHVybiAxO1xuICAgICAgICAgICAgICBpZiAodGIgPT09ICdBcnJheScpXG4gICAgICAgICAgICAgICAgICByZXR1cm4gLTE7XG4gICAgICAgICAgICAgIGlmICh0YSA9PT0gJ2JpbmFyeScpXG4gICAgICAgICAgICAgICAgICByZXR1cm4gMTtcbiAgICAgICAgICAgICAgaWYgKHRiID09PSAnYmluYXJ5JylcbiAgICAgICAgICAgICAgICAgIHJldHVybiAtMTtcbiAgICAgICAgICAgICAgaWYgKHRhID09PSAnc3RyaW5nJylcbiAgICAgICAgICAgICAgICAgIHJldHVybiAxO1xuICAgICAgICAgICAgICBpZiAodGIgPT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIC0xO1xuICAgICAgICAgICAgICBpZiAodGEgPT09ICdEYXRlJylcbiAgICAgICAgICAgICAgICAgIHJldHVybiAxO1xuICAgICAgICAgICAgICBpZiAodGIgIT09ICdEYXRlJylcbiAgICAgICAgICAgICAgICAgIHJldHVybiBOYU47XG4gICAgICAgICAgICAgIHJldHVybiAtMTtcbiAgICAgICAgICB9XG4gICAgICAgICAgc3dpdGNoICh0YSkge1xuICAgICAgICAgICAgICBjYXNlICdudW1iZXInOlxuICAgICAgICAgICAgICBjYXNlICdEYXRlJzpcbiAgICAgICAgICAgICAgY2FzZSAnc3RyaW5nJzpcbiAgICAgICAgICAgICAgICAgIHJldHVybiBhID4gYiA/IDEgOiBhIDwgYiA/IC0xIDogMDtcbiAgICAgICAgICAgICAgY2FzZSAnYmluYXJ5Jzoge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvbXBhcmVVaW50OEFycmF5cyhnZXRVaW50OEFycmF5KGEpLCBnZXRVaW50OEFycmF5KGIpKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBjYXNlICdBcnJheSc6XG4gICAgICAgICAgICAgICAgICByZXR1cm4gY29tcGFyZUFycmF5cyhhLCBiKTtcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICBjYXRjaCAoX2EpIHsgfVxuICAgICAgcmV0dXJuIE5hTjtcbiAgfVxuICBmdW5jdGlvbiBjb21wYXJlQXJyYXlzKGEsIGIpIHtcbiAgICAgIHZhciBhbCA9IGEubGVuZ3RoO1xuICAgICAgdmFyIGJsID0gYi5sZW5ndGg7XG4gICAgICB2YXIgbCA9IGFsIDwgYmwgPyBhbCA6IGJsO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsOyArK2kpIHtcbiAgICAgICAgICB2YXIgcmVzID0gY21wKGFbaV0sIGJbaV0pO1xuICAgICAgICAgIGlmIChyZXMgIT09IDApXG4gICAgICAgICAgICAgIHJldHVybiByZXM7XG4gICAgICB9XG4gICAgICByZXR1cm4gYWwgPT09IGJsID8gMCA6IGFsIDwgYmwgPyAtMSA6IDE7XG4gIH1cbiAgZnVuY3Rpb24gY29tcGFyZVVpbnQ4QXJyYXlzKGEsIGIpIHtcbiAgICAgIHZhciBhbCA9IGEubGVuZ3RoO1xuICAgICAgdmFyIGJsID0gYi5sZW5ndGg7XG4gICAgICB2YXIgbCA9IGFsIDwgYmwgPyBhbCA6IGJsO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsOyArK2kpIHtcbiAgICAgICAgICBpZiAoYVtpXSAhPT0gYltpXSlcbiAgICAgICAgICAgICAgcmV0dXJuIGFbaV0gPCBiW2ldID8gLTEgOiAxO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGFsID09PSBibCA/IDAgOiBhbCA8IGJsID8gLTEgOiAxO1xuICB9XG4gIGZ1bmN0aW9uIHR5cGUoeCkge1xuICAgICAgdmFyIHQgPSB0eXBlb2YgeDtcbiAgICAgIGlmICh0ICE9PSAnb2JqZWN0JylcbiAgICAgICAgICByZXR1cm4gdDtcbiAgICAgIGlmIChBcnJheUJ1ZmZlci5pc1ZpZXcoeCkpXG4gICAgICAgICAgcmV0dXJuICdiaW5hcnknO1xuICAgICAgdmFyIHRzVGFnID0gdG9TdHJpbmdUYWcoeCk7XG4gICAgICByZXR1cm4gdHNUYWcgPT09ICdBcnJheUJ1ZmZlcicgPyAnYmluYXJ5JyA6IHRzVGFnO1xuICB9XG4gIGZ1bmN0aW9uIGdldFVpbnQ4QXJyYXkoYSkge1xuICAgICAgaWYgKGEgaW5zdGFuY2VvZiBVaW50OEFycmF5KVxuICAgICAgICAgIHJldHVybiBhO1xuICAgICAgaWYgKEFycmF5QnVmZmVyLmlzVmlldyhhKSlcbiAgICAgICAgICByZXR1cm4gbmV3IFVpbnQ4QXJyYXkoYS5idWZmZXIsIGEuYnl0ZU9mZnNldCwgYS5ieXRlTGVuZ3RoKTtcbiAgICAgIHJldHVybiBuZXcgVWludDhBcnJheShhKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGJ1aWx0SW5EZWxldGlvblRyaWdnZXIodGFibGUsIGtleXMsIHJlcykge1xuICAgICAgdmFyIHlQcm9wcyA9IHRhYmxlLnNjaGVtYS55UHJvcHM7XG4gICAgICBpZiAoIXlQcm9wcylcbiAgICAgICAgICByZXR1cm4gcmVzO1xuICAgICAgaWYgKGtleXMgJiYgcmVzLm51bUZhaWx1cmVzID4gMClcbiAgICAgICAgICBrZXlzID0ga2V5cy5maWx0ZXIoZnVuY3Rpb24gKF8sIGkpIHsgcmV0dXJuICFyZXMuZmFpbHVyZXNbaV07IH0pO1xuICAgICAgcmV0dXJuIFByb21pc2UuYWxsKHlQcm9wcy5tYXAoZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgdmFyIHVwZGF0ZXNUYWJsZSA9IF9hLnVwZGF0ZXNUYWJsZTtcbiAgICAgICAgICByZXR1cm4ga2V5c1xuICAgICAgICAgICAgICA/IHRhYmxlLmRiLnRhYmxlKHVwZGF0ZXNUYWJsZSkud2hlcmUoJ2snKS5hbnlPZihrZXlzKS5kZWxldGUoKVxuICAgICAgICAgICAgICA6IHRhYmxlLmRiLnRhYmxlKHVwZGF0ZXNUYWJsZSkuY2xlYXIoKTtcbiAgICAgIH0pKS50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHJlczsgfSk7XG4gIH1cblxuICB2YXIgUHJvcE1vZGlmaWNhdGlvbiA9ICAoZnVuY3Rpb24gKCkge1xuICAgICAgZnVuY3Rpb24gUHJvcE1vZGlmaWNhdGlvbihzcGVjKSB7XG4gICAgICAgICAgdGhpc1snQEBwcm9wbW9kJ10gPSBzcGVjO1xuICAgICAgfVxuICAgICAgUHJvcE1vZGlmaWNhdGlvbi5wcm90b3R5cGUuZXhlY3V0ZSA9IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgIHZhciBfYTtcbiAgICAgICAgICB2YXIgc3BlYyA9IHRoaXNbJ0BAcHJvcG1vZCddO1xuICAgICAgICAgIGlmIChzcGVjLmFkZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgIHZhciB0ZXJtID0gc3BlYy5hZGQ7XG4gICAgICAgICAgICAgIGlmIChpc0FycmF5KHRlcm0pKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gX19zcHJlYWRBcnJheShfX3NwcmVhZEFycmF5KFtdLCAoaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFtdKSwgdHJ1ZSksIHRlcm0sIHRydWUpLnNvcnQoKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBpZiAodHlwZW9mIHRlcm0gPT09ICdudW1iZXInKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIChOdW1iZXIodmFsdWUpIHx8IDApICsgdGVybTtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiB0ZXJtID09PSAnYmlnaW50Jykge1xuICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gQmlnSW50KHZhbHVlKSArIHRlcm07XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBjYXRjaCAoX2IpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gQmlnSW50KDApICsgdGVybTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiSW52YWxpZCB0ZXJtIFwiLmNvbmNhdCh0ZXJtKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChzcGVjLnJlbW92ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgIHZhciBzdWJ0cmFoZW5kXzEgPSBzcGVjLnJlbW92ZTtcbiAgICAgICAgICAgICAgaWYgKGlzQXJyYXkoc3VidHJhaGVuZF8xKSkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGlzQXJyYXkodmFsdWUpXG4gICAgICAgICAgICAgICAgICAgICAgPyB2YWx1ZS5maWx0ZXIoZnVuY3Rpb24gKGl0ZW0pIHsgcmV0dXJuICFzdWJ0cmFoZW5kXzEuaW5jbHVkZXMoaXRlbSk7IH0pLnNvcnQoKVxuICAgICAgICAgICAgICAgICAgICAgIDogW107XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzdWJ0cmFoZW5kXzEgPT09ICdudW1iZXInKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIE51bWJlcih2YWx1ZSkgLSBzdWJ0cmFoZW5kXzE7XG4gICAgICAgICAgICAgIGlmICh0eXBlb2Ygc3VidHJhaGVuZF8xID09PSAnYmlnaW50Jykge1xuICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gQmlnSW50KHZhbHVlKSAtIHN1YnRyYWhlbmRfMTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGNhdGNoIChfYykge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBCaWdJbnQoMCkgLSBzdWJ0cmFoZW5kXzE7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkludmFsaWQgc3VidHJhaGVuZCBcIi5jb25jYXQoc3VidHJhaGVuZF8xKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciBwcmVmaXhUb1JlcGxhY2UgPSAoX2EgPSBzcGVjLnJlcGxhY2VQcmVmaXgpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYVswXTtcbiAgICAgICAgICBpZiAocHJlZml4VG9SZXBsYWNlICYmXG4gICAgICAgICAgICAgIHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycgJiZcbiAgICAgICAgICAgICAgdmFsdWUuc3RhcnRzV2l0aChwcmVmaXhUb1JlcGxhY2UpKSB7XG4gICAgICAgICAgICAgIHJldHVybiBzcGVjLnJlcGxhY2VQcmVmaXhbMV0gKyB2YWx1ZS5zdWJzdHJpbmcocHJlZml4VG9SZXBsYWNlLmxlbmd0aCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgIH07XG4gICAgICByZXR1cm4gUHJvcE1vZGlmaWNhdGlvbjtcbiAgfSgpKTtcblxuICBmdW5jdGlvbiBhcHBseVVwZGF0ZVNwZWMob2JqLCBjaGFuZ2VzKSB7XG4gICAgICB2YXIga2V5UGF0aHMgPSBrZXlzKGNoYW5nZXMpO1xuICAgICAgdmFyIG51bUtleXMgPSBrZXlQYXRocy5sZW5ndGg7XG4gICAgICB2YXIgYW55dGhpbmdNb2RpZmllZCA9IGZhbHNlO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBudW1LZXlzOyArK2kpIHtcbiAgICAgICAgICB2YXIga2V5UGF0aCA9IGtleVBhdGhzW2ldO1xuICAgICAgICAgIHZhciB2YWx1ZSA9IGNoYW5nZXNba2V5UGF0aF07XG4gICAgICAgICAgdmFyIG9yaWdWYWx1ZSA9IGdldEJ5S2V5UGF0aChvYmosIGtleVBhdGgpO1xuICAgICAgICAgIGlmICh2YWx1ZSBpbnN0YW5jZW9mIFByb3BNb2RpZmljYXRpb24pIHtcbiAgICAgICAgICAgICAgc2V0QnlLZXlQYXRoKG9iaiwga2V5UGF0aCwgdmFsdWUuZXhlY3V0ZShvcmlnVmFsdWUpKTtcbiAgICAgICAgICAgICAgYW55dGhpbmdNb2RpZmllZCA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2UgaWYgKG9yaWdWYWx1ZSAhPT0gdmFsdWUpIHtcbiAgICAgICAgICAgICAgc2V0QnlLZXlQYXRoKG9iaiwga2V5UGF0aCwgdmFsdWUpO1xuICAgICAgICAgICAgICBhbnl0aGluZ01vZGlmaWVkID0gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gYW55dGhpbmdNb2RpZmllZDtcbiAgfVxuXG4gIHZhciBUYWJsZSA9ICAoZnVuY3Rpb24gKCkge1xuICAgICAgZnVuY3Rpb24gVGFibGUoKSB7XG4gICAgICB9XG4gICAgICBUYWJsZS5wcm90b3R5cGUuX3RyYW5zID0gZnVuY3Rpb24gKG1vZGUsIGZuLCB3cml0ZUxvY2tlZCkge1xuICAgICAgICAgIHZhciB0cmFucyA9IHRoaXMuX3R4IHx8IFBTRC50cmFucztcbiAgICAgICAgICB2YXIgdGFibGVOYW1lID0gdGhpcy5uYW1lO1xuICAgICAgICAgIHZhciB0YXNrID0gZGVidWcgJiZcbiAgICAgICAgICAgICAgdHlwZW9mIGNvbnNvbGUgIT09ICd1bmRlZmluZWQnICYmXG4gICAgICAgICAgICAgIGNvbnNvbGUuY3JlYXRlVGFzayAmJlxuICAgICAgICAgICAgICBjb25zb2xlLmNyZWF0ZVRhc2soXCJEZXhpZTogXCIuY29uY2F0KG1vZGUgPT09ICdyZWFkb25seScgPyAncmVhZCcgOiAnd3JpdGUnLCBcIiBcIikuY29uY2F0KHRoaXMubmFtZSkpO1xuICAgICAgICAgIGZ1bmN0aW9uIGNoZWNrVGFibGVJblRyYW5zYWN0aW9uKHJlc29sdmUsIHJlamVjdCwgdHJhbnMpIHtcbiAgICAgICAgICAgICAgaWYgKCF0cmFucy5zY2hlbWFbdGFibGVOYW1lXSlcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk5vdEZvdW5kKCdUYWJsZSAnICsgdGFibGVOYW1lICsgJyBub3QgcGFydCBvZiB0cmFuc2FjdGlvbicpO1xuICAgICAgICAgICAgICByZXR1cm4gZm4odHJhbnMuaWRidHJhbnMsIHRyYW5zKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIHdhc1Jvb3RFeGVjID0gYmVnaW5NaWNyb1RpY2tTY29wZSgpO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHZhciBwID0gdHJhbnMgJiYgdHJhbnMuZGIuX25vdmlwID09PSB0aGlzLmRiLl9ub3ZpcFxuICAgICAgICAgICAgICAgICAgPyB0cmFucyA9PT0gUFNELnRyYW5zXG4gICAgICAgICAgICAgICAgICAgICAgPyB0cmFucy5fcHJvbWlzZShtb2RlLCBjaGVja1RhYmxlSW5UcmFuc2FjdGlvbiwgd3JpdGVMb2NrZWQpXG4gICAgICAgICAgICAgICAgICAgICAgOiBuZXdTY29wZShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0cmFucy5fcHJvbWlzZShtb2RlLCBjaGVja1RhYmxlSW5UcmFuc2FjdGlvbiwgd3JpdGVMb2NrZWQpO1xuICAgICAgICAgICAgICAgICAgICAgIH0sIHsgdHJhbnM6IHRyYW5zLCB0cmFuc2xlc3M6IFBTRC50cmFuc2xlc3MgfHwgUFNEIH0pXG4gICAgICAgICAgICAgICAgICA6IHRlbXBUcmFuc2FjdGlvbih0aGlzLmRiLCBtb2RlLCBbdGhpcy5uYW1lXSwgY2hlY2tUYWJsZUluVHJhbnNhY3Rpb24pO1xuICAgICAgICAgICAgICBpZiAodGFzaykge1xuICAgICAgICAgICAgICAgICAgcC5fY29uc29sZVRhc2sgPSB0YXNrO1xuICAgICAgICAgICAgICAgICAgcCA9IHAuY2F0Y2goZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUudHJhY2UoZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKGVycik7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gcDtcbiAgICAgICAgICB9XG4gICAgICAgICAgZmluYWxseSB7XG4gICAgICAgICAgICAgIGlmICh3YXNSb290RXhlYylcbiAgICAgICAgICAgICAgICAgIGVuZE1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5nZXQgPSBmdW5jdGlvbiAoa2V5T3JDcml0LCBjYikge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgaWYgKGtleU9yQ3JpdCAmJiBrZXlPckNyaXQuY29uc3RydWN0b3IgPT09IE9iamVjdClcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXMud2hlcmUoa2V5T3JDcml0KS5maXJzdChjYik7XG4gICAgICAgICAgaWYgKGtleU9yQ3JpdCA9PSBudWxsKVxuICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLlR5cGUoXCJJbnZhbGlkIGFyZ3VtZW50IHRvIFRhYmxlLmdldCgpXCIpKTtcbiAgICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWRvbmx5JywgZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHJldHVybiBfdGhpcy5jb3JlXG4gICAgICAgICAgICAgICAgICAuZ2V0KHsgdHJhbnM6IHRyYW5zLCBrZXk6IGtleU9yQ3JpdCB9KVxuICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKHJlcykgeyByZXR1cm4gX3RoaXMuaG9vay5yZWFkaW5nLmZpcmUocmVzKTsgfSk7XG4gICAgICAgICAgfSkudGhlbihjYik7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLndoZXJlID0gZnVuY3Rpb24gKGluZGV4T3JDcml0KSB7XG4gICAgICAgICAgaWYgKHR5cGVvZiBpbmRleE9yQ3JpdCA9PT0gJ3N0cmluZycpXG4gICAgICAgICAgICAgIHJldHVybiBuZXcgdGhpcy5kYi5XaGVyZUNsYXVzZSh0aGlzLCBpbmRleE9yQ3JpdCk7XG4gICAgICAgICAgaWYgKGlzQXJyYXkoaW5kZXhPckNyaXQpKVxuICAgICAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcywgXCJbXCIuY29uY2F0KGluZGV4T3JDcml0LmpvaW4oJysnKSwgXCJdXCIpKTtcbiAgICAgICAgICB2YXIga2V5UGF0aHMgPSBrZXlzKGluZGV4T3JDcml0KTtcbiAgICAgICAgICBpZiAoa2V5UGF0aHMubGVuZ3RoID09PSAxKVxuICAgICAgICAgICAgICByZXR1cm4gdGhpcy53aGVyZShrZXlQYXRoc1swXSkuZXF1YWxzKGluZGV4T3JDcml0W2tleVBhdGhzWzBdXSk7XG4gICAgICAgICAgdmFyIGNvbXBvdW5kSW5kZXggPSB0aGlzLnNjaGVtYS5pbmRleGVzXG4gICAgICAgICAgICAgIC5jb25jYXQodGhpcy5zY2hlbWEucHJpbUtleSlcbiAgICAgICAgICAgICAgLmZpbHRlcihmdW5jdGlvbiAoaXgpIHtcbiAgICAgICAgICAgICAgaWYgKGl4LmNvbXBvdW5kICYmXG4gICAgICAgICAgICAgICAgICBrZXlQYXRocy5ldmVyeShmdW5jdGlvbiAoa2V5UGF0aCkgeyByZXR1cm4gaXgua2V5UGF0aC5pbmRleE9mKGtleVBhdGgpID49IDA7IH0pKSB7XG4gICAgICAgICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGtleVBhdGhzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKGtleVBhdGhzLmluZGV4T2YoaXgua2V5UGF0aFtpXSkgPT09IC0xKVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAgICAgLnNvcnQoZnVuY3Rpb24gKGEsIGIpIHsgcmV0dXJuIGEua2V5UGF0aC5sZW5ndGggLSBiLmtleVBhdGgubGVuZ3RoOyB9KVswXTtcbiAgICAgICAgICBpZiAoY29tcG91bmRJbmRleCAmJiB0aGlzLmRiLl9tYXhLZXkgIT09IG1heFN0cmluZykge1xuICAgICAgICAgICAgICB2YXIga2V5UGF0aHNJblZhbGlkT3JkZXIgPSBjb21wb3VuZEluZGV4LmtleVBhdGguc2xpY2UoMCwga2V5UGF0aHMubGVuZ3RoKTtcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXMud2hlcmUoa2V5UGF0aHNJblZhbGlkT3JkZXIpLmVxdWFscyhrZXlQYXRoc0luVmFsaWRPcmRlci5tYXAoZnVuY3Rpb24gKGtwKSB7IHJldHVybiBpbmRleE9yQ3JpdFtrcF07IH0pKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKCFjb21wb3VuZEluZGV4ICYmIGRlYnVnKVxuICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCJUaGUgcXVlcnkgXCIuY29uY2F0KEpTT04uc3RyaW5naWZ5KGluZGV4T3JDcml0KSwgXCIgb24gXCIpLmNvbmNhdCh0aGlzLm5hbWUsIFwiIHdvdWxkIGJlbmVmaXQgZnJvbSBhIFwiKSArXG4gICAgICAgICAgICAgICAgICBcImNvbXBvdW5kIGluZGV4IFtcIi5jb25jYXQoa2V5UGF0aHMuam9pbignKycpLCBcIl1cIikpO1xuICAgICAgICAgIHZhciBpZHhCeU5hbWUgPSB0aGlzLnNjaGVtYS5pZHhCeU5hbWU7XG4gICAgICAgICAgZnVuY3Rpb24gZXF1YWxzKGEsIGIpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGNtcChhLCBiKSA9PT0gMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIF9hID0ga2V5UGF0aHMucmVkdWNlKGZ1bmN0aW9uIChfYSwga2V5UGF0aCkge1xuICAgICAgICAgICAgICB2YXIgcHJldkluZGV4ID0gX2FbMF0sIHByZXZGaWx0ZXJGbiA9IF9hWzFdO1xuICAgICAgICAgICAgICB2YXIgaW5kZXggPSBpZHhCeU5hbWVba2V5UGF0aF07XG4gICAgICAgICAgICAgIHZhciB2YWx1ZSA9IGluZGV4T3JDcml0W2tleVBhdGhdO1xuICAgICAgICAgICAgICByZXR1cm4gW1xuICAgICAgICAgICAgICAgICAgcHJldkluZGV4IHx8IGluZGV4LFxuICAgICAgICAgICAgICAgICAgcHJldkluZGV4IHx8ICFpbmRleFxuICAgICAgICAgICAgICAgICAgICAgID8gY29tYmluZShwcmV2RmlsdGVyRm4sIGluZGV4ICYmIGluZGV4Lm11bHRpXG4gICAgICAgICAgICAgICAgICAgICAgICAgID8gZnVuY3Rpb24gKHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcm9wID0gZ2V0QnlLZXlQYXRoKHgsIGtleVBhdGgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChpc0FycmF5KHByb3ApICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvcC5zb21lKGZ1bmN0aW9uIChpdGVtKSB7IHJldHVybiBlcXVhbHModmFsdWUsIGl0ZW0pOyB9KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiBmdW5jdGlvbiAoeCkgeyByZXR1cm4gZXF1YWxzKHZhbHVlLCBnZXRCeUtleVBhdGgoeCwga2V5UGF0aCkpOyB9KVxuICAgICAgICAgICAgICAgICAgICAgIDogcHJldkZpbHRlckZuLFxuICAgICAgICAgICAgICBdO1xuICAgICAgICAgIH0sIFtudWxsLCBudWxsXSksIGlkeCA9IF9hWzBdLCBmaWx0ZXJGdW5jdGlvbiA9IF9hWzFdO1xuICAgICAgICAgIHJldHVybiBpZHhcbiAgICAgICAgICAgICAgPyB0aGlzLndoZXJlKGlkeC5uYW1lKVxuICAgICAgICAgICAgICAgICAgLmVxdWFscyhpbmRleE9yQ3JpdFtpZHgua2V5UGF0aF0pXG4gICAgICAgICAgICAgICAgICAuZmlsdGVyKGZpbHRlckZ1bmN0aW9uKVxuICAgICAgICAgICAgICA6IGNvbXBvdW5kSW5kZXhcbiAgICAgICAgICAgICAgICAgID8gdGhpcy5maWx0ZXIoZmlsdGVyRnVuY3Rpb24pXG4gICAgICAgICAgICAgICAgICA6IHRoaXMud2hlcmUoa2V5UGF0aHMpLmVxdWFscygnJyk7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLmZpbHRlciA9IGZ1bmN0aW9uIChmaWx0ZXJGdW5jdGlvbikge1xuICAgICAgICAgIHJldHVybiB0aGlzLnRvQ29sbGVjdGlvbigpLmFuZChmaWx0ZXJGdW5jdGlvbik7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLmNvdW50ID0gZnVuY3Rpb24gKHRoZW5TaG9ydGN1dCkge1xuICAgICAgICAgIHJldHVybiB0aGlzLnRvQ29sbGVjdGlvbigpLmNvdW50KHRoZW5TaG9ydGN1dCk7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLm9mZnNldCA9IGZ1bmN0aW9uIChvZmZzZXQpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy50b0NvbGxlY3Rpb24oKS5vZmZzZXQob2Zmc2V0KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUubGltaXQgPSBmdW5jdGlvbiAobnVtUm93cykge1xuICAgICAgICAgIHJldHVybiB0aGlzLnRvQ29sbGVjdGlvbigpLmxpbWl0KG51bVJvd3MpO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5lYWNoID0gZnVuY3Rpb24gKGNhbGxiYWNrKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMudG9Db2xsZWN0aW9uKCkuZWFjaChjYWxsYmFjayk7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLnRvQXJyYXkgPSBmdW5jdGlvbiAodGhlblNob3J0Y3V0KSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMudG9Db2xsZWN0aW9uKCkudG9BcnJheSh0aGVuU2hvcnRjdXQpO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS50b0NvbGxlY3Rpb24gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIG5ldyB0aGlzLmRiLkNvbGxlY3Rpb24obmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcykpO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5vcmRlckJ5ID0gZnVuY3Rpb24gKGluZGV4KSB7XG4gICAgICAgICAgcmV0dXJuIG5ldyB0aGlzLmRiLkNvbGxlY3Rpb24obmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcywgaXNBcnJheShpbmRleCkgPyBcIltcIi5jb25jYXQoaW5kZXguam9pbignKycpLCBcIl1cIikgOiBpbmRleCkpO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5yZXZlcnNlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiB0aGlzLnRvQ29sbGVjdGlvbigpLnJldmVyc2UoKTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUubWFwVG9DbGFzcyA9IGZ1bmN0aW9uIChjb25zdHJ1Y3Rvcikge1xuICAgICAgICAgIHZhciBfYSA9IHRoaXMsIGRiID0gX2EuZGIsIHRhYmxlTmFtZSA9IF9hLm5hbWU7XG4gICAgICAgICAgdGhpcy5zY2hlbWEubWFwcGVkQ2xhc3MgPSBjb25zdHJ1Y3RvcjtcbiAgICAgICAgICBpZiAoY29uc3RydWN0b3IucHJvdG90eXBlIGluc3RhbmNlb2YgRW50aXR5KSB7XG4gICAgICAgICAgICAgIGNvbnN0cnVjdG9yID0gIChmdW5jdGlvbiAoX3N1cGVyKSB7XG4gICAgICAgICAgICAgICAgICBfX2V4dGVuZHMoY2xhc3NfMSwgX3N1cGVyKTtcbiAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uIGNsYXNzXzEoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIF9zdXBlciAhPT0gbnVsbCAmJiBfc3VwZXIuYXBwbHkodGhpcywgYXJndW1lbnRzKSB8fCB0aGlzO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNsYXNzXzEucHJvdG90eXBlLCBcImRiXCIsIHtcbiAgICAgICAgICAgICAgICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRiO1xuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlXG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIGNsYXNzXzEucHJvdG90eXBlLnRhYmxlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZU5hbWU7XG4gICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGNsYXNzXzE7XG4gICAgICAgICAgICAgIH0oY29uc3RydWN0b3IpKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIGluaGVyaXRlZFByb3BzID0gbmV3IFNldCgpO1xuICAgICAgICAgIGZvciAodmFyIHByb3RvID0gY29uc3RydWN0b3IucHJvdG90eXBlOyBwcm90bzsgcHJvdG8gPSBnZXRQcm90byhwcm90bykpIHtcbiAgICAgICAgICAgICAgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocHJvdG8pLmZvckVhY2goZnVuY3Rpb24gKHByb3BOYW1lKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gaW5oZXJpdGVkUHJvcHMuYWRkKHByb3BOYW1lKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciByZWFkSG9vayA9IGZ1bmN0aW9uIChvYmopIHtcbiAgICAgICAgICAgICAgaWYgKCFvYmopXG4gICAgICAgICAgICAgICAgICByZXR1cm4gb2JqO1xuICAgICAgICAgICAgICB2YXIgcmVzID0gT2JqZWN0LmNyZWF0ZShjb25zdHJ1Y3Rvci5wcm90b3R5cGUpO1xuICAgICAgICAgICAgICBmb3IgKHZhciBtIGluIG9iailcbiAgICAgICAgICAgICAgICAgIGlmICghaW5oZXJpdGVkUHJvcHMuaGFzKG0pKVxuICAgICAgICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlc1ttXSA9IG9ialttXTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgY2F0Y2ggKF8pIHsgfVxuICAgICAgICAgICAgICByZXR1cm4gcmVzO1xuICAgICAgICAgIH07XG4gICAgICAgICAgaWYgKHRoaXMuc2NoZW1hLnJlYWRIb29rKSB7XG4gICAgICAgICAgICAgIHRoaXMuaG9vay5yZWFkaW5nLnVuc3Vic2NyaWJlKHRoaXMuc2NoZW1hLnJlYWRIb29rKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5zY2hlbWEucmVhZEhvb2sgPSByZWFkSG9vaztcbiAgICAgICAgICB0aGlzLmhvb2soJ3JlYWRpbmcnLCByZWFkSG9vayk7XG4gICAgICAgICAgcmV0dXJuIGNvbnN0cnVjdG9yO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5kZWZpbmVDbGFzcyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBmdW5jdGlvbiBDbGFzcyhjb250ZW50KSB7XG4gICAgICAgICAgICAgIGV4dGVuZCh0aGlzLCBjb250ZW50KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHRoaXMubWFwVG9DbGFzcyhDbGFzcyk7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLmFkZCA9IGZ1bmN0aW9uIChvYmosIGtleSkge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgdmFyIF9hID0gdGhpcy5zY2hlbWEucHJpbUtleSwgYXV0byA9IF9hLmF1dG8sIGtleVBhdGggPSBfYS5rZXlQYXRoO1xuICAgICAgICAgIHZhciBvYmpUb0FkZCA9IG9iajtcbiAgICAgICAgICBpZiAoa2V5UGF0aCAmJiBhdXRvKSB7XG4gICAgICAgICAgICAgIG9ialRvQWRkID0gd29ya2Fyb3VuZEZvclVuZGVmaW5lZFByaW1LZXkoa2V5UGF0aCkob2JqKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3RyYW5zKCdyZWFkd3JpdGUnLCBmdW5jdGlvbiAodHJhbnMpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIF90aGlzLmNvcmUubXV0YXRlKHtcbiAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdhZGQnLFxuICAgICAgICAgICAgICAgICAga2V5czoga2V5ICE9IG51bGwgPyBba2V5XSA6IG51bGwsXG4gICAgICAgICAgICAgICAgICB2YWx1ZXM6IFtvYmpUb0FkZF0sXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlcy5udW1GYWlsdXJlcyA/IERleGllUHJvbWlzZS5yZWplY3QocmVzLmZhaWx1cmVzWzBdKSA6IHJlcy5sYXN0UmVzdWx0O1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChsYXN0UmVzdWx0KSB7XG4gICAgICAgICAgICAgIGlmIChrZXlQYXRoKSB7XG4gICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgIHNldEJ5S2V5UGF0aChvYmosIGtleVBhdGgsIGxhc3RSZXN1bHQpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgY2F0Y2ggKF8pIHsgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHJldHVybiBsYXN0UmVzdWx0O1xuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS51cHNlcnQgPSBmdW5jdGlvbiAoa2V5LCBtb2RpZmljYXRpb25zKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICB2YXIga2V5UGF0aCA9IHRoaXMuc2NoZW1hLnByaW1LZXkua2V5UGF0aDtcbiAgICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWR3cml0ZScsIGZ1bmN0aW9uICh0cmFucykge1xuICAgICAgICAgICAgICByZXR1cm4gX3RoaXMuY29yZS5nZXQoeyB0cmFuczogdHJhbnMsIGtleToga2V5IH0pLnRoZW4oZnVuY3Rpb24gKGV4aXN0aW5nKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgb2JqID0gZXhpc3RpbmcgIT09IG51bGwgJiYgZXhpc3RpbmcgIT09IHZvaWQgMCA/IGV4aXN0aW5nIDoge307XG4gICAgICAgICAgICAgICAgICBhcHBseVVwZGF0ZVNwZWMob2JqLCBtb2RpZmljYXRpb25zKTtcbiAgICAgICAgICAgICAgICAgIGlmIChrZXlQYXRoKVxuICAgICAgICAgICAgICAgICAgICAgIHNldEJ5S2V5UGF0aChvYmosIGtleVBhdGgsIGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gX3RoaXMuY29yZVxuICAgICAgICAgICAgICAgICAgICAgIC5tdXRhdGUoe1xuICAgICAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAncHV0JyxcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IFtvYmpdLFxuICAgICAgICAgICAgICAgICAgICAgIGtleXM6IFtrZXldLFxuICAgICAgICAgICAgICAgICAgICAgIHVwc2VydDogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICB1cGRhdGVzOiB7IGtleXM6IFtrZXldLCBjaGFuZ2VTcGVjczogW21vZGlmaWNhdGlvbnNdIH0sXG4gICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzLm51bUZhaWx1cmVzID8gRGV4aWVQcm9taXNlLnJlamVjdChyZXMuZmFpbHVyZXNbMF0pIDogISFleGlzdGluZztcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUudXBkYXRlID0gZnVuY3Rpb24gKGtleU9yT2JqZWN0LCBtb2RpZmljYXRpb25zKSB7XG4gICAgICAgICAgaWYgKHR5cGVvZiBrZXlPck9iamVjdCA9PT0gJ29iamVjdCcgJiYgIWlzQXJyYXkoa2V5T3JPYmplY3QpKSB7XG4gICAgICAgICAgICAgIHZhciBrZXkgPSBnZXRCeUtleVBhdGgoa2V5T3JPYmplY3QsIHRoaXMuc2NoZW1hLnByaW1LZXkua2V5UGF0aCk7XG4gICAgICAgICAgICAgIGlmIChrZXkgPT09IHVuZGVmaW5lZClcbiAgICAgICAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24obmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KCdHaXZlbiBvYmplY3QgZG9lcyBub3QgY29udGFpbiBpdHMgcHJpbWFyeSBrZXknKSk7XG4gICAgICAgICAgICAgIHJldHVybiB0aGlzLndoZXJlKCc6aWQnKS5lcXVhbHMoa2V5KS5tb2RpZnkobW9kaWZpY2F0aW9ucyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICByZXR1cm4gdGhpcy53aGVyZSgnOmlkJykuZXF1YWxzKGtleU9yT2JqZWN0KS5tb2RpZnkobW9kaWZpY2F0aW9ucyk7XG4gICAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5wdXQgPSBmdW5jdGlvbiAob2JqLCBrZXkpIHtcbiAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgIHZhciBfYSA9IHRoaXMuc2NoZW1hLnByaW1LZXksIGF1dG8gPSBfYS5hdXRvLCBrZXlQYXRoID0gX2Eua2V5UGF0aDtcbiAgICAgICAgICB2YXIgb2JqVG9BZGQgPSBvYmo7XG4gICAgICAgICAgaWYgKGtleVBhdGggJiYgYXV0bykge1xuICAgICAgICAgICAgICBvYmpUb0FkZCA9IHdvcmthcm91bmRGb3JVbmRlZmluZWRQcmltS2V5KGtleVBhdGgpKG9iaik7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHJldHVybiBfdGhpcy5jb3JlLm11dGF0ZSh7XG4gICAgICAgICAgICAgICAgICB0cmFuczogdHJhbnMsXG4gICAgICAgICAgICAgICAgICB0eXBlOiAncHV0JyxcbiAgICAgICAgICAgICAgICAgIHZhbHVlczogW29ialRvQWRkXSxcbiAgICAgICAgICAgICAgICAgIGtleXM6IGtleSAhPSBudWxsID8gW2tleV0gOiBudWxsLFxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KVxuICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgIHJldHVybiByZXMubnVtRmFpbHVyZXMgPyBEZXhpZVByb21pc2UucmVqZWN0KHJlcy5mYWlsdXJlc1swXSkgOiByZXMubGFzdFJlc3VsdDtcbiAgICAgICAgICB9KVxuICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAobGFzdFJlc3VsdCkge1xuICAgICAgICAgICAgICBpZiAoa2V5UGF0aCkge1xuICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoLCBsYXN0UmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGNhdGNoIChfKSB7IH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gbGFzdFJlc3VsdDtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUuZGVsZXRlID0gZnVuY3Rpb24gKGtleSkge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3RyYW5zKCdyZWFkd3JpdGUnLCBmdW5jdGlvbiAodHJhbnMpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIF90aGlzLmNvcmVcbiAgICAgICAgICAgICAgICAgIC5tdXRhdGUoeyB0cmFuczogdHJhbnMsIHR5cGU6ICdkZWxldGUnLCBrZXlzOiBba2V5XSB9KVxuICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKHJlcykgeyByZXR1cm4gYnVpbHRJbkRlbGV0aW9uVHJpZ2dlcihfdGhpcywgW2tleV0sIHJlcyk7IH0pXG4gICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcmVzLm51bUZhaWx1cmVzID8gRGV4aWVQcm9taXNlLnJlamVjdChyZXMuZmFpbHVyZXNbMF0pIDogdW5kZWZpbmVkO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUuY2xlYXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWR3cml0ZScsIGZ1bmN0aW9uICh0cmFucykge1xuICAgICAgICAgICAgICByZXR1cm4gX3RoaXMuY29yZVxuICAgICAgICAgICAgICAgICAgLm11dGF0ZSh7IHRyYW5zOiB0cmFucywgdHlwZTogJ2RlbGV0ZVJhbmdlJywgcmFuZ2U6IEFueVJhbmdlIH0pXG4gICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7IHJldHVybiBidWlsdEluRGVsZXRpb25UcmlnZ2VyKF90aGlzLCBudWxsLCByZXMpOyB9KTtcbiAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlcy5udW1GYWlsdXJlcyA/IERleGllUHJvbWlzZS5yZWplY3QocmVzLmZhaWx1cmVzWzBdKSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUuYnVsa0dldCA9IGZ1bmN0aW9uIChrZXlzKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWRvbmx5JywgZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHJldHVybiBfdGhpcy5jb3JlXG4gICAgICAgICAgICAgICAgICAuZ2V0TWFueSh7XG4gICAgICAgICAgICAgICAgICBrZXlzOiBrZXlzLFxuICAgICAgICAgICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKHJlc3VsdCkgeyByZXR1cm4gcmVzdWx0Lm1hcChmdW5jdGlvbiAocmVzKSB7IHJldHVybiBfdGhpcy5ob29rLnJlYWRpbmcuZmlyZShyZXMpOyB9KTsgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9O1xuICAgICAgVGFibGUucHJvdG90eXBlLmJ1bGtBZGQgPSBmdW5jdGlvbiAob2JqZWN0cywga2V5c09yT3B0aW9ucywgb3B0aW9ucykge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgdmFyIGtleXMgPSBBcnJheS5pc0FycmF5KGtleXNPck9wdGlvbnMpID8ga2V5c09yT3B0aW9ucyA6IHVuZGVmaW5lZDtcbiAgICAgICAgICBvcHRpb25zID1cbiAgICAgICAgICAgICAgb3B0aW9ucyB8fCAoa2V5cyA/IHVuZGVmaW5lZCA6IGtleXNPck9wdGlvbnMpO1xuICAgICAgICAgIHZhciB3YW50UmVzdWx0cyA9IG9wdGlvbnMgPyBvcHRpb25zLmFsbEtleXMgOiB1bmRlZmluZWQ7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3RyYW5zKCdyZWFkd3JpdGUnLCBmdW5jdGlvbiAodHJhbnMpIHtcbiAgICAgICAgICAgICAgdmFyIF9hID0gX3RoaXMuc2NoZW1hLnByaW1LZXksIGF1dG8gPSBfYS5hdXRvLCBrZXlQYXRoID0gX2Eua2V5UGF0aDtcbiAgICAgICAgICAgICAgaWYgKGtleVBhdGggJiYga2V5cylcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudCgnYnVsa0FkZCgpOiBrZXlzIGFyZ3VtZW50IGludmFsaWQgb24gdGFibGVzIHdpdGggaW5ib3VuZCBrZXlzJyk7XG4gICAgICAgICAgICAgIGlmIChrZXlzICYmIGtleXMubGVuZ3RoICE9PSBvYmplY3RzLmxlbmd0aClcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudCgnQXJndW1lbnRzIG9iamVjdHMgYW5kIGtleXMgbXVzdCBoYXZlIHRoZSBzYW1lIGxlbmd0aCcpO1xuICAgICAgICAgICAgICB2YXIgbnVtT2JqZWN0cyA9IG9iamVjdHMubGVuZ3RoO1xuICAgICAgICAgICAgICB2YXIgb2JqZWN0c1RvQWRkID0ga2V5UGF0aCAmJiBhdXRvXG4gICAgICAgICAgICAgICAgICA/IG9iamVjdHMubWFwKHdvcmthcm91bmRGb3JVbmRlZmluZWRQcmltS2V5KGtleVBhdGgpKVxuICAgICAgICAgICAgICAgICAgOiBvYmplY3RzO1xuICAgICAgICAgICAgICByZXR1cm4gX3RoaXMuY29yZVxuICAgICAgICAgICAgICAgICAgLm11dGF0ZSh7XG4gICAgICAgICAgICAgICAgICB0cmFuczogdHJhbnMsXG4gICAgICAgICAgICAgICAgICB0eXBlOiAnYWRkJyxcbiAgICAgICAgICAgICAgICAgIGtleXM6IGtleXMsXG4gICAgICAgICAgICAgICAgICB2YWx1ZXM6IG9iamVjdHNUb0FkZCxcbiAgICAgICAgICAgICAgICAgIHdhbnRSZXN1bHRzOiB3YW50UmVzdWx0cyxcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgdmFyIG51bUZhaWx1cmVzID0gX2EubnVtRmFpbHVyZXMsIHJlc3VsdHMgPSBfYS5yZXN1bHRzLCBsYXN0UmVzdWx0ID0gX2EubGFzdFJlc3VsdCwgZmFpbHVyZXMgPSBfYS5mYWlsdXJlcztcbiAgICAgICAgICAgICAgICAgIHZhciByZXN1bHQgPSB3YW50UmVzdWx0cyA/IHJlc3VsdHMgOiBsYXN0UmVzdWx0O1xuICAgICAgICAgICAgICAgICAgaWYgKG51bUZhaWx1cmVzID09PSAwKVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgQnVsa0Vycm9yKFwiXCIuY29uY2F0KF90aGlzLm5hbWUsIFwiLmJ1bGtBZGQoKTogXCIpLmNvbmNhdChudW1GYWlsdXJlcywgXCIgb2YgXCIpLmNvbmNhdChudW1PYmplY3RzLCBcIiBvcGVyYXRpb25zIGZhaWxlZFwiKSwgZmFpbHVyZXMpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUuYnVsa1B1dCA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXlzT3JPcHRpb25zLCBvcHRpb25zKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICB2YXIga2V5cyA9IEFycmF5LmlzQXJyYXkoa2V5c09yT3B0aW9ucykgPyBrZXlzT3JPcHRpb25zIDogdW5kZWZpbmVkO1xuICAgICAgICAgIG9wdGlvbnMgPVxuICAgICAgICAgICAgICBvcHRpb25zIHx8IChrZXlzID8gdW5kZWZpbmVkIDoga2V5c09yT3B0aW9ucyk7XG4gICAgICAgICAgdmFyIHdhbnRSZXN1bHRzID0gb3B0aW9ucyA/IG9wdGlvbnMuYWxsS2V5cyA6IHVuZGVmaW5lZDtcbiAgICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWR3cml0ZScsIGZ1bmN0aW9uICh0cmFucykge1xuICAgICAgICAgICAgICB2YXIgX2EgPSBfdGhpcy5zY2hlbWEucHJpbUtleSwgYXV0byA9IF9hLmF1dG8sIGtleVBhdGggPSBfYS5rZXlQYXRoO1xuICAgICAgICAgICAgICBpZiAoa2V5UGF0aCAmJiBrZXlzKVxuICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KCdidWxrUHV0KCk6IGtleXMgYXJndW1lbnQgaW52YWxpZCBvbiB0YWJsZXMgd2l0aCBpbmJvdW5kIGtleXMnKTtcbiAgICAgICAgICAgICAgaWYgKGtleXMgJiYga2V5cy5sZW5ndGggIT09IG9iamVjdHMubGVuZ3RoKVxuICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KCdBcmd1bWVudHMgb2JqZWN0cyBhbmQga2V5cyBtdXN0IGhhdmUgdGhlIHNhbWUgbGVuZ3RoJyk7XG4gICAgICAgICAgICAgIHZhciBudW1PYmplY3RzID0gb2JqZWN0cy5sZW5ndGg7XG4gICAgICAgICAgICAgIHZhciBvYmplY3RzVG9QdXQgPSBrZXlQYXRoICYmIGF1dG9cbiAgICAgICAgICAgICAgICAgID8gb2JqZWN0cy5tYXAod29ya2Fyb3VuZEZvclVuZGVmaW5lZFByaW1LZXkoa2V5UGF0aCkpXG4gICAgICAgICAgICAgICAgICA6IG9iamVjdHM7XG4gICAgICAgICAgICAgIHJldHVybiBfdGhpcy5jb3JlXG4gICAgICAgICAgICAgICAgICAubXV0YXRlKHtcbiAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdwdXQnLFxuICAgICAgICAgICAgICAgICAga2V5czoga2V5cyxcbiAgICAgICAgICAgICAgICAgIHZhbHVlczogb2JqZWN0c1RvUHV0LFxuICAgICAgICAgICAgICAgICAgd2FudFJlc3VsdHM6IHdhbnRSZXN1bHRzLFxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgbnVtRmFpbHVyZXMgPSBfYS5udW1GYWlsdXJlcywgcmVzdWx0cyA9IF9hLnJlc3VsdHMsIGxhc3RSZXN1bHQgPSBfYS5sYXN0UmVzdWx0LCBmYWlsdXJlcyA9IF9hLmZhaWx1cmVzO1xuICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IHdhbnRSZXN1bHRzID8gcmVzdWx0cyA6IGxhc3RSZXN1bHQ7XG4gICAgICAgICAgICAgICAgICBpZiAobnVtRmFpbHVyZXMgPT09IDApXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBCdWxrRXJyb3IoXCJcIi5jb25jYXQoX3RoaXMubmFtZSwgXCIuYnVsa1B1dCgpOiBcIikuY29uY2F0KG51bUZhaWx1cmVzLCBcIiBvZiBcIikuY29uY2F0KG51bU9iamVjdHMsIFwiIG9wZXJhdGlvbnMgZmFpbGVkXCIpLCBmYWlsdXJlcyk7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIFRhYmxlLnByb3RvdHlwZS5idWxrVXBkYXRlID0gZnVuY3Rpb24gKGtleXNBbmRDaGFuZ2VzKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICB2YXIga2V5cyA9IGtleXNBbmRDaGFuZ2VzLm1hcChmdW5jdGlvbiAoZW50cnkpIHsgcmV0dXJuIGVudHJ5LmtleTsgfSk7XG4gICAgICAgICAgdmFyIGNoYW5nZVNwZWNzID0ga2V5c0FuZENoYW5nZXMubWFwKGZ1bmN0aW9uIChlbnRyeSkgeyByZXR1cm4gZW50cnkuY2hhbmdlczsgfSk7XG4gICAgICAgICAgdmFyIG9mZnNldE1hcCA9IFtdO1xuICAgICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHZhciBjb3JlVGFibGUgPSBfdGhpcy5jb3JlO1xuICAgICAgICAgICAgICByZXR1cm4gY29yZVRhYmxlLmdldE1hbnkoeyB0cmFuczogdHJhbnMsIGtleXM6IGtleXMsIGNhY2hlOiAnY2xvbmUnIH0pLnRoZW4oZnVuY3Rpb24gKG9ianMpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBfYSA9IGNvcmVUYWJsZS5zY2hlbWEucHJpbWFyeUtleSwgb3V0Ym91bmQgPSBfYS5vdXRib3VuZCwgZXh0cmFjdEtleSA9IF9hLmV4dHJhY3RLZXk7XG4gICAgICAgICAgICAgICAgICB2YXIgcmVzdWx0S2V5cyA9IFtdO1xuICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdE9ianMgPSBbXTtcbiAgICAgICAgICAgICAgICAgIGtleXNBbmRDaGFuZ2VzLmZvckVhY2goZnVuY3Rpb24gKF9hLCBpZHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIga2V5ID0gX2Eua2V5LCBjaGFuZ2VzID0gX2EuY2hhbmdlcztcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgb2JqID0gb2Jqc1tpZHhdO1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChvYmopIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgX2kgPSAwLCBfYiA9IE9iamVjdC5rZXlzKGNoYW5nZXMpOyBfaSA8IF9iLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGtleVBhdGggPSBfYltfaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoLCBjaGFuZ2VzW2tleVBhdGhdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIW91dGJvdW5kICYmIGNtcChleHRyYWN0S2V5KG9iaiksIGtleSkgIT09IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkNvbnN0cmFpbnQoXCJDYW5ub3QgdXBkYXRlIHByaW1hcnkga2V5IGluIGJ1bGtVcGRhdGUoKVwiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBvZmZzZXRNYXAucHVzaChpZHgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXN1bHRLZXlzLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0T2Jqcy5wdXNoKG9iaik7XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB2YXIgbnVtRW50cmllcyA9IHJlc3VsdEtleXMubGVuZ3RoO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvcmVUYWJsZVxuICAgICAgICAgICAgICAgICAgICAgIC5tdXRhdGUoe1xuICAgICAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAncHV0JyxcbiAgICAgICAgICAgICAgICAgICAgICBrZXlzOiByZXN1bHRLZXlzLFxuICAgICAgICAgICAgICAgICAgICAgIHZhbHVlczogcmVzdWx0T2JqcyxcbiAgICAgICAgICAgICAgICAgICAgICB1cGRhdGVzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGtleXM6IGtleXMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNoYW5nZVNwZWNzOiBjaGFuZ2VTcGVjcyxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoX2EpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgbnVtRmFpbHVyZXMgPSBfYS5udW1GYWlsdXJlcywgZmFpbHVyZXMgPSBfYS5mYWlsdXJlcztcbiAgICAgICAgICAgICAgICAgICAgICBpZiAobnVtRmFpbHVyZXMgPT09IDApXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBudW1FbnRyaWVzO1xuICAgICAgICAgICAgICAgICAgICAgIGZvciAodmFyIF9pID0gMCwgX2IgPSBPYmplY3Qua2V5cyhmYWlsdXJlcyk7IF9pIDwgX2IubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBvZmZzZXQgPSBfYltfaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBtYXBwZWRPZmZzZXQgPSBvZmZzZXRNYXBbTnVtYmVyKG9mZnNldCldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAobWFwcGVkT2Zmc2V0ICE9IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBmYWlsdXJlID0gZmFpbHVyZXNbb2Zmc2V0XTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbGV0ZSBmYWlsdXJlc1tvZmZzZXRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZmFpbHVyZXNbbWFwcGVkT2Zmc2V0XSA9IGZhaWx1cmU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEJ1bGtFcnJvcihcIlwiLmNvbmNhdChfdGhpcy5uYW1lLCBcIi5idWxrVXBkYXRlKCk6IFwiKS5jb25jYXQobnVtRmFpbHVyZXMsIFwiIG9mIFwiKS5jb25jYXQobnVtRW50cmllcywgXCIgb3BlcmF0aW9ucyBmYWlsZWRcIiksIGZhaWx1cmVzKTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUYWJsZS5wcm90b3R5cGUuYnVsa0RlbGV0ZSA9IGZ1bmN0aW9uIChrZXlzKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICB2YXIgbnVtS2V5cyA9IGtleXMubGVuZ3RoO1xuICAgICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHJldHVybiBfdGhpcy5jb3JlXG4gICAgICAgICAgICAgICAgICAubXV0YXRlKHsgdHJhbnM6IHRyYW5zLCB0eXBlOiAnZGVsZXRlJywga2V5czoga2V5cyB9KVxuICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKHJlcykgeyByZXR1cm4gYnVpbHRJbkRlbGV0aW9uVHJpZ2dlcihfdGhpcywga2V5cywgcmVzKTsgfSk7XG4gICAgICAgICAgfSkudGhlbihmdW5jdGlvbiAoX2EpIHtcbiAgICAgICAgICAgICAgdmFyIG51bUZhaWx1cmVzID0gX2EubnVtRmFpbHVyZXMsIGxhc3RSZXN1bHQgPSBfYS5sYXN0UmVzdWx0LCBmYWlsdXJlcyA9IF9hLmZhaWx1cmVzO1xuICAgICAgICAgICAgICBpZiAobnVtRmFpbHVyZXMgPT09IDApXG4gICAgICAgICAgICAgICAgICByZXR1cm4gbGFzdFJlc3VsdDtcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IEJ1bGtFcnJvcihcIlwiLmNvbmNhdChfdGhpcy5uYW1lLCBcIi5idWxrRGVsZXRlKCk6IFwiKS5jb25jYXQobnVtRmFpbHVyZXMsIFwiIG9mIFwiKS5jb25jYXQobnVtS2V5cywgXCIgb3BlcmF0aW9ucyBmYWlsZWRcIiksIGZhaWx1cmVzKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICByZXR1cm4gVGFibGU7XG4gIH0oKSk7XG5cbiAgZnVuY3Rpb24gRXZlbnRzKGN0eCkge1xuICAgICAgdmFyIGV2cyA9IHt9O1xuICAgICAgdmFyIHJ2ID0gZnVuY3Rpb24gKGV2ZW50TmFtZSwgc3Vic2NyaWJlcikge1xuICAgICAgICAgIGlmIChzdWJzY3JpYmVyKSB7XG4gICAgICAgICAgICAgIHZhciBpID0gYXJndW1lbnRzLmxlbmd0aCwgYXJncyA9IG5ldyBBcnJheShpIC0gMSk7XG4gICAgICAgICAgICAgIHdoaWxlICgtLWkpXG4gICAgICAgICAgICAgICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgICAgZXZzW2V2ZW50TmFtZV0uc3Vic2NyaWJlLmFwcGx5KG51bGwsIGFyZ3MpO1xuICAgICAgICAgICAgICByZXR1cm4gY3R4O1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIGlmICh0eXBlb2YgZXZlbnROYW1lID09PSAnc3RyaW5nJykge1xuICAgICAgICAgICAgICByZXR1cm4gZXZzW2V2ZW50TmFtZV07XG4gICAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHJ2LmFkZEV2ZW50VHlwZSA9IGFkZDtcbiAgICAgIGZvciAodmFyIGkgPSAxLCBsID0gYXJndW1lbnRzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xuICAgICAgICAgIGFkZChhcmd1bWVudHNbaV0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJ2O1xuICAgICAgZnVuY3Rpb24gYWRkKGV2ZW50TmFtZSwgY2hhaW5GdW5jdGlvbiwgZGVmYXVsdEZ1bmN0aW9uKSB7XG4gICAgICAgICAgaWYgKHR5cGVvZiBldmVudE5hbWUgPT09ICdvYmplY3QnKVxuICAgICAgICAgICAgICByZXR1cm4gYWRkQ29uZmlndXJlZEV2ZW50cyhldmVudE5hbWUpO1xuICAgICAgICAgIGlmICghY2hhaW5GdW5jdGlvbilcbiAgICAgICAgICAgICAgY2hhaW5GdW5jdGlvbiA9IHJldmVyc2VTdG9wcGFibGVFdmVudENoYWluO1xuICAgICAgICAgIGlmICghZGVmYXVsdEZ1bmN0aW9uKVxuICAgICAgICAgICAgICBkZWZhdWx0RnVuY3Rpb24gPSBub3A7XG4gICAgICAgICAgdmFyIGNvbnRleHQgPSB7XG4gICAgICAgICAgICAgIHN1YnNjcmliZXJzOiBbXSxcbiAgICAgICAgICAgICAgZmlyZTogZGVmYXVsdEZ1bmN0aW9uLFxuICAgICAgICAgICAgICBzdWJzY3JpYmU6IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgICAgICAgICAgaWYgKGNvbnRleHQuc3Vic2NyaWJlcnMuaW5kZXhPZihjYikgPT09IC0xKSB7XG4gICAgICAgICAgICAgICAgICAgICAgY29udGV4dC5zdWJzY3JpYmVycy5wdXNoKGNiKTtcbiAgICAgICAgICAgICAgICAgICAgICBjb250ZXh0LmZpcmUgPSBjaGFpbkZ1bmN0aW9uKGNvbnRleHQuZmlyZSwgY2IpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICB1bnN1YnNjcmliZTogZnVuY3Rpb24gKGNiKSB7XG4gICAgICAgICAgICAgICAgICBjb250ZXh0LnN1YnNjcmliZXJzID0gY29udGV4dC5zdWJzY3JpYmVycy5maWx0ZXIoZnVuY3Rpb24gKGZuKSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZuICE9PSBjYjtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgY29udGV4dC5maXJlID0gY29udGV4dC5zdWJzY3JpYmVycy5yZWR1Y2UoY2hhaW5GdW5jdGlvbiwgZGVmYXVsdEZ1bmN0aW9uKTtcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICB9O1xuICAgICAgICAgIGV2c1tldmVudE5hbWVdID0gcnZbZXZlbnROYW1lXSA9IGNvbnRleHQ7XG4gICAgICAgICAgcmV0dXJuIGNvbnRleHQ7XG4gICAgICB9XG4gICAgICBmdW5jdGlvbiBhZGRDb25maWd1cmVkRXZlbnRzKGNmZykge1xuICAgICAgICAgIGtleXMoY2ZnKS5mb3JFYWNoKGZ1bmN0aW9uIChldmVudE5hbWUpIHtcbiAgICAgICAgICAgICAgdmFyIGFyZ3MgPSBjZmdbZXZlbnROYW1lXTtcbiAgICAgICAgICAgICAgaWYgKGlzQXJyYXkoYXJncykpIHtcbiAgICAgICAgICAgICAgICAgIGFkZChldmVudE5hbWUsIGNmZ1tldmVudE5hbWVdWzBdLCBjZmdbZXZlbnROYW1lXVsxXSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSBpZiAoYXJncyA9PT0gJ2FzYXAnKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgY29udGV4dCA9IGFkZChldmVudE5hbWUsIG1pcnJvciwgZnVuY3Rpb24gZmlyZSgpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgaSA9IGFyZ3VtZW50cy5sZW5ndGgsIGFyZ3MgPSBuZXcgQXJyYXkoaSk7XG4gICAgICAgICAgICAgICAgICAgICAgd2hpbGUgKGktLSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgYXJnc1tpXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICBjb250ZXh0LnN1YnNjcmliZXJzLmZvckVhY2goZnVuY3Rpb24gKGZuKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGFzYXAkMShmdW5jdGlvbiBmaXJlRXZlbnQoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmbi5hcHBseShudWxsLCBhcmdzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5JbnZhbGlkQXJndW1lbnQoJ0ludmFsaWQgZXZlbnQgY29uZmlnJyk7XG4gICAgICAgICAgfSk7XG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBtYWtlQ2xhc3NDb25zdHJ1Y3Rvcihwcm90b3R5cGUsIGNvbnN0cnVjdG9yKSB7XG4gICAgICBkZXJpdmUoY29uc3RydWN0b3IpLmZyb20oeyBwcm90b3R5cGU6IHByb3RvdHlwZSB9KTtcbiAgICAgIHJldHVybiBjb25zdHJ1Y3RvcjtcbiAgfVxuXG4gIGZ1bmN0aW9uIGNyZWF0ZVRhYmxlQ29uc3RydWN0b3IoZGIpIHtcbiAgICAgIHJldHVybiBtYWtlQ2xhc3NDb25zdHJ1Y3RvcihUYWJsZS5wcm90b3R5cGUsIGZ1bmN0aW9uIFRhYmxlKG5hbWUsIHRhYmxlU2NoZW1hLCB0cmFucykge1xuICAgICAgICAgIHRoaXMuZGIgPSBkYjtcbiAgICAgICAgICB0aGlzLl90eCA9IHRyYW5zO1xuICAgICAgICAgIHRoaXMubmFtZSA9IG5hbWU7XG4gICAgICAgICAgdGhpcy5zY2hlbWEgPSB0YWJsZVNjaGVtYTtcbiAgICAgICAgICB0aGlzLmhvb2sgPSBkYi5fYWxsVGFibGVzW25hbWVdXG4gICAgICAgICAgICAgID8gZGIuX2FsbFRhYmxlc1tuYW1lXS5ob29rXG4gICAgICAgICAgICAgIDogRXZlbnRzKG51bGwsIHtcbiAgICAgICAgICAgICAgICAgIGNyZWF0aW5nOiBbaG9va0NyZWF0aW5nQ2hhaW4sIG5vcF0sXG4gICAgICAgICAgICAgICAgICByZWFkaW5nOiBbcHVyZUZ1bmN0aW9uQ2hhaW4sIG1pcnJvcl0sXG4gICAgICAgICAgICAgICAgICB1cGRhdGluZzogW2hvb2tVcGRhdGluZ0NoYWluLCBub3BdLFxuICAgICAgICAgICAgICAgICAgZGVsZXRpbmc6IFtob29rRGVsZXRpbmdDaGFpbiwgbm9wXSxcbiAgICAgICAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGlzUGxhaW5LZXlSYW5nZShjdHgsIGlnbm9yZUxpbWl0RmlsdGVyKSB7XG4gICAgICByZXR1cm4gKCEoY3R4LmZpbHRlciB8fCBjdHguYWxnb3JpdGhtIHx8IGN0eC5vcikgJiZcbiAgICAgICAgICAoaWdub3JlTGltaXRGaWx0ZXIgPyBjdHguanVzdExpbWl0IDogIWN0eC5yZXBsYXlGaWx0ZXIpKTtcbiAgfVxuICBmdW5jdGlvbiBhZGRGaWx0ZXIoY3R4LCBmbikge1xuICAgICAgY3R4LmZpbHRlciA9IGNvbWJpbmUoY3R4LmZpbHRlciwgZm4pO1xuICB9XG4gIGZ1bmN0aW9uIGFkZFJlcGxheUZpbHRlcihjdHgsIGZhY3RvcnksIGlzTGltaXRGaWx0ZXIpIHtcbiAgICAgIHZhciBjdXJyID0gY3R4LnJlcGxheUZpbHRlcjtcbiAgICAgIGN0eC5yZXBsYXlGaWx0ZXIgPSBjdXJyID8gZnVuY3Rpb24gKCkgeyByZXR1cm4gY29tYmluZShjdXJyKCksIGZhY3RvcnkoKSk7IH0gOiBmYWN0b3J5O1xuICAgICAgY3R4Lmp1c3RMaW1pdCA9IGlzTGltaXRGaWx0ZXIgJiYgIWN1cnI7XG4gIH1cbiAgZnVuY3Rpb24gYWRkTWF0Y2hGaWx0ZXIoY3R4LCBmbikge1xuICAgICAgY3R4LmlzTWF0Y2ggPSBjb21iaW5lKGN0eC5pc01hdGNoLCBmbik7XG4gIH1cbiAgZnVuY3Rpb24gZ2V0SW5kZXhPclN0b3JlKGN0eCwgY29yZVNjaGVtYSkge1xuICAgICAgaWYgKGN0eC5pc1ByaW1LZXkpXG4gICAgICAgICAgcmV0dXJuIGNvcmVTY2hlbWEucHJpbWFyeUtleTtcbiAgICAgIHZhciBpbmRleCA9IGNvcmVTY2hlbWEuZ2V0SW5kZXhCeUtleVBhdGgoY3R4LmluZGV4KTtcbiAgICAgIGlmICghaW5kZXgpXG4gICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuU2NoZW1hKCdLZXlQYXRoICcgK1xuICAgICAgICAgICAgICBjdHguaW5kZXggK1xuICAgICAgICAgICAgICAnIG9uIG9iamVjdCBzdG9yZSAnICtcbiAgICAgICAgICAgICAgY29yZVNjaGVtYS5uYW1lICtcbiAgICAgICAgICAgICAgJyBpcyBub3QgaW5kZXhlZCcpO1xuICAgICAgcmV0dXJuIGluZGV4O1xuICB9XG4gIGZ1bmN0aW9uIG9wZW5DdXJzb3IoY3R4LCBjb3JlVGFibGUsIHRyYW5zKSB7XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleE9yU3RvcmUoY3R4LCBjb3JlVGFibGUuc2NoZW1hKTtcbiAgICAgIHJldHVybiBjb3JlVGFibGUub3BlbkN1cnNvcih7XG4gICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgIHZhbHVlczogIWN0eC5rZXlzT25seSxcbiAgICAgICAgICByZXZlcnNlOiBjdHguZGlyID09PSAncHJldicsXG4gICAgICAgICAgdW5pcXVlOiAhIWN0eC51bmlxdWUsXG4gICAgICAgICAgcXVlcnk6IHtcbiAgICAgICAgICAgICAgaW5kZXg6IGluZGV4LFxuICAgICAgICAgICAgICByYW5nZTogY3R4LnJhbmdlLFxuICAgICAgICAgIH0sXG4gICAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBpdGVyKGN0eCwgZm4sIGNvcmVUcmFucywgY29yZVRhYmxlKSB7XG4gICAgICB2YXIgZmlsdGVyID0gY3R4LnJlcGxheUZpbHRlclxuICAgICAgICAgID8gY29tYmluZShjdHguZmlsdGVyLCBjdHgucmVwbGF5RmlsdGVyKCkpXG4gICAgICAgICAgOiBjdHguZmlsdGVyO1xuICAgICAgaWYgKCFjdHgub3IpIHtcbiAgICAgICAgICByZXR1cm4gaXRlcmF0ZShvcGVuQ3Vyc29yKGN0eCwgY29yZVRhYmxlLCBjb3JlVHJhbnMpLCBjb21iaW5lKGN0eC5hbGdvcml0aG0sIGZpbHRlciksIGZuLCAhY3R4LmtleXNPbmx5ICYmIGN0eC52YWx1ZU1hcHBlcik7XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgICB2YXIgc2V0XzEgPSB7fTtcbiAgICAgICAgICB2YXIgdW5pb24gPSBmdW5jdGlvbiAoaXRlbSwgY3Vyc29yLCBhZHZhbmNlKSB7XG4gICAgICAgICAgICAgIGlmICghZmlsdGVyIHx8XG4gICAgICAgICAgICAgICAgICBmaWx0ZXIoY3Vyc29yLCBhZHZhbmNlLCBmdW5jdGlvbiAocmVzdWx0KSB7IHJldHVybiBjdXJzb3Iuc3RvcChyZXN1bHQpOyB9LCBmdW5jdGlvbiAoZXJyKSB7IHJldHVybiBjdXJzb3IuZmFpbChlcnIpOyB9KSkge1xuICAgICAgICAgICAgICAgICAgdmFyIHByaW1hcnlLZXkgPSBjdXJzb3IucHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgIHZhciBrZXkgPSAnJyArIHByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICBpZiAoa2V5ID09PSAnW29iamVjdCBBcnJheUJ1ZmZlcl0nKVxuICAgICAgICAgICAgICAgICAgICAgIGtleSA9ICcnICsgbmV3IFVpbnQ4QXJyYXkocHJpbWFyeUtleSk7XG4gICAgICAgICAgICAgICAgICBpZiAoIWhhc093bihzZXRfMSwga2V5KSkge1xuICAgICAgICAgICAgICAgICAgICAgIHNldF8xW2tleV0gPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgIGZuKGl0ZW0sIGN1cnNvciwgYWR2YW5jZSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9O1xuICAgICAgICAgIHJldHVybiBQcm9taXNlLmFsbChbXG4gICAgICAgICAgICAgIGN0eC5vci5faXRlcmF0ZSh1bmlvbiwgY29yZVRyYW5zKSxcbiAgICAgICAgICAgICAgaXRlcmF0ZShvcGVuQ3Vyc29yKGN0eCwgY29yZVRhYmxlLCBjb3JlVHJhbnMpLCBjdHguYWxnb3JpdGhtLCB1bmlvbiwgIWN0eC5rZXlzT25seSAmJiBjdHgudmFsdWVNYXBwZXIpLFxuICAgICAgICAgIF0pO1xuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIGl0ZXJhdGUoY3Vyc29yUHJvbWlzZSwgZmlsdGVyLCBmbiwgdmFsdWVNYXBwZXIpIHtcbiAgICAgIHZhciBtYXBwZWRGbiA9IHZhbHVlTWFwcGVyID8gZnVuY3Rpb24gKHgsIGMsIGEpIHsgcmV0dXJuIGZuKHZhbHVlTWFwcGVyKHgpLCBjLCBhKTsgfSA6IGZuO1xuICAgICAgdmFyIHdyYXBwZWRGbiA9IHdyYXAobWFwcGVkRm4pO1xuICAgICAgcmV0dXJuIGN1cnNvclByb21pc2UudGhlbihmdW5jdGlvbiAoY3Vyc29yKSB7XG4gICAgICAgICAgaWYgKGN1cnNvcikge1xuICAgICAgICAgICAgICByZXR1cm4gY3Vyc29yLnN0YXJ0KGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBjID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gY3Vyc29yLmNvbnRpbnVlKCk7IH07XG4gICAgICAgICAgICAgICAgICBpZiAoIWZpbHRlciB8fFxuICAgICAgICAgICAgICAgICAgICAgIGZpbHRlcihjdXJzb3IsIGZ1bmN0aW9uIChhZHZhbmNlcikgeyByZXR1cm4gKGMgPSBhZHZhbmNlcik7IH0sIGZ1bmN0aW9uICh2YWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLnN0b3AodmFsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgYyA9IG5vcDtcbiAgICAgICAgICAgICAgICAgICAgICB9LCBmdW5jdGlvbiAoZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuZmFpbChlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgYyA9IG5vcDtcbiAgICAgICAgICAgICAgICAgICAgICB9KSlcbiAgICAgICAgICAgICAgICAgICAgICB3cmFwcGVkRm4oY3Vyc29yLnZhbHVlLCBjdXJzb3IsIGZ1bmN0aW9uIChhZHZhbmNlcikgeyByZXR1cm4gKGMgPSBhZHZhbmNlcik7IH0pO1xuICAgICAgICAgICAgICAgICAgYygpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICB9KTtcbiAgfVxuXG4gIHZhciBDb2xsZWN0aW9uID0gIChmdW5jdGlvbiAoKSB7XG4gICAgICBmdW5jdGlvbiBDb2xsZWN0aW9uKCkge1xuICAgICAgfVxuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuX3JlYWQgPSBmdW5jdGlvbiAoZm4sIGNiKSB7XG4gICAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgICByZXR1cm4gY3R4LmVycm9yXG4gICAgICAgICAgICAgID8gY3R4LnRhYmxlLl90cmFucyhudWxsLCByZWplY3Rpb24uYmluZChudWxsLCBjdHguZXJyb3IpKVxuICAgICAgICAgICAgICA6IGN0eC50YWJsZS5fdHJhbnMoJ3JlYWRvbmx5JywgZm4pLnRoZW4oY2IpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLl93cml0ZSA9IGZ1bmN0aW9uIChmbikge1xuICAgICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgICAgcmV0dXJuIGN0eC5lcnJvclxuICAgICAgICAgICAgICA/IGN0eC50YWJsZS5fdHJhbnMobnVsbCwgcmVqZWN0aW9uLmJpbmQobnVsbCwgY3R4LmVycm9yKSlcbiAgICAgICAgICAgICAgOiBjdHgudGFibGUuX3RyYW5zKCdyZWFkd3JpdGUnLCBmbiwgJ2xvY2tlZCcpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLl9hZGRBbGdvcml0aG0gPSBmdW5jdGlvbiAoZm4pIHtcbiAgICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICAgIGN0eC5hbGdvcml0aG0gPSBjb21iaW5lKGN0eC5hbGdvcml0aG0sIGZuKTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5faXRlcmF0ZSA9IGZ1bmN0aW9uIChmbiwgY29yZVRyYW5zKSB7XG4gICAgICAgICAgcmV0dXJuIGl0ZXIodGhpcy5fY3R4LCBmbiwgY29yZVRyYW5zLCB0aGlzLl9jdHgudGFibGUuY29yZSk7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuY2xvbmUgPSBmdW5jdGlvbiAocHJvcHMpIHtcbiAgICAgICAgICB2YXIgcnYgPSBPYmplY3QuY3JlYXRlKHRoaXMuY29uc3RydWN0b3IucHJvdG90eXBlKSwgY3R4ID0gT2JqZWN0LmNyZWF0ZSh0aGlzLl9jdHgpO1xuICAgICAgICAgIGlmIChwcm9wcylcbiAgICAgICAgICAgICAgZXh0ZW5kKGN0eCwgcHJvcHMpO1xuICAgICAgICAgIHJ2Ll9jdHggPSBjdHg7XG4gICAgICAgICAgcmV0dXJuIHJ2O1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLnJhdyA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB0aGlzLl9jdHgudmFsdWVNYXBwZXIgPSBudWxsO1xuICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmVhY2ggPSBmdW5jdGlvbiAoZm4pIHtcbiAgICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICAgIHJldHVybiB0aGlzLl9yZWFkKGZ1bmN0aW9uICh0cmFucykgeyByZXR1cm4gaXRlcihjdHgsIGZuLCB0cmFucywgY3R4LnRhYmxlLmNvcmUpOyB9KTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5jb3VudCA9IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3JlYWQoZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHZhciBjdHggPSBfdGhpcy5fY3R4O1xuICAgICAgICAgICAgICB2YXIgY29yZVRhYmxlID0gY3R4LnRhYmxlLmNvcmU7XG4gICAgICAgICAgICAgIGlmIChpc1BsYWluS2V5UmFuZ2UoY3R4LCB0cnVlKSkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvcmVUYWJsZVxuICAgICAgICAgICAgICAgICAgICAgIC5jb3VudCh7XG4gICAgICAgICAgICAgICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGluZGV4OiBnZXRJbmRleE9yU3RvcmUoY3R4LCBjb3JlVGFibGUuc2NoZW1hKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmFuZ2U6IGN0eC5yYW5nZSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoY291bnQpIHsgcmV0dXJuIE1hdGgubWluKGNvdW50LCBjdHgubGltaXQpOyB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIHZhciBjb3VudCA9IDA7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gaXRlcihjdHgsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICArK2NvdW50O1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICAgIH0sIHRyYW5zLCBjb3JlVGFibGUpLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gY291bnQ7IH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSkudGhlbihjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuc29ydEJ5ID0gZnVuY3Rpb24gKGtleVBhdGgsIGNiKSB7XG4gICAgICAgICAgdmFyIHBhcnRzID0ga2V5UGF0aC5zcGxpdCgnLicpLnJldmVyc2UoKSwgbGFzdFBhcnQgPSBwYXJ0c1swXSwgbGFzdEluZGV4ID0gcGFydHMubGVuZ3RoIC0gMTtcbiAgICAgICAgICBmdW5jdGlvbiBnZXR2YWwob2JqLCBpKSB7XG4gICAgICAgICAgICAgIGlmIChpKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIGdldHZhbChvYmpbcGFydHNbaV1dLCBpIC0gMSk7XG4gICAgICAgICAgICAgIHJldHVybiBvYmpbbGFzdFBhcnRdO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgb3JkZXIgPSB0aGlzLl9jdHguZGlyID09PSAnbmV4dCcgPyAxIDogLTE7XG4gICAgICAgICAgZnVuY3Rpb24gc29ydGVyKGEsIGIpIHtcbiAgICAgICAgICAgICAgdmFyIGFWYWwgPSBnZXR2YWwoYSwgbGFzdEluZGV4KSwgYlZhbCA9IGdldHZhbChiLCBsYXN0SW5kZXgpO1xuICAgICAgICAgICAgICByZXR1cm4gY21wKGFWYWwsIGJWYWwpICogb3JkZXI7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aGlzLnRvQXJyYXkoZnVuY3Rpb24gKGEpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGEuc2xpY2UoKS5zb3J0KHNvcnRlcik7XG4gICAgICAgICAgfSkudGhlbihjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUudG9BcnJheSA9IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3JlYWQoZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHZhciBjdHggPSBfdGhpcy5fY3R4O1xuICAgICAgICAgICAgICBpZiAoaXNQbGFpbktleVJhbmdlKGN0eCwgdHJ1ZSkgJiYgY3R4LmxpbWl0ID4gMCkge1xuICAgICAgICAgICAgICAgICAgdmFyIHZhbHVlTWFwcGVyXzEgPSBjdHgudmFsdWVNYXBwZXI7XG4gICAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBnZXRJbmRleE9yU3RvcmUoY3R4LCBjdHgudGFibGUuY29yZS5zY2hlbWEpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGN0eC50YWJsZS5jb3JlXG4gICAgICAgICAgICAgICAgICAgICAgLnF1ZXJ5KHtcbiAgICAgICAgICAgICAgICAgICAgICB0cmFuczogdHJhbnMsXG4gICAgICAgICAgICAgICAgICAgICAgbGltaXQ6IGN0eC5saW1pdCxcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgZGlyZWN0aW9uOiBjdHguZGlyID09PSAncHJldicgPyAncHJldicgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgICAgICAgcXVlcnk6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGluZGV4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICByYW5nZTogY3R4LnJhbmdlLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciByZXN1bHQgPSBfYS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlTWFwcGVyXzEgPyByZXN1bHQubWFwKHZhbHVlTWFwcGVyXzEpIDogcmVzdWx0O1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICB2YXIgYV8xID0gW107XG4gICAgICAgICAgICAgICAgICByZXR1cm4gaXRlcihjdHgsIGZ1bmN0aW9uIChpdGVtKSB7IHJldHVybiBhXzEucHVzaChpdGVtKTsgfSwgdHJhbnMsIGN0eC50YWJsZS5jb3JlKS50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFfMTsgfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9LCBjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUub2Zmc2V0ID0gZnVuY3Rpb24gKG9mZnNldCkge1xuICAgICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgICAgaWYgKG9mZnNldCA8PSAwKVxuICAgICAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgICAgICBjdHgub2Zmc2V0ICs9IG9mZnNldDtcbiAgICAgICAgICBpZiAoaXNQbGFpbktleVJhbmdlKGN0eCkpIHtcbiAgICAgICAgICAgICAgYWRkUmVwbGF5RmlsdGVyKGN0eCwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgdmFyIG9mZnNldExlZnQgPSBvZmZzZXQ7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gZnVuY3Rpb24gKGN1cnNvciwgYWR2YW5jZSkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChvZmZzZXRMZWZ0ID09PSAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAob2Zmc2V0TGVmdCA9PT0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAtLW9mZnNldExlZnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgYWR2YW5jZShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5hZHZhbmNlKG9mZnNldExlZnQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBvZmZzZXRMZWZ0ID0gMDtcbiAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIGFkZFJlcGxheUZpbHRlcihjdHgsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBvZmZzZXRMZWZ0ID0gb2Zmc2V0O1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHsgcmV0dXJuIC0tb2Zmc2V0TGVmdCA8IDA7IH07XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5saW1pdCA9IGZ1bmN0aW9uIChudW1Sb3dzKSB7XG4gICAgICAgICAgdGhpcy5fY3R4LmxpbWl0ID0gTWF0aC5taW4odGhpcy5fY3R4LmxpbWl0LCBudW1Sb3dzKTtcbiAgICAgICAgICBhZGRSZXBsYXlGaWx0ZXIodGhpcy5fY3R4LCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHZhciByb3dzTGVmdCA9IG51bVJvd3M7XG4gICAgICAgICAgICAgIHJldHVybiBmdW5jdGlvbiAoY3Vyc29yLCBhZHZhbmNlLCByZXNvbHZlKSB7XG4gICAgICAgICAgICAgICAgICBpZiAoLS1yb3dzTGVmdCA8PSAwKVxuICAgICAgICAgICAgICAgICAgICAgIGFkdmFuY2UocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcm93c0xlZnQgPj0gMDtcbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICB9LCB0cnVlKTtcbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS51bnRpbCA9IGZ1bmN0aW9uIChmaWx0ZXJGdW5jdGlvbiwgYkluY2x1ZGVTdG9wRW50cnkpIHtcbiAgICAgICAgICBhZGRGaWx0ZXIodGhpcy5fY3R4LCBmdW5jdGlvbiAoY3Vyc29yLCBhZHZhbmNlLCByZXNvbHZlKSB7XG4gICAgICAgICAgICAgIGlmIChmaWx0ZXJGdW5jdGlvbihjdXJzb3IudmFsdWUpKSB7XG4gICAgICAgICAgICAgICAgICBhZHZhbmNlKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGJJbmNsdWRlU3RvcEVudHJ5O1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5maXJzdCA9IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgIHJldHVybiB0aGlzLmxpbWl0KDEpXG4gICAgICAgICAgICAgIC50b0FycmF5KGZ1bmN0aW9uIChhKSB7XG4gICAgICAgICAgICAgIHJldHVybiBhWzBdO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGNiKTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5sYXN0ID0gZnVuY3Rpb24gKGNiKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMucmV2ZXJzZSgpLmZpcnN0KGNiKTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5maWx0ZXIgPSBmdW5jdGlvbiAoZmlsdGVyRnVuY3Rpb24pIHtcbiAgICAgICAgICBhZGRGaWx0ZXIodGhpcy5fY3R4LCBmdW5jdGlvbiAoY3Vyc29yKSB7XG4gICAgICAgICAgICAgIHJldHVybiBmaWx0ZXJGdW5jdGlvbihjdXJzb3IudmFsdWUpO1xuICAgICAgICAgIH0pO1xuICAgICAgICAgIGFkZE1hdGNoRmlsdGVyKHRoaXMuX2N0eCwgZmlsdGVyRnVuY3Rpb24pO1xuICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmFuZCA9IGZ1bmN0aW9uIChmaWx0ZXIpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5maWx0ZXIoZmlsdGVyKTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5vciA9IGZ1bmN0aW9uIChpbmRleE5hbWUpIHtcbiAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcy5fY3R4LnRhYmxlLCBpbmRleE5hbWUsIHRoaXMpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLnJldmVyc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdGhpcy5fY3R4LmRpciA9IHRoaXMuX2N0eC5kaXIgPT09ICdwcmV2JyA/ICduZXh0JyA6ICdwcmV2JztcbiAgICAgICAgICBpZiAodGhpcy5fb25kaXJlY3Rpb25jaGFuZ2UpXG4gICAgICAgICAgICAgIHRoaXMuX29uZGlyZWN0aW9uY2hhbmdlKHRoaXMuX2N0eC5kaXIpO1xuICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmRlc2MgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMucmV2ZXJzZSgpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmVhY2hLZXkgPSBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICAgIGN0eC5rZXlzT25seSA9ICFjdHguaXNNYXRjaDtcbiAgICAgICAgICByZXR1cm4gdGhpcy5lYWNoKGZ1bmN0aW9uICh2YWwsIGN1cnNvcikge1xuICAgICAgICAgICAgICBjYihjdXJzb3Iua2V5LCBjdXJzb3IpO1xuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmVhY2hVbmlxdWVLZXkgPSBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICB0aGlzLl9jdHgudW5pcXVlID0gJ3VuaXF1ZSc7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuZWFjaEtleShjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuZWFjaFByaW1hcnlLZXkgPSBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICAgIGN0eC5rZXlzT25seSA9ICFjdHguaXNNYXRjaDtcbiAgICAgICAgICByZXR1cm4gdGhpcy5lYWNoKGZ1bmN0aW9uICh2YWwsIGN1cnNvcikge1xuICAgICAgICAgICAgICBjYihjdXJzb3IucHJpbWFyeUtleSwgY3Vyc29yKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5rZXlzID0gZnVuY3Rpb24gKGNiKSB7XG4gICAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgICBjdHgua2V5c09ubHkgPSAhY3R4LmlzTWF0Y2g7XG4gICAgICAgICAgdmFyIGEgPSBbXTtcbiAgICAgICAgICByZXR1cm4gdGhpcy5lYWNoKGZ1bmN0aW9uIChpdGVtLCBjdXJzb3IpIHtcbiAgICAgICAgICAgICAgYS5wdXNoKGN1cnNvci5rZXkpO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGE7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAgICAgLnRoZW4oY2IpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLnByaW1hcnlLZXlzID0gZnVuY3Rpb24gKGNiKSB7XG4gICAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgICBpZiAoaXNQbGFpbktleVJhbmdlKGN0eCwgdHJ1ZSkgJiYgY3R4LmxpbWl0ID4gMCkge1xuICAgICAgICAgICAgICByZXR1cm4gdGhpcy5fcmVhZChmdW5jdGlvbiAodHJhbnMpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IGdldEluZGV4T3JTdG9yZShjdHgsIGN0eC50YWJsZS5jb3JlLnNjaGVtYSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gY3R4LnRhYmxlLmNvcmUucXVlcnkoe1xuICAgICAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgIGxpbWl0OiBjdHgubGltaXQsXG4gICAgICAgICAgICAgICAgICAgICAgZGlyZWN0aW9uOiBjdHguZGlyID09PSAncHJldicgPyAncHJldicgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgICAgICAgcXVlcnk6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGluZGV4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICByYW5nZTogY3R4LnJhbmdlLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IF9hLnJlc3VsdDtcbiAgICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAudGhlbihjYik7XG4gICAgICAgICAgfVxuICAgICAgICAgIGN0eC5rZXlzT25seSA9ICFjdHguaXNNYXRjaDtcbiAgICAgICAgICB2YXIgYSA9IFtdO1xuICAgICAgICAgIHJldHVybiB0aGlzLmVhY2goZnVuY3Rpb24gKGl0ZW0sIGN1cnNvcikge1xuICAgICAgICAgICAgICBhLnB1c2goY3Vyc29yLnByaW1hcnlLZXkpO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGE7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAgICAgLnRoZW4oY2IpO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLnVuaXF1ZUtleXMgPSBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICB0aGlzLl9jdHgudW5pcXVlID0gJ3VuaXF1ZSc7XG4gICAgICAgICAgcmV0dXJuIHRoaXMua2V5cyhjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuZmlyc3RLZXkgPSBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5saW1pdCgxKVxuICAgICAgICAgICAgICAua2V5cyhmdW5jdGlvbiAoYSkge1xuICAgICAgICAgICAgICByZXR1cm4gYVswXTtcbiAgICAgICAgICB9KVxuICAgICAgICAgICAgICAudGhlbihjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUubGFzdEtleSA9IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgIHJldHVybiB0aGlzLnJldmVyc2UoKS5maXJzdEtleShjYik7XG4gICAgICB9O1xuICAgICAgQ29sbGVjdGlvbi5wcm90b3R5cGUuZGlzdGluY3QgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eCwgaWR4ID0gY3R4LmluZGV4ICYmIGN0eC50YWJsZS5zY2hlbWEuaWR4QnlOYW1lW2N0eC5pbmRleF07XG4gICAgICAgICAgaWYgKCFpZHggfHwgIWlkeC5tdWx0aSlcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgICAgdmFyIHNldCA9IHt9O1xuICAgICAgICAgIGFkZEZpbHRlcih0aGlzLl9jdHgsIGZ1bmN0aW9uIChjdXJzb3IpIHtcbiAgICAgICAgICAgICAgdmFyIHN0cktleSA9IGN1cnNvci5wcmltYXJ5S2V5LnRvU3RyaW5nKCk7XG4gICAgICAgICAgICAgIHZhciBmb3VuZCA9IGhhc093bihzZXQsIHN0cktleSk7XG4gICAgICAgICAgICAgIHNldFtzdHJLZXldID0gdHJ1ZTtcbiAgICAgICAgICAgICAgcmV0dXJuICFmb3VuZDtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICBDb2xsZWN0aW9uLnByb3RvdHlwZS5tb2RpZnkgPSBmdW5jdGlvbiAoY2hhbmdlcykge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgICByZXR1cm4gdGhpcy5fd3JpdGUoZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgIHZhciBtb2RpZnllcjtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiBjaGFuZ2VzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgICBtb2RpZnllciA9IGNoYW5nZXM7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICBtb2RpZnllciA9IGZ1bmN0aW9uIChpdGVtKSB7IHJldHVybiBhcHBseVVwZGF0ZVNwZWMoaXRlbSwgY2hhbmdlcyk7IH07XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgdmFyIGNvcmVUYWJsZSA9IGN0eC50YWJsZS5jb3JlO1xuICAgICAgICAgICAgICB2YXIgX2EgPSBjb3JlVGFibGUuc2NoZW1hLnByaW1hcnlLZXksIG91dGJvdW5kID0gX2Eub3V0Ym91bmQsIGV4dHJhY3RLZXkgPSBfYS5leHRyYWN0S2V5O1xuICAgICAgICAgICAgICB2YXIgbGltaXQgPSAyMDA7XG4gICAgICAgICAgICAgIHZhciBtb2RpZnlDaHVua1NpemUgPSBfdGhpcy5kYi5fb3B0aW9ucy5tb2RpZnlDaHVua1NpemU7XG4gICAgICAgICAgICAgIGlmIChtb2RpZnlDaHVua1NpemUpIHtcbiAgICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgbW9kaWZ5Q2h1bmtTaXplID09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgbGltaXQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RpZnlDaHVua1NpemVbY29yZVRhYmxlLm5hbWVdIHx8IG1vZGlmeUNodW5rU2l6ZVsnKiddIHx8IDIwMDtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgIGxpbWl0ID0gbW9kaWZ5Q2h1bmtTaXplO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHZhciB0b3RhbEZhaWx1cmVzID0gW107XG4gICAgICAgICAgICAgIHZhciBzdWNjZXNzQ291bnQgPSAwO1xuICAgICAgICAgICAgICB2YXIgZmFpbGVkS2V5cyA9IFtdO1xuICAgICAgICAgICAgICB2YXIgYXBwbHlNdXRhdGVSZXN1bHQgPSBmdW5jdGlvbiAoZXhwZWN0ZWRDb3VudCwgcmVzKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgZmFpbHVyZXMgPSByZXMuZmFpbHVyZXMsIG51bUZhaWx1cmVzID0gcmVzLm51bUZhaWx1cmVzO1xuICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NvdW50ICs9IGV4cGVjdGVkQ291bnQgLSBudW1GYWlsdXJlcztcbiAgICAgICAgICAgICAgICAgIGZvciAodmFyIF9pID0gMCwgX2EgPSBrZXlzKGZhaWx1cmVzKTsgX2kgPCBfYS5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgcG9zID0gX2FbX2ldO1xuICAgICAgICAgICAgICAgICAgICAgIHRvdGFsRmFpbHVyZXMucHVzaChmYWlsdXJlc1twb3NdKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgdmFyIGlzVW5jb25kaXRpb25hbERlbGV0ZSA9IGNoYW5nZXMgPT09IGRlbGV0ZUNhbGxiYWNrO1xuICAgICAgICAgICAgICByZXR1cm4gX3RoaXMuY2xvbmUoKVxuICAgICAgICAgICAgICAgICAgLnByaW1hcnlLZXlzKClcbiAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChrZXlzKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgY3JpdGVyaWEgPSBpc1BsYWluS2V5UmFuZ2UoY3R4KSAmJlxuICAgICAgICAgICAgICAgICAgICAgIGN0eC5saW1pdCA9PT0gSW5maW5pdHkgJiZcbiAgICAgICAgICAgICAgICAgICAgICAodHlwZW9mIGNoYW5nZXMgIT09ICdmdW5jdGlvbicgfHwgaXNVbmNvbmRpdGlvbmFsRGVsZXRlKSAmJiB7XG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGN0eC5pbmRleCxcbiAgICAgICAgICAgICAgICAgICAgICByYW5nZTogY3R4LnJhbmdlLFxuICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgIHZhciBuZXh0Q2h1bmsgPSBmdW5jdGlvbiAob2Zmc2V0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIGNvdW50ID0gTWF0aC5taW4obGltaXQsIGtleXMubGVuZ3RoIC0gb2Zmc2V0KTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIga2V5c0luQ2h1bmsgPSBrZXlzLnNsaWNlKG9mZnNldCwgb2Zmc2V0ICsgY291bnQpO1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoaXNVbmNvbmRpdGlvbmFsRGVsZXRlXG4gICAgICAgICAgICAgICAgICAgICAgICAgID8gUHJvbWlzZS5yZXNvbHZlKFtdKVxuICAgICAgICAgICAgICAgICAgICAgICAgICA6IGNvcmVUYWJsZS5nZXRNYW55KHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleXM6IGtleXNJbkNodW5rLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FjaGU6ICdpbW11dGFibGUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgICB9KSkudGhlbihmdW5jdGlvbiAodmFsdWVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBhZGRWYWx1ZXMgPSBbXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHB1dFZhbHVlcyA9IFtdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcHV0S2V5cyA9IG91dGJvdW5kID8gW10gOiBudWxsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVsZXRlS2V5cyA9IGlzVW5jb25kaXRpb25hbERlbGV0ZSA/IGtleXNJbkNodW5rIDogW107XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmICghaXNVbmNvbmRpdGlvbmFsRGVsZXRlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBjb3VudDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIG9yaWdWYWx1ZSA9IHZhbHVlc1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY3R4XzEgPSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlOiBkZWVwQ2xvbmUob3JpZ1ZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpbUtleToga2V5c1tvZmZzZXQgKyBpXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtb2RpZnllci5jYWxsKGN0eF8xLCBjdHhfMS52YWx1ZSwgY3R4XzEpICE9PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY3R4XzEudmFsdWUgPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsZXRlS2V5cy5wdXNoKGtleXNbb2Zmc2V0ICsgaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKCFvdXRib3VuZCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY21wKGV4dHJhY3RLZXkob3JpZ1ZhbHVlKSwgZXh0cmFjdEtleShjdHhfMS52YWx1ZSkpICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxldGVLZXlzLnB1c2goa2V5c1tvZmZzZXQgKyBpXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhZGRWYWx1ZXMucHVzaChjdHhfMS52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwdXRWYWx1ZXMucHVzaChjdHhfMS52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3V0Ym91bmQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHV0S2V5cy5wdXNoKGtleXNbb2Zmc2V0ICsgaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGFkZFZhbHVlcy5sZW5ndGggPiAwICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb3JlVGFibGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubXV0YXRlKHsgdHJhbnM6IHRyYW5zLCB0eXBlOiAnYWRkJywgdmFsdWVzOiBhZGRWYWx1ZXMgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgcG9zIGluIHJlcy5mYWlsdXJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxldGVLZXlzLnNwbGljZShwYXJzZUludChwb3MpLCAxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXBwbHlNdXRhdGVSZXN1bHQoYWRkVmFsdWVzLmxlbmd0aCwgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChwdXRWYWx1ZXMubGVuZ3RoID4gMCB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChjcml0ZXJpYSAmJiB0eXBlb2YgY2hhbmdlcyA9PT0gJ29iamVjdCcpKSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvcmVUYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubXV0YXRlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAncHV0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5czogcHV0S2V5cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVzOiBwdXRWYWx1ZXMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyaXRlcmlhOiBjcml0ZXJpYSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hhbmdlU3BlYzogdHlwZW9mIGNoYW5nZXMgIT09ICdmdW5jdGlvbicgJiYgY2hhbmdlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNBZGRpdGlvbmFsQ2h1bms6IG9mZnNldCA+IDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKHJlcykgeyByZXR1cm4gYXBwbHlNdXRhdGVSZXN1bHQocHV0VmFsdWVzLmxlbmd0aCwgcmVzKTsgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKGRlbGV0ZUtleXMubGVuZ3RoID4gMCB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChjcml0ZXJpYSAmJiBpc1VuY29uZGl0aW9uYWxEZWxldGUpKSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvcmVUYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubXV0YXRlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZGVsZXRlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5czogZGVsZXRlS2V5cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3JpdGVyaWE6IGNyaXRlcmlhLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0FkZGl0aW9uYWxDaHVuazogb2Zmc2V0ID4gMCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBidWlsdEluRGVsZXRpb25UcmlnZ2VyKGN0eC50YWJsZSwgZGVsZXRlS2V5cywgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7IHJldHVybiBhcHBseU11dGF0ZVJlc3VsdChkZWxldGVLZXlzLmxlbmd0aCwgcmVzKTsgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKGtleXMubGVuZ3RoID4gb2Zmc2V0ICsgY291bnQgJiYgbmV4dENodW5rKG9mZnNldCArIGxpbWl0KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBuZXh0Q2h1bmsoMCkudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKHRvdGFsRmFpbHVyZXMubGVuZ3RoID4gMClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IE1vZGlmeUVycm9yKCdFcnJvciBtb2RpZnlpbmcgb25lIG9yIG1vcmUgb2JqZWN0cycsIHRvdGFsRmFpbHVyZXMsIHN1Y2Nlc3NDb3VudCwgZmFpbGVkS2V5cyk7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGtleXMubGVuZ3RoO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIENvbGxlY3Rpb24ucHJvdG90eXBlLmRlbGV0ZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4LCByYW5nZSA9IGN0eC5yYW5nZTtcbiAgICAgICAgICBpZiAoaXNQbGFpbktleVJhbmdlKGN0eCkgJiZcbiAgICAgICAgICAgICAgIWN0eC50YWJsZS5zY2hlbWEueVByb3BzICYmXG4gICAgICAgICAgICAgIChjdHguaXNQcmltS2V5IHx8IHJhbmdlLnR5cGUgPT09IDMgKSlcbiAgICAgICAgICAge1xuICAgICAgICAgICAgICByZXR1cm4gdGhpcy5fd3JpdGUoZnVuY3Rpb24gKHRyYW5zKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgcHJpbWFyeUtleSA9IGN0eC50YWJsZS5jb3JlLnNjaGVtYS5wcmltYXJ5S2V5O1xuICAgICAgICAgICAgICAgICAgdmFyIGNvcmVSYW5nZSA9IHJhbmdlO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGN0eC50YWJsZS5jb3JlXG4gICAgICAgICAgICAgICAgICAgICAgLmNvdW50KHsgdHJhbnM6IHRyYW5zLCBxdWVyeTogeyBpbmRleDogcHJpbWFyeUtleSwgcmFuZ2U6IGNvcmVSYW5nZSB9IH0pXG4gICAgICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGN0eC50YWJsZS5jb3JlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIC5tdXRhdGUoeyB0cmFuczogdHJhbnMsIHR5cGU6ICdkZWxldGVSYW5nZScsIHJhbmdlOiBjb3JlUmFuZ2UgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBmYWlsdXJlcyA9IF9hLmZhaWx1cmVzLCBudW1GYWlsdXJlcyA9IF9hLm51bUZhaWx1cmVzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAobnVtRmFpbHVyZXMpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgTW9kaWZ5RXJyb3IoJ0NvdWxkIG5vdCBkZWxldGUgc29tZSB2YWx1ZXMnLCBPYmplY3Qua2V5cyhmYWlsdXJlcykubWFwKGZ1bmN0aW9uIChwb3MpIHsgcmV0dXJuIGZhaWx1cmVzW3Bvc107IH0pLCBjb3VudCAtIG51bUZhaWx1cmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvdW50IC0gbnVtRmFpbHVyZXM7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aGlzLm1vZGlmeShkZWxldGVDYWxsYmFjayk7XG4gICAgICB9O1xuICAgICAgcmV0dXJuIENvbGxlY3Rpb247XG4gIH0oKSk7XG4gIHZhciBkZWxldGVDYWxsYmFjayA9IGZ1bmN0aW9uICh2YWx1ZSwgY3R4KSB7IHJldHVybiAoY3R4LnZhbHVlID0gbnVsbCk7IH07XG5cbiAgZnVuY3Rpb24gY3JlYXRlQ29sbGVjdGlvbkNvbnN0cnVjdG9yKGRiKSB7XG4gICAgICByZXR1cm4gbWFrZUNsYXNzQ29uc3RydWN0b3IoQ29sbGVjdGlvbi5wcm90b3R5cGUsIGZ1bmN0aW9uIENvbGxlY3Rpb24od2hlcmVDbGF1c2UsIGtleVJhbmdlR2VuZXJhdG9yKSB7XG4gICAgICAgICAgdGhpcy5kYiA9IGRiO1xuICAgICAgICAgIHZhciBrZXlSYW5nZSA9IEFueVJhbmdlLCBlcnJvciA9IG51bGw7XG4gICAgICAgICAgaWYgKGtleVJhbmdlR2VuZXJhdG9yKVxuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAga2V5UmFuZ2UgPSBrZXlSYW5nZUdlbmVyYXRvcigpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGNhdGNoIChleCkge1xuICAgICAgICAgICAgICAgICAgZXJyb3IgPSBleDtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIHZhciB3aGVyZUN0eCA9IHdoZXJlQ2xhdXNlLl9jdHg7XG4gICAgICAgICAgdmFyIHRhYmxlID0gd2hlcmVDdHgudGFibGU7XG4gICAgICAgICAgdmFyIHJlYWRpbmdIb29rID0gdGFibGUuaG9vay5yZWFkaW5nLmZpcmU7XG4gICAgICAgICAgdGhpcy5fY3R4ID0ge1xuICAgICAgICAgICAgICB0YWJsZTogdGFibGUsXG4gICAgICAgICAgICAgIGluZGV4OiB3aGVyZUN0eC5pbmRleCxcbiAgICAgICAgICAgICAgaXNQcmltS2V5OiAhd2hlcmVDdHguaW5kZXggfHxcbiAgICAgICAgICAgICAgICAgICh0YWJsZS5zY2hlbWEucHJpbUtleS5rZXlQYXRoICYmXG4gICAgICAgICAgICAgICAgICAgICAgd2hlcmVDdHguaW5kZXggPT09IHRhYmxlLnNjaGVtYS5wcmltS2V5Lm5hbWUpLFxuICAgICAgICAgICAgICByYW5nZToga2V5UmFuZ2UsXG4gICAgICAgICAgICAgIGtleXNPbmx5OiBmYWxzZSxcbiAgICAgICAgICAgICAgZGlyOiAnbmV4dCcsXG4gICAgICAgICAgICAgIHVuaXF1ZTogJycsXG4gICAgICAgICAgICAgIGFsZ29yaXRobTogbnVsbCxcbiAgICAgICAgICAgICAgZmlsdGVyOiBudWxsLFxuICAgICAgICAgICAgICByZXBsYXlGaWx0ZXI6IG51bGwsXG4gICAgICAgICAgICAgIGp1c3RMaW1pdDogdHJ1ZSxcbiAgICAgICAgICAgICAgaXNNYXRjaDogbnVsbCxcbiAgICAgICAgICAgICAgb2Zmc2V0OiAwLFxuICAgICAgICAgICAgICBsaW1pdDogSW5maW5pdHksXG4gICAgICAgICAgICAgIGVycm9yOiBlcnJvcixcbiAgICAgICAgICAgICAgb3I6IHdoZXJlQ3R4Lm9yLFxuICAgICAgICAgICAgICB2YWx1ZU1hcHBlcjogcmVhZGluZ0hvb2sgIT09IG1pcnJvciA/IHJlYWRpbmdIb29rIDogbnVsbCxcbiAgICAgICAgICB9O1xuICAgICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzaW1wbGVDb21wYXJlKGEsIGIpIHtcbiAgICAgIHJldHVybiBhIDwgYiA/IC0xIDogYSA9PT0gYiA/IDAgOiAxO1xuICB9XG4gIGZ1bmN0aW9uIHNpbXBsZUNvbXBhcmVSZXZlcnNlKGEsIGIpIHtcbiAgICAgIHJldHVybiBhID4gYiA/IC0xIDogYSA9PT0gYiA/IDAgOiAxO1xuICB9XG5cbiAgZnVuY3Rpb24gZmFpbChjb2xsZWN0aW9uT3JXaGVyZUNsYXVzZSwgZXJyLCBUKSB7XG4gICAgICB2YXIgY29sbGVjdGlvbiA9IGNvbGxlY3Rpb25PcldoZXJlQ2xhdXNlIGluc3RhbmNlb2YgV2hlcmVDbGF1c2VcbiAgICAgICAgICA/IG5ldyBjb2xsZWN0aW9uT3JXaGVyZUNsYXVzZS5Db2xsZWN0aW9uKGNvbGxlY3Rpb25PcldoZXJlQ2xhdXNlKVxuICAgICAgICAgIDogY29sbGVjdGlvbk9yV2hlcmVDbGF1c2U7XG4gICAgICBjb2xsZWN0aW9uLl9jdHguZXJyb3IgPSBUID8gbmV3IFQoZXJyKSA6IG5ldyBUeXBlRXJyb3IoZXJyKTtcbiAgICAgIHJldHVybiBjb2xsZWN0aW9uO1xuICB9XG4gIGZ1bmN0aW9uIGVtcHR5Q29sbGVjdGlvbih3aGVyZUNsYXVzZSkge1xuICAgICAgdmFyIGNvbGxlY3Rpb24gPSBuZXcgd2hlcmVDbGF1c2UuQ29sbGVjdGlvbih3aGVyZUNsYXVzZSwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiByYW5nZUVxdWFsKCcnKTtcbiAgICAgIH0pO1xuICAgICAgY29sbGVjdGlvbi5fYWRkQWxnb3JpdGhtKGZ1bmN0aW9uICgpIHsgcmV0dXJuIGZhbHNlOyB9KTtcbiAgICAgIHJldHVybiBjb2xsZWN0aW9uO1xuICB9XG4gIGZ1bmN0aW9uIHVwcGVyRmFjdG9yeShkaXIpIHtcbiAgICAgIHJldHVybiBkaXIgPT09ICduZXh0J1xuICAgICAgICAgID8gZnVuY3Rpb24gKHMpIHsgcmV0dXJuIHMudG9VcHBlckNhc2UoKTsgfVxuICAgICAgICAgIDogZnVuY3Rpb24gKHMpIHsgcmV0dXJuIHMudG9Mb3dlckNhc2UoKTsgfTtcbiAgfVxuICBmdW5jdGlvbiBsb3dlckZhY3RvcnkoZGlyKSB7XG4gICAgICByZXR1cm4gZGlyID09PSAnbmV4dCdcbiAgICAgICAgICA/IGZ1bmN0aW9uIChzKSB7IHJldHVybiBzLnRvTG93ZXJDYXNlKCk7IH1cbiAgICAgICAgICA6IGZ1bmN0aW9uIChzKSB7IHJldHVybiBzLnRvVXBwZXJDYXNlKCk7IH07XG4gIH1cbiAgZnVuY3Rpb24gbmV4dENhc2luZyhrZXksIGxvd2VyS2V5LCB1cHBlck5lZWRsZSwgbG93ZXJOZWVkbGUsIGNtcCwgZGlyKSB7XG4gICAgICB2YXIgbGVuZ3RoID0gTWF0aC5taW4oa2V5Lmxlbmd0aCwgbG93ZXJOZWVkbGUubGVuZ3RoKTtcbiAgICAgIHZhciBsbHAgPSAtMTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICB2YXIgbHdyS2V5Q2hhciA9IGxvd2VyS2V5W2ldO1xuICAgICAgICAgIGlmIChsd3JLZXlDaGFyICE9PSBsb3dlck5lZWRsZVtpXSkge1xuICAgICAgICAgICAgICBpZiAoY21wKGtleVtpXSwgdXBwZXJOZWVkbGVbaV0pIDwgMClcbiAgICAgICAgICAgICAgICAgIHJldHVybiBrZXkuc3Vic3RyKDAsIGkpICsgdXBwZXJOZWVkbGVbaV0gKyB1cHBlck5lZWRsZS5zdWJzdHIoaSArIDEpO1xuICAgICAgICAgICAgICBpZiAoY21wKGtleVtpXSwgbG93ZXJOZWVkbGVbaV0pIDwgMClcbiAgICAgICAgICAgICAgICAgIHJldHVybiBrZXkuc3Vic3RyKDAsIGkpICsgbG93ZXJOZWVkbGVbaV0gKyB1cHBlck5lZWRsZS5zdWJzdHIoaSArIDEpO1xuICAgICAgICAgICAgICBpZiAobGxwID49IDApXG4gICAgICAgICAgICAgICAgICByZXR1cm4ga2V5LnN1YnN0cigwLCBsbHApICsgbG93ZXJLZXlbbGxwXSArIHVwcGVyTmVlZGxlLnN1YnN0cihsbHAgKyAxKTtcbiAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChjbXAoa2V5W2ldLCBsd3JLZXlDaGFyKSA8IDApXG4gICAgICAgICAgICAgIGxscCA9IGk7XG4gICAgICB9XG4gICAgICBpZiAobGVuZ3RoIDwgbG93ZXJOZWVkbGUubGVuZ3RoICYmIGRpciA9PT0gJ25leHQnKVxuICAgICAgICAgIHJldHVybiBrZXkgKyB1cHBlck5lZWRsZS5zdWJzdHIoa2V5Lmxlbmd0aCk7XG4gICAgICBpZiAobGVuZ3RoIDwga2V5Lmxlbmd0aCAmJiBkaXIgPT09ICdwcmV2JylcbiAgICAgICAgICByZXR1cm4ga2V5LnN1YnN0cigwLCB1cHBlck5lZWRsZS5sZW5ndGgpO1xuICAgICAgcmV0dXJuIGxscCA8IDBcbiAgICAgICAgICA/IG51bGxcbiAgICAgICAgICA6IGtleS5zdWJzdHIoMCwgbGxwKSArIGxvd2VyTmVlZGxlW2xscF0gKyB1cHBlck5lZWRsZS5zdWJzdHIobGxwICsgMSk7XG4gIH1cbiAgZnVuY3Rpb24gYWRkSWdub3JlQ2FzZUFsZ29yaXRobSh3aGVyZUNsYXVzZSwgbWF0Y2gsIG5lZWRsZXMsIHN1ZmZpeCkge1xuICAgICAgdmFyIHVwcGVyLCBsb3dlciwgY29tcGFyZSwgdXBwZXJOZWVkbGVzLCBsb3dlck5lZWRsZXMsIGRpcmVjdGlvbiwgbmV4dEtleVN1ZmZpeCwgbmVlZGxlc0xlbiA9IG5lZWRsZXMubGVuZ3RoO1xuICAgICAgaWYgKCFuZWVkbGVzLmV2ZXJ5KGZ1bmN0aW9uIChzKSB7IHJldHVybiB0eXBlb2YgcyA9PT0gJ3N0cmluZyc7IH0pKSB7XG4gICAgICAgICAgcmV0dXJuIGZhaWwod2hlcmVDbGF1c2UsIFNUUklOR19FWFBFQ1RFRCk7XG4gICAgICB9XG4gICAgICBmdW5jdGlvbiBpbml0RGlyZWN0aW9uKGRpcikge1xuICAgICAgICAgIHVwcGVyID0gdXBwZXJGYWN0b3J5KGRpcik7XG4gICAgICAgICAgbG93ZXIgPSBsb3dlckZhY3RvcnkoZGlyKTtcbiAgICAgICAgICBjb21wYXJlID0gZGlyID09PSAnbmV4dCcgPyBzaW1wbGVDb21wYXJlIDogc2ltcGxlQ29tcGFyZVJldmVyc2U7XG4gICAgICAgICAgdmFyIG5lZWRsZUJvdW5kcyA9IG5lZWRsZXNcbiAgICAgICAgICAgICAgLm1hcChmdW5jdGlvbiAobmVlZGxlKSB7XG4gICAgICAgICAgICAgIHJldHVybiB7IGxvd2VyOiBsb3dlcihuZWVkbGUpLCB1cHBlcjogdXBwZXIobmVlZGxlKSB9O1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC5zb3J0KGZ1bmN0aW9uIChhLCBiKSB7XG4gICAgICAgICAgICAgIHJldHVybiBjb21wYXJlKGEubG93ZXIsIGIubG93ZXIpO1xuICAgICAgICAgIH0pO1xuICAgICAgICAgIHVwcGVyTmVlZGxlcyA9IG5lZWRsZUJvdW5kcy5tYXAoZnVuY3Rpb24gKG5iKSB7XG4gICAgICAgICAgICAgIHJldHVybiBuYi51cHBlcjtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBsb3dlck5lZWRsZXMgPSBuZWVkbGVCb3VuZHMubWFwKGZ1bmN0aW9uIChuYikge1xuICAgICAgICAgICAgICByZXR1cm4gbmIubG93ZXI7XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgZGlyZWN0aW9uID0gZGlyO1xuICAgICAgICAgIG5leHRLZXlTdWZmaXggPSBkaXIgPT09ICduZXh0JyA/ICcnIDogc3VmZml4O1xuICAgICAgfVxuICAgICAgaW5pdERpcmVjdGlvbignbmV4dCcpO1xuICAgICAgdmFyIGMgPSBuZXcgd2hlcmVDbGF1c2UuQ29sbGVjdGlvbih3aGVyZUNsYXVzZSwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiBjcmVhdGVSYW5nZSh1cHBlck5lZWRsZXNbMF0sIGxvd2VyTmVlZGxlc1tuZWVkbGVzTGVuIC0gMV0gKyBzdWZmaXgpO1xuICAgICAgfSk7XG4gICAgICBjLl9vbmRpcmVjdGlvbmNoYW5nZSA9IGZ1bmN0aW9uIChkaXJlY3Rpb24pIHtcbiAgICAgICAgICBpbml0RGlyZWN0aW9uKGRpcmVjdGlvbik7XG4gICAgICB9O1xuICAgICAgdmFyIGZpcnN0UG9zc2libGVOZWVkbGUgPSAwO1xuICAgICAgYy5fYWRkQWxnb3JpdGhtKGZ1bmN0aW9uIChjdXJzb3IsIGFkdmFuY2UsIHJlc29sdmUpIHtcbiAgICAgICAgICB2YXIga2V5ID0gY3Vyc29yLmtleTtcbiAgICAgICAgICBpZiAodHlwZW9mIGtleSAhPT0gJ3N0cmluZycpXG4gICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICB2YXIgbG93ZXJLZXkgPSBsb3dlcihrZXkpO1xuICAgICAgICAgIGlmIChtYXRjaChsb3dlcktleSwgbG93ZXJOZWVkbGVzLCBmaXJzdFBvc3NpYmxlTmVlZGxlKSkge1xuICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIHZhciBsb3dlc3RQb3NzaWJsZUNhc2luZyA9IG51bGw7XG4gICAgICAgICAgICAgIGZvciAodmFyIGkgPSBmaXJzdFBvc3NpYmxlTmVlZGxlOyBpIDwgbmVlZGxlc0xlbjsgKytpKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgY2FzaW5nID0gbmV4dENhc2luZyhrZXksIGxvd2VyS2V5LCB1cHBlck5lZWRsZXNbaV0sIGxvd2VyTmVlZGxlc1tpXSwgY29tcGFyZSwgZGlyZWN0aW9uKTtcbiAgICAgICAgICAgICAgICAgIGlmIChjYXNpbmcgPT09IG51bGwgJiYgbG93ZXN0UG9zc2libGVDYXNpbmcgPT09IG51bGwpXG4gICAgICAgICAgICAgICAgICAgICAgZmlyc3RQb3NzaWJsZU5lZWRsZSA9IGkgKyAxO1xuICAgICAgICAgICAgICAgICAgZWxzZSBpZiAobG93ZXN0UG9zc2libGVDYXNpbmcgPT09IG51bGwgfHxcbiAgICAgICAgICAgICAgICAgICAgICBjb21wYXJlKGxvd2VzdFBvc3NpYmxlQ2FzaW5nLCBjYXNpbmcpID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAgIGxvd2VzdFBvc3NpYmxlQ2FzaW5nID0gY2FzaW5nO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGlmIChsb3dlc3RQb3NzaWJsZUNhc2luZyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgYWR2YW5jZShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlKGxvd2VzdFBvc3NpYmxlQ2FzaW5nICsgbmV4dEtleVN1ZmZpeCk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIGFkdmFuY2UocmVzb2x2ZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIGM7XG4gIH1cbiAgZnVuY3Rpb24gY3JlYXRlUmFuZ2UobG93ZXIsIHVwcGVyLCBsb3dlck9wZW4sIHVwcGVyT3Blbikge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgICB0eXBlOiAyICxcbiAgICAgICAgICBsb3dlcjogbG93ZXIsXG4gICAgICAgICAgdXBwZXI6IHVwcGVyLFxuICAgICAgICAgIGxvd2VyT3BlbjogbG93ZXJPcGVuLFxuICAgICAgICAgIHVwcGVyT3BlbjogdXBwZXJPcGVuLFxuICAgICAgfTtcbiAgfVxuICBmdW5jdGlvbiByYW5nZUVxdWFsKHZhbHVlKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICAgIHR5cGU6IDEgLFxuICAgICAgICAgIGxvd2VyOiB2YWx1ZSxcbiAgICAgICAgICB1cHBlcjogdmFsdWUsXG4gICAgICB9O1xuICB9XG5cbiAgdmFyIFdoZXJlQ2xhdXNlID0gIChmdW5jdGlvbiAoKSB7XG4gICAgICBmdW5jdGlvbiBXaGVyZUNsYXVzZSgpIHtcbiAgICAgIH1cbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShXaGVyZUNsYXVzZS5wcm90b3R5cGUsIFwiQ29sbGVjdGlvblwiLCB7XG4gICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHJldHVybiB0aGlzLl9jdHgudGFibGUuZGIuQ29sbGVjdGlvbjtcbiAgICAgICAgICB9LFxuICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgICAgfSk7XG4gICAgICBXaGVyZUNsYXVzZS5wcm90b3R5cGUuYmV0d2VlbiA9IGZ1bmN0aW9uIChsb3dlciwgdXBwZXIsIGluY2x1ZGVMb3dlciwgaW5jbHVkZVVwcGVyKSB7XG4gICAgICAgICAgaW5jbHVkZUxvd2VyID0gaW5jbHVkZUxvd2VyICE9PSBmYWxzZTtcbiAgICAgICAgICBpbmNsdWRlVXBwZXIgPSBpbmNsdWRlVXBwZXIgPT09IHRydWU7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgaWYgKHRoaXMuX2NtcChsb3dlciwgdXBwZXIpID4gMCB8fFxuICAgICAgICAgICAgICAgICAgKHRoaXMuX2NtcChsb3dlciwgdXBwZXIpID09PSAwICYmXG4gICAgICAgICAgICAgICAgICAgICAgKGluY2x1ZGVMb3dlciB8fCBpbmNsdWRlVXBwZXIpICYmXG4gICAgICAgICAgICAgICAgICAgICAgIShpbmNsdWRlTG93ZXIgJiYgaW5jbHVkZVVwcGVyKSkpXG4gICAgICAgICAgICAgICAgICByZXR1cm4gZW1wdHlDb2xsZWN0aW9uKHRoaXMpO1xuICAgICAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuQ29sbGVjdGlvbih0aGlzLCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gY3JlYXRlUmFuZ2UobG93ZXIsIHVwcGVyLCAhaW5jbHVkZUxvd2VyLCAhaW5jbHVkZVVwcGVyKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgICB9XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLmVxdWFscyA9IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgIGlmICh2YWx1ZSA9PSBudWxsKVxuICAgICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgICAgcmV0dXJuIG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgZnVuY3Rpb24gKCkgeyByZXR1cm4gcmFuZ2VFcXVhbCh2YWx1ZSk7IH0pO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5hYm92ZSA9IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgIGlmICh2YWx1ZSA9PSBudWxsKVxuICAgICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgICAgcmV0dXJuIG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgZnVuY3Rpb24gKCkgeyByZXR1cm4gY3JlYXRlUmFuZ2UodmFsdWUsIHVuZGVmaW5lZCwgdHJ1ZSk7IH0pO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5hYm92ZU9yRXF1YWwgPSBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICBpZiAodmFsdWUgPT0gbnVsbClcbiAgICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgSU5WQUxJRF9LRVlfQVJHVU1FTlQpO1xuICAgICAgICAgIHJldHVybiBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGNyZWF0ZVJhbmdlKHZhbHVlLCB1bmRlZmluZWQsIGZhbHNlKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBXaGVyZUNsYXVzZS5wcm90b3R5cGUuYmVsb3cgPSBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICBpZiAodmFsdWUgPT0gbnVsbClcbiAgICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgSU5WQUxJRF9LRVlfQVJHVU1FTlQpO1xuICAgICAgICAgIHJldHVybiBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGNyZWF0ZVJhbmdlKHVuZGVmaW5lZCwgdmFsdWUsIGZhbHNlLCB0cnVlKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBXaGVyZUNsYXVzZS5wcm90b3R5cGUuYmVsb3dPckVxdWFsID0gZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgaWYgKHZhbHVlID09IG51bGwpXG4gICAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuQ29sbGVjdGlvbih0aGlzLCBmdW5jdGlvbiAoKSB7IHJldHVybiBjcmVhdGVSYW5nZSh1bmRlZmluZWQsIHZhbHVlKTsgfSk7XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLnN0YXJ0c1dpdGggPSBmdW5jdGlvbiAoc3RyKSB7XG4gICAgICAgICAgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBTVFJJTkdfRVhQRUNURUQpO1xuICAgICAgICAgIHJldHVybiB0aGlzLmJldHdlZW4oc3RyLCBzdHIgKyBtYXhTdHJpbmcsIHRydWUsIHRydWUpO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5zdGFydHNXaXRoSWdub3JlQ2FzZSA9IGZ1bmN0aW9uIChzdHIpIHtcbiAgICAgICAgICBpZiAoc3RyID09PSAnJylcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXMuc3RhcnRzV2l0aChzdHIpO1xuICAgICAgICAgIHJldHVybiBhZGRJZ25vcmVDYXNlQWxnb3JpdGhtKHRoaXMsIGZ1bmN0aW9uICh4LCBhKSB7IHJldHVybiB4LmluZGV4T2YoYVswXSkgPT09IDA7IH0sIFtzdHJdLCBtYXhTdHJpbmcpO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5lcXVhbHNJZ25vcmVDYXNlID0gZnVuY3Rpb24gKHN0cikge1xuICAgICAgICAgIHJldHVybiBhZGRJZ25vcmVDYXNlQWxnb3JpdGhtKHRoaXMsIGZ1bmN0aW9uICh4LCBhKSB7IHJldHVybiB4ID09PSBhWzBdOyB9LCBbc3RyXSwgJycpO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5hbnlPZklnbm9yZUNhc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIHNldCA9IGdldEFycmF5T2YuYXBwbHkoTk9fQ0hBUl9BUlJBWSwgYXJndW1lbnRzKTtcbiAgICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgcmV0dXJuIGVtcHR5Q29sbGVjdGlvbih0aGlzKTtcbiAgICAgICAgICByZXR1cm4gYWRkSWdub3JlQ2FzZUFsZ29yaXRobSh0aGlzLCBmdW5jdGlvbiAoeCwgYSkgeyByZXR1cm4gYS5pbmRleE9mKHgpICE9PSAtMTsgfSwgc2V0LCAnJyk7XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLnN0YXJ0c1dpdGhBbnlPZklnbm9yZUNhc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIHNldCA9IGdldEFycmF5T2YuYXBwbHkoTk9fQ0hBUl9BUlJBWSwgYXJndW1lbnRzKTtcbiAgICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgcmV0dXJuIGVtcHR5Q29sbGVjdGlvbih0aGlzKTtcbiAgICAgICAgICByZXR1cm4gYWRkSWdub3JlQ2FzZUFsZ29yaXRobSh0aGlzLCBmdW5jdGlvbiAoeCwgYSkgeyByZXR1cm4gYS5zb21lKGZ1bmN0aW9uIChuKSB7IHJldHVybiB4LmluZGV4T2YobikgPT09IDA7IH0pOyB9LCBzZXQsIG1heFN0cmluZyk7XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLmFueU9mID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgdmFyIHNldCA9IGdldEFycmF5T2YuYXBwbHkoTk9fQ0hBUl9BUlJBWSwgYXJndW1lbnRzKTtcbiAgICAgICAgICB2YXIgY29tcGFyZSA9IHRoaXMuX2NtcDtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzZXQuc29ydChjb21wYXJlKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgSU5WQUxJRF9LRVlfQVJHVU1FTlQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgcmV0dXJuIGVtcHR5Q29sbGVjdGlvbih0aGlzKTtcbiAgICAgICAgICB2YXIgYyA9IG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICByZXR1cm4gY3JlYXRlUmFuZ2Uoc2V0WzBdLCBzZXRbc2V0Lmxlbmd0aCAtIDFdKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBjLl9vbmRpcmVjdGlvbmNoYW5nZSA9IGZ1bmN0aW9uIChkaXJlY3Rpb24pIHtcbiAgICAgICAgICAgICAgY29tcGFyZSA9IGRpcmVjdGlvbiA9PT0gJ25leHQnID8gX3RoaXMuX2FzY2VuZGluZyA6IF90aGlzLl9kZXNjZW5kaW5nO1xuICAgICAgICAgICAgICBzZXQuc29ydChjb21wYXJlKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIHZhciBpID0gMDtcbiAgICAgICAgICBjLl9hZGRBbGdvcml0aG0oZnVuY3Rpb24gKGN1cnNvciwgYWR2YW5jZSwgcmVzb2x2ZSkge1xuICAgICAgICAgICAgICB2YXIga2V5ID0gY3Vyc29yLmtleTtcbiAgICAgICAgICAgICAgd2hpbGUgKGNvbXBhcmUoa2V5LCBzZXRbaV0pID4gMCkge1xuICAgICAgICAgICAgICAgICAgKytpO1xuICAgICAgICAgICAgICAgICAgaWYgKGkgPT09IHNldC5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICBhZHZhbmNlKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBpZiAoY29tcGFyZShrZXksIHNldFtpXSkgPT09IDApIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgYWR2YW5jZShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlKHNldFtpXSk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHJldHVybiBjO1xuICAgICAgfTtcbiAgICAgIFdoZXJlQ2xhdXNlLnByb3RvdHlwZS5ub3RFcXVhbCA9IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgIHJldHVybiB0aGlzLmluQW55UmFuZ2UoW1xuICAgICAgICAgICAgICBbbWluS2V5LCB2YWx1ZV0sXG4gICAgICAgICAgICAgIFt2YWx1ZSwgdGhpcy5kYi5fbWF4S2V5XSxcbiAgICAgICAgICBdLCB7IGluY2x1ZGVMb3dlcnM6IGZhbHNlLCBpbmNsdWRlVXBwZXJzOiBmYWxzZSB9KTtcbiAgICAgIH07XG4gICAgICBXaGVyZUNsYXVzZS5wcm90b3R5cGUubm9uZU9mID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHZhciBzZXQgPSBnZXRBcnJheU9mLmFwcGx5KE5PX0NIQVJfQVJSQVksIGFyZ3VtZW50cyk7XG4gICAgICAgICAgaWYgKHNldC5sZW5ndGggPT09IDApXG4gICAgICAgICAgICAgIHJldHVybiBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMpO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHNldC5zb3J0KHRoaXMuX2FzY2VuZGluZyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIHJhbmdlcyA9IHNldC5yZWR1Y2UoZnVuY3Rpb24gKHJlcywgdmFsKSB7XG4gICAgICAgICAgICAgIHJldHVybiByZXMgPyByZXMuY29uY2F0KFtbcmVzW3Jlcy5sZW5ndGggLSAxXVsxXSwgdmFsXV0pIDogW1ttaW5LZXksIHZhbF1dO1xuICAgICAgICAgIH0sIG51bGwpO1xuICAgICAgICAgIHJhbmdlcy5wdXNoKFtzZXRbc2V0Lmxlbmd0aCAtIDFdLCB0aGlzLmRiLl9tYXhLZXldKTtcbiAgICAgICAgICByZXR1cm4gdGhpcy5pbkFueVJhbmdlKHJhbmdlcywge1xuICAgICAgICAgICAgICBpbmNsdWRlTG93ZXJzOiBmYWxzZSxcbiAgICAgICAgICAgICAgaW5jbHVkZVVwcGVyczogZmFsc2UsXG4gICAgICAgICAgfSk7XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLmluQW55UmFuZ2UgPSBmdW5jdGlvbiAocmFuZ2VzLCBvcHRpb25zKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICB2YXIgY21wID0gdGhpcy5fY21wLCBhc2NlbmRpbmcgPSB0aGlzLl9hc2NlbmRpbmcsIGRlc2NlbmRpbmcgPSB0aGlzLl9kZXNjZW5kaW5nLCBtaW4gPSB0aGlzLl9taW4sIG1heCA9IHRoaXMuX21heDtcbiAgICAgICAgICBpZiAocmFuZ2VzLmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgcmV0dXJuIGVtcHR5Q29sbGVjdGlvbih0aGlzKTtcbiAgICAgICAgICBpZiAoIXJhbmdlcy5ldmVyeShmdW5jdGlvbiAocmFuZ2UpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHJhbmdlWzBdICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgICAgICAgICAgIHJhbmdlWzFdICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgICAgICAgICAgIGFzY2VuZGluZyhyYW5nZVswXSwgcmFuZ2VbMV0pIDw9IDA7XG4gICAgICAgICAgfSkpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgJ0ZpcnN0IGFyZ3VtZW50IHRvIGluQW55UmFuZ2UoKSBtdXN0IGJlIGFuIEFycmF5IG9mIHR3by12YWx1ZSBBcnJheXMgW2xvd2VyLHVwcGVyXSB3aGVyZSB1cHBlciBtdXN0IG5vdCBiZSBsb3dlciB0aGFuIGxvd2VyJywgZXhjZXB0aW9ucy5JbnZhbGlkQXJndW1lbnQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgaW5jbHVkZUxvd2VycyA9ICFvcHRpb25zIHx8IG9wdGlvbnMuaW5jbHVkZUxvd2VycyAhPT0gZmFsc2U7XG4gICAgICAgICAgdmFyIGluY2x1ZGVVcHBlcnMgPSBvcHRpb25zICYmIG9wdGlvbnMuaW5jbHVkZVVwcGVycyA9PT0gdHJ1ZTtcbiAgICAgICAgICBmdW5jdGlvbiBhZGRSYW5nZShyYW5nZXMsIG5ld1JhbmdlKSB7XG4gICAgICAgICAgICAgIHZhciBpID0gMCwgbCA9IHJhbmdlcy5sZW5ndGg7XG4gICAgICAgICAgICAgIGZvciAoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgcmFuZ2UgPSByYW5nZXNbaV07XG4gICAgICAgICAgICAgICAgICBpZiAoY21wKG5ld1JhbmdlWzBdLCByYW5nZVsxXSkgPCAwICYmIGNtcChuZXdSYW5nZVsxXSwgcmFuZ2VbMF0pID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAgIHJhbmdlWzBdID0gbWluKHJhbmdlWzBdLCBuZXdSYW5nZVswXSk7XG4gICAgICAgICAgICAgICAgICAgICAgcmFuZ2VbMV0gPSBtYXgocmFuZ2VbMV0sIG5ld1JhbmdlWzFdKTtcbiAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBpZiAoaSA9PT0gbClcbiAgICAgICAgICAgICAgICAgIHJhbmdlcy5wdXNoKG5ld1JhbmdlKTtcbiAgICAgICAgICAgICAgcmV0dXJuIHJhbmdlcztcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIHNvcnREaXJlY3Rpb24gPSBhc2NlbmRpbmc7XG4gICAgICAgICAgZnVuY3Rpb24gcmFuZ2VTb3J0ZXIoYSwgYikge1xuICAgICAgICAgICAgICByZXR1cm4gc29ydERpcmVjdGlvbihhWzBdLCBiWzBdKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIHNldDtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzZXQgPSByYW5nZXMucmVkdWNlKGFkZFJhbmdlLCBbXSk7XG4gICAgICAgICAgICAgIHNldC5zb3J0KHJhbmdlU29ydGVyKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY2F0Y2ggKGV4KSB7XG4gICAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIHJhbmdlUG9zID0gMDtcbiAgICAgICAgICB2YXIga2V5SXNCZXlvbmRDdXJyZW50RW50cnkgPSBpbmNsdWRlVXBwZXJzXG4gICAgICAgICAgICAgID8gZnVuY3Rpb24gKGtleSkgeyByZXR1cm4gYXNjZW5kaW5nKGtleSwgc2V0W3JhbmdlUG9zXVsxXSkgPiAwOyB9XG4gICAgICAgICAgICAgIDogZnVuY3Rpb24gKGtleSkgeyByZXR1cm4gYXNjZW5kaW5nKGtleSwgc2V0W3JhbmdlUG9zXVsxXSkgPj0gMDsgfTtcbiAgICAgICAgICB2YXIga2V5SXNCZWZvcmVDdXJyZW50RW50cnkgPSBpbmNsdWRlTG93ZXJzXG4gICAgICAgICAgICAgID8gZnVuY3Rpb24gKGtleSkgeyByZXR1cm4gZGVzY2VuZGluZyhrZXksIHNldFtyYW5nZVBvc11bMF0pID4gMDsgfVxuICAgICAgICAgICAgICA6IGZ1bmN0aW9uIChrZXkpIHsgcmV0dXJuIGRlc2NlbmRpbmcoa2V5LCBzZXRbcmFuZ2VQb3NdWzBdKSA+PSAwOyB9O1xuICAgICAgICAgIGZ1bmN0aW9uIGtleVdpdGhpbkN1cnJlbnRSYW5nZShrZXkpIHtcbiAgICAgICAgICAgICAgcmV0dXJuICFrZXlJc0JleW9uZEN1cnJlbnRFbnRyeShrZXkpICYmICFrZXlJc0JlZm9yZUN1cnJlbnRFbnRyeShrZXkpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgY2hlY2tLZXkgPSBrZXlJc0JleW9uZEN1cnJlbnRFbnRyeTtcbiAgICAgICAgICB2YXIgYyA9IG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICByZXR1cm4gY3JlYXRlUmFuZ2Uoc2V0WzBdWzBdLCBzZXRbc2V0Lmxlbmd0aCAtIDFdWzFdLCAhaW5jbHVkZUxvd2VycywgIWluY2x1ZGVVcHBlcnMpO1xuICAgICAgICAgIH0pO1xuICAgICAgICAgIGMuX29uZGlyZWN0aW9uY2hhbmdlID0gZnVuY3Rpb24gKGRpcmVjdGlvbikge1xuICAgICAgICAgICAgICBpZiAoZGlyZWN0aW9uID09PSAnbmV4dCcpIHtcbiAgICAgICAgICAgICAgICAgIGNoZWNrS2V5ID0ga2V5SXNCZXlvbmRDdXJyZW50RW50cnk7XG4gICAgICAgICAgICAgICAgICBzb3J0RGlyZWN0aW9uID0gYXNjZW5kaW5nO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgY2hlY2tLZXkgPSBrZXlJc0JlZm9yZUN1cnJlbnRFbnRyeTtcbiAgICAgICAgICAgICAgICAgIHNvcnREaXJlY3Rpb24gPSBkZXNjZW5kaW5nO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHNldC5zb3J0KHJhbmdlU29ydGVyKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIGMuX2FkZEFsZ29yaXRobShmdW5jdGlvbiAoY3Vyc29yLCBhZHZhbmNlLCByZXNvbHZlKSB7XG4gICAgICAgICAgICAgIHZhciBrZXkgPSBjdXJzb3Iua2V5O1xuICAgICAgICAgICAgICB3aGlsZSAoY2hlY2tLZXkoa2V5KSkge1xuICAgICAgICAgICAgICAgICAgKytyYW5nZVBvcztcbiAgICAgICAgICAgICAgICAgIGlmIChyYW5nZVBvcyA9PT0gc2V0Lmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICAgIGFkdmFuY2UocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGlmIChrZXlXaXRoaW5DdXJyZW50UmFuZ2Uoa2V5KSkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSBpZiAoX3RoaXMuX2NtcChrZXksIHNldFtyYW5nZVBvc11bMV0pID09PSAwIHx8XG4gICAgICAgICAgICAgICAgICBfdGhpcy5fY21wKGtleSwgc2V0W3JhbmdlUG9zXVswXSkgPT09IDApIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIGFkdmFuY2UoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChzb3J0RGlyZWN0aW9uID09PSBhc2NlbmRpbmcpXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZShzZXRbcmFuZ2VQb3NdWzBdKTtcbiAgICAgICAgICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZShzZXRbcmFuZ2VQb3NdWzFdKTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcmV0dXJuIGM7XG4gICAgICB9O1xuICAgICAgV2hlcmVDbGF1c2UucHJvdG90eXBlLnN0YXJ0c1dpdGhBbnlPZiA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgc2V0ID0gZ2V0QXJyYXlPZi5hcHBseShOT19DSEFSX0FSUkFZLCBhcmd1bWVudHMpO1xuICAgICAgICAgIGlmICghc2V0LmV2ZXJ5KGZ1bmN0aW9uIChzKSB7IHJldHVybiB0eXBlb2YgcyA9PT0gJ3N0cmluZyc7IH0pKSB7XG4gICAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsICdzdGFydHNXaXRoQW55T2YoKSBvbmx5IHdvcmtzIHdpdGggc3RyaW5ncycpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgICAgcmV0dXJuIGVtcHR5Q29sbGVjdGlvbih0aGlzKTtcbiAgICAgICAgICByZXR1cm4gdGhpcy5pbkFueVJhbmdlKHNldC5tYXAoZnVuY3Rpb24gKHN0cikgeyByZXR1cm4gW3N0ciwgc3RyICsgbWF4U3RyaW5nXTsgfSkpO1xuICAgICAgfTtcbiAgICAgIHJldHVybiBXaGVyZUNsYXVzZTtcbiAgfSgpKTtcblxuICBmdW5jdGlvbiBjcmVhdGVXaGVyZUNsYXVzZUNvbnN0cnVjdG9yKGRiKSB7XG4gICAgICByZXR1cm4gbWFrZUNsYXNzQ29uc3RydWN0b3IoV2hlcmVDbGF1c2UucHJvdG90eXBlLCBmdW5jdGlvbiBXaGVyZUNsYXVzZSh0YWJsZSwgaW5kZXgsIG9yQ29sbGVjdGlvbikge1xuICAgICAgICAgIHRoaXMuZGIgPSBkYjtcbiAgICAgICAgICB0aGlzLl9jdHggPSB7XG4gICAgICAgICAgICAgIHRhYmxlOiB0YWJsZSxcbiAgICAgICAgICAgICAgaW5kZXg6IGluZGV4ID09PSAnOmlkJyA/IG51bGwgOiBpbmRleCxcbiAgICAgICAgICAgICAgb3I6IG9yQ29sbGVjdGlvbixcbiAgICAgICAgICB9O1xuICAgICAgICAgIHRoaXMuX2NtcCA9IHRoaXMuX2FzY2VuZGluZyA9IGNtcDtcbiAgICAgICAgICB0aGlzLl9kZXNjZW5kaW5nID0gZnVuY3Rpb24gKGEsIGIpIHsgcmV0dXJuIGNtcChiLCBhKTsgfTtcbiAgICAgICAgICB0aGlzLl9tYXggPSBmdW5jdGlvbiAoYSwgYikgeyByZXR1cm4gKGNtcChhLCBiKSA+IDAgPyBhIDogYik7IH07XG4gICAgICAgICAgdGhpcy5fbWluID0gZnVuY3Rpb24gKGEsIGIpIHsgcmV0dXJuIChjbXAoYSwgYikgPCAwID8gYSA6IGIpOyB9O1xuICAgICAgICAgIHRoaXMuX0lEQktleVJhbmdlID0gZGIuX2RlcHMuSURCS2V5UmFuZ2U7XG4gICAgICAgICAgaWYgKCF0aGlzLl9JREJLZXlSYW5nZSlcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuTWlzc2luZ0FQSSgpO1xuICAgICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KSB7XG4gICAgICByZXR1cm4gd3JhcChmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgICAgICBwcmV2ZW50RGVmYXVsdChldmVudCk7XG4gICAgICAgICAgcmVqZWN0KGV2ZW50LnRhcmdldC5lcnJvcik7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gcHJldmVudERlZmF1bHQoZXZlbnQpIHtcbiAgICAgIGlmIChldmVudC5zdG9wUHJvcGFnYXRpb24pXG4gICAgICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBpZiAoZXZlbnQucHJldmVudERlZmF1bHQpXG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgfVxuXG4gIHZhciBERVhJRV9TVE9SQUdFX01VVEFURURfRVZFTlRfTkFNRSA9ICdzdG9yYWdlbXV0YXRlZCc7XG4gIHZhciBTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUgPSAneC1zdG9yYWdlbXV0YXRlZC0xJztcbiAgdmFyIGdsb2JhbEV2ZW50cyA9IEV2ZW50cyhudWxsLCBERVhJRV9TVE9SQUdFX01VVEFURURfRVZFTlRfTkFNRSk7XG5cbiAgdmFyIFRyYW5zYWN0aW9uID0gIChmdW5jdGlvbiAoKSB7XG4gICAgICBmdW5jdGlvbiBUcmFuc2FjdGlvbigpIHtcbiAgICAgIH1cbiAgICAgIFRyYW5zYWN0aW9uLnByb3RvdHlwZS5fbG9jayA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBhc3NlcnQoIVBTRC5nbG9iYWwpO1xuICAgICAgICAgICsrdGhpcy5fcmVjdWxvY2s7XG4gICAgICAgICAgaWYgKHRoaXMuX3JlY3Vsb2NrID09PSAxICYmICFQU0QuZ2xvYmFsKVxuICAgICAgICAgICAgICBQU0QubG9ja093bmVyRm9yID0gdGhpcztcbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICBUcmFuc2FjdGlvbi5wcm90b3R5cGUuX3VubG9jayA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBhc3NlcnQoIVBTRC5nbG9iYWwpO1xuICAgICAgICAgIGlmICgtLXRoaXMuX3JlY3Vsb2NrID09PSAwKSB7XG4gICAgICAgICAgICAgIGlmICghUFNELmdsb2JhbClcbiAgICAgICAgICAgICAgICAgIFBTRC5sb2NrT3duZXJGb3IgPSBudWxsO1xuICAgICAgICAgICAgICB3aGlsZSAodGhpcy5fYmxvY2tlZEZ1bmNzLmxlbmd0aCA+IDAgJiYgIXRoaXMuX2xvY2tlZCgpKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgZm5BbmRQU0QgPSB0aGlzLl9ibG9ja2VkRnVuY3Muc2hpZnQoKTtcbiAgICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgICAgdXNlUFNEKGZuQW5kUFNEWzFdLCBmbkFuZFBTRFswXSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBjYXRjaCAoZSkgeyB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICB9O1xuICAgICAgVHJhbnNhY3Rpb24ucHJvdG90eXBlLl9sb2NrZWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3JlY3Vsb2NrICYmIFBTRC5sb2NrT3duZXJGb3IgIT09IHRoaXM7XG4gICAgICB9O1xuICAgICAgVHJhbnNhY3Rpb24ucHJvdG90eXBlLmNyZWF0ZSA9IGZ1bmN0aW9uIChpZGJ0cmFucykge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgaWYgKCF0aGlzLm1vZGUpXG4gICAgICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgICAgIHZhciBpZGJkYiA9IHRoaXMuZGIuaWRiZGI7XG4gICAgICAgICAgdmFyIGRiT3BlbkVycm9yID0gdGhpcy5kYi5fc3RhdGUuZGJPcGVuRXJyb3I7XG4gICAgICAgICAgYXNzZXJ0KCF0aGlzLmlkYnRyYW5zKTtcbiAgICAgICAgICBpZiAoIWlkYnRyYW5zICYmICFpZGJkYikge1xuICAgICAgICAgICAgICBzd2l0Y2ggKGRiT3BlbkVycm9yICYmIGRiT3BlbkVycm9yLm5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIGNhc2UgJ0RhdGFiYXNlQ2xvc2VkRXJyb3InOlxuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKGRiT3BlbkVycm9yKTtcbiAgICAgICAgICAgICAgICAgIGNhc2UgJ01pc3NpbmdBUElFcnJvcic6XG4gICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuTWlzc2luZ0FQSShkYk9wZW5FcnJvci5tZXNzYWdlLCBkYk9wZW5FcnJvcik7XG4gICAgICAgICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk9wZW5GYWlsZWQoZGJPcGVuRXJyb3IpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmICghdGhpcy5hY3RpdmUpXG4gICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlRyYW5zYWN0aW9uSW5hY3RpdmUoKTtcbiAgICAgICAgICBhc3NlcnQodGhpcy5fY29tcGxldGlvbi5fc3RhdGUgPT09IG51bGwpO1xuICAgICAgICAgIGlkYnRyYW5zID0gdGhpcy5pZGJ0cmFucyA9XG4gICAgICAgICAgICAgIGlkYnRyYW5zIHx8XG4gICAgICAgICAgICAgICAgICAodGhpcy5kYi5jb3JlXG4gICAgICAgICAgICAgICAgICAgICAgPyB0aGlzLmRiLmNvcmUudHJhbnNhY3Rpb24odGhpcy5zdG9yZU5hbWVzLCB0aGlzLm1vZGUsIHsgZHVyYWJpbGl0eTogdGhpcy5jaHJvbWVUcmFuc2FjdGlvbkR1cmFiaWxpdHkgfSlcbiAgICAgICAgICAgICAgICAgICAgICA6IGlkYmRiLnRyYW5zYWN0aW9uKHRoaXMuc3RvcmVOYW1lcywgdGhpcy5tb2RlLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGR1cmFiaWxpdHk6IHRoaXMuY2hyb21lVHJhbnNhY3Rpb25EdXJhYmlsaXR5LFxuICAgICAgICAgICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICBpZGJ0cmFucy5vbmVycm9yID0gd3JhcChmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgcHJldmVudERlZmF1bHQoZXYpO1xuICAgICAgICAgICAgICBfdGhpcy5fcmVqZWN0KGlkYnRyYW5zLmVycm9yKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBpZGJ0cmFucy5vbmFib3J0ID0gd3JhcChmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgcHJldmVudERlZmF1bHQoZXYpO1xuICAgICAgICAgICAgICBfdGhpcy5hY3RpdmUgJiYgX3RoaXMuX3JlamVjdChuZXcgZXhjZXB0aW9ucy5BYm9ydChpZGJ0cmFucy5lcnJvcikpO1xuICAgICAgICAgICAgICBfdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgX3RoaXMub24oJ2Fib3J0JykuZmlyZShldik7XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgaWRidHJhbnMub25jb21wbGV0ZSA9IHdyYXAoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICBfdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgX3RoaXMuX3Jlc29sdmUoKTtcbiAgICAgICAgICAgICAgaWYgKCdtdXRhdGVkUGFydHMnIGluIGlkYnRyYW5zKSB7XG4gICAgICAgICAgICAgICAgICBnbG9iYWxFdmVudHMuc3RvcmFnZW11dGF0ZWQuZmlyZShpZGJ0cmFuc1snbXV0YXRlZFBhcnRzJ10pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICB9O1xuICAgICAgVHJhbnNhY3Rpb24ucHJvdG90eXBlLl9wcm9taXNlID0gZnVuY3Rpb24gKG1vZGUsIGZuLCBiV3JpdGVMb2NrKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICBpZiAobW9kZSA9PT0gJ3JlYWR3cml0ZScgJiYgdGhpcy5tb2RlICE9PSAncmVhZHdyaXRlJylcbiAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5SZWFkT25seSgnVHJhbnNhY3Rpb24gaXMgcmVhZG9ubHknKSk7XG4gICAgICAgICAgaWYgKCF0aGlzLmFjdGl2ZSlcbiAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5UcmFuc2FjdGlvbkluYWN0aXZlKCkpO1xuICAgICAgICAgIGlmICh0aGlzLl9sb2NrZWQoKSkge1xuICAgICAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICBfdGhpcy5fYmxvY2tlZEZ1bmNzLnB1c2goW1xuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgX3RoaXMuX3Byb21pc2UobW9kZSwgZm4sIGJXcml0ZUxvY2spLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFBTRCxcbiAgICAgICAgICAgICAgICAgIF0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSBpZiAoYldyaXRlTG9jaykge1xuICAgICAgICAgICAgICByZXR1cm4gbmV3U2NvcGUoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgdmFyIHAgPSBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgICBfdGhpcy5fbG9jaygpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBydiA9IGZuKHJlc29sdmUsIHJlamVjdCwgX3RoaXMpO1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChydiAmJiBydi50aGVuKVxuICAgICAgICAgICAgICAgICAgICAgICAgICBydi50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIHAuZmluYWxseShmdW5jdGlvbiAoKSB7IHJldHVybiBfdGhpcy5fdW5sb2NrKCk7IH0pO1xuICAgICAgICAgICAgICAgICAgcC5fbGliID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBwO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIHZhciBwID0gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICB2YXIgcnYgPSBmbihyZXNvbHZlLCByZWplY3QsIF90aGlzKTtcbiAgICAgICAgICAgICAgICAgIGlmIChydiAmJiBydi50aGVuKVxuICAgICAgICAgICAgICAgICAgICAgIHJ2LnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIHAuX2xpYiA9IHRydWU7XG4gICAgICAgICAgICAgIHJldHVybiBwO1xuICAgICAgICAgIH1cbiAgICAgIH07XG4gICAgICBUcmFuc2FjdGlvbi5wcm90b3R5cGUuX3Jvb3QgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMucGFyZW50ID8gdGhpcy5wYXJlbnQuX3Jvb3QoKSA6IHRoaXM7XG4gICAgICB9O1xuICAgICAgVHJhbnNhY3Rpb24ucHJvdG90eXBlLndhaXRGb3IgPSBmdW5jdGlvbiAocHJvbWlzZUxpa2UpIHtcbiAgICAgICAgICB2YXIgcm9vdCA9IHRoaXMuX3Jvb3QoKTtcbiAgICAgICAgICB2YXIgcHJvbWlzZSA9IERleGllUHJvbWlzZS5yZXNvbHZlKHByb21pc2VMaWtlKTtcbiAgICAgICAgICBpZiAocm9vdC5fd2FpdGluZ0Zvcikge1xuICAgICAgICAgICAgICByb290Ll93YWl0aW5nRm9yID0gcm9vdC5fd2FpdGluZ0Zvci50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHByb21pc2U7IH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgcm9vdC5fd2FpdGluZ0ZvciA9IHByb21pc2U7XG4gICAgICAgICAgICAgIHJvb3QuX3dhaXRpbmdRdWV1ZSA9IFtdO1xuICAgICAgICAgICAgICB2YXIgc3RvcmUgPSByb290LmlkYnRyYW5zLm9iamVjdFN0b3JlKHJvb3Quc3RvcmVOYW1lc1swXSk7XG4gICAgICAgICAgICAgIChmdW5jdGlvbiBzcGluKCkge1xuICAgICAgICAgICAgICAgICAgKytyb290Ll9zcGluQ291bnQ7XG4gICAgICAgICAgICAgICAgICB3aGlsZSAocm9vdC5fd2FpdGluZ1F1ZXVlLmxlbmd0aClcbiAgICAgICAgICAgICAgICAgICAgICByb290Ll93YWl0aW5nUXVldWUuc2hpZnQoKSgpO1xuICAgICAgICAgICAgICAgICAgaWYgKHJvb3QuX3dhaXRpbmdGb3IpXG4gICAgICAgICAgICAgICAgICAgICAgc3RvcmUuZ2V0KC1JbmZpbml0eSkub25zdWNjZXNzID0gc3BpbjtcbiAgICAgICAgICAgICAgfSkoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdmFyIGN1cnJlbnRXYWl0UHJvbWlzZSA9IHJvb3QuX3dhaXRpbmdGb3I7XG4gICAgICAgICAgcmV0dXJuIG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICBwcm9taXNlXG4gICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7IHJldHVybiByb290Ll93YWl0aW5nUXVldWUucHVzaCh3cmFwKHJlc29sdmUuYmluZChudWxsLCByZXMpKSk7IH0sIGZ1bmN0aW9uIChlcnIpIHsgcmV0dXJuIHJvb3QuX3dhaXRpbmdRdWV1ZS5wdXNoKHdyYXAocmVqZWN0LmJpbmQobnVsbCwgZXJyKSkpOyB9KVxuICAgICAgICAgICAgICAgICAgLmZpbmFsbHkoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgaWYgKHJvb3QuX3dhaXRpbmdGb3IgPT09IGN1cnJlbnRXYWl0UHJvbWlzZSkge1xuICAgICAgICAgICAgICAgICAgICAgIHJvb3QuX3dhaXRpbmdGb3IgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgIH07XG4gICAgICBUcmFuc2FjdGlvbi5wcm90b3R5cGUuYWJvcnQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgaWYgKHRoaXMuYWN0aXZlKSB7XG4gICAgICAgICAgICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgIGlmICh0aGlzLmlkYnRyYW5zKVxuICAgICAgICAgICAgICAgICAgdGhpcy5pZGJ0cmFucy5hYm9ydCgpO1xuICAgICAgICAgICAgICB0aGlzLl9yZWplY3QobmV3IGV4Y2VwdGlvbnMuQWJvcnQoKSk7XG4gICAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIFRyYW5zYWN0aW9uLnByb3RvdHlwZS50YWJsZSA9IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICB2YXIgbWVtb2l6ZWRUYWJsZXMgPSB0aGlzLl9tZW1vaXplZFRhYmxlcyB8fCAodGhpcy5fbWVtb2l6ZWRUYWJsZXMgPSB7fSk7XG4gICAgICAgICAgaWYgKGhhc093bihtZW1vaXplZFRhYmxlcywgdGFibGVOYW1lKSlcbiAgICAgICAgICAgICAgcmV0dXJuIG1lbW9pemVkVGFibGVzW3RhYmxlTmFtZV07XG4gICAgICAgICAgdmFyIHRhYmxlU2NoZW1hID0gdGhpcy5zY2hlbWFbdGFibGVOYW1lXTtcbiAgICAgICAgICBpZiAoIXRhYmxlU2NoZW1hKSB7XG4gICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk5vdEZvdW5kKCdUYWJsZSAnICsgdGFibGVOYW1lICsgJyBub3QgcGFydCBvZiB0cmFuc2FjdGlvbicpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgdHJhbnNhY3Rpb25Cb3VuZFRhYmxlID0gbmV3IHRoaXMuZGIuVGFibGUodGFibGVOYW1lLCB0YWJsZVNjaGVtYSwgdGhpcyk7XG4gICAgICAgICAgdHJhbnNhY3Rpb25Cb3VuZFRhYmxlLmNvcmUgPSB0aGlzLmRiLmNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICBtZW1vaXplZFRhYmxlc1t0YWJsZU5hbWVdID0gdHJhbnNhY3Rpb25Cb3VuZFRhYmxlO1xuICAgICAgICAgIHJldHVybiB0cmFuc2FjdGlvbkJvdW5kVGFibGU7XG4gICAgICB9O1xuICAgICAgcmV0dXJuIFRyYW5zYWN0aW9uO1xuICB9KCkpO1xuXG4gIGZ1bmN0aW9uIGNyZWF0ZVRyYW5zYWN0aW9uQ29uc3RydWN0b3IoZGIpIHtcbiAgICAgIHJldHVybiBtYWtlQ2xhc3NDb25zdHJ1Y3RvcihUcmFuc2FjdGlvbi5wcm90b3R5cGUsIGZ1bmN0aW9uIFRyYW5zYWN0aW9uKG1vZGUsIHN0b3JlTmFtZXMsIGRic2NoZW1hLCBjaHJvbWVUcmFuc2FjdGlvbkR1cmFiaWxpdHksIHBhcmVudCkge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgaWYgKG1vZGUgIT09ICdyZWFkb25seScpXG4gICAgICAgICAgICAgIHN0b3JlTmFtZXMuZm9yRWFjaChmdW5jdGlvbiAoc3RvcmVOYW1lKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgX2E7XG4gICAgICAgICAgICAgICAgICB2YXIgeVByb3BzID0gKF9hID0gZGJzY2hlbWFbc3RvcmVOYW1lXSkgPT09IG51bGwgfHwgX2EgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9hLnlQcm9wcztcbiAgICAgICAgICAgICAgICAgIGlmICh5UHJvcHMpXG4gICAgICAgICAgICAgICAgICAgICAgc3RvcmVOYW1lcyA9IHN0b3JlTmFtZXMuY29uY2F0KHlQcm9wcy5tYXAoZnVuY3Rpb24gKHApIHsgcmV0dXJuIHAudXBkYXRlc1RhYmxlOyB9KSk7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMuZGIgPSBkYjtcbiAgICAgICAgICB0aGlzLm1vZGUgPSBtb2RlO1xuICAgICAgICAgIHRoaXMuc3RvcmVOYW1lcyA9IHN0b3JlTmFtZXM7XG4gICAgICAgICAgdGhpcy5zY2hlbWEgPSBkYnNjaGVtYTtcbiAgICAgICAgICB0aGlzLmNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eSA9IGNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eTtcbiAgICAgICAgICB0aGlzLmlkYnRyYW5zID0gbnVsbDtcbiAgICAgICAgICB0aGlzLm9uID0gRXZlbnRzKHRoaXMsICdjb21wbGV0ZScsICdlcnJvcicsICdhYm9ydCcpO1xuICAgICAgICAgIHRoaXMucGFyZW50ID0gcGFyZW50IHx8IG51bGw7XG4gICAgICAgICAgdGhpcy5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuX3JlY3Vsb2NrID0gMDtcbiAgICAgICAgICB0aGlzLl9ibG9ja2VkRnVuY3MgPSBbXTtcbiAgICAgICAgICB0aGlzLl9yZXNvbHZlID0gbnVsbDtcbiAgICAgICAgICB0aGlzLl9yZWplY3QgPSBudWxsO1xuICAgICAgICAgIHRoaXMuX3dhaXRpbmdGb3IgPSBudWxsO1xuICAgICAgICAgIHRoaXMuX3dhaXRpbmdRdWV1ZSA9IG51bGw7XG4gICAgICAgICAgdGhpcy5fc3BpbkNvdW50ID0gMDtcbiAgICAgICAgICB0aGlzLl9jb21wbGV0aW9uID0gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgIF90aGlzLl9yZXNvbHZlID0gcmVzb2x2ZTtcbiAgICAgICAgICAgICAgX3RoaXMuX3JlamVjdCA9IHJlamVjdDtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICB0aGlzLl9jb21wbGV0aW9uLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICBfdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgX3RoaXMub24uY29tcGxldGUuZmlyZSgpO1xuICAgICAgICAgIH0sIGZ1bmN0aW9uIChlKSB7XG4gICAgICAgICAgICAgIHZhciB3YXNBY3RpdmUgPSBfdGhpcy5hY3RpdmU7XG4gICAgICAgICAgICAgIF90aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICBfdGhpcy5vbi5lcnJvci5maXJlKGUpO1xuICAgICAgICAgICAgICBfdGhpcy5wYXJlbnRcbiAgICAgICAgICAgICAgICAgID8gX3RoaXMucGFyZW50Ll9yZWplY3QoZSlcbiAgICAgICAgICAgICAgICAgIDogd2FzQWN0aXZlICYmIF90aGlzLmlkYnRyYW5zICYmIF90aGlzLmlkYnRyYW5zLmFib3J0KCk7XG4gICAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZSk7XG4gICAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGNyZWF0ZUluZGV4U3BlYyhuYW1lLCBrZXlQYXRoLCB1bmlxdWUsIG11bHRpLCBhdXRvLCBjb21wb3VuZCwgaXNQcmltS2V5LCB0eXBlKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAga2V5UGF0aDoga2V5UGF0aCxcbiAgICAgICAgICB1bmlxdWU6IHVuaXF1ZSxcbiAgICAgICAgICBtdWx0aTogbXVsdGksXG4gICAgICAgICAgYXV0bzogYXV0byxcbiAgICAgICAgICBjb21wb3VuZDogY29tcG91bmQsXG4gICAgICAgICAgc3JjOiAodW5pcXVlICYmICFpc1ByaW1LZXkgPyAnJicgOiAnJykgK1xuICAgICAgICAgICAgICAobXVsdGkgPyAnKicgOiAnJykgK1xuICAgICAgICAgICAgICAoYXV0byA/ICcrKycgOiAnJykgK1xuICAgICAgICAgICAgICBuYW1lRnJvbUtleVBhdGgoa2V5UGF0aCksXG4gICAgICAgICAgdHlwZTogdHlwZSxcbiAgICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gbmFtZUZyb21LZXlQYXRoKGtleVBhdGgpIHtcbiAgICAgIHJldHVybiB0eXBlb2Yga2V5UGF0aCA9PT0gJ3N0cmluZydcbiAgICAgICAgICA/IGtleVBhdGhcbiAgICAgICAgICA6IGtleVBhdGhcbiAgICAgICAgICAgICAgPyAnWycgKyBbXS5qb2luLmNhbGwoa2V5UGF0aCwgJysnKSArICddJ1xuICAgICAgICAgICAgICA6ICcnO1xuICB9XG5cbiAgZnVuY3Rpb24gY3JlYXRlVGFibGVTY2hlbWEobmFtZSwgcHJpbUtleSwgaW5kZXhlcykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBuYW1lOiBuYW1lLFxuICAgICAgICAgIHByaW1LZXk6IHByaW1LZXksXG4gICAgICAgICAgaW5kZXhlczogaW5kZXhlcyxcbiAgICAgICAgICBtYXBwZWRDbGFzczogbnVsbCxcbiAgICAgICAgICBpZHhCeU5hbWU6IGFycmF5VG9PYmplY3QoaW5kZXhlcywgZnVuY3Rpb24gKGluZGV4KSB7IHJldHVybiBbaW5kZXgubmFtZSwgaW5kZXhdOyB9KSxcbiAgICAgIH07XG4gIH1cblxuICBmdW5jdGlvbiBzYWZhcmlNdWx0aVN0b3JlRml4KHN0b3JlTmFtZXMpIHtcbiAgICAgIHJldHVybiBzdG9yZU5hbWVzLmxlbmd0aCA9PT0gMSA/IHN0b3JlTmFtZXNbMF0gOiBzdG9yZU5hbWVzO1xuICB9XG4gIHZhciBnZXRNYXhLZXkgPSBmdW5jdGlvbiAoSWRiS2V5UmFuZ2UpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgICAgSWRiS2V5UmFuZ2Uub25seShbW11dKTtcbiAgICAgICAgICBnZXRNYXhLZXkgPSBmdW5jdGlvbiAoKSB7IHJldHVybiBbW11dOyB9O1xuICAgICAgICAgIHJldHVybiBbW11dO1xuICAgICAgfVxuICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICBnZXRNYXhLZXkgPSBmdW5jdGlvbiAoKSB7IHJldHVybiBtYXhTdHJpbmc7IH07XG4gICAgICAgICAgcmV0dXJuIG1heFN0cmluZztcbiAgICAgIH1cbiAgfTtcblxuICBmdW5jdGlvbiBnZXRLZXlFeHRyYWN0b3Ioa2V5UGF0aCkge1xuICAgICAgaWYgKGtleVBhdGggPT0gbnVsbCkge1xuICAgICAgICAgIHJldHVybiBmdW5jdGlvbiAoKSB7IHJldHVybiB1bmRlZmluZWQ7IH07XG4gICAgICB9XG4gICAgICBlbHNlIGlmICh0eXBlb2Yga2V5UGF0aCA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICByZXR1cm4gZ2V0U2luZ2xlUGF0aEtleUV4dHJhY3RvcihrZXlQYXRoKTtcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICAgIHJldHVybiBmdW5jdGlvbiAob2JqKSB7IHJldHVybiBnZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoKTsgfTtcbiAgICAgIH1cbiAgfVxuICBmdW5jdGlvbiBnZXRTaW5nbGVQYXRoS2V5RXh0cmFjdG9yKGtleVBhdGgpIHtcbiAgICAgIHZhciBzcGxpdCA9IGtleVBhdGguc3BsaXQoJy4nKTtcbiAgICAgIGlmIChzcGxpdC5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgICByZXR1cm4gZnVuY3Rpb24gKG9iaikgeyByZXR1cm4gb2JqW2tleVBhdGhdOyB9O1xuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uIChvYmopIHsgcmV0dXJuIGdldEJ5S2V5UGF0aChvYmosIGtleVBhdGgpOyB9O1xuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gYXJyYXlpZnkoYXJyYXlMaWtlKSB7XG4gICAgICByZXR1cm4gW10uc2xpY2UuY2FsbChhcnJheUxpa2UpO1xuICB9XG4gIHZhciBfaWRfY291bnRlciA9IDA7XG4gIGZ1bmN0aW9uIGdldEtleVBhdGhBbGlhcyhrZXlQYXRoKSB7XG4gICAgICByZXR1cm4ga2V5UGF0aCA9PSBudWxsXG4gICAgICAgICAgPyAnOmlkJ1xuICAgICAgICAgIDogdHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnXG4gICAgICAgICAgICAgID8ga2V5UGF0aFxuICAgICAgICAgICAgICA6IFwiW1wiLmNvbmNhdChrZXlQYXRoLmpvaW4oJysnKSwgXCJdXCIpO1xuICB9XG4gIGZ1bmN0aW9uIGNyZWF0ZURCQ29yZShkYiwgSWRiS2V5UmFuZ2UsIHRtcFRyYW5zKSB7XG4gICAgICBmdW5jdGlvbiBleHRyYWN0U2NoZW1hKGRiLCB0cmFucykge1xuICAgICAgICAgIHZhciB0YWJsZXMgPSBhcnJheWlmeShkYi5vYmplY3RTdG9yZU5hbWVzKTtcbiAgICAgICAgICB2YXIgdGVtcFN0b3JlID0gdGFibGVzLmxlbmd0aCA+IDAgPyB0cmFucy5vYmplY3RTdG9yZSh0YWJsZXNbMF0pIDoge307XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgc2NoZW1hOiB7XG4gICAgICAgICAgICAgICAgICBuYW1lOiBkYi5uYW1lLFxuICAgICAgICAgICAgICAgICAgdGFibGVzOiB0YWJsZXNcbiAgICAgICAgICAgICAgICAgICAgICAubWFwKGZ1bmN0aW9uICh0YWJsZSkgeyByZXR1cm4gdHJhbnMub2JqZWN0U3RvcmUodGFibGUpOyB9KVxuICAgICAgICAgICAgICAgICAgICAgIC5tYXAoZnVuY3Rpb24gKHN0b3JlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIGtleVBhdGggPSBzdG9yZS5rZXlQYXRoLCBhdXRvSW5jcmVtZW50ID0gc3RvcmUuYXV0b0luY3JlbWVudDtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgY29tcG91bmQgPSBpc0FycmF5KGtleVBhdGgpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBvdXRib3VuZCA9IGtleVBhdGggPT0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgaW5kZXhCeUtleVBhdGggPSB7fTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgcmVzdWx0ID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBuYW1lOiBzdG9yZS5uYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBwcmltYXJ5S2V5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBuYW1lOiBudWxsLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNQcmltYXJ5S2V5OiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3V0Ym91bmQ6IG91dGJvdW5kLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcG91bmQ6IGNvbXBvdW5kLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5UGF0aDoga2V5UGF0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF1dG9JbmNyZW1lbnQ6IGF1dG9JbmNyZW1lbnQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bmlxdWU6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBleHRyYWN0S2V5OiBnZXRLZXlFeHRyYWN0b3Ioa2V5UGF0aCksXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGluZGV4ZXM6IGFycmF5aWZ5KHN0b3JlLmluZGV4TmFtZXMpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChpbmRleE5hbWUpIHsgcmV0dXJuIHN0b3JlLmluZGV4KGluZGV4TmFtZSk7IH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChpbmRleCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIG5hbWUgPSBpbmRleC5uYW1lLCB1bmlxdWUgPSBpbmRleC51bmlxdWUsIG11bHRpRW50cnkgPSBpbmRleC5tdWx0aUVudHJ5LCBrZXlQYXRoID0gaW5kZXgua2V5UGF0aDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjb21wb3VuZCA9IGlzQXJyYXkoa2V5UGF0aCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcmVzdWx0ID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcG91bmQ6IGNvbXBvdW5kLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleVBhdGg6IGtleVBhdGgsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdW5pcXVlOiB1bmlxdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbXVsdGlFbnRyeTogbXVsdGlFbnRyeSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBleHRyYWN0S2V5OiBnZXRLZXlFeHRyYWN0b3Ioa2V5UGF0aCksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXhCeUtleVBhdGhbZ2V0S2V5UGF0aEFsaWFzKGtleVBhdGgpXSA9IHJlc3VsdDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRJbmRleEJ5S2V5UGF0aDogZnVuY3Rpb24gKGtleVBhdGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBpbmRleEJ5S2V5UGF0aFtnZXRLZXlQYXRoQWxpYXMoa2V5UGF0aCldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXhCeUtleVBhdGhbJzppZCddID0gcmVzdWx0LnByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKGtleVBhdGggIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpbmRleEJ5S2V5UGF0aFtnZXRLZXlQYXRoQWxpYXMoa2V5UGF0aCldID0gcmVzdWx0LnByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgaGFzR2V0QWxsOiB0YWJsZXMubGVuZ3RoID4gMCAmJlxuICAgICAgICAgICAgICAgICAgJ2dldEFsbCcgaW4gdGVtcFN0b3JlICYmXG4gICAgICAgICAgICAgICAgICAhKHR5cGVvZiBuYXZpZ2F0b3IgIT09ICd1bmRlZmluZWQnICYmXG4gICAgICAgICAgICAgICAgICAgICAgL1NhZmFyaS8udGVzdChuYXZpZ2F0b3IudXNlckFnZW50KSAmJlxuICAgICAgICAgICAgICAgICAgICAgICEvKENocm9tZVxcL3xFZGdlXFwvKS8udGVzdChuYXZpZ2F0b3IudXNlckFnZW50KSAmJlxuICAgICAgICAgICAgICAgICAgICAgIFtdLmNvbmNhdChuYXZpZ2F0b3IudXNlckFnZW50Lm1hdGNoKC9TYWZhcmlcXC8oXFxkKikvKSlbMV0gPCA2MDQpLFxuICAgICAgICAgICAgICBoYXNJZGIzRmVhdHVyZXM6ICdnZXRBbGxSZWNvcmRzJyBpbiB0ZW1wU3RvcmUsXG4gICAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIGZ1bmN0aW9uIG1ha2VJREJLZXlSYW5nZShyYW5nZSkge1xuICAgICAgICAgIGlmIChyYW5nZS50eXBlID09PSAzIClcbiAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgaWYgKHJhbmdlLnR5cGUgPT09IDQgKVxuICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0Nhbm5vdCBjb252ZXJ0IG5ldmVyIHR5cGUgdG8gSURCS2V5UmFuZ2UnKTtcbiAgICAgICAgICB2YXIgbG93ZXIgPSByYW5nZS5sb3dlciwgdXBwZXIgPSByYW5nZS51cHBlciwgbG93ZXJPcGVuID0gcmFuZ2UubG93ZXJPcGVuLCB1cHBlck9wZW4gPSByYW5nZS51cHBlck9wZW47XG4gICAgICAgICAgdmFyIGlkYlJhbmdlID0gbG93ZXIgPT09IHVuZGVmaW5lZFxuICAgICAgICAgICAgICA/IHVwcGVyID09PSB1bmRlZmluZWRcbiAgICAgICAgICAgICAgICAgID8gbnVsbFxuICAgICAgICAgICAgICAgICAgOiBJZGJLZXlSYW5nZS51cHBlckJvdW5kKHVwcGVyLCAhIXVwcGVyT3BlbilcbiAgICAgICAgICAgICAgOiB1cHBlciA9PT0gdW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgICA/IElkYktleVJhbmdlLmxvd2VyQm91bmQobG93ZXIsICEhbG93ZXJPcGVuKVxuICAgICAgICAgICAgICAgICAgOiBJZGJLZXlSYW5nZS5ib3VuZChsb3dlciwgdXBwZXIsICEhbG93ZXJPcGVuLCAhIXVwcGVyT3Blbik7XG4gICAgICAgICAgcmV0dXJuIGlkYlJhbmdlO1xuICAgICAgfVxuICAgICAgZnVuY3Rpb24gY3JlYXRlRGJDb3JlVGFibGUodGFibGVTY2hlbWEpIHtcbiAgICAgICAgICB2YXIgdGFibGVOYW1lID0gdGFibGVTY2hlbWEubmFtZTtcbiAgICAgICAgICBmdW5jdGlvbiBtdXRhdGUoX2EpIHtcbiAgICAgICAgICAgICAgdmFyIHRyYW5zID0gX2EudHJhbnMsIHR5cGUgPSBfYS50eXBlLCBrZXlzID0gX2Eua2V5cywgdmFsdWVzID0gX2EudmFsdWVzLCByYW5nZSA9IF9hLnJhbmdlO1xuICAgICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICAgICAgcmVzb2x2ZSA9IHdyYXAocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICB2YXIgc3RvcmUgPSB0cmFucy5vYmplY3RTdG9yZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICAgICAgdmFyIG91dGJvdW5kID0gc3RvcmUua2V5UGF0aCA9PSBudWxsO1xuICAgICAgICAgICAgICAgICAgdmFyIGlzQWRkT3JQdXQgPSB0eXBlID09PSAncHV0JyB8fCB0eXBlID09PSAnYWRkJztcbiAgICAgICAgICAgICAgICAgIGlmICghaXNBZGRPclB1dCAmJiB0eXBlICE9PSAnZGVsZXRlJyAmJiB0eXBlICE9PSAnZGVsZXRlUmFuZ2UnKVxuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignSW52YWxpZCBvcGVyYXRpb24gdHlwZTogJyArIHR5cGUpO1xuICAgICAgICAgICAgICAgICAgdmFyIGxlbmd0aCA9IChrZXlzIHx8IHZhbHVlcyB8fCB7IGxlbmd0aDogMSB9KS5sZW5ndGg7XG4gICAgICAgICAgICAgICAgICBpZiAoa2V5cyAmJiB2YWx1ZXMgJiYga2V5cy5sZW5ndGggIT09IHZhbHVlcy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0dpdmVuIGtleXMgYXJyYXkgbXVzdCBoYXZlIHNhbWUgbGVuZ3RoIGFzIGdpdmVuIHZhbHVlcyBhcnJheS4nKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGlmIChsZW5ndGggPT09IDApXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICBudW1GYWlsdXJlczogMCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZmFpbHVyZXM6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXN1bHRzOiBbXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgbGFzdFJlc3VsdDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgdmFyIHJlcTtcbiAgICAgICAgICAgICAgICAgIHZhciByZXFzID0gW107XG4gICAgICAgICAgICAgICAgICB2YXIgZmFpbHVyZXMgPSBbXTtcbiAgICAgICAgICAgICAgICAgIHZhciBudW1GYWlsdXJlcyA9IDA7XG4gICAgICAgICAgICAgICAgICB2YXIgZXJyb3JIYW5kbGVyID0gZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgKytudW1GYWlsdXJlcztcbiAgICAgICAgICAgICAgICAgICAgICBwcmV2ZW50RGVmYXVsdChldmVudCk7XG4gICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgaWYgKHR5cGUgPT09ICdkZWxldGVSYW5nZScpIHtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAocmFuZ2UudHlwZSA9PT0gNCApXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG51bUZhaWx1cmVzOiBudW1GYWlsdXJlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZhaWx1cmVzOiBmYWlsdXJlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlc3VsdHM6IFtdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFzdFJlc3VsdDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAocmFuZ2UudHlwZSA9PT0gMyApXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlcXMucHVzaCgocmVxID0gc3RvcmUuY2xlYXIoKSkpO1xuICAgICAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxcy5wdXNoKChyZXEgPSBzdG9yZS5kZWxldGUobWFrZUlEQktleVJhbmdlKHJhbmdlKSkpKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBfYSA9IGlzQWRkT3JQdXRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyBvdXRib3VuZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBbdmFsdWVzLCBrZXlzXVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBbdmFsdWVzLCBudWxsXVxuICAgICAgICAgICAgICAgICAgICAgICAgICA6IFtrZXlzLCBudWxsXSwgYXJnczEgPSBfYVswXSwgYXJnczIgPSBfYVsxXTtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAoaXNBZGRPclB1dCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXFzLnB1c2goKHJlcSA9IChhcmdzMiAmJiBhcmdzMltpXSAhPT0gdW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBzdG9yZVt0eXBlXShhcmdzMVtpXSwgYXJnczJbaV0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBzdG9yZVt0eXBlXShhcmdzMVtpXSkpKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEub25lcnJvciA9IGVycm9ySGFuZGxlcjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxcy5wdXNoKChyZXEgPSBzdG9yZVt0eXBlXShhcmdzMVtpXSkpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXJyb3JIYW5kbGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgdmFyIGRvbmUgPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgbGFzdFJlc3VsdCA9IGV2ZW50LnRhcmdldC5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgcmVxcy5mb3JFYWNoKGZ1bmN0aW9uIChyZXEsIGkpIHsgcmV0dXJuIHJlcS5lcnJvciAhPSBudWxsICYmIChmYWlsdXJlc1tpXSA9IHJlcS5lcnJvcik7IH0pO1xuICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICBudW1GYWlsdXJlczogbnVtRmFpbHVyZXMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZhaWx1cmVzOiBmYWlsdXJlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0czogdHlwZSA9PT0gJ2RlbGV0ZScgPyBrZXlzIDogcmVxcy5tYXAoZnVuY3Rpb24gKHJlcSkgeyByZXR1cm4gcmVxLnJlc3VsdDsgfSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGxhc3RSZXN1bHQ6IGxhc3RSZXN1bHQsXG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICBlcnJvckhhbmRsZXIoZXZlbnQpO1xuICAgICAgICAgICAgICAgICAgICAgIGRvbmUoZXZlbnQpO1xuICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgIHJlcS5vbnN1Y2Nlc3MgPSBkb25lO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZnVuY3Rpb24gb3BlbkN1cnNvcihfYSkge1xuICAgICAgICAgICAgICB2YXIgdHJhbnMgPSBfYS50cmFucywgdmFsdWVzID0gX2EudmFsdWVzLCBxdWVyeSA9IF9hLnF1ZXJ5LCByZXZlcnNlID0gX2EucmV2ZXJzZSwgdW5pcXVlID0gX2EudW5pcXVlO1xuICAgICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICAgICAgcmVzb2x2ZSA9IHdyYXAocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBxdWVyeS5pbmRleCwgcmFuZ2UgPSBxdWVyeS5yYW5nZTtcbiAgICAgICAgICAgICAgICAgIHZhciBzdG9yZSA9IHRyYW5zLm9iamVjdFN0b3JlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgICB2YXIgc291cmNlID0gaW5kZXguaXNQcmltYXJ5S2V5ID8gc3RvcmUgOiBzdG9yZS5pbmRleChpbmRleC5uYW1lKTtcbiAgICAgICAgICAgICAgICAgIHZhciBkaXJlY3Rpb24gPSByZXZlcnNlXG4gICAgICAgICAgICAgICAgICAgICAgPyB1bmlxdWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyAncHJldnVuaXF1ZSdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiAncHJldidcbiAgICAgICAgICAgICAgICAgICAgICA6IHVuaXF1ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICA/ICduZXh0dW5pcXVlJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICA6ICduZXh0JztcbiAgICAgICAgICAgICAgICAgIHZhciByZXEgPSB2YWx1ZXMgfHwgISgnb3BlbktleUN1cnNvcicgaW4gc291cmNlKVxuICAgICAgICAgICAgICAgICAgICAgID8gc291cmNlLm9wZW5DdXJzb3IobWFrZUlEQktleVJhbmdlKHJhbmdlKSwgZGlyZWN0aW9uKVxuICAgICAgICAgICAgICAgICAgICAgIDogc291cmNlLm9wZW5LZXlDdXJzb3IobWFrZUlEQktleVJhbmdlKHJhbmdlKSwgZGlyZWN0aW9uKTtcbiAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gd3JhcChmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgY3Vyc29yID0gcmVxLnJlc3VsdDtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAoIWN1cnNvcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5fX19pZCA9ICsrX2lkX2NvdW50ZXI7XG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmRvbmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgX2N1cnNvckNvbnRpbnVlID0gY3Vyc29yLmNvbnRpbnVlLmJpbmQoY3Vyc29yKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgX2N1cnNvckNvbnRpbnVlUHJpbWFyeUtleSA9IGN1cnNvci5jb250aW51ZVByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKF9jdXJzb3JDb250aW51ZVByaW1hcnlLZXkpXG4gICAgICAgICAgICAgICAgICAgICAgICAgIF9jdXJzb3JDb250aW51ZVByaW1hcnlLZXkgPSBfY3Vyc29yQ29udGludWVQcmltYXJ5S2V5LmJpbmQoY3Vyc29yKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgX2N1cnNvckFkdmFuY2UgPSBjdXJzb3IuYWR2YW5jZS5iaW5kKGN1cnNvcik7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIGRvVGhyb3dDdXJzb3JJc05vdFN0YXJ0ZWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignQ3Vyc29yIG5vdCBzdGFydGVkJyk7XG4gICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgZG9UaHJvd0N1cnNvcklzU3RvcHBlZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdDdXJzb3Igbm90IHN0b3BwZWQnKTtcbiAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci50cmFucyA9IHRyYW5zO1xuICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5zdG9wID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZVByaW1hcnlLZXkgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5hZHZhbmNlID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZG9UaHJvd0N1cnNvcklzTm90U3RhcnRlZDtcbiAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuZmFpbCA9IHdyYXAocmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IubmV4dCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGdvdE9uZSA9IDE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLnN0YXJ0KGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBnb3RPbmUtLSA/IF90aGlzLmNvbnRpbnVlKCkgOiBfdGhpcy5zdG9wKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gX3RoaXM7IH0pO1xuICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLnN0YXJ0ID0gZnVuY3Rpb24gKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBpdGVyYXRpb25Qcm9taXNlID0gbmV3IFByb21pc2UoZnVuY3Rpb24gKHJlc29sdmVJdGVyYXRpb24sIHJlamVjdEl0ZXJhdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZUl0ZXJhdGlvbiA9IHdyYXAocmVzb2x2ZUl0ZXJhdGlvbik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3RJdGVyYXRpb24pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmZhaWwgPSByZWplY3RJdGVyYXRpb247XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3Iuc3RvcCA9IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5zdG9wID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZVByaW1hcnlLZXkgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5hZHZhbmNlID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZG9UaHJvd0N1cnNvcklzU3RvcHBlZDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlSXRlcmF0aW9uKHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZ3VhcmRlZENhbGxiYWNrID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlcS5yZXN1bHQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5mYWlsKGVycik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmRvbmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5zdGFydCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdDdXJzb3IgYmVoaW5kIGxhc3QgZW50cnknKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5zdG9wKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbnN1Y2Nlc3MgPSB3cmFwKGZ1bmN0aW9uIChldikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IGd1YXJkZWRDYWxsYmFjaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGd1YXJkZWRDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlID0gX2N1cnNvckNvbnRpbnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuY29udGludWVQcmltYXJ5S2V5ID0gX2N1cnNvckNvbnRpbnVlUHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmFkdmFuY2UgPSBfY3Vyc29yQWR2YW5jZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZ3VhcmRlZENhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBpdGVyYXRpb25Qcm9taXNlO1xuICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShjdXJzb3IpO1xuICAgICAgICAgICAgICAgICAgfSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGZ1bmN0aW9uIHF1ZXJ5KGhhc0dldEFsbCwgaGFzSWRiM0ZlYXR1cmVzKSB7XG4gICAgICAgICAgICAgIHJldHVybiBmdW5jdGlvbiAocmVxdWVzdCkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgX2E7XG4gICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSA9IHdyYXAocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIHRyYW5zID0gcmVxdWVzdC50cmFucywgdmFsdWVzID0gcmVxdWVzdC52YWx1ZXMsIGxpbWl0ID0gcmVxdWVzdC5saW1pdCwgcXVlcnkgPSByZXF1ZXN0LnF1ZXJ5O1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBkaXJlY3Rpb24gPSAoX2EgPSByZXF1ZXN0LmRpcmVjdGlvbikgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogJ25leHQnO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBub25JbmZpbml0TGltaXQgPSBsaW1pdCA9PT0gSW5maW5pdHkgPyB1bmRlZmluZWQgOiBsaW1pdDtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBxdWVyeS5pbmRleCwgcmFuZ2UgPSBxdWVyeS5yYW5nZTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgc3RvcmUgPSB0cmFucy5vYmplY3RTdG9yZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBzb3VyY2UgPSBpbmRleC5pc1ByaW1hcnlLZXkgPyBzdG9yZSA6IHN0b3JlLmluZGV4KGluZGV4Lm5hbWUpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBpZGJLZXlSYW5nZSA9IG1ha2VJREJLZXlSYW5nZShyYW5nZSk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKGxpbWl0ID09PSAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh7IHJlc3VsdDogW10gfSk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKGhhc0lkYjNGZWF0dXJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgb3B0aW9ucyA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiBpZGJLZXlSYW5nZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvdW50OiBub25JbmZpbml0TGltaXQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXJlY3Rpb246IGRpcmVjdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlcSA9IHZhbHVlc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBzb3VyY2UuZ2V0QWxsKG9wdGlvbnMpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHNvdXJjZS5nZXRBbGxLZXlzKG9wdGlvbnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZnVuY3Rpb24gKGV2ZW50KSB7IHJldHVybiByZXNvbHZlKHsgcmVzdWx0OiBldmVudC50YXJnZXQucmVzdWx0IH0pOyB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXEub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChoYXNHZXRBbGwgJiYgZGlyZWN0aW9uID09PSAnbmV4dCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlcSA9IHZhbHVlc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBzb3VyY2UuZ2V0QWxsKGlkYktleVJhbmdlLCBub25JbmZpbml0TGltaXQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHNvdXJjZS5nZXRBbGxLZXlzKGlkYktleVJhbmdlLCBub25JbmZpbml0TGltaXQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh7IHJlc3VsdDogZXZlbnQudGFyZ2V0LnJlc3VsdCB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjb3VudF8xID0gMDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlcV8xID0gdmFsdWVzIHx8ICEoJ29wZW5LZXlDdXJzb3InIGluIHNvdXJjZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gc291cmNlLm9wZW5DdXJzb3IoaWRiS2V5UmFuZ2UsIGRpcmVjdGlvbilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogc291cmNlLm9wZW5LZXlDdXJzb3IoaWRiS2V5UmFuZ2UsIGRpcmVjdGlvbik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciByZXN1bHRfMSA9IFtdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXFfMS5vbnN1Y2Nlc3MgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY3Vyc29yID0gcmVxXzEucmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFjdXJzb3IpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUoeyByZXN1bHQ6IHJlc3VsdF8xIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0XzEucHVzaCh2YWx1ZXMgPyBjdXJzb3IudmFsdWUgOiBjdXJzb3IucHJpbWFyeUtleSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoKytjb3VudF8xID09PSBsaW1pdClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh7IHJlc3VsdDogcmVzdWx0XzEgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuY29udGludWUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxXzEub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9O1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICBuYW1lOiB0YWJsZU5hbWUsXG4gICAgICAgICAgICAgIHNjaGVtYTogdGFibGVTY2hlbWEsXG4gICAgICAgICAgICAgIG11dGF0ZTogbXV0YXRlLFxuICAgICAgICAgICAgICBnZXRNYW55OiBmdW5jdGlvbiAoX2EpIHtcbiAgICAgICAgICAgICAgICAgIHZhciB0cmFucyA9IF9hLnRyYW5zLCBrZXlzID0gX2Eua2V5cztcbiAgICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSA9IHdyYXAocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIHN0b3JlID0gdHJhbnMub2JqZWN0U3RvcmUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgbGVuZ3RoID0ga2V5cy5sZW5ndGg7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IG5ldyBBcnJheShsZW5ndGgpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBrZXlDb3VudCA9IDA7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIGNhbGxiYWNrQ291bnQgPSAwO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciByZXE7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIHN1Y2Nlc3NIYW5kbGVyID0gZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciByZXEgPSBldmVudC50YXJnZXQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmICgocmVzdWx0W3JlcS5fcG9zXSA9IHJlcS5yZXN1bHQpICE9IG51bGwpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmICgrK2NhbGxiYWNrQ291bnQgPT09IGtleUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQpO1xuICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIGVycm9ySGFuZGxlciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICAgICAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGtleSA9IGtleXNbaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChrZXkgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxID0gc3RvcmUuZ2V0KGtleXNbaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLl9wb3MgPSBpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHN1Y2Nlc3NIYW5kbGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBlcnJvckhhbmRsZXI7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICArK2tleUNvdW50O1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIGlmIChrZXlDb3VudCA9PT0gMClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQpO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIGdldDogZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgdHJhbnMgPSBfYS50cmFucywga2V5ID0gX2Eua2V5O1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlID0gd3JhcChyZXNvbHZlKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgc3RvcmUgPSB0cmFucy5vYmplY3RTdG9yZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciByZXEgPSBzdG9yZS5nZXQoa2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZnVuY3Rpb24gKGV2ZW50KSB7IHJldHVybiByZXNvbHZlKGV2ZW50LnRhcmdldC5yZXN1bHQpOyB9O1xuICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgcXVlcnk6IHF1ZXJ5KGhhc0dldEFsbCwgaGFzSWRiM0ZlYXR1cmVzKSxcbiAgICAgICAgICAgICAgb3BlbkN1cnNvcjogb3BlbkN1cnNvcixcbiAgICAgICAgICAgICAgY291bnQ6IGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgdmFyIHF1ZXJ5ID0gX2EucXVlcnksIHRyYW5zID0gX2EudHJhbnM7XG4gICAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBxdWVyeS5pbmRleCwgcmFuZ2UgPSBxdWVyeS5yYW5nZTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIHN0b3JlID0gdHJhbnMub2JqZWN0U3RvcmUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgc291cmNlID0gaW5kZXguaXNQcmltYXJ5S2V5ID8gc3RvcmUgOiBzdG9yZS5pbmRleChpbmRleC5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgaWRiS2V5UmFuZ2UgPSBtYWtlSURCS2V5UmFuZ2UocmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciByZXEgPSBpZGJLZXlSYW5nZSA/IHNvdXJjZS5jb3VudChpZGJLZXlSYW5nZSkgOiBzb3VyY2UuY291bnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gd3JhcChmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUoZXYudGFyZ2V0LnJlc3VsdCk7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9LFxuICAgICAgICAgIH07XG4gICAgICB9XG4gICAgICB2YXIgX2EgPSBleHRyYWN0U2NoZW1hKGRiLCB0bXBUcmFucyksIHNjaGVtYSA9IF9hLnNjaGVtYSwgaGFzR2V0QWxsID0gX2EuaGFzR2V0QWxsLCBoYXNJZGIzRmVhdHVyZXMgPSBfYS5oYXNJZGIzRmVhdHVyZXM7XG4gICAgICB2YXIgdGFibGVzID0gc2NoZW1hLnRhYmxlcy5tYXAoZnVuY3Rpb24gKHRhYmxlU2NoZW1hKSB7XG4gICAgICAgICAgcmV0dXJuIGNyZWF0ZURiQ29yZVRhYmxlKHRhYmxlU2NoZW1hKTtcbiAgICAgIH0pO1xuICAgICAgdmFyIHRhYmxlTWFwID0ge307XG4gICAgICB0YWJsZXMuZm9yRWFjaChmdW5jdGlvbiAodGFibGUpIHsgcmV0dXJuICh0YWJsZU1hcFt0YWJsZS5uYW1lXSA9IHRhYmxlKTsgfSk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICAgIHN0YWNrOiAnZGJjb3JlJyxcbiAgICAgICAgICB0cmFuc2FjdGlvbjogZGIudHJhbnNhY3Rpb24uYmluZChkYiksXG4gICAgICAgICAgdGFibGU6IGZ1bmN0aW9uIChuYW1lKSB7XG4gICAgICAgICAgICAgIHZhciByZXN1bHQgPSB0YWJsZU1hcFtuYW1lXTtcbiAgICAgICAgICAgICAgaWYgKCFyZXN1bHQpXG4gICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJUYWJsZSAnXCIuY29uY2F0KG5hbWUsIFwiJyBub3QgZm91bmRcIikpO1xuICAgICAgICAgICAgICByZXR1cm4gdGFibGVNYXBbbmFtZV07XG4gICAgICAgICAgfSxcbiAgICAgICAgICBNSU5fS0VZOiAtSW5maW5pdHksXG4gICAgICAgICAgTUFYX0tFWTogZ2V0TWF4S2V5KElkYktleVJhbmdlKSxcbiAgICAgICAgICBzY2hlbWE6IHNjaGVtYSxcbiAgICAgIH07XG4gIH1cblxuICBmdW5jdGlvbiBjcmVhdGVNaWRkbGV3YXJlU3RhY2soc3RhY2tJbXBsLCBtaWRkbGV3YXJlcykge1xuICAgICAgcmV0dXJuIG1pZGRsZXdhcmVzLnJlZHVjZShmdW5jdGlvbiAoZG93biwgX2EpIHtcbiAgICAgICAgICB2YXIgY3JlYXRlID0gX2EuY3JlYXRlO1xuICAgICAgICAgIHJldHVybiAoX19hc3NpZ24oX19hc3NpZ24oe30sIGRvd24pLCBjcmVhdGUoZG93bikpKTtcbiAgICAgIH0sIHN0YWNrSW1wbCk7XG4gIH1cbiAgZnVuY3Rpb24gY3JlYXRlTWlkZGxld2FyZVN0YWNrcyhtaWRkbGV3YXJlcywgaWRiZGIsIF9hLCB0bXBUcmFucykge1xuICAgICAgdmFyIElEQktleVJhbmdlID0gX2EuSURCS2V5UmFuZ2U7IF9hLmluZGV4ZWREQjtcbiAgICAgIHZhciBkYmNvcmUgPSBjcmVhdGVNaWRkbGV3YXJlU3RhY2soY3JlYXRlREJDb3JlKGlkYmRiLCBJREJLZXlSYW5nZSwgdG1wVHJhbnMpLCBtaWRkbGV3YXJlcy5kYmNvcmUpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBkYmNvcmU6IGRiY29yZSxcbiAgICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gZ2VuZXJhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLCB0bXBUcmFucykge1xuICAgICAgdmFyIGlkYmRiID0gdG1wVHJhbnMuZGI7XG4gICAgICB2YXIgc3RhY2tzID0gY3JlYXRlTWlkZGxld2FyZVN0YWNrcyhkYi5fbWlkZGxld2FyZXMsIGlkYmRiLCBkYi5fZGVwcywgdG1wVHJhbnMpO1xuICAgICAgZGIuY29yZSA9IHN0YWNrcy5kYmNvcmU7XG4gICAgICBkYi50YWJsZXMuZm9yRWFjaChmdW5jdGlvbiAodGFibGUpIHtcbiAgICAgICAgICB2YXIgdGFibGVOYW1lID0gdGFibGUubmFtZTtcbiAgICAgICAgICBpZiAoZGIuY29yZS5zY2hlbWEudGFibGVzLnNvbWUoZnVuY3Rpb24gKHRibCkgeyByZXR1cm4gdGJsLm5hbWUgPT09IHRhYmxlTmFtZTsgfSkpIHtcbiAgICAgICAgICAgICAgdGFibGUuY29yZSA9IGRiLmNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgaWYgKGRiW3RhYmxlTmFtZV0gaW5zdGFuY2VvZiBkYi5UYWJsZSkge1xuICAgICAgICAgICAgICAgICAgZGJbdGFibGVOYW1lXS5jb3JlID0gdGFibGUuY29yZTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc2V0QXBpT25QbGFjZShkYiwgb2JqcywgdGFibGVOYW1lcywgZGJzY2hlbWEpIHtcbiAgICAgIHRhYmxlTmFtZXMuZm9yRWFjaChmdW5jdGlvbiAodGFibGVOYW1lKSB7XG4gICAgICAgICAgdmFyIHNjaGVtYSA9IGRic2NoZW1hW3RhYmxlTmFtZV07XG4gICAgICAgICAgb2Jqcy5mb3JFYWNoKGZ1bmN0aW9uIChvYmopIHtcbiAgICAgICAgICAgICAgdmFyIHByb3BEZXNjID0gZ2V0UHJvcGVydHlEZXNjcmlwdG9yKG9iaiwgdGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgaWYgKCFwcm9wRGVzYyB8fCAoJ3ZhbHVlJyBpbiBwcm9wRGVzYyAmJiBwcm9wRGVzYy52YWx1ZSA9PT0gdW5kZWZpbmVkKSkge1xuICAgICAgICAgICAgICAgICAgaWYgKG9iaiA9PT0gZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlIHx8IG9iaiBpbnN0YW5jZW9mIGRiLlRyYW5zYWN0aW9uKSB7XG4gICAgICAgICAgICAgICAgICAgICAgc2V0UHJvcChvYmosIHRhYmxlTmFtZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLnRhYmxlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNldDogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWZpbmVQcm9wZXJ0eSh0aGlzLCB0YWJsZU5hbWUsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZTogdmFsdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd3JpdGFibGU6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVudW1lcmFibGU6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgIG9ialt0YWJsZU5hbWVdID0gbmV3IGRiLlRhYmxlKHRhYmxlTmFtZSwgc2NoZW1hKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gcmVtb3ZlVGFibGVzQXBpKGRiLCBvYmpzKSB7XG4gICAgICBvYmpzLmZvckVhY2goZnVuY3Rpb24gKG9iaikge1xuICAgICAgICAgIGZvciAodmFyIGtleSBpbiBvYmopIHtcbiAgICAgICAgICAgICAgaWYgKG9ialtrZXldIGluc3RhbmNlb2YgZGIuVGFibGUpXG4gICAgICAgICAgICAgICAgICBkZWxldGUgb2JqW2tleV07XG4gICAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gbG93ZXJWZXJzaW9uRmlyc3QoYSwgYikge1xuICAgICAgcmV0dXJuIGEuX2NmZy52ZXJzaW9uIC0gYi5fY2ZnLnZlcnNpb247XG4gIH1cbiAgZnVuY3Rpb24gcnVuVXBncmFkZXJzKGRiLCBvbGRWZXJzaW9uLCBpZGJVcGdyYWRlVHJhbnMsIHJlamVjdCkge1xuICAgICAgdmFyIGdsb2JhbFNjaGVtYSA9IGRiLl9kYlNjaGVtYTtcbiAgICAgIGlmIChpZGJVcGdyYWRlVHJhbnMub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygnJG1ldGEnKSAmJlxuICAgICAgICAgICFnbG9iYWxTY2hlbWEuJG1ldGEpIHtcbiAgICAgICAgICBnbG9iYWxTY2hlbWEuJG1ldGEgPSBjcmVhdGVUYWJsZVNjaGVtYSgnJG1ldGEnLCBwYXJzZUluZGV4U3ludGF4KCcnKVswXSwgW10pO1xuICAgICAgICAgIGRiLl9zdG9yZU5hbWVzLnB1c2goJyRtZXRhJyk7XG4gICAgICB9XG4gICAgICB2YXIgdHJhbnMgPSBkYi5fY3JlYXRlVHJhbnNhY3Rpb24oJ3JlYWR3cml0ZScsIGRiLl9zdG9yZU5hbWVzLCBnbG9iYWxTY2hlbWEpO1xuICAgICAgdHJhbnMuY3JlYXRlKGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICB0cmFucy5fY29tcGxldGlvbi5jYXRjaChyZWplY3QpO1xuICAgICAgdmFyIHJlamVjdFRyYW5zYWN0aW9uID0gdHJhbnMuX3JlamVjdC5iaW5kKHRyYW5zKTtcbiAgICAgIHZhciB0cmFuc2xlc3MgPSBQU0QudHJhbnNsZXNzIHx8IFBTRDtcbiAgICAgIG5ld1Njb3BlKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBQU0QudHJhbnMgPSB0cmFucztcbiAgICAgICAgICBQU0QudHJhbnNsZXNzID0gdHJhbnNsZXNzO1xuICAgICAgICAgIGlmIChvbGRWZXJzaW9uID09PSAwKSB7XG4gICAgICAgICAgICAgIGtleXMoZ2xvYmFsU2NoZW1hKS5mb3JFYWNoKGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIGNyZWF0ZVRhYmxlKGlkYlVwZ3JhZGVUcmFucywgdGFibGVOYW1lLCBnbG9iYWxTY2hlbWFbdGFibGVOYW1lXS5wcmltS2V5LCBnbG9iYWxTY2hlbWFbdGFibGVOYW1lXS5pbmRleGVzKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIGdlbmVyYXRlTWlkZGxld2FyZVN0YWNrcyhkYiwgaWRiVXBncmFkZVRyYW5zKTtcbiAgICAgICAgICAgICAgRGV4aWVQcm9taXNlLmZvbGxvdyhmdW5jdGlvbiAoKSB7IHJldHVybiBkYi5vbi5wb3B1bGF0ZS5maXJlKHRyYW5zKTsgfSkuY2F0Y2gocmVqZWN0VHJhbnNhY3Rpb24pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgZ2VuZXJhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLCBpZGJVcGdyYWRlVHJhbnMpO1xuICAgICAgICAgICAgICByZXR1cm4gZ2V0RXhpc3RpbmdWZXJzaW9uKGRiLCB0cmFucywgb2xkVmVyc2lvbilcbiAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChvbGRWZXJzaW9uKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdXBkYXRlVGFibGVzQW5kSW5kZXhlcyhkYiwgb2xkVmVyc2lvbiwgdHJhbnMsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAuY2F0Y2gocmVqZWN0VHJhbnNhY3Rpb24pO1xuICAgICAgICAgIH1cbiAgICAgIH0pO1xuICB9XG4gIGZ1bmN0aW9uIHBhdGNoQ3VycmVudFZlcnNpb24oZGIsIGlkYlVwZ3JhZGVUcmFucykge1xuICAgICAgY3JlYXRlTWlzc2luZ1RhYmxlcyhkYi5fZGJTY2hlbWEsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICBpZiAoaWRiVXBncmFkZVRyYW5zLmRiLnZlcnNpb24gJSAxMCA9PT0gMCAmJlxuICAgICAgICAgICFpZGJVcGdyYWRlVHJhbnMub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygnJG1ldGEnKSkge1xuICAgICAgICAgIGlkYlVwZ3JhZGVUcmFucy5kYlxuICAgICAgICAgICAgICAuY3JlYXRlT2JqZWN0U3RvcmUoJyRtZXRhJylcbiAgICAgICAgICAgICAgLmFkZChNYXRoLmNlaWwoaWRiVXBncmFkZVRyYW5zLmRiLnZlcnNpb24gLyAxMCAtIDEpLCAndmVyc2lvbicpO1xuICAgICAgfVxuICAgICAgdmFyIGdsb2JhbFNjaGVtYSA9IGJ1aWxkR2xvYmFsU2NoZW1hKGRiLCBkYi5pZGJkYiwgaWRiVXBncmFkZVRyYW5zKTtcbiAgICAgIGFkanVzdFRvRXhpc3RpbmdJbmRleE5hbWVzKGRiLCBkYi5fZGJTY2hlbWEsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICB2YXIgZGlmZiA9IGdldFNjaGVtYURpZmYoZ2xvYmFsU2NoZW1hLCBkYi5fZGJTY2hlbWEpO1xuICAgICAgdmFyIF9sb29wXzEgPSBmdW5jdGlvbiAodGFibGVDaGFuZ2UpIHtcbiAgICAgICAgICBpZiAodGFibGVDaGFuZ2UuY2hhbmdlLmxlbmd0aCB8fCB0YWJsZUNoYW5nZS5yZWNyZWF0ZSkge1xuICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCJVbmFibGUgdG8gcGF0Y2ggaW5kZXhlcyBvZiB0YWJsZSBcIi5jb25jYXQodGFibGVDaGFuZ2UubmFtZSwgXCIgYmVjYXVzZSBpdCBoYXMgY2hhbmdlcyBvbiB0aGUgdHlwZSBvZiBpbmRleCBvciBwcmltYXJ5IGtleS5cIikpO1xuICAgICAgICAgICAgICByZXR1cm4geyB2YWx1ZTogdm9pZCAwIH07XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciBzdG9yZSA9IGlkYlVwZ3JhZGVUcmFucy5vYmplY3RTdG9yZSh0YWJsZUNoYW5nZS5uYW1lKTtcbiAgICAgICAgICB0YWJsZUNoYW5nZS5hZGQuZm9yRWFjaChmdW5jdGlvbiAoaWR4KSB7XG4gICAgICAgICAgICAgIGlmIChkZWJ1ZylcbiAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZGVidWcoXCJEZXhpZSB1cGdyYWRlIHBhdGNoOiBDcmVhdGluZyBtaXNzaW5nIGluZGV4IFwiLmNvbmNhdCh0YWJsZUNoYW5nZS5uYW1lLCBcIi5cIikuY29uY2F0KGlkeC5zcmMpKTtcbiAgICAgICAgICAgICAgYWRkSW5kZXgoc3RvcmUsIGlkeCk7XG4gICAgICAgICAgfSk7XG4gICAgICB9O1xuICAgICAgZm9yICh2YXIgX2kgPSAwLCBfYSA9IGRpZmYuY2hhbmdlOyBfaSA8IF9hLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgIHZhciB0YWJsZUNoYW5nZSA9IF9hW19pXTtcbiAgICAgICAgICB2YXIgc3RhdGVfMSA9IF9sb29wXzEodGFibGVDaGFuZ2UpO1xuICAgICAgICAgIGlmICh0eXBlb2Ygc3RhdGVfMSA9PT0gXCJvYmplY3RcIilcbiAgICAgICAgICAgICAgcmV0dXJuIHN0YXRlXzEudmFsdWU7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gZ2V0RXhpc3RpbmdWZXJzaW9uKGRiLCB0cmFucywgb2xkVmVyc2lvbikge1xuICAgICAgaWYgKHRyYW5zLnN0b3JlTmFtZXMuaW5jbHVkZXMoJyRtZXRhJykpIHtcbiAgICAgICAgICByZXR1cm4gdHJhbnNcbiAgICAgICAgICAgICAgLnRhYmxlKCckbWV0YScpXG4gICAgICAgICAgICAgIC5nZXQoJ3ZlcnNpb24nKVxuICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAobWV0YVZlcnNpb24pIHtcbiAgICAgICAgICAgICAgcmV0dXJuIG1ldGFWZXJzaW9uICE9IG51bGwgPyBtZXRhVmVyc2lvbiA6IG9sZFZlcnNpb247XG4gICAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUob2xkVmVyc2lvbik7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gdXBkYXRlVGFibGVzQW5kSW5kZXhlcyhkYiwgb2xkVmVyc2lvbiwgdHJhbnMsIGlkYlVwZ3JhZGVUcmFucykge1xuICAgICAgdmFyIHF1ZXVlID0gW107XG4gICAgICB2YXIgdmVyc2lvbnMgPSBkYi5fdmVyc2lvbnM7XG4gICAgICB2YXIgZ2xvYmFsU2NoZW1hID0gKGRiLl9kYlNjaGVtYSA9IGJ1aWxkR2xvYmFsU2NoZW1hKGRiLCBkYi5pZGJkYiwgaWRiVXBncmFkZVRyYW5zKSk7XG4gICAgICB2YXIgdmVyc1RvUnVuID0gdmVyc2lvbnMuZmlsdGVyKGZ1bmN0aW9uICh2KSB7IHJldHVybiB2Ll9jZmcudmVyc2lvbiA+PSBvbGRWZXJzaW9uOyB9KTtcbiAgICAgIGlmICh2ZXJzVG9SdW4ubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgICB9XG4gICAgICB2ZXJzVG9SdW4uZm9yRWFjaChmdW5jdGlvbiAodmVyc2lvbikge1xuICAgICAgICAgIHF1ZXVlLnB1c2goZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICB2YXIgb2xkU2NoZW1hID0gZ2xvYmFsU2NoZW1hO1xuICAgICAgICAgICAgICB2YXIgbmV3U2NoZW1hID0gdmVyc2lvbi5fY2ZnLmRic2NoZW1hO1xuICAgICAgICAgICAgICBhZGp1c3RUb0V4aXN0aW5nSW5kZXhOYW1lcyhkYiwgb2xkU2NoZW1hLCBpZGJVcGdyYWRlVHJhbnMpO1xuICAgICAgICAgICAgICBhZGp1c3RUb0V4aXN0aW5nSW5kZXhOYW1lcyhkYiwgbmV3U2NoZW1hLCBpZGJVcGdyYWRlVHJhbnMpO1xuICAgICAgICAgICAgICBnbG9iYWxTY2hlbWEgPSBkYi5fZGJTY2hlbWEgPSBuZXdTY2hlbWE7XG4gICAgICAgICAgICAgIHZhciBkaWZmID0gZ2V0U2NoZW1hRGlmZihvbGRTY2hlbWEsIG5ld1NjaGVtYSk7XG4gICAgICAgICAgICAgIGRpZmYuYWRkLmZvckVhY2goZnVuY3Rpb24gKHR1cGxlKSB7XG4gICAgICAgICAgICAgICAgICBjcmVhdGVUYWJsZShpZGJVcGdyYWRlVHJhbnMsIHR1cGxlWzBdLCB0dXBsZVsxXS5wcmltS2V5LCB0dXBsZVsxXS5pbmRleGVzKTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIGRpZmYuY2hhbmdlLmZvckVhY2goZnVuY3Rpb24gKGNoYW5nZSkge1xuICAgICAgICAgICAgICAgICAgaWYgKGNoYW5nZS5yZWNyZWF0ZSkge1xuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlVwZ3JhZGUoJ05vdCB5ZXQgc3VwcG9ydCBmb3IgY2hhbmdpbmcgcHJpbWFyeSBrZXknKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBzdG9yZV8xID0gaWRiVXBncmFkZVRyYW5zLm9iamVjdFN0b3JlKGNoYW5nZS5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuYWRkLmZvckVhY2goZnVuY3Rpb24gKGlkeCkgeyByZXR1cm4gYWRkSW5kZXgoc3RvcmVfMSwgaWR4KTsgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgY2hhbmdlLmNoYW5nZS5mb3JFYWNoKGZ1bmN0aW9uIChpZHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc3RvcmVfMS5kZWxldGVJbmRleChpZHgubmFtZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGFkZEluZGV4KHN0b3JlXzEsIGlkeCk7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgY2hhbmdlLmRlbC5mb3JFYWNoKGZ1bmN0aW9uIChpZHhOYW1lKSB7IHJldHVybiBzdG9yZV8xLmRlbGV0ZUluZGV4KGlkeE5hbWUpOyB9KTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIHZhciBjb250ZW50VXBncmFkZSA9IHZlcnNpb24uX2NmZy5jb250ZW50VXBncmFkZTtcbiAgICAgICAgICAgICAgaWYgKGNvbnRlbnRVcGdyYWRlICYmIHZlcnNpb24uX2NmZy52ZXJzaW9uID4gb2xkVmVyc2lvbikge1xuICAgICAgICAgICAgICAgICAgZ2VuZXJhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLCBpZGJVcGdyYWRlVHJhbnMpO1xuICAgICAgICAgICAgICAgICAgdHJhbnMuX21lbW9pemVkVGFibGVzID0ge307XG4gICAgICAgICAgICAgICAgICB2YXIgdXBncmFkZVNjaGVtYV8xID0gc2hhbGxvd0Nsb25lKG5ld1NjaGVtYSk7XG4gICAgICAgICAgICAgICAgICBkaWZmLmRlbC5mb3JFYWNoKGZ1bmN0aW9uICh0YWJsZSkge1xuICAgICAgICAgICAgICAgICAgICAgIHVwZ3JhZGVTY2hlbWFfMVt0YWJsZV0gPSBvbGRTY2hlbWFbdGFibGVdO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICByZW1vdmVUYWJsZXNBcGkoZGIsIFtkYi5UcmFuc2FjdGlvbi5wcm90b3R5cGVdKTtcbiAgICAgICAgICAgICAgICAgIHNldEFwaU9uUGxhY2UoZGIsIFtkYi5UcmFuc2FjdGlvbi5wcm90b3R5cGVdLCBrZXlzKHVwZ3JhZGVTY2hlbWFfMSksIHVwZ3JhZGVTY2hlbWFfMSk7XG4gICAgICAgICAgICAgICAgICB0cmFucy5zY2hlbWEgPSB1cGdyYWRlU2NoZW1hXzE7XG4gICAgICAgICAgICAgICAgICB2YXIgY29udGVudFVwZ3JhZGVJc0FzeW5jXzEgPSBpc0FzeW5jRnVuY3Rpb24oY29udGVudFVwZ3JhZGUpO1xuICAgICAgICAgICAgICAgICAgaWYgKGNvbnRlbnRVcGdyYWRlSXNBc3luY18xKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaW5jcmVtZW50RXhwZWN0ZWRBd2FpdHMoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIHZhciByZXR1cm5WYWx1ZV8xO1xuICAgICAgICAgICAgICAgICAgdmFyIHByb21pc2VGb2xsb3dlZCA9IERleGllUHJvbWlzZS5mb2xsb3coZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVyblZhbHVlXzEgPSBjb250ZW50VXBncmFkZSh0cmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKHJldHVyblZhbHVlXzEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNvbnRlbnRVcGdyYWRlSXNBc3luY18xKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVjcmVtZW50b3IgPSBkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cy5iaW5kKG51bGwsIG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuVmFsdWVfMS50aGVuKGRlY3JlbWVudG9yLCBkZWNyZW1lbnRvcik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiByZXR1cm5WYWx1ZV8xICYmIHR5cGVvZiByZXR1cm5WYWx1ZV8xLnRoZW4gPT09ICdmdW5jdGlvbidcbiAgICAgICAgICAgICAgICAgICAgICA/IERleGllUHJvbWlzZS5yZXNvbHZlKHJldHVyblZhbHVlXzEpXG4gICAgICAgICAgICAgICAgICAgICAgOiBwcm9taXNlRm9sbG93ZWQudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiByZXR1cm5WYWx1ZV8xOyB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHF1ZXVlLnB1c2goZnVuY3Rpb24gKGlkYnRyYW5zKSB7XG4gICAgICAgICAgICAgIHZhciBuZXdTY2hlbWEgPSB2ZXJzaW9uLl9jZmcuZGJzY2hlbWE7XG4gICAgICAgICAgICAgIGRlbGV0ZVJlbW92ZWRUYWJsZXMobmV3U2NoZW1hLCBpZGJ0cmFucyk7XG4gICAgICAgICAgICAgIHJlbW92ZVRhYmxlc0FwaShkYiwgW2RiLlRyYW5zYWN0aW9uLnByb3RvdHlwZV0pO1xuICAgICAgICAgICAgICBzZXRBcGlPblBsYWNlKGRiLCBbZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlXSwgZGIuX3N0b3JlTmFtZXMsIGRiLl9kYlNjaGVtYSk7XG4gICAgICAgICAgICAgIHRyYW5zLnNjaGVtYSA9IGRiLl9kYlNjaGVtYTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBxdWV1ZS5wdXNoKGZ1bmN0aW9uIChpZGJ0cmFucykge1xuICAgICAgICAgICAgICBpZiAoZGIuaWRiZGIub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucygnJG1ldGEnKSkge1xuICAgICAgICAgICAgICAgICAgaWYgKE1hdGguY2VpbChkYi5pZGJkYi52ZXJzaW9uIC8gMTApID09PSB2ZXJzaW9uLl9jZmcudmVyc2lvbikge1xuICAgICAgICAgICAgICAgICAgICAgIGRiLmlkYmRiLmRlbGV0ZU9iamVjdFN0b3JlKCckbWV0YScpO1xuICAgICAgICAgICAgICAgICAgICAgIGRlbGV0ZSBkYi5fZGJTY2hlbWEuJG1ldGE7XG4gICAgICAgICAgICAgICAgICAgICAgZGIuX3N0b3JlTmFtZXMgPSBkYi5fc3RvcmVOYW1lcy5maWx0ZXIoZnVuY3Rpb24gKG5hbWUpIHsgcmV0dXJuIG5hbWUgIT09ICckbWV0YSc7IH0pO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWRidHJhbnMub2JqZWN0U3RvcmUoJyRtZXRhJykucHV0KHZlcnNpb24uX2NmZy52ZXJzaW9uLCAndmVyc2lvbicpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIGZ1bmN0aW9uIHJ1blF1ZXVlKCkge1xuICAgICAgICAgIHJldHVybiBxdWV1ZS5sZW5ndGhcbiAgICAgICAgICAgICAgPyBEZXhpZVByb21pc2UucmVzb2x2ZShxdWV1ZS5zaGlmdCgpKHRyYW5zLmlkYnRyYW5zKSkudGhlbihydW5RdWV1ZSlcbiAgICAgICAgICAgICAgOiBEZXhpZVByb21pc2UucmVzb2x2ZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJ1blF1ZXVlKCkudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgY3JlYXRlTWlzc2luZ1RhYmxlcyhnbG9iYWxTY2hlbWEsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBnZXRTY2hlbWFEaWZmKG9sZFNjaGVtYSwgbmV3U2NoZW1hKSB7XG4gICAgICB2YXIgZGlmZiA9IHtcbiAgICAgICAgICBkZWw6IFtdLFxuICAgICAgICAgIGFkZDogW10sXG4gICAgICAgICAgY2hhbmdlOiBbXSxcbiAgICAgIH07XG4gICAgICB2YXIgdGFibGU7XG4gICAgICBmb3IgKHRhYmxlIGluIG9sZFNjaGVtYSkge1xuICAgICAgICAgIGlmICghbmV3U2NoZW1hW3RhYmxlXSlcbiAgICAgICAgICAgICAgZGlmZi5kZWwucHVzaCh0YWJsZSk7XG4gICAgICB9XG4gICAgICBmb3IgKHRhYmxlIGluIG5ld1NjaGVtYSkge1xuICAgICAgICAgIHZhciBvbGREZWYgPSBvbGRTY2hlbWFbdGFibGVdLCBuZXdEZWYgPSBuZXdTY2hlbWFbdGFibGVdO1xuICAgICAgICAgIGlmICghb2xkRGVmKSB7XG4gICAgICAgICAgICAgIGRpZmYuYWRkLnB1c2goW3RhYmxlLCBuZXdEZWZdKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgIHZhciBjaGFuZ2UgPSB7XG4gICAgICAgICAgICAgICAgICBuYW1lOiB0YWJsZSxcbiAgICAgICAgICAgICAgICAgIGRlZjogbmV3RGVmLFxuICAgICAgICAgICAgICAgICAgcmVjcmVhdGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgZGVsOiBbXSxcbiAgICAgICAgICAgICAgICAgIGFkZDogW10sXG4gICAgICAgICAgICAgICAgICBjaGFuZ2U6IFtdLFxuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICcnICsgKG9sZERlZi5wcmltS2V5LmtleVBhdGggfHwgJycpICE9PVxuICAgICAgICAgICAgICAgICAgJycgKyAobmV3RGVmLnByaW1LZXkua2V5UGF0aCB8fCAnJykgfHxcbiAgICAgICAgICAgICAgICAgIG9sZERlZi5wcmltS2V5LmF1dG8gIT09IG5ld0RlZi5wcmltS2V5LmF1dG8pIHtcbiAgICAgICAgICAgICAgICAgIGNoYW5nZS5yZWNyZWF0ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICBkaWZmLmNoYW5nZS5wdXNoKGNoYW5nZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICB2YXIgb2xkSW5kZXhlcyA9IG9sZERlZi5pZHhCeU5hbWU7XG4gICAgICAgICAgICAgICAgICB2YXIgbmV3SW5kZXhlcyA9IG5ld0RlZi5pZHhCeU5hbWU7XG4gICAgICAgICAgICAgICAgICB2YXIgaWR4TmFtZSA9IHZvaWQgMDtcbiAgICAgICAgICAgICAgICAgIGZvciAoaWR4TmFtZSBpbiBvbGRJbmRleGVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKCFuZXdJbmRleGVzW2lkeE5hbWVdKVxuICAgICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuZGVsLnB1c2goaWR4TmFtZSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBmb3IgKGlkeE5hbWUgaW4gbmV3SW5kZXhlcykge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBvbGRJZHggPSBvbGRJbmRleGVzW2lkeE5hbWVdLCBuZXdJZHggPSBuZXdJbmRleGVzW2lkeE5hbWVdO1xuICAgICAgICAgICAgICAgICAgICAgIGlmICghb2xkSWR4KVxuICAgICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuYWRkLnB1c2gobmV3SWR4KTtcbiAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChvbGRJZHguc3JjICE9PSBuZXdJZHguc3JjKVxuICAgICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuY2hhbmdlLnB1c2gobmV3SWR4KTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGlmIChjaGFuZ2UuZGVsLmxlbmd0aCA+IDAgfHxcbiAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuYWRkLmxlbmd0aCA+IDAgfHxcbiAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuY2hhbmdlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICBkaWZmLmNoYW5nZS5wdXNoKGNoYW5nZSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gZGlmZjtcbiAgfVxuICBmdW5jdGlvbiBjcmVhdGVUYWJsZShpZGJ0cmFucywgdGFibGVOYW1lLCBwcmltS2V5LCBpbmRleGVzKSB7XG4gICAgICB2YXIgc3RvcmUgPSBpZGJ0cmFucy5kYi5jcmVhdGVPYmplY3RTdG9yZSh0YWJsZU5hbWUsIHByaW1LZXkua2V5UGF0aFxuICAgICAgICAgID8geyBrZXlQYXRoOiBwcmltS2V5LmtleVBhdGgsIGF1dG9JbmNyZW1lbnQ6IHByaW1LZXkuYXV0byB9XG4gICAgICAgICAgOiB7IGF1dG9JbmNyZW1lbnQ6IHByaW1LZXkuYXV0byB9KTtcbiAgICAgIGluZGV4ZXMuZm9yRWFjaChmdW5jdGlvbiAoaWR4KSB7IHJldHVybiBhZGRJbmRleChzdG9yZSwgaWR4KTsgfSk7XG4gICAgICByZXR1cm4gc3RvcmU7XG4gIH1cbiAgZnVuY3Rpb24gY3JlYXRlTWlzc2luZ1RhYmxlcyhuZXdTY2hlbWEsIGlkYnRyYW5zKSB7XG4gICAgICBrZXlzKG5ld1NjaGVtYSkuZm9yRWFjaChmdW5jdGlvbiAodGFibGVOYW1lKSB7XG4gICAgICAgICAgaWYgKCFpZGJ0cmFucy5kYi5vYmplY3RTdG9yZU5hbWVzLmNvbnRhaW5zKHRhYmxlTmFtZSkpIHtcbiAgICAgICAgICAgICAgaWYgKGRlYnVnKVxuICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygnRGV4aWU6IENyZWF0aW5nIG1pc3NpbmcgdGFibGUnLCB0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICBjcmVhdGVUYWJsZShpZGJ0cmFucywgdGFibGVOYW1lLCBuZXdTY2hlbWFbdGFibGVOYW1lXS5wcmltS2V5LCBuZXdTY2hlbWFbdGFibGVOYW1lXS5pbmRleGVzKTtcbiAgICAgICAgICB9XG4gICAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBkZWxldGVSZW1vdmVkVGFibGVzKG5ld1NjaGVtYSwgaWRidHJhbnMpIHtcbiAgICAgIFtdLnNsaWNlXG4gICAgICAgICAgLmNhbGwoaWRidHJhbnMuZGIub2JqZWN0U3RvcmVOYW1lcylcbiAgICAgICAgICAuZm9yRWFjaChmdW5jdGlvbiAoc3RvcmVOYW1lKSB7XG4gICAgICAgICAgcmV0dXJuIG5ld1NjaGVtYVtzdG9yZU5hbWVdID09IG51bGwgJiYgaWRidHJhbnMuZGIuZGVsZXRlT2JqZWN0U3RvcmUoc3RvcmVOYW1lKTtcbiAgICAgIH0pO1xuICB9XG4gIGZ1bmN0aW9uIGFkZEluZGV4KHN0b3JlLCBpZHgpIHtcbiAgICAgIHN0b3JlLmNyZWF0ZUluZGV4KGlkeC5uYW1lLCBpZHgua2V5UGF0aCwge1xuICAgICAgICAgIHVuaXF1ZTogaWR4LnVuaXF1ZSxcbiAgICAgICAgICBtdWx0aUVudHJ5OiBpZHgubXVsdGksXG4gICAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBidWlsZEdsb2JhbFNjaGVtYShkYiwgaWRiZGIsIHRtcFRyYW5zKSB7XG4gICAgICB2YXIgZ2xvYmFsU2NoZW1hID0ge307XG4gICAgICB2YXIgZGJTdG9yZU5hbWVzID0gc2xpY2UoaWRiZGIub2JqZWN0U3RvcmVOYW1lcywgMCk7XG4gICAgICBkYlN0b3JlTmFtZXMuZm9yRWFjaChmdW5jdGlvbiAoc3RvcmVOYW1lKSB7XG4gICAgICAgICAgdmFyIHN0b3JlID0gdG1wVHJhbnMub2JqZWN0U3RvcmUoc3RvcmVOYW1lKTtcbiAgICAgICAgICB2YXIga2V5UGF0aCA9IHN0b3JlLmtleVBhdGg7XG4gICAgICAgICAgdmFyIHByaW1LZXkgPSBjcmVhdGVJbmRleFNwZWMobmFtZUZyb21LZXlQYXRoKGtleVBhdGgpLCBrZXlQYXRoIHx8ICcnLCB0cnVlLCBmYWxzZSwgISFzdG9yZS5hdXRvSW5jcmVtZW50LCBrZXlQYXRoICYmIHR5cGVvZiBrZXlQYXRoICE9PSAnc3RyaW5nJywgdHJ1ZSk7XG4gICAgICAgICAgdmFyIGluZGV4ZXMgPSBbXTtcbiAgICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IHN0b3JlLmluZGV4TmFtZXMubGVuZ3RoOyArK2opIHtcbiAgICAgICAgICAgICAgdmFyIGlkYmluZGV4ID0gc3RvcmUuaW5kZXgoc3RvcmUuaW5kZXhOYW1lc1tqXSk7XG4gICAgICAgICAgICAgIGtleVBhdGggPSBpZGJpbmRleC5rZXlQYXRoO1xuICAgICAgICAgICAgICB2YXIgaW5kZXggPSBjcmVhdGVJbmRleFNwZWMoaWRiaW5kZXgubmFtZSwga2V5UGF0aCwgISFpZGJpbmRleC51bmlxdWUsICEhaWRiaW5kZXgubXVsdGlFbnRyeSwgZmFsc2UsIGtleVBhdGggJiYgdHlwZW9mIGtleVBhdGggIT09ICdzdHJpbmcnLCBmYWxzZSk7XG4gICAgICAgICAgICAgIGluZGV4ZXMucHVzaChpbmRleCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGdsb2JhbFNjaGVtYVtzdG9yZU5hbWVdID0gY3JlYXRlVGFibGVTY2hlbWEoc3RvcmVOYW1lLCBwcmltS2V5LCBpbmRleGVzKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIGdsb2JhbFNjaGVtYTtcbiAgfVxuICBmdW5jdGlvbiByZWFkR2xvYmFsU2NoZW1hKGRiLCBpZGJkYiwgdG1wVHJhbnMpIHtcbiAgICAgIGRiLnZlcm5vID0gaWRiZGIudmVyc2lvbiAvIDEwO1xuICAgICAgdmFyIGdsb2JhbFNjaGVtYSA9IChkYi5fZGJTY2hlbWEgPSBidWlsZEdsb2JhbFNjaGVtYShkYiwgaWRiZGIsIHRtcFRyYW5zKSk7XG4gICAgICBkYi5fc3RvcmVOYW1lcyA9IHNsaWNlKGlkYmRiLm9iamVjdFN0b3JlTmFtZXMsIDApO1xuICAgICAgc2V0QXBpT25QbGFjZShkYiwgW2RiLl9hbGxUYWJsZXNdLCBrZXlzKGdsb2JhbFNjaGVtYSksIGdsb2JhbFNjaGVtYSk7XG4gIH1cbiAgZnVuY3Rpb24gdmVyaWZ5SW5zdGFsbGVkU2NoZW1hKGRiLCB0bXBUcmFucykge1xuICAgICAgdmFyIGluc3RhbGxlZFNjaGVtYSA9IGJ1aWxkR2xvYmFsU2NoZW1hKGRiLCBkYi5pZGJkYiwgdG1wVHJhbnMpO1xuICAgICAgdmFyIGRpZmYgPSBnZXRTY2hlbWFEaWZmKGluc3RhbGxlZFNjaGVtYSwgZGIuX2RiU2NoZW1hKTtcbiAgICAgIHJldHVybiAhKGRpZmYuYWRkLmxlbmd0aCB8fFxuICAgICAgICAgIGRpZmYuY2hhbmdlLnNvbWUoZnVuY3Rpb24gKGNoKSB7IHJldHVybiBjaC5hZGQubGVuZ3RoIHx8IGNoLmNoYW5nZS5sZW5ndGg7IH0pKTtcbiAgfVxuICBmdW5jdGlvbiBhZGp1c3RUb0V4aXN0aW5nSW5kZXhOYW1lcyhkYiwgc2NoZW1hLCBpZGJ0cmFucykge1xuICAgICAgdmFyIHN0b3JlTmFtZXMgPSBpZGJ0cmFucy5kYi5vYmplY3RTdG9yZU5hbWVzO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdG9yZU5hbWVzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgdmFyIHN0b3JlTmFtZSA9IHN0b3JlTmFtZXNbaV07XG4gICAgICAgICAgdmFyIHN0b3JlID0gaWRidHJhbnMub2JqZWN0U3RvcmUoc3RvcmVOYW1lKTtcbiAgICAgICAgICBkYi5faGFzR2V0QWxsID0gJ2dldEFsbCcgaW4gc3RvcmU7XG4gICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBzdG9yZS5pbmRleE5hbWVzLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICAgIHZhciBpbmRleE5hbWUgPSBzdG9yZS5pbmRleE5hbWVzW2pdO1xuICAgICAgICAgICAgICB2YXIga2V5UGF0aCA9IHN0b3JlLmluZGV4KGluZGV4TmFtZSkua2V5UGF0aDtcbiAgICAgICAgICAgICAgdmFyIGRleGllTmFtZSA9IHR5cGVvZiBrZXlQYXRoID09PSAnc3RyaW5nJ1xuICAgICAgICAgICAgICAgICAgPyBrZXlQYXRoXG4gICAgICAgICAgICAgICAgICA6ICdbJyArIHNsaWNlKGtleVBhdGgpLmpvaW4oJysnKSArICddJztcbiAgICAgICAgICAgICAgaWYgKHNjaGVtYVtzdG9yZU5hbWVdKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgaW5kZXhTcGVjID0gc2NoZW1hW3N0b3JlTmFtZV0uaWR4QnlOYW1lW2RleGllTmFtZV07XG4gICAgICAgICAgICAgICAgICBpZiAoaW5kZXhTcGVjKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXhTcGVjLm5hbWUgPSBpbmRleE5hbWU7XG4gICAgICAgICAgICAgICAgICAgICAgZGVsZXRlIHNjaGVtYVtzdG9yZU5hbWVdLmlkeEJ5TmFtZVtkZXhpZU5hbWVdO1xuICAgICAgICAgICAgICAgICAgICAgIHNjaGVtYVtzdG9yZU5hbWVdLmlkeEJ5TmFtZVtpbmRleE5hbWVdID0gaW5kZXhTcGVjO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgIT09ICd1bmRlZmluZWQnICYmXG4gICAgICAgICAgL1NhZmFyaS8udGVzdChuYXZpZ2F0b3IudXNlckFnZW50KSAmJlxuICAgICAgICAgICEvKENocm9tZVxcL3xFZGdlXFwvKS8udGVzdChuYXZpZ2F0b3IudXNlckFnZW50KSAmJlxuICAgICAgICAgIF9nbG9iYWwuV29ya2VyR2xvYmFsU2NvcGUgJiZcbiAgICAgICAgICBfZ2xvYmFsIGluc3RhbmNlb2YgX2dsb2JhbC5Xb3JrZXJHbG9iYWxTY29wZSAmJlxuICAgICAgICAgIFtdLmNvbmNhdChuYXZpZ2F0b3IudXNlckFnZW50Lm1hdGNoKC9TYWZhcmlcXC8oXFxkKikvKSlbMV0gPCA2MDQpIHtcbiAgICAgICAgICBkYi5faGFzR2V0QWxsID0gZmFsc2U7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gcGFyc2VJbmRleFN5bnRheChwcmltS2V5QW5kSW5kZXhlcykge1xuICAgICAgcmV0dXJuIHByaW1LZXlBbmRJbmRleGVzLnNwbGl0KCcsJykubWFwKGZ1bmN0aW9uIChpbmRleCwgaW5kZXhOdW0pIHtcbiAgICAgICAgICB2YXIgX2E7XG4gICAgICAgICAgdmFyIHR5cGVTcGxpdCA9IGluZGV4LnNwbGl0KCc6Jyk7XG4gICAgICAgICAgdmFyIHR5cGUgPSAoX2EgPSB0eXBlU3BsaXRbMV0pID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS50cmltKCk7XG4gICAgICAgICAgaW5kZXggPSB0eXBlU3BsaXRbMF0udHJpbSgpO1xuICAgICAgICAgIHZhciBuYW1lID0gaW5kZXgucmVwbGFjZSgvKFsmKl18XFwrXFwrKS9nLCAnJyk7XG4gICAgICAgICAgdmFyIGtleVBhdGggPSAvXlxcWy8udGVzdChuYW1lKVxuICAgICAgICAgICAgICA/IG5hbWUubWF0Y2goL15cXFsoLiopXFxdJC8pWzFdLnNwbGl0KCcrJylcbiAgICAgICAgICAgICAgOiBuYW1lO1xuICAgICAgICAgIHJldHVybiBjcmVhdGVJbmRleFNwZWMobmFtZSwga2V5UGF0aCB8fCBudWxsLCAvXFwmLy50ZXN0KGluZGV4KSwgL1xcKi8udGVzdChpbmRleCksIC9cXCtcXCsvLnRlc3QoaW5kZXgpLCBpc0FycmF5KGtleVBhdGgpLCBpbmRleE51bSA9PT0gMCwgdHlwZSk7XG4gICAgICB9KTtcbiAgfVxuXG4gIHZhciBWZXJzaW9uID0gIChmdW5jdGlvbiAoKSB7XG4gICAgICBmdW5jdGlvbiBWZXJzaW9uKCkge1xuICAgICAgfVxuICAgICAgVmVyc2lvbi5wcm90b3R5cGUuX2NyZWF0ZVRhYmxlU2NoZW1hID0gZnVuY3Rpb24gKG5hbWUsIHByaW1LZXksIGluZGV4ZXMpIHtcbiAgICAgICAgICByZXR1cm4gY3JlYXRlVGFibGVTY2hlbWEobmFtZSwgcHJpbUtleSwgaW5kZXhlcyk7XG4gICAgICB9O1xuICAgICAgVmVyc2lvbi5wcm90b3R5cGUuX3BhcnNlSW5kZXhTeW50YXggPSBmdW5jdGlvbiAocHJpbUtleUFuZEluZGV4ZXMpIHtcbiAgICAgICAgICByZXR1cm4gcGFyc2VJbmRleFN5bnRheChwcmltS2V5QW5kSW5kZXhlcyk7XG4gICAgICB9O1xuICAgICAgVmVyc2lvbi5wcm90b3R5cGUuX3BhcnNlU3RvcmVzU3BlYyA9IGZ1bmN0aW9uIChzdG9yZXMsIG91dFNjaGVtYSkge1xuICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAga2V5cyhzdG9yZXMpLmZvckVhY2goZnVuY3Rpb24gKHRhYmxlTmFtZSkge1xuICAgICAgICAgICAgICBpZiAoc3RvcmVzW3RhYmxlTmFtZV0gIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBpbmRleGVzID0gX3RoaXMuX3BhcnNlSW5kZXhTeW50YXgoc3RvcmVzW3RhYmxlTmFtZV0pO1xuICAgICAgICAgICAgICAgICAgdmFyIHByaW1LZXkgPSBpbmRleGVzLnNoaWZ0KCk7XG4gICAgICAgICAgICAgICAgICBpZiAoIXByaW1LZXkpIHtcbiAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5TY2hlbWEoJ0ludmFsaWQgc2NoZW1hIGZvciB0YWJsZSAnICsgdGFibGVOYW1lICsgJzogJyArIHN0b3Jlc1t0YWJsZU5hbWVdKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIHByaW1LZXkudW5pcXVlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIGlmIChwcmltS2V5Lm11bHRpKVxuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlNjaGVtYSgnUHJpbWFyeSBrZXkgY2Fubm90IGJlIG11bHRpRW50cnkqJyk7XG4gICAgICAgICAgICAgICAgICBpbmRleGVzLmZvckVhY2goZnVuY3Rpb24gKGlkeCkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChpZHguYXV0bylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuU2NoZW1hKCdPbmx5IHByaW1hcnkga2V5IGNhbiBiZSBtYXJrZWQgYXMgYXV0b0luY3JlbWVudCAoKyspJyk7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKCFpZHgua2V5UGF0aClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuU2NoZW1hKCdJbmRleCBtdXN0IGhhdmUgYSBuYW1lIGFuZCBjYW5ub3QgYmUgYW4gZW1wdHkgc3RyaW5nJyk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIHZhciB0YmxTY2hlbWEgPSBfdGhpcy5fY3JlYXRlVGFibGVTY2hlbWEodGFibGVOYW1lLCBwcmltS2V5LCBpbmRleGVzKTtcbiAgICAgICAgICAgICAgICAgIG91dFNjaGVtYVt0YWJsZU5hbWVdID0gdGJsU2NoZW1hO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICB9O1xuICAgICAgVmVyc2lvbi5wcm90b3R5cGUuc3RvcmVzID0gZnVuY3Rpb24gKHN0b3Jlcykge1xuICAgICAgICAgIHZhciBkYiA9IHRoaXMuZGI7XG4gICAgICAgICAgdGhpcy5fY2ZnLnN0b3Jlc1NvdXJjZSA9IHRoaXMuX2NmZy5zdG9yZXNTb3VyY2VcbiAgICAgICAgICAgICAgPyBleHRlbmQodGhpcy5fY2ZnLnN0b3Jlc1NvdXJjZSwgc3RvcmVzKVxuICAgICAgICAgICAgICA6IHN0b3JlcztcbiAgICAgICAgICB2YXIgdmVyc2lvbnMgPSBkYi5fdmVyc2lvbnM7XG4gICAgICAgICAgdmFyIHN0b3Jlc1NwZWMgPSB7fTtcbiAgICAgICAgICB2YXIgZGJzY2hlbWEgPSB7fTtcbiAgICAgICAgICB2ZXJzaW9ucy5mb3JFYWNoKGZ1bmN0aW9uICh2ZXJzaW9uKSB7XG4gICAgICAgICAgICAgIGV4dGVuZChzdG9yZXNTcGVjLCB2ZXJzaW9uLl9jZmcuc3RvcmVzU291cmNlKTtcbiAgICAgICAgICAgICAgZGJzY2hlbWEgPSB2ZXJzaW9uLl9jZmcuZGJzY2hlbWEgPSB7fTtcbiAgICAgICAgICAgICAgdmVyc2lvbi5fcGFyc2VTdG9yZXNTcGVjKHN0b3Jlc1NwZWMsIGRic2NoZW1hKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBkYi5fZGJTY2hlbWEgPSBkYnNjaGVtYTtcbiAgICAgICAgICByZW1vdmVUYWJsZXNBcGkoZGIsIFtkYi5fYWxsVGFibGVzLCBkYiwgZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlXSk7XG4gICAgICAgICAgc2V0QXBpT25QbGFjZShkYiwgW2RiLl9hbGxUYWJsZXMsIGRiLCBkYi5UcmFuc2FjdGlvbi5wcm90b3R5cGUsIHRoaXMuX2NmZy50YWJsZXNdLCBrZXlzKGRic2NoZW1hKSwgZGJzY2hlbWEpO1xuICAgICAgICAgIGRiLl9zdG9yZU5hbWVzID0ga2V5cyhkYnNjaGVtYSk7XG4gICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICB9O1xuICAgICAgVmVyc2lvbi5wcm90b3R5cGUudXBncmFkZSA9IGZ1bmN0aW9uICh1cGdyYWRlRnVuY3Rpb24pIHtcbiAgICAgICAgICB0aGlzLl9jZmcuY29udGVudFVwZ3JhZGUgPSBwcm9taXNhYmxlQ2hhaW4odGhpcy5fY2ZnLmNvbnRlbnRVcGdyYWRlIHx8IG5vcCwgdXBncmFkZUZ1bmN0aW9uKTtcbiAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgIH07XG4gICAgICByZXR1cm4gVmVyc2lvbjtcbiAgfSgpKTtcblxuICBmdW5jdGlvbiBjcmVhdGVWZXJzaW9uQ29uc3RydWN0b3IoZGIpIHtcbiAgICAgIHJldHVybiBtYWtlQ2xhc3NDb25zdHJ1Y3RvcihWZXJzaW9uLnByb3RvdHlwZSwgZnVuY3Rpb24gVmVyc2lvbih2ZXJzaW9uTnVtYmVyKSB7XG4gICAgICAgICAgdGhpcy5kYiA9IGRiO1xuICAgICAgICAgIHRoaXMuX2NmZyA9IHtcbiAgICAgICAgICAgICAgdmVyc2lvbjogdmVyc2lvbk51bWJlcixcbiAgICAgICAgICAgICAgc3RvcmVzU291cmNlOiBudWxsLFxuICAgICAgICAgICAgICBkYnNjaGVtYToge30sXG4gICAgICAgICAgICAgIHRhYmxlczoge30sXG4gICAgICAgICAgICAgIGNvbnRlbnRVcGdyYWRlOiBudWxsLFxuICAgICAgICAgIH07XG4gICAgICB9KTtcbiAgfVxuXG4gIHZhciBjb25uZWN0aW9ucyA9IGNyZWF0ZUNvbm5lY3Rpb25zTWFuYWdlcigpO1xuICBmdW5jdGlvbiBjcmVhdGVDb25uZWN0aW9uc01hbmFnZXIoKSB7XG4gICAgICBpZiAodHlwZW9mIEZpbmFsaXphdGlvblJlZ2lzdHJ5ICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgICAgIHR5cGVvZiBXZWFrUmVmICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHZhciBfcmVmc18xID0gbmV3IFNldCgpO1xuICAgICAgICAgIHZhciBfcmVnaXN0cnlfMSA9IG5ldyBGaW5hbGl6YXRpb25SZWdpc3RyeShmdW5jdGlvbiAocmVmKSB7XG4gICAgICAgICAgICAgIF9yZWZzXzEuZGVsZXRlKHJlZik7XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdmFyIHRvQXJyYXkgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHJldHVybiBBcnJheS5mcm9tKF9yZWZzXzEpXG4gICAgICAgICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChyZWYpIHsgcmV0dXJuIHJlZi5kZXJlZigpOyB9KVxuICAgICAgICAgICAgICAgICAgLmZpbHRlcihmdW5jdGlvbiAoZGIpIHsgcmV0dXJuIGRiICE9PSB1bmRlZmluZWQ7IH0pO1xuICAgICAgICAgIH07XG4gICAgICAgICAgdmFyIGFkZCA9IGZ1bmN0aW9uIChkYikge1xuICAgICAgICAgICAgICB2YXIgcmVmID0gbmV3IFdlYWtSZWYoZGIuX25vdmlwKTtcbiAgICAgICAgICAgICAgX3JlZnNfMS5hZGQocmVmKTtcbiAgICAgICAgICAgICAgX3JlZ2lzdHJ5XzEucmVnaXN0ZXIoZGIuX25vdmlwLCByZWYsIHJlZik7XG4gICAgICAgICAgICAgIGlmIChfcmVmc18xLnNpemUgPiBkYi5fb3B0aW9ucy5tYXhDb25uZWN0aW9ucykge1xuICAgICAgICAgICAgICAgICAgdmFyIG9sZGVzdFJlZiA9IF9yZWZzXzEudmFsdWVzKCkubmV4dCgpLnZhbHVlO1xuICAgICAgICAgICAgICAgICAgX3JlZnNfMS5kZWxldGUob2xkZXN0UmVmKTtcbiAgICAgICAgICAgICAgICAgIF9yZWdpc3RyeV8xLnVucmVnaXN0ZXIob2xkZXN0UmVmKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH07XG4gICAgICAgICAgdmFyIHJlbW92ZSA9IGZ1bmN0aW9uIChkYikge1xuICAgICAgICAgICAgICBpZiAoIWRiKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB2YXIgaXRlcmF0b3IgPSBfcmVmc18xLnZhbHVlcygpO1xuICAgICAgICAgICAgICB2YXIgcmVzdWx0ID0gaXRlcmF0b3IubmV4dCgpO1xuICAgICAgICAgICAgICB3aGlsZSAoIXJlc3VsdC5kb25lKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgcmVmID0gcmVzdWx0LnZhbHVlO1xuICAgICAgICAgICAgICAgICAgaWYgKHJlZi5kZXJlZigpID09PSBkYi5fbm92aXApIHtcbiAgICAgICAgICAgICAgICAgICAgICBfcmVmc18xLmRlbGV0ZShyZWYpO1xuICAgICAgICAgICAgICAgICAgICAgIF9yZWdpc3RyeV8xLnVucmVnaXN0ZXIocmVmKTtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICByZXN1bHQgPSBpdGVyYXRvci5uZXh0KCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9O1xuICAgICAgICAgIHJldHVybiB7IHRvQXJyYXk6IHRvQXJyYXksIGFkZDogYWRkLCByZW1vdmU6IHJlbW92ZSB9O1xuICAgICAgfVxuICAgICAgZWxzZSB7XG4gICAgICAgICAgdmFyIGNvbm5lY3Rpb25zXzEgPSBbXTtcbiAgICAgICAgICB2YXIgdG9BcnJheSA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGNvbm5lY3Rpb25zXzE7IH07XG4gICAgICAgICAgdmFyIGFkZCA9IGZ1bmN0aW9uIChkYikge1xuICAgICAgICAgICAgICBjb25uZWN0aW9uc18xLnB1c2goZGIuX25vdmlwKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIHZhciByZW1vdmUgPSBmdW5jdGlvbiAoZGIpIHtcbiAgICAgICAgICAgICAgaWYgKCFkYilcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgdmFyIGluZGV4ID0gY29ubmVjdGlvbnNfMS5pbmRleE9mKGRiLl9ub3ZpcCk7XG4gICAgICAgICAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICAgIGNvbm5lY3Rpb25zXzEuc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH07XG4gICAgICAgICAgcmV0dXJuIHsgdG9BcnJheTogdG9BcnJheSwgYWRkOiBhZGQsIHJlbW92ZTogcmVtb3ZlIH07XG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBnZXREYk5hbWVzVGFibGUoaW5kZXhlZERCLCBJREJLZXlSYW5nZSkge1xuICAgICAgdmFyIGRiTmFtZXNEQiA9IGluZGV4ZWREQlsnX2RiTmFtZXNEQiddO1xuICAgICAgaWYgKCFkYk5hbWVzREIpIHtcbiAgICAgICAgICBkYk5hbWVzREIgPSBpbmRleGVkREJbJ19kYk5hbWVzREInXSA9IG5ldyBEZXhpZSQxKERCTkFNRVNfREIsIHtcbiAgICAgICAgICAgICAgYWRkb25zOiBbXSxcbiAgICAgICAgICAgICAgaW5kZXhlZERCOiBpbmRleGVkREIsXG4gICAgICAgICAgICAgIElEQktleVJhbmdlOiBJREJLZXlSYW5nZSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBkYk5hbWVzREIudmVyc2lvbigxKS5zdG9yZXMoeyBkYm5hbWVzOiAnbmFtZScgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm4gZGJOYW1lc0RCLnRhYmxlKCdkYm5hbWVzJyk7XG4gIH1cbiAgZnVuY3Rpb24gaGFzRGF0YWJhc2VzTmF0aXZlKGluZGV4ZWREQikge1xuICAgICAgcmV0dXJuIGluZGV4ZWREQiAmJiB0eXBlb2YgaW5kZXhlZERCLmRhdGFiYXNlcyA9PT0gJ2Z1bmN0aW9uJztcbiAgfVxuICBmdW5jdGlvbiBnZXREYXRhYmFzZU5hbWVzKF9hKSB7XG4gICAgICB2YXIgaW5kZXhlZERCID0gX2EuaW5kZXhlZERCLCBJREJLZXlSYW5nZSA9IF9hLklEQktleVJhbmdlO1xuICAgICAgcmV0dXJuIGhhc0RhdGFiYXNlc05hdGl2ZShpbmRleGVkREIpXG4gICAgICAgICAgPyBQcm9taXNlLnJlc29sdmUoaW5kZXhlZERCLmRhdGFiYXNlcygpKS50aGVuKGZ1bmN0aW9uIChpbmZvcykge1xuICAgICAgICAgICAgICByZXR1cm4gaW5mb3NcbiAgICAgICAgICAgICAgICAgIC5tYXAoZnVuY3Rpb24gKGluZm8pIHsgcmV0dXJuIGluZm8ubmFtZTsgfSlcbiAgICAgICAgICAgICAgICAgIC5maWx0ZXIoZnVuY3Rpb24gKG5hbWUpIHsgcmV0dXJuIG5hbWUgIT09IERCTkFNRVNfREI7IH0pO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgOiBnZXREYk5hbWVzVGFibGUoaW5kZXhlZERCLCBJREJLZXlSYW5nZSkudG9Db2xsZWN0aW9uKCkucHJpbWFyeUtleXMoKTtcbiAgfVxuICBmdW5jdGlvbiBfb25EYXRhYmFzZUNyZWF0ZWQoX2EsIG5hbWUpIHtcbiAgICAgIHZhciBpbmRleGVkREIgPSBfYS5pbmRleGVkREIsIElEQktleVJhbmdlID0gX2EuSURCS2V5UmFuZ2U7XG4gICAgICAhaGFzRGF0YWJhc2VzTmF0aXZlKGluZGV4ZWREQikgJiZcbiAgICAgICAgICBuYW1lICE9PSBEQk5BTUVTX0RCICYmXG4gICAgICAgICAgZ2V0RGJOYW1lc1RhYmxlKGluZGV4ZWREQiwgSURCS2V5UmFuZ2UpLnB1dCh7IG5hbWU6IG5hbWUgfSkuY2F0Y2gobm9wKTtcbiAgfVxuICBmdW5jdGlvbiBfb25EYXRhYmFzZURlbGV0ZWQoX2EsIG5hbWUpIHtcbiAgICAgIHZhciBpbmRleGVkREIgPSBfYS5pbmRleGVkREIsIElEQktleVJhbmdlID0gX2EuSURCS2V5UmFuZ2U7XG4gICAgICAhaGFzRGF0YWJhc2VzTmF0aXZlKGluZGV4ZWREQikgJiZcbiAgICAgICAgICBuYW1lICE9PSBEQk5BTUVTX0RCICYmXG4gICAgICAgICAgZ2V0RGJOYW1lc1RhYmxlKGluZGV4ZWREQiwgSURCS2V5UmFuZ2UpLmRlbGV0ZShuYW1lKS5jYXRjaChub3ApO1xuICB9XG5cbiAgZnVuY3Rpb24gdmlwKGZuKSB7XG4gICAgICByZXR1cm4gbmV3U2NvcGUoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIFBTRC5sZXRUaHJvdWdoID0gdHJ1ZTtcbiAgICAgICAgICByZXR1cm4gZm4oKTtcbiAgICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gaWRiUmVhZHkoKSB7XG4gICAgICB2YXIgaXNTYWZhcmkgPSAhbmF2aWdhdG9yLnVzZXJBZ2VudERhdGEgJiZcbiAgICAgICAgICAvU2FmYXJpXFwvLy50ZXN0KG5hdmlnYXRvci51c2VyQWdlbnQpICYmXG4gICAgICAgICAgIS9DaHJvbShlfGl1bSlcXC8vLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCk7XG4gICAgICBpZiAoIWlzU2FmYXJpIHx8ICFpbmRleGVkREIuZGF0YWJhc2VzKVxuICAgICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgIHZhciBpbnRlcnZhbElkO1xuICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlKSB7XG4gICAgICAgICAgdmFyIHRyeUlkYiA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGluZGV4ZWREQi5kYXRhYmFzZXMoKS5maW5hbGx5KHJlc29sdmUpOyB9O1xuICAgICAgICAgIGludGVydmFsSWQgPSBzZXRJbnRlcnZhbCh0cnlJZGIsIDEwMCk7XG4gICAgICAgICAgdHJ5SWRiKCk7XG4gICAgICB9KS5maW5hbGx5KGZ1bmN0aW9uICgpIHsgcmV0dXJuIGNsZWFySW50ZXJ2YWwoaW50ZXJ2YWxJZCk7IH0pO1xuICB9XG5cbiAgdmFyIF9hO1xuICBmdW5jdGlvbiBpc0VtcHR5UmFuZ2Uobm9kZSkge1xuICAgICAgcmV0dXJuICEoJ2Zyb20nIGluIG5vZGUpO1xuICB9XG4gIHZhciBSYW5nZVNldCA9IGZ1bmN0aW9uIChmcm9tT3JUcmVlLCB0bykge1xuICAgICAgaWYgKHRoaXMpIHtcbiAgICAgICAgICBleHRlbmQodGhpcywgYXJndW1lbnRzLmxlbmd0aFxuICAgICAgICAgICAgICA/IHsgZDogMSwgZnJvbTogZnJvbU9yVHJlZSwgdG86IGFyZ3VtZW50cy5sZW5ndGggPiAxID8gdG8gOiBmcm9tT3JUcmVlIH1cbiAgICAgICAgICAgICAgOiB7IGQ6IDAgfSk7XG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgICB2YXIgcnYgPSBuZXcgUmFuZ2VTZXQoKTtcbiAgICAgICAgICBpZiAoZnJvbU9yVHJlZSAmJiAnZCcgaW4gZnJvbU9yVHJlZSkge1xuICAgICAgICAgICAgICBleHRlbmQocnYsIGZyb21PclRyZWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICB9XG4gIH07XG4gIHByb3BzKFJhbmdlU2V0LnByb3RvdHlwZSwgKF9hID0ge1xuICAgICAgICAgIGFkZDogZnVuY3Rpb24gKHJhbmdlU2V0KSB7XG4gICAgICAgICAgICAgIG1lcmdlUmFuZ2VzKHRoaXMsIHJhbmdlU2V0KTtcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgICAgfSxcbiAgICAgICAgICBhZGRLZXk6IGZ1bmN0aW9uIChrZXkpIHtcbiAgICAgICAgICAgICAgYWRkUmFuZ2UodGhpcywga2V5LCBrZXkpO1xuICAgICAgICAgICAgICByZXR1cm4gdGhpcztcbiAgICAgICAgICB9LFxuICAgICAgICAgIGFkZEtleXM6IGZ1bmN0aW9uIChrZXlzKSB7XG4gICAgICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgICAgIGtleXMuZm9yRWFjaChmdW5jdGlvbiAoa2V5KSB7IHJldHVybiBhZGRSYW5nZShfdGhpcywga2V5LCBrZXkpOyB9KTtcbiAgICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgICAgfSxcbiAgICAgICAgICBoYXNLZXk6IGZ1bmN0aW9uIChrZXkpIHtcbiAgICAgICAgICAgICAgdmFyIG5vZGUgPSBnZXRSYW5nZVNldEl0ZXJhdG9yKHRoaXMpLm5leHQoa2V5KS52YWx1ZTtcbiAgICAgICAgICAgICAgcmV0dXJuIG5vZGUgJiYgY21wKG5vZGUuZnJvbSwga2V5KSA8PSAwICYmIGNtcChub2RlLnRvLCBrZXkpID49IDA7XG4gICAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIF9hW2l0ZXJhdG9yU3ltYm9sXSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2V0UmFuZ2VTZXRJdGVyYXRvcih0aGlzKTtcbiAgICAgIH0sXG4gICAgICBfYSkpO1xuICBmdW5jdGlvbiBhZGRSYW5nZSh0YXJnZXQsIGZyb20sIHRvKSB7XG4gICAgICB2YXIgZGlmZiA9IGNtcChmcm9tLCB0byk7XG4gICAgICBpZiAoaXNOYU4oZGlmZikpXG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgaWYgKGRpZmYgPiAwKVxuICAgICAgICAgIHRocm93IFJhbmdlRXJyb3IoKTtcbiAgICAgIGlmIChpc0VtcHR5UmFuZ2UodGFyZ2V0KSlcbiAgICAgICAgICByZXR1cm4gZXh0ZW5kKHRhcmdldCwgeyBmcm9tOiBmcm9tLCB0bzogdG8sIGQ6IDEgfSk7XG4gICAgICB2YXIgbGVmdCA9IHRhcmdldC5sO1xuICAgICAgdmFyIHJpZ2h0ID0gdGFyZ2V0LnI7XG4gICAgICBpZiAoY21wKHRvLCB0YXJnZXQuZnJvbSkgPCAwKSB7XG4gICAgICAgICAgbGVmdFxuICAgICAgICAgICAgICA/IGFkZFJhbmdlKGxlZnQsIGZyb20sIHRvKVxuICAgICAgICAgICAgICA6ICh0YXJnZXQubCA9IHsgZnJvbTogZnJvbSwgdG86IHRvLCBkOiAxLCBsOiBudWxsLCByOiBudWxsIH0pO1xuICAgICAgICAgIHJldHVybiByZWJhbGFuY2UodGFyZ2V0KTtcbiAgICAgIH1cbiAgICAgIGlmIChjbXAoZnJvbSwgdGFyZ2V0LnRvKSA+IDApIHtcbiAgICAgICAgICByaWdodFxuICAgICAgICAgICAgICA/IGFkZFJhbmdlKHJpZ2h0LCBmcm9tLCB0bylcbiAgICAgICAgICAgICAgOiAodGFyZ2V0LnIgPSB7IGZyb206IGZyb20sIHRvOiB0bywgZDogMSwgbDogbnVsbCwgcjogbnVsbCB9KTtcbiAgICAgICAgICByZXR1cm4gcmViYWxhbmNlKHRhcmdldCk7XG4gICAgICB9XG4gICAgICBpZiAoY21wKGZyb20sIHRhcmdldC5mcm9tKSA8IDApIHtcbiAgICAgICAgICB0YXJnZXQuZnJvbSA9IGZyb207XG4gICAgICAgICAgdGFyZ2V0LmwgPSBudWxsO1xuICAgICAgICAgIHRhcmdldC5kID0gcmlnaHQgPyByaWdodC5kICsgMSA6IDE7XG4gICAgICB9XG4gICAgICBpZiAoY21wKHRvLCB0YXJnZXQudG8pID4gMCkge1xuICAgICAgICAgIHRhcmdldC50byA9IHRvO1xuICAgICAgICAgIHRhcmdldC5yID0gbnVsbDtcbiAgICAgICAgICB0YXJnZXQuZCA9IHRhcmdldC5sID8gdGFyZ2V0LmwuZCArIDEgOiAxO1xuICAgICAgfVxuICAgICAgdmFyIHJpZ2h0V2FzQ3V0T2ZmID0gIXRhcmdldC5yO1xuICAgICAgaWYgKGxlZnQgJiYgIXRhcmdldC5sKSB7XG4gICAgICAgICAgbWVyZ2VSYW5nZXModGFyZ2V0LCBsZWZ0KTtcbiAgICAgIH1cbiAgICAgIGlmIChyaWdodCAmJiByaWdodFdhc0N1dE9mZikge1xuICAgICAgICAgIG1lcmdlUmFuZ2VzKHRhcmdldCwgcmlnaHQpO1xuICAgICAgfVxuICB9XG4gIGZ1bmN0aW9uIG1lcmdlUmFuZ2VzKHRhcmdldCwgbmV3U2V0KSB7XG4gICAgICBmdW5jdGlvbiBfYWRkUmFuZ2VTZXQodGFyZ2V0LCBfYSkge1xuICAgICAgICAgIHZhciBmcm9tID0gX2EuZnJvbSwgdG8gPSBfYS50bywgbCA9IF9hLmwsIHIgPSBfYS5yO1xuICAgICAgICAgIGFkZFJhbmdlKHRhcmdldCwgZnJvbSwgdG8pO1xuICAgICAgICAgIGlmIChsKVxuICAgICAgICAgICAgICBfYWRkUmFuZ2VTZXQodGFyZ2V0LCBsKTtcbiAgICAgICAgICBpZiAocilcbiAgICAgICAgICAgICAgX2FkZFJhbmdlU2V0KHRhcmdldCwgcik7XG4gICAgICB9XG4gICAgICBpZiAoIWlzRW1wdHlSYW5nZShuZXdTZXQpKVxuICAgICAgICAgIF9hZGRSYW5nZVNldCh0YXJnZXQsIG5ld1NldCk7XG4gIH1cbiAgZnVuY3Rpb24gcmFuZ2VzT3ZlcmxhcChyYW5nZVNldDEsIHJhbmdlU2V0Mikge1xuICAgICAgdmFyIGkxID0gZ2V0UmFuZ2VTZXRJdGVyYXRvcihyYW5nZVNldDIpO1xuICAgICAgdmFyIG5leHRSZXN1bHQxID0gaTEubmV4dCgpO1xuICAgICAgaWYgKG5leHRSZXN1bHQxLmRvbmUpXG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgdmFyIGEgPSBuZXh0UmVzdWx0MS52YWx1ZTtcbiAgICAgIHZhciBpMiA9IGdldFJhbmdlU2V0SXRlcmF0b3IocmFuZ2VTZXQxKTtcbiAgICAgIHZhciBuZXh0UmVzdWx0MiA9IGkyLm5leHQoYS5mcm9tKTtcbiAgICAgIHZhciBiID0gbmV4dFJlc3VsdDIudmFsdWU7XG4gICAgICB3aGlsZSAoIW5leHRSZXN1bHQxLmRvbmUgJiYgIW5leHRSZXN1bHQyLmRvbmUpIHtcbiAgICAgICAgICBpZiAoY21wKGIuZnJvbSwgYS50bykgPD0gMCAmJiBjbXAoYi50bywgYS5mcm9tKSA+PSAwKVxuICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICBjbXAoYS5mcm9tLCBiLmZyb20pIDwgMFxuICAgICAgICAgICAgICA/IChhID0gKG5leHRSZXN1bHQxID0gaTEubmV4dChiLmZyb20pKS52YWx1ZSlcbiAgICAgICAgICAgICAgOiAoYiA9IChuZXh0UmVzdWx0MiA9IGkyLm5leHQoYS5mcm9tKSkudmFsdWUpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIGZ1bmN0aW9uIGdldFJhbmdlU2V0SXRlcmF0b3Iobm9kZSkge1xuICAgICAgdmFyIHN0YXRlID0gaXNFbXB0eVJhbmdlKG5vZGUpXG4gICAgICAgICAgPyBudWxsXG4gICAgICAgICAgOiB7IHM6IDAsIG46IG5vZGUgfTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgICAgbmV4dDogZnVuY3Rpb24gKGtleSkge1xuICAgICAgICAgICAgICB2YXIga2V5UHJvdmlkZWQgPSBhcmd1bWVudHMubGVuZ3RoID4gMDtcbiAgICAgICAgICAgICAgd2hpbGUgKHN0YXRlKSB7XG4gICAgICAgICAgICAgICAgICBzd2l0Y2ggKHN0YXRlLnMpIHtcbiAgICAgICAgICAgICAgICAgICAgICBjYXNlIDA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlLnMgPSAxO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoa2V5UHJvdmlkZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdoaWxlIChzdGF0ZS5uLmwgJiYgY21wKGtleSwgc3RhdGUubi5mcm9tKSA8IDApXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUgPSB7IHVwOiBzdGF0ZSwgbjogc3RhdGUubi5sLCBzOiAxIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aGlsZSAoc3RhdGUubi5sKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlID0geyB1cDogc3RhdGUsIG46IHN0YXRlLm4ubCwgczogMSB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgY2FzZSAxOlxuICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5zID0gMjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFrZXlQcm92aWRlZCB8fCBjbXAoa2V5LCBzdGF0ZS5uLnRvKSA8PSAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHsgdmFsdWU6IHN0YXRlLm4sIGRvbmU6IGZhbHNlIH07XG4gICAgICAgICAgICAgICAgICAgICAgY2FzZSAyOlxuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGUubi5yKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5zID0gMztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlID0geyB1cDogc3RhdGUsIG46IHN0YXRlLm4uciwgczogMCB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBjYXNlIDM6XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlID0gc3RhdGUudXA7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgcmV0dXJuIHsgZG9uZTogdHJ1ZSB9O1xuICAgICAgICAgIH0sXG4gICAgICB9O1xuICB9XG4gIGZ1bmN0aW9uIHJlYmFsYW5jZSh0YXJnZXQpIHtcbiAgICAgIHZhciBfYSwgX2I7XG4gICAgICB2YXIgZGlmZiA9ICgoKF9hID0gdGFyZ2V0LnIpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5kKSB8fCAwKSAtICgoKF9iID0gdGFyZ2V0LmwpID09PSBudWxsIHx8IF9iID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYi5kKSB8fCAwKTtcbiAgICAgIHZhciByID0gZGlmZiA+IDEgPyAncicgOiBkaWZmIDwgLTEgPyAnbCcgOiAnJztcbiAgICAgIGlmIChyKSB7XG4gICAgICAgICAgdmFyIGwgPSByID09PSAncicgPyAnbCcgOiAncic7XG4gICAgICAgICAgdmFyIHJvb3RDbG9uZSA9IF9fYXNzaWduKHt9LCB0YXJnZXQpO1xuICAgICAgICAgIHZhciBvbGRSb290UmlnaHQgPSB0YXJnZXRbcl07XG4gICAgICAgICAgdGFyZ2V0LmZyb20gPSBvbGRSb290UmlnaHQuZnJvbTtcbiAgICAgICAgICB0YXJnZXQudG8gPSBvbGRSb290UmlnaHQudG87XG4gICAgICAgICAgdGFyZ2V0W3JdID0gb2xkUm9vdFJpZ2h0W3JdO1xuICAgICAgICAgIHJvb3RDbG9uZVtyXSA9IG9sZFJvb3RSaWdodFtsXTtcbiAgICAgICAgICB0YXJnZXRbbF0gPSByb290Q2xvbmU7XG4gICAgICAgICAgcm9vdENsb25lLmQgPSBjb21wdXRlRGVwdGgocm9vdENsb25lKTtcbiAgICAgIH1cbiAgICAgIHRhcmdldC5kID0gY29tcHV0ZURlcHRoKHRhcmdldCk7XG4gIH1cbiAgZnVuY3Rpb24gY29tcHV0ZURlcHRoKF9hKSB7XG4gICAgICB2YXIgciA9IF9hLnIsIGwgPSBfYS5sO1xuICAgICAgcmV0dXJuIChyID8gKGwgPyBNYXRoLm1heChyLmQsIGwuZCkgOiByLmQpIDogbCA/IGwuZCA6IDApICsgMTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGV4dGVuZE9ic2VydmFiaWxpdHlTZXQodGFyZ2V0LCBuZXdTZXQpIHtcbiAgICAgIGtleXMobmV3U2V0KS5mb3JFYWNoKGZ1bmN0aW9uIChwYXJ0KSB7XG4gICAgICAgICAgaWYgKHRhcmdldFtwYXJ0XSlcbiAgICAgICAgICAgICAgbWVyZ2VSYW5nZXModGFyZ2V0W3BhcnRdLCBuZXdTZXRbcGFydF0pO1xuICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgdGFyZ2V0W3BhcnRdID0gY2xvbmVTaW1wbGVPYmplY3RUcmVlKG5ld1NldFtwYXJ0XSk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybiB0YXJnZXQ7XG4gIH1cblxuICBmdW5jdGlvbiBvYnNTZXRzT3ZlcmxhcChvczEsIG9zMikge1xuICAgICAgcmV0dXJuIChvczEuYWxsIHx8XG4gICAgICAgICAgb3MyLmFsbCB8fFxuICAgICAgICAgIE9iamVjdC5rZXlzKG9zMSkuc29tZShmdW5jdGlvbiAoa2V5KSB7IHJldHVybiBvczJba2V5XSAmJiByYW5nZXNPdmVybGFwKG9zMltrZXldLCBvczFba2V5XSk7IH0pKTtcbiAgfVxuXG4gIHZhciBjYWNoZSA9IHt9O1xuXG4gIHZhciB1bnNpZ25hbGVkUGFydHMgPSB7fTtcbiAgdmFyIGlzVGFza0VucXVldWVkID0gZmFsc2U7XG4gIGZ1bmN0aW9uIHNpZ25hbFN1YnNjcmliZXJzTGF6aWx5KHBhcnQsIG9wdGltaXN0aWMpIHtcbiAgICAgIGV4dGVuZE9ic2VydmFiaWxpdHlTZXQodW5zaWduYWxlZFBhcnRzLCBwYXJ0KTtcbiAgICAgIGlmICghaXNUYXNrRW5xdWV1ZWQpIHtcbiAgICAgICAgICBpc1Rhc2tFbnF1ZXVlZCA9IHRydWU7XG4gICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIGlzVGFza0VucXVldWVkID0gZmFsc2U7XG4gICAgICAgICAgICAgIHZhciBwYXJ0cyA9IHVuc2lnbmFsZWRQYXJ0cztcbiAgICAgICAgICAgICAgdW5zaWduYWxlZFBhcnRzID0ge307XG4gICAgICAgICAgICAgIHNpZ25hbFN1YnNjcmliZXJzTm93KHBhcnRzLCBmYWxzZSk7XG4gICAgICAgICAgfSwgMCk7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gc2lnbmFsU3Vic2NyaWJlcnNOb3codXBkYXRlZFBhcnRzLCBkZWxldGVBZmZlY3RlZENhY2hlRW50cmllcykge1xuICAgICAgaWYgKGRlbGV0ZUFmZmVjdGVkQ2FjaGVFbnRyaWVzID09PSB2b2lkIDApIHsgZGVsZXRlQWZmZWN0ZWRDYWNoZUVudHJpZXMgPSBmYWxzZTsgfVxuICAgICAgdmFyIHF1ZXJpZXNUb1NpZ25hbCA9IG5ldyBTZXQoKTtcbiAgICAgIGlmICh1cGRhdGVkUGFydHMuYWxsKSB7XG4gICAgICAgICAgZm9yICh2YXIgX2kgPSAwLCBfYSA9IE9iamVjdC52YWx1ZXMoY2FjaGUpOyBfaSA8IF9hLmxlbmd0aDsgX2krKykge1xuICAgICAgICAgICAgICB2YXIgdGJsQ2FjaGUgPSBfYVtfaV07XG4gICAgICAgICAgICAgIGNvbGxlY3RUYWJsZVN1YnNjcmliZXJzKHRibENhY2hlLCB1cGRhdGVkUGFydHMsIHF1ZXJpZXNUb1NpZ25hbCwgZGVsZXRlQWZmZWN0ZWRDYWNoZUVudHJpZXMpO1xuICAgICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICAgIGZvciAodmFyIGtleSBpbiB1cGRhdGVkUGFydHMpIHtcbiAgICAgICAgICAgICAgdmFyIHBhcnRzID0gL15pZGJcXDpcXC9cXC8oLiopXFwvKC4qKVxcLy8uZXhlYyhrZXkpO1xuICAgICAgICAgICAgICBpZiAocGFydHMpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBkYk5hbWUgPSBwYXJ0c1sxXSwgdGFibGVOYW1lID0gcGFydHNbMl07XG4gICAgICAgICAgICAgICAgICB2YXIgdGJsQ2FjaGUgPSBjYWNoZVtcImlkYjovL1wiLmNvbmNhdChkYk5hbWUsIFwiL1wiKS5jb25jYXQodGFibGVOYW1lKV07XG4gICAgICAgICAgICAgICAgICBpZiAodGJsQ2FjaGUpXG4gICAgICAgICAgICAgICAgICAgICAgY29sbGVjdFRhYmxlU3Vic2NyaWJlcnModGJsQ2FjaGUsIHVwZGF0ZWRQYXJ0cywgcXVlcmllc1RvU2lnbmFsLCBkZWxldGVBZmZlY3RlZENhY2hlRW50cmllcyk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICBxdWVyaWVzVG9TaWduYWwuZm9yRWFjaChmdW5jdGlvbiAocmVxdWVyeSkgeyByZXR1cm4gcmVxdWVyeSgpOyB9KTtcbiAgfVxuICBmdW5jdGlvbiBjb2xsZWN0VGFibGVTdWJzY3JpYmVycyh0YmxDYWNoZSwgdXBkYXRlZFBhcnRzLCBvdXRRdWVyaWVzVG9TaWduYWwsIGRlbGV0ZUFmZmVjdGVkQ2FjaGVFbnRyaWVzKSB7XG4gICAgICB2YXIgdXBkYXRlZEVudHJ5TGlzdHMgPSBbXTtcbiAgICAgIGZvciAodmFyIF9pID0gMCwgX2EgPSBPYmplY3QuZW50cmllcyh0YmxDYWNoZS5xdWVyaWVzLnF1ZXJ5KTsgX2kgPCBfYS5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICB2YXIgX2IgPSBfYVtfaV0sIGluZGV4TmFtZSA9IF9iWzBdLCBlbnRyaWVzID0gX2JbMV07XG4gICAgICAgICAgdmFyIGZpbHRlcmVkRW50cmllcyA9IFtdO1xuICAgICAgICAgIGZvciAodmFyIF9jID0gMCwgZW50cmllc18xID0gZW50cmllczsgX2MgPCBlbnRyaWVzXzEubGVuZ3RoOyBfYysrKSB7XG4gICAgICAgICAgICAgIHZhciBlbnRyeSA9IGVudHJpZXNfMVtfY107XG4gICAgICAgICAgICAgIGlmIChvYnNTZXRzT3ZlcmxhcCh1cGRhdGVkUGFydHMsIGVudHJ5Lm9ic1NldCkpIHtcbiAgICAgICAgICAgICAgICAgIGVudHJ5LnN1YnNjcmliZXJzLmZvckVhY2goZnVuY3Rpb24gKHJlcXVlcnkpIHsgcmV0dXJuIG91dFF1ZXJpZXNUb1NpZ25hbC5hZGQocmVxdWVyeSk7IH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGVsc2UgaWYgKGRlbGV0ZUFmZmVjdGVkQ2FjaGVFbnRyaWVzKSB7XG4gICAgICAgICAgICAgICAgICBmaWx0ZXJlZEVudHJpZXMucHVzaChlbnRyeSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKGRlbGV0ZUFmZmVjdGVkQ2FjaGVFbnRyaWVzKVxuICAgICAgICAgICAgICB1cGRhdGVkRW50cnlMaXN0cy5wdXNoKFtpbmRleE5hbWUsIGZpbHRlcmVkRW50cmllc10pO1xuICAgICAgfVxuICAgICAgaWYgKGRlbGV0ZUFmZmVjdGVkQ2FjaGVFbnRyaWVzKSB7XG4gICAgICAgICAgZm9yICh2YXIgX2QgPSAwLCB1cGRhdGVkRW50cnlMaXN0c18xID0gdXBkYXRlZEVudHJ5TGlzdHM7IF9kIDwgdXBkYXRlZEVudHJ5TGlzdHNfMS5sZW5ndGg7IF9kKyspIHtcbiAgICAgICAgICAgICAgdmFyIF9lID0gdXBkYXRlZEVudHJ5TGlzdHNfMVtfZF0sIGluZGV4TmFtZSA9IF9lWzBdLCBmaWx0ZXJlZEVudHJpZXMgPSBfZVsxXTtcbiAgICAgICAgICAgICAgdGJsQ2FjaGUucXVlcmllcy5xdWVyeVtpbmRleE5hbWVdID0gZmlsdGVyZWRFbnRyaWVzO1xuICAgICAgICAgIH1cbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGRleGllT3BlbihkYikge1xuICAgICAgdmFyIHN0YXRlID0gZGIuX3N0YXRlO1xuICAgICAgdmFyIGluZGV4ZWREQiA9IGRiLl9kZXBzLmluZGV4ZWREQjtcbiAgICAgIGlmIChzdGF0ZS5pc0JlaW5nT3BlbmVkIHx8IGRiLmlkYmRiKVxuICAgICAgICAgIHJldHVybiBzdGF0ZS5kYlJlYWR5UHJvbWlzZS50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHN0YXRlLmRiT3BlbkVycm9yID8gcmVqZWN0aW9uKHN0YXRlLmRiT3BlbkVycm9yKSA6IGRiO1xuICAgICAgICAgIH0pO1xuICAgICAgc3RhdGUuaXNCZWluZ09wZW5lZCA9IHRydWU7XG4gICAgICBzdGF0ZS5kYk9wZW5FcnJvciA9IG51bGw7XG4gICAgICBzdGF0ZS5vcGVuQ29tcGxldGUgPSBmYWxzZTtcbiAgICAgIHZhciBvcGVuQ2FuY2VsbGVyID0gc3RhdGUub3BlbkNhbmNlbGxlcjtcbiAgICAgIHZhciBuYXRpdmVWZXJUb09wZW4gPSBNYXRoLnJvdW5kKGRiLnZlcm5vICogMTApO1xuICAgICAgdmFyIHNjaGVtYVBhdGNoTW9kZSA9IGZhbHNlO1xuICAgICAgZnVuY3Rpb24gdGhyb3dJZkNhbmNlbGxlZCgpIHtcbiAgICAgICAgICBpZiAoc3RhdGUub3BlbkNhbmNlbGxlciAhPT0gb3BlbkNhbmNlbGxlcilcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuRGF0YWJhc2VDbG9zZWQoJ2RiLm9wZW4oKSB3YXMgY2FuY2VsbGVkJyk7XG4gICAgICB9XG4gICAgICB2YXIgcmVzb2x2ZURiUmVhZHkgPSBzdGF0ZS5kYlJlYWR5UmVzb2x2ZSxcbiAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiA9IG51bGwsIHdhc0NyZWF0ZWQgPSBmYWxzZTtcbiAgICAgIHZhciB0cnlPcGVuREIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICAgICAgICB0aHJvd0lmQ2FuY2VsbGVkKCk7XG4gICAgICAgICAgICAgIGlmICghaW5kZXhlZERCKVxuICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuTWlzc2luZ0FQSSgpO1xuICAgICAgICAgICAgICB2YXIgZGJOYW1lID0gZGIubmFtZTtcbiAgICAgICAgICAgICAgdmFyIHJlcSA9IHN0YXRlLmF1dG9TY2hlbWEgfHwgIW5hdGl2ZVZlclRvT3BlblxuICAgICAgICAgICAgICAgICAgPyBpbmRleGVkREIub3BlbihkYk5hbWUpXG4gICAgICAgICAgICAgICAgICA6IGluZGV4ZWREQi5vcGVuKGRiTmFtZSwgbmF0aXZlVmVyVG9PcGVuKTtcbiAgICAgICAgICAgICAgaWYgKCFyZXEpXG4gICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5NaXNzaW5nQVBJKCk7XG4gICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgIHJlcS5vbmJsb2NrZWQgPSB3cmFwKGRiLl9maXJlT25CbG9ja2VkKTtcbiAgICAgICAgICAgICAgcmVxLm9udXBncmFkZW5lZWRlZCA9IHdyYXAoZnVuY3Rpb24gKGUpIHtcbiAgICAgICAgICAgICAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiA9IHJlcS50cmFuc2FjdGlvbjtcbiAgICAgICAgICAgICAgICAgIGlmIChzdGF0ZS5hdXRvU2NoZW1hICYmICFkYi5fb3B0aW9ucy5hbGxvd0VtcHR5REIpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXEub25lcnJvciA9IHByZXZlbnREZWZhdWx0O1xuICAgICAgICAgICAgICAgICAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbi5hYm9ydCgpO1xuICAgICAgICAgICAgICAgICAgICAgIHJlcS5yZXN1bHQuY2xvc2UoKTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVscmVxID0gaW5kZXhlZERCLmRlbGV0ZURhdGFiYXNlKGRiTmFtZSk7XG4gICAgICAgICAgICAgICAgICAgICAgZGVscmVxLm9uc3VjY2VzcyA9IGRlbHJlcS5vbmVycm9yID0gd3JhcChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlamVjdChuZXcgZXhjZXB0aW9ucy5Ob1N1Y2hEYXRhYmFzZShcIkRhdGFiYXNlIFwiLmNvbmNhdChkYk5hbWUsIFwiIGRvZXNudCBleGlzdFwiKSkpO1xuICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgdXBncmFkZVRyYW5zYWN0aW9uLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgb2xkVmVyID0gZS5vbGRWZXJzaW9uID4gTWF0aC5wb3coMiwgNjIpID8gMCA6IGUub2xkVmVyc2lvbjtcbiAgICAgICAgICAgICAgICAgICAgICB3YXNDcmVhdGVkID0gb2xkVmVyIDwgMTtcbiAgICAgICAgICAgICAgICAgICAgICBkYi5pZGJkYiA9IHJlcS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKHNjaGVtYVBhdGNoTW9kZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBwYXRjaEN1cnJlbnRWZXJzaW9uKGRiLCB1cGdyYWRlVHJhbnNhY3Rpb24pO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBydW5VcGdyYWRlcnMoZGIsIG9sZFZlciAvIDEwLCB1cGdyYWRlVHJhbnNhY3Rpb24sIHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0sIHJlamVjdCk7XG4gICAgICAgICAgICAgIHJlcS5vbnN1Y2Nlc3MgPSB3cmFwKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiA9IG51bGw7XG4gICAgICAgICAgICAgICAgICB2YXIgaWRiZGIgPSAoZGIuaWRiZGIgPSByZXEucmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgIHZhciBvYmplY3RTdG9yZU5hbWVzID0gc2xpY2UoaWRiZGIub2JqZWN0U3RvcmVOYW1lcyk7XG4gICAgICAgICAgICAgICAgICBpZiAob2JqZWN0U3RvcmVOYW1lcy5sZW5ndGggPiAwKVxuICAgICAgICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0bXBUcmFucyA9IGlkYmRiLnRyYW5zYWN0aW9uKHNhZmFyaU11bHRpU3RvcmVGaXgob2JqZWN0U3RvcmVOYW1lcyksICdyZWFkb25seScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGUuYXV0b1NjaGVtYSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlYWRHbG9iYWxTY2hlbWEoZGIsIGlkYmRiLCB0bXBUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWRqdXN0VG9FeGlzdGluZ0luZGV4TmFtZXMoZGIsIGRiLl9kYlNjaGVtYSwgdG1wVHJhbnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCF2ZXJpZnlJbnN0YWxsZWRTY2hlbWEoZGIsIHRtcFRyYW5zKSAmJiAhc2NoZW1hUGF0Y2hNb2RlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS53YXJuKFwiRGV4aWUgU2NoZW1hRGlmZjogU2NoZW1hIHdhcyBleHRlbmRlZCB3aXRob3V0IGluY3JlYXNpbmcgdGhlIG51bWJlciBwYXNzZWQgdG8gZGIudmVyc2lvbigpLiBEZXhpZSB3aWxsIGFkZCBtaXNzaW5nIHBhcnRzIGFuZCBpbmNyZW1lbnQgbmF0aXZlIHZlcnNpb24gbnVtYmVyIHRvIHdvcmthcm91bmQgdGhpcy5cIik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWRiZGIuY2xvc2UoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBuYXRpdmVWZXJUb09wZW4gPSBpZGJkYi52ZXJzaW9uICsgMTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzY2hlbWFQYXRjaE1vZGUgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKHRyeU9wZW5EQigpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBnZW5lcmF0ZU1pZGRsZXdhcmVTdGFja3MoZGIsIHRtcFRyYW5zKTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBjb25uZWN0aW9ucy5hZGQoZGIpO1xuICAgICAgICAgICAgICAgICAgaWRiZGIub252ZXJzaW9uY2hhbmdlID0gd3JhcChmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS52Y0ZpcmVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgICBkYi5vbigndmVyc2lvbmNoYW5nZScpLmZpcmUoZXYpO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICBpZGJkYi5vbmNsb3NlID0gd3JhcChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgZGIuY2xvc2UoeyBkaXNhYmxlQXV0b09wZW46IGZhbHNlIH0pO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICBpZiAod2FzQ3JlYXRlZClcbiAgICAgICAgICAgICAgICAgICAgICBfb25EYXRhYmFzZUNyZWF0ZWQoZGIuX2RlcHMsIGRiTmFtZSk7XG4gICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgIH0sIHJlamVjdCk7XG4gICAgICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgICAgICBzd2l0Y2ggKGVyciA9PT0gbnVsbCB8fCBlcnIgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGVyci5uYW1lKSB7XG4gICAgICAgICAgICAgICAgICBjYXNlICdVbmtub3duRXJyb3InOlxuICAgICAgICAgICAgICAgICAgICAgIGlmIChzdGF0ZS5QUjEzOThfbWF4TG9vcCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUuUFIxMzk4X21heExvb3AtLTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS53YXJuKCdEZXhpZTogV29ya2Fyb3VuZCBmb3IgQ2hyb21lIFVua25vd25FcnJvciBvbiBvcGVuKCknKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRyeU9wZW5EQigpO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgIGNhc2UgJ1ZlcnNpb25FcnJvcic6XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKG5hdGl2ZVZlclRvT3BlbiA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgbmF0aXZlVmVyVG9PcGVuID0gMDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRyeU9wZW5EQigpO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlamVjdChlcnIpO1xuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIHZhciB1c2VTYWZhcmkxNFdvcmthcm91bmQgPSB0eXBlb2YgbmF2aWdhdG9yICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgICAgICEhaW5kZXhlZERCICYmXG4gICAgICAgICAgaW5kZXhlZERCID09PSBfZ2xvYmFsLmluZGV4ZWREQjtcbiAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmFjZShbXG4gICAgICAgICAgb3BlbkNhbmNlbGxlcixcbiAgICAgICAgICAodXNlU2FmYXJpMTRXb3JrYXJvdW5kID8gaWRiUmVhZHkoKSA6IERleGllUHJvbWlzZS5yZXNvbHZlKCkpLnRoZW4odHJ5T3BlbkRCKSxcbiAgICAgIF0pXG4gICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHRocm93SWZDYW5jZWxsZWQoKTtcbiAgICAgICAgICBzdGF0ZS5vblJlYWR5QmVpbmdGaXJlZCA9IFtdO1xuICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZSh2aXAoZnVuY3Rpb24gKCkgeyByZXR1cm4gZGIub24ucmVhZHkuZmlyZShkYi52aXApOyB9KSkudGhlbihmdW5jdGlvbiBmaXJlUmVtYWluZGVycygpIHtcbiAgICAgICAgICAgICAgaWYgKHN0YXRlLm9uUmVhZHlCZWluZ0ZpcmVkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAgIHZhciByZW1haW5kZXJzXzEgPSBzdGF0ZS5vblJlYWR5QmVpbmdGaXJlZC5yZWR1Y2UocHJvbWlzYWJsZUNoYWluLCBub3ApO1xuICAgICAgICAgICAgICAgICAgc3RhdGUub25SZWFkeUJlaW5nRmlyZWQgPSBbXTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZSh2aXAoZnVuY3Rpb24gKCkgeyByZXR1cm4gcmVtYWluZGVyc18xKGRiLnZpcCk7IH0pKS50aGVuKGZpcmVSZW1haW5kZXJzKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgfSlcbiAgICAgICAgICAuZmluYWxseShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgaWYgKHN0YXRlLm9wZW5DYW5jZWxsZXIgPT09IG9wZW5DYW5jZWxsZXIpIHtcbiAgICAgICAgICAgICAgc3RhdGUub25SZWFkeUJlaW5nRmlyZWQgPSBudWxsO1xuICAgICAgICAgICAgICBzdGF0ZS5pc0JlaW5nT3BlbmVkID0gZmFsc2U7XG4gICAgICAgICAgfVxuICAgICAgfSlcbiAgICAgICAgICAuY2F0Y2goZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgIHN0YXRlLmRiT3BlbkVycm9yID0gZXJyO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiAmJiB1cGdyYWRlVHJhbnNhY3Rpb24uYWJvcnQoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY2F0Y2ggKF9hKSB7IH1cbiAgICAgICAgICBpZiAob3BlbkNhbmNlbGxlciA9PT0gc3RhdGUub3BlbkNhbmNlbGxlcikge1xuICAgICAgICAgICAgICBkYi5fY2xvc2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihlcnIpO1xuICAgICAgfSlcbiAgICAgICAgICAuZmluYWxseShmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgc3RhdGUub3BlbkNvbXBsZXRlID0gdHJ1ZTtcbiAgICAgICAgICByZXNvbHZlRGJSZWFkeSgpO1xuICAgICAgfSlcbiAgICAgICAgICAudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgaWYgKHdhc0NyZWF0ZWQpIHtcbiAgICAgICAgICAgICAgdmFyIGV2ZXJ5dGhpbmdfMSA9IHt9O1xuICAgICAgICAgICAgICBkYi50YWJsZXMuZm9yRWFjaChmdW5jdGlvbiAodGFibGUpIHtcbiAgICAgICAgICAgICAgICAgIHRhYmxlLnNjaGVtYS5pbmRleGVzLmZvckVhY2goZnVuY3Rpb24gKGlkeCkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChpZHgubmFtZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZXZlcnl0aGluZ18xW1wiaWRiOi8vXCIuY29uY2F0KGRiLm5hbWUsIFwiL1wiKS5jb25jYXQodGFibGUubmFtZSwgXCIvXCIpLmNvbmNhdChpZHgubmFtZSldID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBSYW5nZVNldCgtSW5maW5pdHksIFtbW11dXSk7XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIGV2ZXJ5dGhpbmdfMVtcImlkYjovL1wiLmNvbmNhdChkYi5uYW1lLCBcIi9cIikuY29uY2F0KHRhYmxlLm5hbWUsIFwiL1wiKV0gPSBldmVyeXRoaW5nXzFbXCJpZGI6Ly9cIi5jb25jYXQoZGIubmFtZSwgXCIvXCIpLmNvbmNhdCh0YWJsZS5uYW1lLCBcIi86ZGVsc1wiKV0gPSBuZXcgUmFuZ2VTZXQoLUluZmluaXR5LCBbW1tdXV0pO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgZ2xvYmFsRXZlbnRzKERFWElFX1NUT1JBR0VfTVVUQVRFRF9FVkVOVF9OQU1FKS5maXJlKGV2ZXJ5dGhpbmdfMSk7XG4gICAgICAgICAgICAgIHNpZ25hbFN1YnNjcmliZXJzTm93KGV2ZXJ5dGhpbmdfMSwgdHJ1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiBkYjtcbiAgICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gYXdhaXRJdGVyYXRvcihpdGVyYXRvcikge1xuICAgICAgdmFyIGNhbGxOZXh0ID0gZnVuY3Rpb24gKHJlc3VsdCkgeyByZXR1cm4gaXRlcmF0b3IubmV4dChyZXN1bHQpOyB9LCBkb1Rocm93ID0gZnVuY3Rpb24gKGVycm9yKSB7IHJldHVybiBpdGVyYXRvci50aHJvdyhlcnJvcik7IH0sIG9uU3VjY2VzcyA9IHN0ZXAoY2FsbE5leHQpLCBvbkVycm9yID0gc3RlcChkb1Rocm93KTtcbiAgICAgIGZ1bmN0aW9uIHN0ZXAoZ2V0TmV4dCkge1xuICAgICAgICAgIHJldHVybiBmdW5jdGlvbiAodmFsKSB7XG4gICAgICAgICAgICAgIHZhciBuZXh0ID0gZ2V0TmV4dCh2YWwpLCB2YWx1ZSA9IG5leHQudmFsdWU7XG4gICAgICAgICAgICAgIHJldHVybiBuZXh0LmRvbmVcbiAgICAgICAgICAgICAgICAgID8gdmFsdWVcbiAgICAgICAgICAgICAgICAgIDogIXZhbHVlIHx8IHR5cGVvZiB2YWx1ZS50aGVuICE9PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgICAgICAgICAgPyBpc0FycmF5KHZhbHVlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IFByb21pc2UuYWxsKHZhbHVlKS50aGVuKG9uU3VjY2Vzcywgb25FcnJvcilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiBvblN1Y2Nlc3ModmFsdWUpXG4gICAgICAgICAgICAgICAgICAgICAgOiB2YWx1ZS50aGVuKG9uU3VjY2Vzcywgb25FcnJvcik7XG4gICAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBzdGVwKGNhbGxOZXh0KSgpO1xuICB9XG5cbiAgZnVuY3Rpb24gZXh0cmFjdFRyYW5zYWN0aW9uQXJncyhtb2RlLCBfdGFibGVBcmdzXywgc2NvcGVGdW5jKSB7XG4gICAgICB2YXIgaSA9IGFyZ3VtZW50cy5sZW5ndGg7XG4gICAgICBpZiAoaSA8IDIpXG4gICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KCdUb28gZmV3IGFyZ3VtZW50cycpO1xuICAgICAgdmFyIGFyZ3MgPSBuZXcgQXJyYXkoaSAtIDEpO1xuICAgICAgd2hpbGUgKC0taSlcbiAgICAgICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgIHNjb3BlRnVuYyA9IGFyZ3MucG9wKCk7XG4gICAgICB2YXIgdGFibGVzID0gZmxhdHRlbihhcmdzKTtcbiAgICAgIHJldHVybiBbbW9kZSwgdGFibGVzLCBzY29wZUZ1bmNdO1xuICB9XG4gIGZ1bmN0aW9uIGVudGVyVHJhbnNhY3Rpb25TY29wZShkYiwgbW9kZSwgc3RvcmVOYW1lcywgcGFyZW50VHJhbnNhY3Rpb24sIHNjb3BlRnVuYykge1xuICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKCkudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIHRyYW5zbGVzcyA9IFBTRC50cmFuc2xlc3MgfHwgUFNEO1xuICAgICAgICAgIHZhciB0cmFucyA9IGRiLl9jcmVhdGVUcmFuc2FjdGlvbihtb2RlLCBzdG9yZU5hbWVzLCBkYi5fZGJTY2hlbWEsIHBhcmVudFRyYW5zYWN0aW9uKTtcbiAgICAgICAgICB0cmFucy5leHBsaWNpdCA9IHRydWU7XG4gICAgICAgICAgdmFyIHpvbmVQcm9wcyA9IHtcbiAgICAgICAgICAgICAgdHJhbnM6IHRyYW5zLFxuICAgICAgICAgICAgICB0cmFuc2xlc3M6IHRyYW5zbGVzcyxcbiAgICAgICAgICB9O1xuICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbikge1xuICAgICAgICAgICAgICB0cmFucy5pZGJ0cmFucyA9IHBhcmVudFRyYW5zYWN0aW9uLmlkYnRyYW5zO1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIHRyYW5zLmNyZWF0ZSgpO1xuICAgICAgICAgICAgICAgICAgdHJhbnMuaWRidHJhbnMuX2V4cGxpY2l0ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIGRiLl9zdGF0ZS5QUjEzOThfbWF4TG9vcCA9IDM7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgY2F0Y2ggKGV4KSB7XG4gICAgICAgICAgICAgICAgICBpZiAoZXgubmFtZSA9PT0gZXJybmFtZXMuSW52YWxpZFN0YXRlICYmXG4gICAgICAgICAgICAgICAgICAgICAgZGIuaXNPcGVuKCkgJiZcbiAgICAgICAgICAgICAgICAgICAgICAtLWRiLl9zdGF0ZS5QUjEzOThfbWF4TG9vcCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oJ0RleGllOiBOZWVkIHRvIHJlb3BlbiBkYicpO1xuICAgICAgICAgICAgICAgICAgICAgIGRiLmNsb3NlKHsgZGlzYWJsZUF1dG9PcGVuOiBmYWxzZSB9KTtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZGJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgLm9wZW4oKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBlbnRlclRyYW5zYWN0aW9uU2NvcGUoZGIsIG1vZGUsIHN0b3JlTmFtZXMsIG51bGwsIHNjb3BlRnVuYyk7XG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKGV4KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgc2NvcGVGdW5jSXNBc3luYyA9IGlzQXN5bmNGdW5jdGlvbihzY29wZUZ1bmMpO1xuICAgICAgICAgIGlmIChzY29wZUZ1bmNJc0FzeW5jKSB7XG4gICAgICAgICAgICAgIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciByZXR1cm5WYWx1ZTtcbiAgICAgICAgICB2YXIgcHJvbWlzZUZvbGxvd2VkID0gRGV4aWVQcm9taXNlLmZvbGxvdyhmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHJldHVyblZhbHVlID0gc2NvcGVGdW5jLmNhbGwodHJhbnMsIHRyYW5zKTtcbiAgICAgICAgICAgICAgaWYgKHJldHVyblZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICBpZiAoc2NvcGVGdW5jSXNBc3luYykge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBkZWNyZW1lbnRvciA9IGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzLmJpbmQobnVsbCwgbnVsbCk7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuVmFsdWUudGhlbihkZWNyZW1lbnRvciwgZGVjcmVtZW50b3IpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgZWxzZSBpZiAodHlwZW9mIHJldHVyblZhbHVlLm5leHQgPT09ICdmdW5jdGlvbicgJiZcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlb2YgcmV0dXJuVmFsdWUudGhyb3cgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm5WYWx1ZSA9IGF3YWl0SXRlcmF0b3IocmV0dXJuVmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSwgem9uZVByb3BzKTtcbiAgICAgICAgICByZXR1cm4gKHJldHVyblZhbHVlICYmIHR5cGVvZiByZXR1cm5WYWx1ZS50aGVuID09PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgID9cbiAgICAgICAgICAgICAgICAgIERleGllUHJvbWlzZS5yZXNvbHZlKHJldHVyblZhbHVlKS50aGVuKGZ1bmN0aW9uICh4KSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRyYW5zLmFjdGl2ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IHhcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZWplY3Rpb24obmV3IGV4Y2VwdGlvbnMuUHJlbWF0dXJlQ29tbWl0KCdUcmFuc2FjdGlvbiBjb21taXR0ZWQgdG9vIGVhcmx5LiBTZWUgaHR0cDovL2JpdC5seS8ya2Rja01uJykpO1xuICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgOlxuICAgICAgICAgICAgICAgICAgcHJvbWlzZUZvbGxvd2VkLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gcmV0dXJuVmFsdWU7IH0pKVxuICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoeCkge1xuICAgICAgICAgICAgICBpZiAocGFyZW50VHJhbnNhY3Rpb24pXG4gICAgICAgICAgICAgICAgICB0cmFucy5fcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICByZXR1cm4gdHJhbnMuX2NvbXBsZXRpb24udGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiB4OyB9KTtcbiAgICAgICAgICB9KVxuICAgICAgICAgICAgICAuY2F0Y2goZnVuY3Rpb24gKGUpIHtcbiAgICAgICAgICAgICAgdHJhbnMuX3JlamVjdChlKTtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihlKTtcbiAgICAgICAgICB9KTtcbiAgICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGFkKGEsIHZhbHVlLCBjb3VudCkge1xuICAgICAgdmFyIHJlc3VsdCA9IGlzQXJyYXkoYSkgPyBhLnNsaWNlKCkgOiBbYV07XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNvdW50OyArK2kpXG4gICAgICAgICAgcmVzdWx0LnB1c2godmFsdWUpO1xuICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuICBmdW5jdGlvbiBjcmVhdGVWaXJ0dWFsSW5kZXhNaWRkbGV3YXJlKGRvd24pIHtcbiAgICAgIHJldHVybiBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgZG93biksIHsgdGFibGU6IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgdmFyIHRhYmxlID0gZG93bi50YWJsZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICB2YXIgc2NoZW1hID0gdGFibGUuc2NoZW1hO1xuICAgICAgICAgICAgICB2YXIgaW5kZXhMb29rdXAgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuICAgICAgICAgICAgICB2YXIgYWxsVmlydHVhbEluZGV4ZXMgPSBbXTtcbiAgICAgICAgICAgICAgZnVuY3Rpb24gYWRkVmlydHVhbEluZGV4ZXMoa2V5UGF0aCwga2V5VGFpbCwgbG93TGV2ZWxJbmRleCkge1xuICAgICAgICAgICAgICAgICAgdmFyIGtleVBhdGhBbGlhcyA9IGdldEtleVBhdGhBbGlhcyhrZXlQYXRoKTtcbiAgICAgICAgICAgICAgICAgIHZhciBpbmRleExpc3QgPSAoaW5kZXhMb29rdXBba2V5UGF0aEFsaWFzXSA9XG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXhMb29rdXBba2V5UGF0aEFsaWFzXSB8fCBbXSk7XG4gICAgICAgICAgICAgICAgICB2YXIga2V5TGVuZ3RoID0ga2V5UGF0aCA9PSBudWxsXG4gICAgICAgICAgICAgICAgICAgICAgPyAwXG4gICAgICAgICAgICAgICAgICAgICAgOiB0eXBlb2Yga2V5UGF0aCA9PT0gJ3N0cmluZydcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyAxXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDoga2V5UGF0aC5sZW5ndGg7XG4gICAgICAgICAgICAgICAgICB2YXIgaXNWaXJ0dWFsID0ga2V5VGFpbCA+IDA7XG4gICAgICAgICAgICAgICAgICB2YXIgdmlydHVhbEluZGV4ID0gX19hc3NpZ24oX19hc3NpZ24oe30sIGxvd0xldmVsSW5kZXgpLCB7IG5hbWU6IGlzVmlydHVhbFxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IFwiXCIuY29uY2F0KGtleVBhdGhBbGlhcywgXCIodmlydHVhbC1mcm9tOlwiKS5jb25jYXQobG93TGV2ZWxJbmRleC5uYW1lLCBcIilcIilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiBsb3dMZXZlbEluZGV4Lm5hbWUsIGxvd0xldmVsSW5kZXg6IGxvd0xldmVsSW5kZXgsIGlzVmlydHVhbDogaXNWaXJ0dWFsLCBrZXlUYWlsOiBrZXlUYWlsLCBrZXlMZW5ndGg6IGtleUxlbmd0aCwgZXh0cmFjdEtleTogZ2V0S2V5RXh0cmFjdG9yKGtleVBhdGgpLCB1bmlxdWU6ICFpc1ZpcnR1YWwgJiYgbG93TGV2ZWxJbmRleC51bmlxdWUgfSk7XG4gICAgICAgICAgICAgICAgICBpbmRleExpc3QucHVzaCh2aXJ0dWFsSW5kZXgpO1xuICAgICAgICAgICAgICAgICAgaWYgKCF2aXJ0dWFsSW5kZXguaXNQcmltYXJ5S2V5KSB7XG4gICAgICAgICAgICAgICAgICAgICAgYWxsVmlydHVhbEluZGV4ZXMucHVzaCh2aXJ0dWFsSW5kZXgpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgaWYgKGtleUxlbmd0aCA+IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgdmlydHVhbEtleVBhdGggPSBrZXlMZW5ndGggPT09IDJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyBrZXlQYXRoWzBdXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDoga2V5UGF0aC5zbGljZSgwLCBrZXlMZW5ndGggLSAxKTtcbiAgICAgICAgICAgICAgICAgICAgICBhZGRWaXJ0dWFsSW5kZXhlcyh2aXJ0dWFsS2V5UGF0aCwga2V5VGFpbCArIDEsIGxvd0xldmVsSW5kZXgpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgaW5kZXhMaXN0LnNvcnQoZnVuY3Rpb24gKGEsIGIpIHsgcmV0dXJuIGEua2V5VGFpbCAtIGIua2V5VGFpbDsgfSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdmlydHVhbEluZGV4O1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHZhciBwcmltYXJ5S2V5ID0gYWRkVmlydHVhbEluZGV4ZXMoc2NoZW1hLnByaW1hcnlLZXkua2V5UGF0aCwgMCwgc2NoZW1hLnByaW1hcnlLZXkpO1xuICAgICAgICAgICAgICBpbmRleExvb2t1cFsnOmlkJ10gPSBbcHJpbWFyeUtleV07XG4gICAgICAgICAgICAgIGZvciAodmFyIF9pID0gMCwgX2EgPSBzY2hlbWEuaW5kZXhlczsgX2kgPCBfYS5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IF9hW19pXTtcbiAgICAgICAgICAgICAgICAgIGFkZFZpcnR1YWxJbmRleGVzKGluZGV4LmtleVBhdGgsIDAsIGluZGV4KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBmdW5jdGlvbiBmaW5kQmVzdEluZGV4KGtleVBhdGgpIHtcbiAgICAgICAgICAgICAgICAgIHZhciByZXN1bHQgPSBpbmRleExvb2t1cFtnZXRLZXlQYXRoQWxpYXMoa2V5UGF0aCldO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdCAmJiByZXN1bHRbMF07XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZnVuY3Rpb24gdHJhbnNsYXRlUmFuZ2UocmFuZ2UsIGtleVRhaWwpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogcmFuZ2UudHlwZSA9PT0gMVxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IDJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOiByYW5nZS50eXBlLFxuICAgICAgICAgICAgICAgICAgICAgIGxvd2VyOiBwYWQocmFuZ2UubG93ZXIsIHJhbmdlLmxvd2VyT3BlbiA/IGRvd24uTUFYX0tFWSA6IGRvd24uTUlOX0tFWSwga2V5VGFpbCksXG4gICAgICAgICAgICAgICAgICAgICAgbG93ZXJPcGVuOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgICAgIHVwcGVyOiBwYWQocmFuZ2UudXBwZXIsIHJhbmdlLnVwcGVyT3BlbiA/IGRvd24uTUlOX0tFWSA6IGRvd24uTUFYX0tFWSwga2V5VGFpbCksXG4gICAgICAgICAgICAgICAgICAgICAgdXBwZXJPcGVuOiB0cnVlLFxuICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBmdW5jdGlvbiB0cmFuc2xhdGVSZXF1ZXN0KHJlcSkge1xuICAgICAgICAgICAgICAgICAgdmFyIGluZGV4ID0gcmVxLnF1ZXJ5LmluZGV4O1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGluZGV4LmlzVmlydHVhbFxuICAgICAgICAgICAgICAgICAgICAgID8gX19hc3NpZ24oX19hc3NpZ24oe30sIHJlcSksIHsgcXVlcnk6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGluZGV4OiBpbmRleC5sb3dMZXZlbEluZGV4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmFuZ2U6IHRyYW5zbGF0ZVJhbmdlKHJlcS5xdWVyeS5yYW5nZSwgaW5kZXgua2V5VGFpbCksXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0gfSkgOiByZXE7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IF9fYXNzaWduKF9fYXNzaWduKHt9LCB0YWJsZSksIHsgc2NoZW1hOiBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgc2NoZW1hKSwgeyBwcmltYXJ5S2V5OiBwcmltYXJ5S2V5LCBpbmRleGVzOiBhbGxWaXJ0dWFsSW5kZXhlcywgZ2V0SW5kZXhCeUtleVBhdGg6IGZpbmRCZXN0SW5kZXggfSksIGNvdW50OiBmdW5jdGlvbiAocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlLmNvdW50KHRyYW5zbGF0ZVJlcXVlc3QocmVxKSk7XG4gICAgICAgICAgICAgICAgICB9LCBxdWVyeTogZnVuY3Rpb24gKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5xdWVyeSh0cmFuc2xhdGVSZXF1ZXN0KHJlcSkpO1xuICAgICAgICAgICAgICAgICAgfSwgb3BlbkN1cnNvcjogZnVuY3Rpb24gKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBfYSA9IHJlcS5xdWVyeVxuICAgICAgICAgICAgICAgICAgICAgICAgICAuaW5kZXgsIGtleVRhaWwgPSBfYS5rZXlUYWlsLCBpc1ZpcnR1YWwgPSBfYS5pc1ZpcnR1YWwsIGtleUxlbmd0aCA9IF9hLmtleUxlbmd0aDtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAoIWlzVmlydHVhbClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlLm9wZW5DdXJzb3IocmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbiBjcmVhdGVWaXJ0dWFsQ3Vyc29yKGN1cnNvcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbiBfY29udGludWUoa2V5KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXkgIT0gbnVsbFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gY3Vyc29yLmNvbnRpbnVlKHBhZChrZXksIHJlcS5yZXZlcnNlID8gZG93bi5NQVhfS0VZIDogZG93bi5NSU5fS0VZLCBrZXlUYWlsKSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHJlcS51bmlxdWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBjdXJzb3IuY29udGludWUoY3Vyc29yLmtleVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKDAsIGtleUxlbmd0aClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5jb25jYXQocmVxLnJldmVyc2UgPyBkb3duLk1JTl9LRVkgOiBkb3duLk1BWF9LRVksIGtleVRhaWwpKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IGN1cnNvci5jb250aW51ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB2aXJ0dWFsQ3Vyc29yID0gT2JqZWN0LmNyZWF0ZShjdXJzb3IsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlOiB7IHZhbHVlOiBfY29udGludWUgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlUHJpbWFyeUtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlOiBmdW5jdGlvbiAoa2V5LCBwcmltYXJ5S2V5KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZVByaW1hcnlLZXkocGFkKGtleSwgZG93bi5NQVhfS0VZLCBrZXlUYWlsKSwgcHJpbWFyeUtleSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcmltYXJ5S2V5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJzb3IucHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIga2V5ID0gY3Vyc29yLmtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGtleUxlbmd0aCA9PT0gMVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBrZXlbMF1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDoga2V5LnNsaWNlKDAsIGtleUxlbmd0aCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gY3Vyc29yLnZhbHVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZpcnR1YWxDdXJzb3I7XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAub3BlbkN1cnNvcih0cmFuc2xhdGVSZXF1ZXN0KHJlcSkpXG4gICAgICAgICAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChjdXJzb3IpIHsgcmV0dXJuIGN1cnNvciAmJiBjcmVhdGVWaXJ0dWFsQ3Vyc29yKGN1cnNvcik7IH0pO1xuICAgICAgICAgICAgICAgICAgfSB9KTtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgICB9IH0pO1xuICB9XG4gIHZhciB2aXJ0dWFsSW5kZXhNaWRkbGV3YXJlID0ge1xuICAgICAgc3RhY2s6ICdkYmNvcmUnLFxuICAgICAgbmFtZTogJ1ZpcnR1YWxJbmRleE1pZGRsZXdhcmUnLFxuICAgICAgbGV2ZWw6IDEsXG4gICAgICBjcmVhdGU6IGNyZWF0ZVZpcnR1YWxJbmRleE1pZGRsZXdhcmUsXG4gIH07XG5cbiAgZnVuY3Rpb24gZ2V0T2JqZWN0RGlmZihhLCBiLCBydiwgcHJmeCkge1xuICAgICAgcnYgPSBydiB8fCB7fTtcbiAgICAgIHByZnggPSBwcmZ4IHx8ICcnO1xuICAgICAga2V5cyhhKS5mb3JFYWNoKGZ1bmN0aW9uIChwcm9wKSB7XG4gICAgICAgICAgaWYgKCFoYXNPd24oYiwgcHJvcCkpIHtcbiAgICAgICAgICAgICAgcnZbcHJmeCArIHByb3BdID0gdW5kZWZpbmVkO1xuICAgICAgICAgIH1cbiAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgdmFyIGFwID0gYVtwcm9wXSwgYnAgPSBiW3Byb3BdO1xuICAgICAgICAgICAgICBpZiAodHlwZW9mIGFwID09PSAnb2JqZWN0JyAmJiB0eXBlb2YgYnAgPT09ICdvYmplY3QnICYmIGFwICYmIGJwKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgYXBUeXBlTmFtZSA9IHRvU3RyaW5nVGFnKGFwKTtcbiAgICAgICAgICAgICAgICAgIHZhciBicFR5cGVOYW1lID0gdG9TdHJpbmdUYWcoYnApO1xuICAgICAgICAgICAgICAgICAgaWYgKGFwVHlwZU5hbWUgIT09IGJwVHlwZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICBydltwcmZ4ICsgcHJvcF0gPSBiW3Byb3BdO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgZWxzZSBpZiAoYXBUeXBlTmFtZSA9PT0gJ09iamVjdCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICBnZXRPYmplY3REaWZmKGFwLCBicCwgcnYsIHByZnggKyBwcm9wICsgJy4nKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKGFwICE9PSBicCkge1xuICAgICAgICAgICAgICAgICAgICAgIHJ2W3ByZnggKyBwcm9wXSA9IGJbcHJvcF07XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZWxzZSBpZiAoYXAgIT09IGJwKVxuICAgICAgICAgICAgICAgICAgcnZbcHJmeCArIHByb3BdID0gYltwcm9wXTtcbiAgICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGtleXMoYikuZm9yRWFjaChmdW5jdGlvbiAocHJvcCkge1xuICAgICAgICAgIGlmICghaGFzT3duKGEsIHByb3ApKSB7XG4gICAgICAgICAgICAgIHJ2W3ByZnggKyBwcm9wXSA9IGJbcHJvcF07XG4gICAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICByZXR1cm4gcnY7XG4gIH1cblxuICBmdW5jdGlvbiBnZXRFZmZlY3RpdmVLZXlzKHByaW1hcnlLZXksIHJlcSkge1xuICAgICAgaWYgKHJlcS50eXBlID09PSAnZGVsZXRlJylcbiAgICAgICAgICByZXR1cm4gcmVxLmtleXM7XG4gICAgICByZXR1cm4gcmVxLmtleXMgfHwgcmVxLnZhbHVlcy5tYXAocHJpbWFyeUtleS5leHRyYWN0S2V5KTtcbiAgfVxuXG4gIHZhciBob29rc01pZGRsZXdhcmUgPSB7XG4gICAgICBzdGFjazogJ2RiY29yZScsXG4gICAgICBuYW1lOiAnSG9va3NNaWRkbGV3YXJlJyxcbiAgICAgIGxldmVsOiAyLFxuICAgICAgY3JlYXRlOiBmdW5jdGlvbiAoZG93bkNvcmUpIHtcbiAgICAgICAgICByZXR1cm4gKF9fYXNzaWduKF9fYXNzaWduKHt9LCBkb3duQ29yZSksIHsgdGFibGU6IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBkb3duVGFibGUgPSBkb3duQ29yZS50YWJsZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICAgICAgdmFyIHByaW1hcnlLZXkgPSBkb3duVGFibGUuc2NoZW1hLnByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICB2YXIgdGFibGVNaWRkbGV3YXJlID0gX19hc3NpZ24oX19hc3NpZ24oe30sIGRvd25UYWJsZSksIHsgbXV0YXRlOiBmdW5jdGlvbiAocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBkeFRyYW5zID0gUFNELnRyYW5zO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgX2EgPSBkeFRyYW5zLnRhYmxlKHRhYmxlTmFtZSkuaG9vaywgZGVsZXRpbmcgPSBfYS5kZWxldGluZywgY3JlYXRpbmcgPSBfYS5jcmVhdGluZywgdXBkYXRpbmcgPSBfYS51cGRhdGluZztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc3dpdGNoIChyZXEudHlwZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FzZSAnYWRkJzpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY3JlYXRpbmcuZmlyZSA9PT0gbm9wKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZHhUcmFucy5fcHJvbWlzZSgncmVhZHdyaXRlJywgZnVuY3Rpb24gKCkgeyByZXR1cm4gYWRkUHV0T3JEZWxldGUocmVxKTsgfSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXNlICdwdXQnOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjcmVhdGluZy5maXJlID09PSBub3AgJiYgdXBkYXRpbmcuZmlyZSA9PT0gbm9wKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZHhUcmFucy5fcHJvbWlzZSgncmVhZHdyaXRlJywgZnVuY3Rpb24gKCkgeyByZXR1cm4gYWRkUHV0T3JEZWxldGUocmVxKTsgfSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXNlICdkZWxldGUnOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChkZWxldGluZy5maXJlID09PSBub3ApXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBkeFRyYW5zLl9wcm9taXNlKCdyZWFkd3JpdGUnLCBmdW5jdGlvbiAoKSB7IHJldHVybiBhZGRQdXRPckRlbGV0ZShyZXEpOyB9LCB0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhc2UgJ2RlbGV0ZVJhbmdlJzpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGVsZXRpbmcuZmlyZSA9PT0gbm9wKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZHhUcmFucy5fcHJvbWlzZSgncmVhZHdyaXRlJywgZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVsZXRlUmFuZ2UocmVxKTsgfSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRvd25UYWJsZS5tdXRhdGUocmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gYWRkUHV0T3JEZWxldGUocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZHhUcmFucyA9IFBTRC50cmFucztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBrZXlzID0gcmVxLmtleXMgfHwgZ2V0RWZmZWN0aXZlS2V5cyhwcmltYXJ5S2V5LCByZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFrZXlzKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignS2V5cyBtaXNzaW5nJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS50eXBlID09PSAnYWRkJyB8fCByZXEudHlwZSA9PT0gJ3B1dCdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgcmVxKSwgeyBrZXlzOiBrZXlzIH0pIDogX19hc3NpZ24oe30sIHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVxLnR5cGUgIT09ICdkZWxldGUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS52YWx1ZXMgPSBfX3NwcmVhZEFycmF5KFtdLCByZXEudmFsdWVzLCB0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEua2V5cylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEua2V5cyA9IF9fc3ByZWFkQXJyYXkoW10sIHJlcS5rZXlzLCB0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBnZXRFeGlzdGluZ1ZhbHVlcyhkb3duVGFibGUsIHJlcSwga2V5cykudGhlbihmdW5jdGlvbiAoZXhpc3RpbmdWYWx1ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY29udGV4dHMgPSBrZXlzLm1hcChmdW5jdGlvbiAoa2V5LCBpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBleGlzdGluZ1ZhbHVlID0gZXhpc3RpbmdWYWx1ZXNbaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjdHggPSB7IG9uZXJyb3I6IG51bGwsIG9uc3VjY2VzczogbnVsbCB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVxLnR5cGUgPT09ICdkZWxldGUnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxldGluZy5maXJlLmNhbGwoY3R4LCBrZXksIGV4aXN0aW5nVmFsdWUsIGR4VHJhbnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKHJlcS50eXBlID09PSAnYWRkJyB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZXhpc3RpbmdWYWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZ2VuZXJhdGVkUHJpbWFyeUtleSA9IGNyZWF0aW5nLmZpcmUuY2FsbChjdHgsIGtleSwgcmVxLnZhbHVlc1tpXSwgZHhUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoa2V5ID09IG51bGwgJiYgZ2VuZXJhdGVkUHJpbWFyeUtleSAhPSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5ID0gZ2VuZXJhdGVkUHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEua2V5c1tpXSA9IGtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIXByaW1hcnlLZXkub3V0Ym91bmQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0QnlLZXlQYXRoKHJlcS52YWx1ZXNbaV0sIHByaW1hcnlLZXkua2V5UGF0aCwga2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgb2JqZWN0RGlmZiA9IGdldE9iamVjdERpZmYoZXhpc3RpbmdWYWx1ZSwgcmVxLnZhbHVlc1tpXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgYWRkaXRpb25hbENoYW5nZXNfMSA9IHVwZGF0aW5nLmZpcmUuY2FsbChjdHgsIG9iamVjdERpZmYsIGtleSwgZXhpc3RpbmdWYWx1ZSwgZHhUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoYWRkaXRpb25hbENoYW5nZXNfMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciByZXF1ZXN0ZWRWYWx1ZV8xID0gcmVxLnZhbHVlc1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBPYmplY3Qua2V5cyhhZGRpdGlvbmFsQ2hhbmdlc18xKS5mb3JFYWNoKGZ1bmN0aW9uIChrZXlQYXRoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChoYXNPd24ocmVxdWVzdGVkVmFsdWVfMSwga2V5UGF0aCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcXVlc3RlZFZhbHVlXzFba2V5UGF0aF0gPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFkZGl0aW9uYWxDaGFuZ2VzXzFba2V5UGF0aF07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgocmVxdWVzdGVkVmFsdWVfMSwga2V5UGF0aCwgYWRkaXRpb25hbENoYW5nZXNfMVtrZXlQYXRoXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gY3R4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBkb3duVGFibGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLm11dGF0ZShyZXEpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZmFpbHVyZXMgPSBfYS5mYWlsdXJlcywgcmVzdWx0cyA9IF9hLnJlc3VsdHMsIG51bUZhaWx1cmVzID0gX2EubnVtRmFpbHVyZXMsIGxhc3RSZXN1bHQgPSBfYS5sYXN0UmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGtleXMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcmltS2V5ID0gcmVzdWx0cyA/IHJlc3VsdHNbaV0gOiBrZXlzW2ldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGN0eCA9IGNvbnRleHRzW2ldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHByaW1LZXkgPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5vbmVycm9yICYmIGN0eC5vbmVycm9yKGZhaWx1cmVzW2ldKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5vbnN1Y2Nlc3MgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3R4Lm9uc3VjY2VzcyhyZXEudHlwZSA9PT0gJ3B1dCcgJiYgZXhpc3RpbmdWYWx1ZXNbaV1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gcmVxLnZhbHVlc1tpXVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmltS2V5XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHsgZmFpbHVyZXM6IGZhaWx1cmVzLCByZXN1bHRzOiByZXN1bHRzLCBudW1GYWlsdXJlczogbnVtRmFpbHVyZXMsIGxhc3RSZXN1bHQ6IGxhc3RSZXN1bHQgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuY2F0Y2goZnVuY3Rpb24gKGVycm9yKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRleHRzLmZvckVhY2goZnVuY3Rpb24gKGN0eCkgeyByZXR1cm4gY3R4Lm9uZXJyb3IgJiYgY3R4Lm9uZXJyb3IoZXJyb3IpOyB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFByb21pc2UucmVqZWN0KGVycm9yKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uIGRlbGV0ZVJhbmdlKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRlbGV0ZU5leHRDaHVuayhyZXEudHJhbnMsIHJlcS5yYW5nZSwgMTAwMDApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uIGRlbGV0ZU5leHRDaHVuayh0cmFucywgcmFuZ2UsIGxpbWl0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZG93blRhYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnF1ZXJ5KHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFuczogdHJhbnMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVzOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWVyeTogeyBpbmRleDogcHJpbWFyeUtleSwgcmFuZ2U6IHJhbmdlIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGltaXQ6IGxpbWl0LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAoX2EpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcmVzdWx0ID0gX2EucmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBhZGRQdXRPckRlbGV0ZSh7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdkZWxldGUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXlzOiByZXN1bHQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zOiB0cmFucyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KS50aGVuKGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlcy5udW1GYWlsdXJlcyA+IDApXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QocmVzLmZhaWx1cmVzWzBdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdC5sZW5ndGggPCBsaW1pdCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmYWlsdXJlczogW10sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbnVtRmFpbHVyZXM6IDAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFzdFJlc3VsdDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBkZWxldGVOZXh0Q2h1bmsodHJhbnMsIF9fYXNzaWduKF9fYXNzaWduKHt9LCByYW5nZSksIHsgbG93ZXI6IHJlc3VsdFtyZXN1bHQubGVuZ3RoIC0gMV0sIGxvd2VyT3BlbjogdHJ1ZSB9KSwgbGltaXQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIH0gfSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGVNaWRkbGV3YXJlO1xuICAgICAgICAgICAgICB9IH0pKTtcbiAgICAgIH0sXG4gIH07XG4gIGZ1bmN0aW9uIGdldEV4aXN0aW5nVmFsdWVzKHRhYmxlLCByZXEsIGVmZmVjdGl2ZUtleXMpIHtcbiAgICAgIHJldHVybiByZXEudHlwZSA9PT0gJ2FkZCdcbiAgICAgICAgICA/IFByb21pc2UucmVzb2x2ZShbXSlcbiAgICAgICAgICA6IHRhYmxlLmdldE1hbnkoe1xuICAgICAgICAgICAgICB0cmFuczogcmVxLnRyYW5zLFxuICAgICAgICAgICAgICBrZXlzOiBlZmZlY3RpdmVLZXlzLFxuICAgICAgICAgICAgICBjYWNoZTogJ2ltbXV0YWJsZScsXG4gICAgICAgICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBnZXRGcm9tVHJhbnNhY3Rpb25DYWNoZShrZXlzLCBjYWNoZSwgY2xvbmUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgICAgaWYgKCFjYWNoZSlcbiAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgaWYgKGNhY2hlLmtleXMubGVuZ3RoIDwga2V5cy5sZW5ndGgpXG4gICAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICAgIHZhciByZXN1bHQgPSBbXTtcbiAgICAgICAgICBmb3IgKHZhciBpID0gMCwgaiA9IDA7IGkgPCBjYWNoZS5rZXlzLmxlbmd0aCAmJiBqIDwga2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgICBpZiAoY21wKGNhY2hlLmtleXNbaV0sIGtleXNbal0pICE9PSAwKVxuICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgIHJlc3VsdC5wdXNoKGNsb25lID8gZGVlcENsb25lKGNhY2hlLnZhbHVlc1tpXSkgOiBjYWNoZS52YWx1ZXNbaV0pO1xuICAgICAgICAgICAgICArK2o7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiByZXN1bHQubGVuZ3RoID09PSBrZXlzLmxlbmd0aCA/IHJlc3VsdCA6IG51bGw7XG4gICAgICB9XG4gICAgICBjYXRjaCAoX2EpIHtcbiAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cbiAgfVxuICB2YXIgY2FjaGVFeGlzdGluZ1ZhbHVlc01pZGRsZXdhcmUgPSB7XG4gICAgICBzdGFjazogJ2RiY29yZScsXG4gICAgICBsZXZlbDogLTEsXG4gICAgICBjcmVhdGU6IGZ1bmN0aW9uIChjb3JlKSB7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgdGFibGU6IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIHZhciB0YWJsZSA9IGNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgdGFibGUpLCB7IGdldE1hbnk6IGZ1bmN0aW9uIChyZXEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFyZXEuY2FjaGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5nZXRNYW55KHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhY2hlZFJlc3VsdCA9IGdldEZyb21UcmFuc2FjdGlvbkNhY2hlKHJlcS5rZXlzLCByZXEudHJhbnNbJ19jYWNoZSddLCByZXEuY2FjaGUgPT09ICdjbG9uZScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2FjaGVkUmVzdWx0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUoY2FjaGVkUmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGUuZ2V0TWFueShyZXEpLnRoZW4oZnVuY3Rpb24gKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLnRyYW5zWydfY2FjaGUnXSA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXlzOiByZXEua2V5cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IHJlcS5jYWNoZSA9PT0gJ2Nsb25lJyA/IGRlZXBDbG9uZShyZXMpIDogcmVzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgIH0sIG11dGF0ZTogZnVuY3Rpb24gKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVxLnR5cGUgIT09ICdhZGQnKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLnRyYW5zWydfY2FjaGUnXSA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5tdXRhdGUocmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICB9IH0pO1xuICAgICAgICAgICAgICB9LFxuICAgICAgICAgIH07XG4gICAgICB9LFxuICB9O1xuXG4gIGZ1bmN0aW9uIGlzQ2FjaGFibGVDb250ZXh0KGN0eCwgdGFibGUpIHtcbiAgICAgIHJldHVybiAoY3R4LnRyYW5zLm1vZGUgPT09ICdyZWFkb25seScgJiZcbiAgICAgICAgICAhIWN0eC5zdWJzY3IgJiZcbiAgICAgICAgICAhY3R4LnRyYW5zLmV4cGxpY2l0ICYmXG4gICAgICAgICAgY3R4LnRyYW5zLmRiLl9vcHRpb25zLmNhY2hlICE9PSAnZGlzYWJsZWQnICYmXG4gICAgICAgICAgIXRhYmxlLnNjaGVtYS5wcmltYXJ5S2V5Lm91dGJvdW5kKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGlzQ2FjaGFibGVSZXF1ZXN0KHR5cGUsIHJlcSkge1xuICAgICAgc3dpdGNoICh0eXBlKSB7XG4gICAgICAgICAgY2FzZSAncXVlcnknOlxuICAgICAgICAgICAgICByZXR1cm4gcmVxLnZhbHVlcyAmJiAhcmVxLnVuaXF1ZTtcbiAgICAgICAgICBjYXNlICdnZXQnOlxuICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgY2FzZSAnZ2V0TWFueSc6XG4gICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICBjYXNlICdjb3VudCc6XG4gICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICBjYXNlICdvcGVuQ3Vyc29yJzpcbiAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICB9XG5cbiAgdmFyIG9ic2VydmFiaWxpdHlNaWRkbGV3YXJlID0ge1xuICAgICAgc3RhY2s6ICdkYmNvcmUnLFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBuYW1lOiAnT2JzZXJ2YWJpbGl0eScsXG4gICAgICBjcmVhdGU6IGZ1bmN0aW9uIChjb3JlKSB7XG4gICAgICAgICAgdmFyIGRiTmFtZSA9IGNvcmUuc2NoZW1hLm5hbWU7XG4gICAgICAgICAgdmFyIEZVTExfUkFOR0UgPSBuZXcgUmFuZ2VTZXQoY29yZS5NSU5fS0VZLCBjb3JlLk1BWF9LRVkpO1xuICAgICAgICAgIHJldHVybiBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgY29yZSksIHsgdHJhbnNhY3Rpb246IGZ1bmN0aW9uIChzdG9yZXMsIG1vZGUsIG9wdGlvbnMpIHtcbiAgICAgICAgICAgICAgICAgIGlmIChQU0Quc3Vic2NyICYmIG1vZGUgIT09ICdyZWFkb25seScpIHtcbiAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5SZWFkT25seShcIlJlYWR3cml0ZSB0cmFuc2FjdGlvbiBpbiBsaXZlUXVlcnkgY29udGV4dC4gUXVlcmllciBzb3VyY2U6IFwiLmNvbmNhdChQU0QucXVlcmllcikpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvcmUudHJhbnNhY3Rpb24oc3RvcmVzLCBtb2RlLCBvcHRpb25zKTtcbiAgICAgICAgICAgICAgfSwgdGFibGU6IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIHZhciB0YWJsZSA9IGNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgIHZhciBzY2hlbWEgPSB0YWJsZS5zY2hlbWE7XG4gICAgICAgICAgICAgICAgICB2YXIgcHJpbWFyeUtleSA9IHNjaGVtYS5wcmltYXJ5S2V5LCBpbmRleGVzID0gc2NoZW1hLmluZGV4ZXM7XG4gICAgICAgICAgICAgICAgICB2YXIgZXh0cmFjdEtleSA9IHByaW1hcnlLZXkuZXh0cmFjdEtleSwgb3V0Ym91bmQgPSBwcmltYXJ5S2V5Lm91dGJvdW5kO1xuICAgICAgICAgICAgICAgICAgdmFyIGluZGV4ZXNXaXRoQXV0b0luY1BLID0gcHJpbWFyeUtleS5hdXRvSW5jcmVtZW50ICYmXG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXhlcy5maWx0ZXIoZnVuY3Rpb24gKGluZGV4KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBpbmRleC5jb21wb3VuZCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXgua2V5UGF0aC5pbmNsdWRlcyhwcmltYXJ5S2V5LmtleVBhdGgpO1xuICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgdmFyIHRhYmxlQ2xvbmUgPSBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgdGFibGUpLCB7IG11dGF0ZTogZnVuY3Rpb24gKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgX2EsIF9iO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgdHJhbnMgPSByZXEudHJhbnM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBtdXRhdGVkUGFydHMgPSByZXEubXV0YXRlZFBhcnRzIHx8IChyZXEubXV0YXRlZFBhcnRzID0ge30pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZ2V0UmFuZ2VTZXQgPSBmdW5jdGlvbiAoaW5kZXhOYW1lKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcGFydCA9IFwiaWRiOi8vXCIuY29uY2F0KGRiTmFtZSwgXCIvXCIpLmNvbmNhdCh0YWJsZU5hbWUsIFwiL1wiKS5jb25jYXQoaW5kZXhOYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAobXV0YXRlZFBhcnRzW3BhcnRdIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKG11dGF0ZWRQYXJ0c1twYXJ0XSA9IG5ldyBSYW5nZVNldCgpKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwa1JhbmdlU2V0ID0gZ2V0UmFuZ2VTZXQoJycpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVsc1JhbmdlU2V0ID0gZ2V0UmFuZ2VTZXQoJzpkZWxzJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0eXBlID0gcmVxLnR5cGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBfYyA9IHJlcS50eXBlID09PSAnZGVsZXRlUmFuZ2UnXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFtyZXEucmFuZ2VdXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHJlcS50eXBlID09PSAnZGVsZXRlJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gW3JlcS5rZXlzXVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogcmVxLnZhbHVlcy5sZW5ndGggPCA1MFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldEVmZmVjdGl2ZUtleXMocHJpbWFyeUtleSwgcmVxKS5maWx0ZXIoZnVuY3Rpb24gKGlkKSB7IHJldHVybiBpZCAhPSBudWxsOyB9KSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS52YWx1ZXMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBbXSwga2V5cyA9IF9jWzBdLCBuZXdPYmpzID0gX2NbMV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBvbGRDYWNoZSA9IHJlcS50cmFuc1snX2NhY2hlJ107XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpc0FycmF5KGtleXMpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwa1JhbmdlU2V0LmFkZEtleXMoa2V5cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgb2xkT2JqcyA9IHR5cGUgPT09ICdkZWxldGUnIHx8IGtleXMubGVuZ3RoID09PSBuZXdPYmpzLmxlbmd0aFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gZ2V0RnJvbVRyYW5zYWN0aW9uQ2FjaGUoa2V5cywgb2xkQ2FjaGUpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBudWxsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFvbGRPYmpzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0LmFkZEtleXMoa2V5cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob2xkT2JqcyB8fCBuZXdPYmpzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhY2tBZmZlY3RlZEluZGV4ZXMoZ2V0UmFuZ2VTZXQsIHNjaGVtYSwgb2xkT2JqcywgbmV3T2Jqcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAoa2V5cykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJhbmdlID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZyb206IChfYSA9IGtleXMubG93ZXIpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IGNvcmUuTUlOX0tFWSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0bzogKF9iID0ga2V5cy51cHBlcikgIT09IG51bGwgJiYgX2IgIT09IHZvaWQgMCA/IF9iIDogY29yZS5NQVhfS0VZLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbHNSYW5nZVNldC5hZGQocmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGtSYW5nZVNldC5hZGQocmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGtSYW5nZVNldC5hZGQoRlVMTF9SQU5HRSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxzUmFuZ2VTZXQuYWRkKEZVTExfUkFOR0UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2NoZW1hLmluZGV4ZXMuZm9yRWFjaChmdW5jdGlvbiAoaWR4KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGdldFJhbmdlU2V0KGlkeC5uYW1lKS5hZGQoRlVMTF9SQU5HRSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGUubXV0YXRlKHJlcSkudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoa2V5cyAmJiAocmVxLnR5cGUgPT09ICdhZGQnIHx8IHJlcS50eXBlID09PSAncHV0JykpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwa1JhbmdlU2V0LmFkZEtleXMocmVzLnJlc3VsdHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbmRleGVzV2l0aEF1dG9JbmNQSykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmRleGVzV2l0aEF1dG9JbmNQSy5mb3JFYWNoKGZ1bmN0aW9uIChpZHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBpZHhWYWxzID0gcmVxLnZhbHVlcy5tYXAoZnVuY3Rpb24gKHYpIHsgcmV0dXJuIGlkeC5leHRyYWN0S2V5KHYpOyB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwa1BvcyA9IGlkeC5rZXlQYXRoLmZpbmRJbmRleChmdW5jdGlvbiAocHJvcCkgeyByZXR1cm4gcHJvcCA9PT0gcHJpbWFyeUtleS5rZXlQYXRoOyB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvciAodmFyIGkgPSAwLCBsZW4gPSByZXMucmVzdWx0cy5sZW5ndGg7IGkgPCBsZW47ICsraSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkeFZhbHNbaV1bcGtQb3NdID0gcmVzLnJlc3VsdHNbaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRSYW5nZVNldChpZHgubmFtZSkuYWRkS2V5cyhpZHhWYWxzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnMubXV0YXRlZFBhcnRzID0gZXh0ZW5kT2JzZXJ2YWJpbGl0eVNldCh0cmFucy5tdXRhdGVkUGFydHMgfHwge30sIG11dGF0ZWRQYXJ0cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICB9IH0pO1xuICAgICAgICAgICAgICAgICAgdmFyIGdldFJhbmdlID0gZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgICAgICAgICAgICAgdmFyIF9iLCBfYztcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgX2QgPSBfYS5xdWVyeSwgaW5kZXggPSBfZC5pbmRleCwgcmFuZ2UgPSBfZC5yYW5nZTtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gW1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpbmRleCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFJhbmdlU2V0KChfYiA9IHJhbmdlLmxvd2VyKSAhPT0gbnVsbCAmJiBfYiAhPT0gdm9pZCAwID8gX2IgOiBjb3JlLk1JTl9LRVksIChfYyA9IHJhbmdlLnVwcGVyKSAhPT0gbnVsbCAmJiBfYyAhPT0gdm9pZCAwID8gX2MgOiBjb3JlLk1BWF9LRVkpLFxuICAgICAgICAgICAgICAgICAgICAgIF07XG4gICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgdmFyIHJlYWRTdWJzY3JpYmVycyA9IHtcbiAgICAgICAgICAgICAgICAgICAgICBnZXQ6IGZ1bmN0aW9uIChyZXEpIHsgcmV0dXJuIFtwcmltYXJ5S2V5LCBuZXcgUmFuZ2VTZXQocmVxLmtleSldOyB9LFxuICAgICAgICAgICAgICAgICAgICAgIGdldE1hbnk6IGZ1bmN0aW9uIChyZXEpIHsgcmV0dXJuIFtwcmltYXJ5S2V5LCBuZXcgUmFuZ2VTZXQoKS5hZGRLZXlzKHJlcS5rZXlzKV07IH0sXG4gICAgICAgICAgICAgICAgICAgICAgY291bnQ6IGdldFJhbmdlLFxuICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiBnZXRSYW5nZSxcbiAgICAgICAgICAgICAgICAgICAgICBvcGVuQ3Vyc29yOiBnZXRSYW5nZSxcbiAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICBrZXlzKHJlYWRTdWJzY3JpYmVycykuZm9yRWFjaChmdW5jdGlvbiAobWV0aG9kKSB7XG4gICAgICAgICAgICAgICAgICAgICAgdGFibGVDbG9uZVttZXRob2RdID0gZnVuY3Rpb24gKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgc3Vic2NyID0gUFNELnN1YnNjcjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGlzTGl2ZVF1ZXJ5ID0gISFzdWJzY3I7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYWNoYWJsZSA9IGlzQ2FjaGFibGVDb250ZXh0KFBTRCwgdGFibGUpICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0NhY2hhYmxlUmVxdWVzdChtZXRob2QsIHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBvYnNTZXQgPSBjYWNoYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyAocmVxLm9ic1NldCA9IHt9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBzdWJzY3I7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpc0xpdmVRdWVyeSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGdldFJhbmdlU2V0ID0gZnVuY3Rpb24gKGluZGV4TmFtZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwYXJ0ID0gXCJpZGI6Ly9cIi5jb25jYXQoZGJOYW1lLCBcIi9cIikuY29uY2F0KHRhYmxlTmFtZSwgXCIvXCIpLmNvbmNhdChpbmRleE5hbWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAob2JzU2V0W3BhcnRdIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChvYnNTZXRbcGFydF0gPSBuZXcgUmFuZ2VTZXQoKSkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwa1JhbmdlU2V0XzEgPSBnZXRSYW5nZVNldCgnJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVsc1JhbmdlU2V0XzEgPSBnZXRSYW5nZVNldCgnOmRlbHMnKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBfYSA9IHJlYWRTdWJzY3JpYmVyc1ttZXRob2RdKHJlcSksIHF1ZXJpZWRJbmRleCA9IF9hWzBdLCBxdWVyaWVkUmFuZ2VzID0gX2FbMV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAobWV0aG9kID09PSAncXVlcnknICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVlcmllZEluZGV4LmlzUHJpbWFyeUtleSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICFyZXEudmFsdWVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0XzEuYWRkKHF1ZXJpZWRSYW5nZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0UmFuZ2VTZXQocXVlcmllZEluZGV4Lm5hbWUgfHwgJycpLmFkZChxdWVyaWVkUmFuZ2VzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmICghcXVlcmllZEluZGV4LmlzUHJpbWFyeUtleSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtZXRob2QgPT09ICdjb3VudCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0XzEuYWRkKEZVTExfUkFOR0UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGtleXNQcm9taXNlXzEgPSBtZXRob2QgPT09ICdxdWVyeScgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG91dGJvdW5kICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEudmFsdWVzICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YWJsZS5xdWVyeShfX2Fzc2lnbihfX2Fzc2lnbih7fSwgcmVxKSwgeyB2YWx1ZXM6IGZhbHNlIH0pKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlW21ldGhvZF0uYXBwbHkodGhpcywgYXJndW1lbnRzKS50aGVuKGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtZXRob2QgPT09ICdxdWVyeScpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3V0Ym91bmQgJiYgcmVxLnZhbHVlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4ga2V5c1Byb21pc2VfMS50aGVuKGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdGluZ0tleXMgPSBfYS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwa1JhbmdlU2V0XzEuYWRkS2V5cyhyZXN1bHRpbmdLZXlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcEtleXMgPSByZXEudmFsdWVzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gcmVzLnJlc3VsdC5tYXAoZXh0cmFjdEtleSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZXMucmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEudmFsdWVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBrUmFuZ2VTZXRfMS5hZGRLZXlzKHBLZXlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbHNSYW5nZVNldF8xLmFkZEtleXMocEtleXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKG1ldGhvZCA9PT0gJ29wZW5DdXJzb3InKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGN1cnNvcl8xID0gcmVzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB3YW50VmFsdWVzXzEgPSByZXFcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnZhbHVlcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKGN1cnNvcl8xICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIE9iamVjdC5jcmVhdGUoY3Vyc29yXzEsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxzUmFuZ2VTZXRfMS5hZGRLZXkoY3Vyc29yXzEucHJpbWFyeUtleSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJzb3JfMS5rZXk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcmltYXJ5S2V5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwa2V5ID0gY3Vyc29yXzEucHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0XzEuYWRkS2V5KHBrZXkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcGtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdhbnRWYWx1ZXNfMSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGtSYW5nZVNldF8xLmFkZEtleShjdXJzb3JfMS5wcmltYXJ5S2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGN1cnNvcl8xLnZhbHVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlW21ldGhvZF0uYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGVDbG9uZTtcbiAgICAgICAgICAgICAgfSB9KTtcbiAgICAgIH0sXG4gIH07XG4gIGZ1bmN0aW9uIHRyYWNrQWZmZWN0ZWRJbmRleGVzKGdldFJhbmdlU2V0LCBzY2hlbWEsIG9sZE9ianMsIG5ld09ianMpIHtcbiAgICAgIGZ1bmN0aW9uIGFkZEFmZmVjdGVkSW5kZXgoaXgpIHtcbiAgICAgICAgICB2YXIgcmFuZ2VTZXQgPSBnZXRSYW5nZVNldChpeC5uYW1lIHx8ICcnKTtcbiAgICAgICAgICBmdW5jdGlvbiBleHRyYWN0S2V5KG9iaikge1xuICAgICAgICAgICAgICByZXR1cm4gb2JqICE9IG51bGwgPyBpeC5leHRyYWN0S2V5KG9iaikgOiBudWxsO1xuICAgICAgICAgIH1cbiAgICAgICAgICB2YXIgYWRkS2V5T3JLZXlzID0gZnVuY3Rpb24gKGtleSkge1xuICAgICAgICAgICAgICByZXR1cm4gaXgubXVsdGlFbnRyeSAmJiBpc0FycmF5KGtleSlcbiAgICAgICAgICAgICAgICAgID9cbiAgICAgICAgICAgICAgICAgICAgICBrZXkuZm9yRWFjaChmdW5jdGlvbiAoa2V5KSB7IHJldHVybiByYW5nZVNldC5hZGRLZXkoa2V5KTsgfSlcbiAgICAgICAgICAgICAgICAgIDpcbiAgICAgICAgICAgICAgICAgICAgICByYW5nZVNldC5hZGRLZXkoa2V5KTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIChvbGRPYmpzIHx8IG5ld09ianMpLmZvckVhY2goZnVuY3Rpb24gKF8sIGkpIHtcbiAgICAgICAgICAgICAgdmFyIG9sZEtleSA9IG9sZE9ianMgJiYgZXh0cmFjdEtleShvbGRPYmpzW2ldKTtcbiAgICAgICAgICAgICAgdmFyIG5ld0tleSA9IG5ld09ianMgJiYgZXh0cmFjdEtleShuZXdPYmpzW2ldKTtcbiAgICAgICAgICAgICAgaWYgKGNtcChvbGRLZXksIG5ld0tleSkgIT09IDApIHtcbiAgICAgICAgICAgICAgICAgIGlmIChvbGRLZXkgIT0gbnVsbClcbiAgICAgICAgICAgICAgICAgICAgICBhZGRLZXlPcktleXMob2xkS2V5KTtcbiAgICAgICAgICAgICAgICAgIGlmIChuZXdLZXkgIT0gbnVsbClcbiAgICAgICAgICAgICAgICAgICAgICBhZGRLZXlPcktleXMobmV3S2V5KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgc2NoZW1hLmluZGV4ZXMuZm9yRWFjaChhZGRBZmZlY3RlZEluZGV4KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGFkanVzdE9wdGltaXN0aWNGcm9tRmFpbHVyZXModGJsQ2FjaGUsIHJlcSwgcmVzKSB7XG4gICAgICBpZiAocmVzLm51bUZhaWx1cmVzID09PSAwKVxuICAgICAgICAgIHJldHVybiByZXE7XG4gICAgICBpZiAocmVxLnR5cGUgPT09ICdkZWxldGVSYW5nZScpIHtcbiAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cbiAgICAgIHZhciBudW1CdWxrT3BzID0gcmVxLmtleXNcbiAgICAgICAgICA/IHJlcS5rZXlzLmxlbmd0aFxuICAgICAgICAgIDogJ3ZhbHVlcycgaW4gcmVxICYmIHJlcS52YWx1ZXNcbiAgICAgICAgICAgICAgPyByZXEudmFsdWVzLmxlbmd0aFxuICAgICAgICAgICAgICA6IDE7XG4gICAgICBpZiAocmVzLm51bUZhaWx1cmVzID09PSBudW1CdWxrT3BzKSB7XG4gICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9XG4gICAgICB2YXIgY2xvbmUgPSBfX2Fzc2lnbih7fSwgcmVxKTtcbiAgICAgIGlmIChpc0FycmF5KGNsb25lLmtleXMpKSB7XG4gICAgICAgICAgY2xvbmUua2V5cyA9IGNsb25lLmtleXMuZmlsdGVyKGZ1bmN0aW9uIChfLCBpKSB7IHJldHVybiAhKGkgaW4gcmVzLmZhaWx1cmVzKTsgfSk7XG4gICAgICB9XG4gICAgICBpZiAoJ3ZhbHVlcycgaW4gY2xvbmUgJiYgaXNBcnJheShjbG9uZS52YWx1ZXMpKSB7XG4gICAgICAgICAgY2xvbmUudmFsdWVzID0gY2xvbmUudmFsdWVzLmZpbHRlcihmdW5jdGlvbiAoXywgaSkgeyByZXR1cm4gIShpIGluIHJlcy5mYWlsdXJlcyk7IH0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGNsb25lO1xuICB9XG5cbiAgZnVuY3Rpb24gaXNBYm92ZUxvd2VyKGtleSwgcmFuZ2UpIHtcbiAgICAgIHJldHVybiByYW5nZS5sb3dlciA9PT0gdW5kZWZpbmVkXG4gICAgICAgICAgPyB0cnVlXG4gICAgICAgICAgOiByYW5nZS5sb3dlck9wZW5cbiAgICAgICAgICAgICAgPyBjbXAoa2V5LCByYW5nZS5sb3dlcikgPiAwXG4gICAgICAgICAgICAgIDogY21wKGtleSwgcmFuZ2UubG93ZXIpID49IDA7XG4gIH1cbiAgZnVuY3Rpb24gaXNCZWxvd1VwcGVyKGtleSwgcmFuZ2UpIHtcbiAgICAgIHJldHVybiByYW5nZS51cHBlciA9PT0gdW5kZWZpbmVkXG4gICAgICAgICAgPyB0cnVlXG4gICAgICAgICAgOiByYW5nZS51cHBlck9wZW5cbiAgICAgICAgICAgICAgPyBjbXAoa2V5LCByYW5nZS51cHBlcikgPCAwXG4gICAgICAgICAgICAgIDogY21wKGtleSwgcmFuZ2UudXBwZXIpIDw9IDA7XG4gIH1cbiAgZnVuY3Rpb24gaXNXaXRoaW5SYW5nZShrZXksIHJhbmdlKSB7XG4gICAgICByZXR1cm4gaXNBYm92ZUxvd2VyKGtleSwgcmFuZ2UpICYmIGlzQmVsb3dVcHBlcihrZXksIHJhbmdlKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGFwcGx5T3B0aW1pc3RpY09wcyhyZXN1bHQsIHJlcSwgb3BzLCB0YWJsZSwgY2FjaGVFbnRyeSwgaW1tdXRhYmxlKSB7XG4gICAgICBpZiAoIW9wcyB8fCBvcHMubGVuZ3RoID09PSAwKVxuICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICB2YXIgaW5kZXggPSByZXEucXVlcnkuaW5kZXg7XG4gICAgICB2YXIgbXVsdGlFbnRyeSA9IGluZGV4Lm11bHRpRW50cnk7XG4gICAgICB2YXIgcXVlcnlSYW5nZSA9IHJlcS5xdWVyeS5yYW5nZTtcbiAgICAgIHZhciBwcmltYXJ5S2V5ID0gdGFibGUuc2NoZW1hLnByaW1hcnlLZXk7XG4gICAgICB2YXIgZXh0cmFjdFByaW1LZXkgPSBwcmltYXJ5S2V5LmV4dHJhY3RLZXk7XG4gICAgICB2YXIgZXh0cmFjdEluZGV4ID0gaW5kZXguZXh0cmFjdEtleTtcbiAgICAgIHZhciBleHRyYWN0TG93TGV2ZWxJbmRleCA9IChpbmRleC5sb3dMZXZlbEluZGV4IHx8IGluZGV4KS5leHRyYWN0S2V5O1xuICAgICAgdmFyIGZpbmFsUmVzdWx0ID0gb3BzLnJlZHVjZShmdW5jdGlvbiAocmVzdWx0LCBvcCkge1xuICAgICAgICAgIHZhciBtb2RpZmVkUmVzdWx0ID0gcmVzdWx0O1xuICAgICAgICAgIHZhciBpbmNsdWRlZFZhbHVlcyA9IFtdO1xuICAgICAgICAgIGlmIChvcC50eXBlID09PSAnYWRkJyB8fCBvcC50eXBlID09PSAncHV0Jykge1xuICAgICAgICAgICAgICB2YXIgaW5jbHVkZWRQS3MgPSBuZXcgUmFuZ2VTZXQoKTtcbiAgICAgICAgICAgICAgZm9yICh2YXIgaSA9IG9wLnZhbHVlcy5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgICAgICAgICAgICAgdmFyIHZhbHVlID0gb3AudmFsdWVzW2ldO1xuICAgICAgICAgICAgICAgICAgdmFyIHBrID0gZXh0cmFjdFByaW1LZXkodmFsdWUpO1xuICAgICAgICAgICAgICAgICAgaWYgKGluY2x1ZGVkUEtzLmhhc0tleShwaykpXG4gICAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgICB2YXIga2V5ID0gZXh0cmFjdEluZGV4KHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgIGlmIChtdWx0aUVudHJ5ICYmIGlzQXJyYXkoa2V5KVxuICAgICAgICAgICAgICAgICAgICAgID8ga2V5LnNvbWUoZnVuY3Rpb24gKGspIHsgcmV0dXJuIGlzV2l0aGluUmFuZ2UoaywgcXVlcnlSYW5nZSk7IH0pXG4gICAgICAgICAgICAgICAgICAgICAgOiBpc1dpdGhpblJhbmdlKGtleSwgcXVlcnlSYW5nZSkpIHtcbiAgICAgICAgICAgICAgICAgICAgICBpbmNsdWRlZFBLcy5hZGRLZXkocGspO1xuICAgICAgICAgICAgICAgICAgICAgIGluY2x1ZGVkVmFsdWVzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHN3aXRjaCAob3AudHlwZSkge1xuICAgICAgICAgICAgICBjYXNlICdhZGQnOiB7XG4gICAgICAgICAgICAgICAgICB2YXIgZXhpc3RpbmdLZXlzXzEgPSBuZXcgUmFuZ2VTZXQoKS5hZGRLZXlzKHJlcS52YWx1ZXMgPyByZXN1bHQubWFwKGZ1bmN0aW9uICh2KSB7IHJldHVybiBleHRyYWN0UHJpbUtleSh2KTsgfSkgOiByZXN1bHQpO1xuICAgICAgICAgICAgICAgICAgbW9kaWZlZFJlc3VsdCA9IHJlc3VsdC5jb25jYXQocmVxLnZhbHVlc1xuICAgICAgICAgICAgICAgICAgICAgID8gaW5jbHVkZWRWYWx1ZXMuZmlsdGVyKGZ1bmN0aW9uICh2KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBrZXkgPSBleHRyYWN0UHJpbUtleSh2KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGV4aXN0aW5nS2V5c18xLmhhc0tleShrZXkpKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBleGlzdGluZ0tleXNfMS5hZGRLZXkoa2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICA6IGluY2x1ZGVkVmFsdWVzXG4gICAgICAgICAgICAgICAgICAgICAgICAgIC5tYXAoZnVuY3Rpb24gKHYpIHsgcmV0dXJuIGV4dHJhY3RQcmltS2V5KHYpOyB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAuZmlsdGVyKGZ1bmN0aW9uIChrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChleGlzdGluZ0tleXNfMS5oYXNLZXkoaykpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGV4aXN0aW5nS2V5c18xLmFkZEtleShrKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgfSkpO1xuICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgY2FzZSAncHV0Jzoge1xuICAgICAgICAgICAgICAgICAgdmFyIGtleVNldF8xID0gbmV3IFJhbmdlU2V0KCkuYWRkS2V5cyhvcC52YWx1ZXMubWFwKGZ1bmN0aW9uICh2KSB7IHJldHVybiBleHRyYWN0UHJpbUtleSh2KTsgfSkpO1xuICAgICAgICAgICAgICAgICAgbW9kaWZlZFJlc3VsdCA9IHJlc3VsdFxuICAgICAgICAgICAgICAgICAgICAgIC5maWx0ZXIoXG4gICAgICAgICAgICAgICAgICBmdW5jdGlvbiAoaXRlbSkgeyByZXR1cm4gIWtleVNldF8xLmhhc0tleShyZXEudmFsdWVzID8gZXh0cmFjdFByaW1LZXkoaXRlbSkgOiBpdGVtKTsgfSlcbiAgICAgICAgICAgICAgICAgICAgICAuY29uY2F0KFxuICAgICAgICAgICAgICAgICAgcmVxLnZhbHVlc1xuICAgICAgICAgICAgICAgICAgICAgID8gaW5jbHVkZWRWYWx1ZXNcbiAgICAgICAgICAgICAgICAgICAgICA6IGluY2x1ZGVkVmFsdWVzLm1hcChmdW5jdGlvbiAodikgeyByZXR1cm4gZXh0cmFjdFByaW1LZXkodik7IH0pKTtcbiAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGNhc2UgJ2RlbGV0ZSc6XG4gICAgICAgICAgICAgICAgICB2YXIga2V5c1RvRGVsZXRlXzEgPSBuZXcgUmFuZ2VTZXQoKS5hZGRLZXlzKG9wLmtleXMpO1xuICAgICAgICAgICAgICAgICAgbW9kaWZlZFJlc3VsdCA9IHJlc3VsdC5maWx0ZXIoZnVuY3Rpb24gKGl0ZW0pIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gIWtleXNUb0RlbGV0ZV8xLmhhc0tleShyZXEudmFsdWVzID8gZXh0cmFjdFByaW1LZXkoaXRlbSkgOiBpdGVtKTtcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgIGNhc2UgJ2RlbGV0ZVJhbmdlJzpcbiAgICAgICAgICAgICAgICAgIHZhciByYW5nZV8xID0gb3AucmFuZ2U7XG4gICAgICAgICAgICAgICAgICBtb2RpZmVkUmVzdWx0ID0gcmVzdWx0LmZpbHRlcihmdW5jdGlvbiAoaXRlbSkgeyByZXR1cm4gIWlzV2l0aGluUmFuZ2UoZXh0cmFjdFByaW1LZXkoaXRlbSksIHJhbmdlXzEpOyB9KTtcbiAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gbW9kaWZlZFJlc3VsdDtcbiAgICAgIH0sIHJlc3VsdCk7XG4gICAgICBpZiAoZmluYWxSZXN1bHQgPT09IHJlc3VsdClcbiAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgdmFyIHNvcnRlciA9IGZ1bmN0aW9uIChhLCBiKSB7XG4gICAgICAgICAgcmV0dXJuIGNtcChleHRyYWN0TG93TGV2ZWxJbmRleChhKSwgZXh0cmFjdExvd0xldmVsSW5kZXgoYikpIHx8XG4gICAgICAgICAgICAgIGNtcChleHRyYWN0UHJpbUtleShhKSwgZXh0cmFjdFByaW1LZXkoYikpO1xuICAgICAgfTtcbiAgICAgIGZpbmFsUmVzdWx0LnNvcnQocmVxLmRpcmVjdGlvbiA9PT0gJ3ByZXYnIHx8IHJlcS5kaXJlY3Rpb24gPT09ICdwcmV2dW5pcXVlJ1xuICAgICAgICAgID8gZnVuY3Rpb24gKGEsIGIpIHsgcmV0dXJuIHNvcnRlcihiLCBhKTsgfVxuICAgICAgICAgIDogc29ydGVyKTtcbiAgICAgIGlmIChyZXEubGltaXQgJiYgcmVxLmxpbWl0IDwgSW5maW5pdHkpIHtcbiAgICAgICAgICBpZiAoZmluYWxSZXN1bHQubGVuZ3RoID4gcmVxLmxpbWl0KSB7XG4gICAgICAgICAgICAgIGZpbmFsUmVzdWx0Lmxlbmd0aCA9IHJlcS5saW1pdDtcbiAgICAgICAgICB9XG4gICAgICAgICAgZWxzZSBpZiAocmVzdWx0Lmxlbmd0aCA9PT0gcmVxLmxpbWl0ICYmIGZpbmFsUmVzdWx0Lmxlbmd0aCA8IHJlcS5saW1pdCkge1xuICAgICAgICAgICAgICBjYWNoZUVudHJ5LmRpcnR5ID0gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gaW1tdXRhYmxlID8gT2JqZWN0LmZyZWV6ZShmaW5hbFJlc3VsdCkgOiBmaW5hbFJlc3VsdDtcbiAgfVxuXG4gIGZ1bmN0aW9uIGFyZVJhbmdlc0VxdWFsKHIxLCByMikge1xuICAgICAgcmV0dXJuIChjbXAocjEubG93ZXIsIHIyLmxvd2VyKSA9PT0gMCAmJlxuICAgICAgICAgIGNtcChyMS51cHBlciwgcjIudXBwZXIpID09PSAwICYmXG4gICAgICAgICAgISFyMS5sb3dlck9wZW4gPT09ICEhcjIubG93ZXJPcGVuICYmXG4gICAgICAgICAgISFyMS51cHBlck9wZW4gPT09ICEhcjIudXBwZXJPcGVuKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGNvbXBhcmVMb3dlcnMobG93ZXIxLCBsb3dlcjIsIGxvd2VyT3BlbjEsIGxvd2VyT3BlbjIpIHtcbiAgICAgIGlmIChsb3dlcjEgPT09IHVuZGVmaW5lZClcbiAgICAgICAgICByZXR1cm4gbG93ZXIyICE9PSB1bmRlZmluZWQgPyAtMSA6IDA7XG4gICAgICBpZiAobG93ZXIyID09PSB1bmRlZmluZWQpXG4gICAgICAgICAgcmV0dXJuIDE7XG4gICAgICB2YXIgYyA9IGNtcChsb3dlcjEsIGxvd2VyMik7XG4gICAgICBpZiAoYyA9PT0gMCkge1xuICAgICAgICAgIGlmIChsb3dlck9wZW4xICYmIGxvd2VyT3BlbjIpXG4gICAgICAgICAgICAgIHJldHVybiAwO1xuICAgICAgICAgIGlmIChsb3dlck9wZW4xKVxuICAgICAgICAgICAgICByZXR1cm4gMTtcbiAgICAgICAgICBpZiAobG93ZXJPcGVuMilcbiAgICAgICAgICAgICAgcmV0dXJuIC0xO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGM7XG4gIH1cbiAgZnVuY3Rpb24gY29tcGFyZVVwcGVycyh1cHBlcjEsIHVwcGVyMiwgdXBwZXJPcGVuMSwgdXBwZXJPcGVuMikge1xuICAgICAgaWYgKHVwcGVyMSA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgIHJldHVybiB1cHBlcjIgIT09IHVuZGVmaW5lZCA/IDEgOiAwO1xuICAgICAgaWYgKHVwcGVyMiA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgIHJldHVybiAtMTtcbiAgICAgIHZhciBjID0gY21wKHVwcGVyMSwgdXBwZXIyKTtcbiAgICAgIGlmIChjID09PSAwKSB7XG4gICAgICAgICAgaWYgKHVwcGVyT3BlbjEgJiYgdXBwZXJPcGVuMilcbiAgICAgICAgICAgICAgcmV0dXJuIDA7XG4gICAgICAgICAgaWYgKHVwcGVyT3BlbjEpXG4gICAgICAgICAgICAgIHJldHVybiAtMTtcbiAgICAgICAgICBpZiAodXBwZXJPcGVuMilcbiAgICAgICAgICAgICAgcmV0dXJuIDE7XG4gICAgICB9XG4gICAgICByZXR1cm4gYztcbiAgfVxuICBmdW5jdGlvbiBpc1N1cGVyUmFuZ2UocjEsIHIyKSB7XG4gICAgICByZXR1cm4gKGNvbXBhcmVMb3dlcnMocjEubG93ZXIsIHIyLmxvd2VyLCByMS5sb3dlck9wZW4sIHIyLmxvd2VyT3BlbikgPD0gMCAmJlxuICAgICAgICAgIGNvbXBhcmVVcHBlcnMocjEudXBwZXIsIHIyLnVwcGVyLCByMS51cHBlck9wZW4sIHIyLnVwcGVyT3BlbikgPj0gMCk7XG4gIH1cblxuICBmdW5jdGlvbiBmaW5kQ29tcGF0aWJsZVF1ZXJ5KGRiTmFtZSwgdGFibGVOYW1lLCB0eXBlLCByZXEpIHtcbiAgICAgIHZhciBfYTtcbiAgICAgIHZhciB0YmxDYWNoZSA9IGNhY2hlW1wiaWRiOi8vXCIuY29uY2F0KGRiTmFtZSwgXCIvXCIpLmNvbmNhdCh0YWJsZU5hbWUpXTtcbiAgICAgIGlmICghdGJsQ2FjaGUpXG4gICAgICAgICAgcmV0dXJuIFtdO1xuICAgICAgdmFyIHF1ZXJpZXMgPSB0YmxDYWNoZS5xdWVyaWVzW3R5cGVdO1xuICAgICAgaWYgKCFxdWVyaWVzKVxuICAgICAgICAgIHJldHVybiBbbnVsbCwgZmFsc2UsIHRibENhY2hlLCBudWxsXTtcbiAgICAgIHZhciBpbmRleE5hbWUgPSByZXEucXVlcnkgPyByZXEucXVlcnkuaW5kZXgubmFtZSA6IG51bGw7XG4gICAgICB2YXIgZW50cmllcyA9IHF1ZXJpZXNbaW5kZXhOYW1lIHx8ICcnXTtcbiAgICAgIGlmICghZW50cmllcylcbiAgICAgICAgICByZXR1cm4gW251bGwsIGZhbHNlLCB0YmxDYWNoZSwgbnVsbF07XG4gICAgICBzd2l0Y2ggKHR5cGUpIHtcbiAgICAgICAgICBjYXNlICdxdWVyeSc6XG4gICAgICAgICAgICAgIHZhciByZXFEaXJlY3Rpb25fMSA9IChfYSA9IHJlcS5kaXJlY3Rpb24pICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6ICduZXh0JztcbiAgICAgICAgICAgICAgdmFyIGVxdWFsRW50cnkgPSBlbnRyaWVzLmZpbmQoZnVuY3Rpb24gKGVudHJ5KSB7XG4gICAgICAgICAgICAgICAgICB2YXIgX2E7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gZW50cnkucmVxLmxpbWl0ID09PSByZXEubGltaXQgJiZcbiAgICAgICAgICAgICAgICAgICAgICBlbnRyeS5yZXEudmFsdWVzID09PSByZXEudmFsdWVzICYmXG4gICAgICAgICAgICAgICAgICAgICAgKChfYSA9IGVudHJ5LnJlcS5kaXJlY3Rpb24pICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6ICduZXh0JykgPT09XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJlcURpcmVjdGlvbl8xICYmXG4gICAgICAgICAgICAgICAgICAgICAgYXJlUmFuZ2VzRXF1YWwoZW50cnkucmVxLnF1ZXJ5LnJhbmdlLCByZXEucXVlcnkucmFuZ2UpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgaWYgKGVxdWFsRW50cnkpXG4gICAgICAgICAgICAgICAgICByZXR1cm4gW1xuICAgICAgICAgICAgICAgICAgICAgIGVxdWFsRW50cnksXG4gICAgICAgICAgICAgICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICB0YmxDYWNoZSxcbiAgICAgICAgICAgICAgICAgICAgICBlbnRyaWVzLFxuICAgICAgICAgICAgICAgICAgXTtcbiAgICAgICAgICAgICAgdmFyIHN1cGVyRW50cnkgPSBlbnRyaWVzLmZpbmQoZnVuY3Rpb24gKGVudHJ5KSB7XG4gICAgICAgICAgICAgICAgICB2YXIgX2E7XG4gICAgICAgICAgICAgICAgICB2YXIgbGltaXQgPSAnbGltaXQnIGluIGVudHJ5LnJlcSA/IGVudHJ5LnJlcS5saW1pdCA6IEluZmluaXR5O1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIChsaW1pdCA+PSByZXEubGltaXQgJiZcbiAgICAgICAgICAgICAgICAgICAgICAoKF9hID0gZW50cnkucmVxLmRpcmVjdGlvbikgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogJ25leHQnKSA9PT1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxRGlyZWN0aW9uXzEgJiZcbiAgICAgICAgICAgICAgICAgICAgICAocmVxLnZhbHVlcyA/IGVudHJ5LnJlcS52YWx1ZXMgOiB0cnVlKSAmJlxuICAgICAgICAgICAgICAgICAgICAgIGlzU3VwZXJSYW5nZShlbnRyeS5yZXEucXVlcnkucmFuZ2UsIHJlcS5xdWVyeS5yYW5nZSkpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgcmV0dXJuIFtzdXBlckVudHJ5LCBmYWxzZSwgdGJsQ2FjaGUsIGVudHJpZXNdO1xuICAgICAgICAgIGNhc2UgJ2NvdW50JzpcbiAgICAgICAgICAgICAgdmFyIGNvdW50UXVlcnkgPSBlbnRyaWVzLmZpbmQoZnVuY3Rpb24gKGVudHJ5KSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gYXJlUmFuZ2VzRXF1YWwoZW50cnkucmVxLnF1ZXJ5LnJhbmdlLCByZXEucXVlcnkucmFuZ2UpO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgcmV0dXJuIFtjb3VudFF1ZXJ5LCAhIWNvdW50UXVlcnksIHRibENhY2hlLCBlbnRyaWVzXTtcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN1YnNjcmliZVRvQ2FjaGVFbnRyeShjYWNoZUVudHJ5LCBjb250YWluZXIsIHJlcXVlcnksIHNpZ25hbCkge1xuICAgICAgY2FjaGVFbnRyeS5zdWJzY3JpYmVycy5hZGQocmVxdWVyeSk7XG4gICAgICBzaWduYWwuYWRkRXZlbnRMaXN0ZW5lcignYWJvcnQnLCBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgY2FjaGVFbnRyeS5zdWJzY3JpYmVycy5kZWxldGUocmVxdWVyeSk7XG4gICAgICAgICAgaWYgKGNhY2hlRW50cnkuc3Vic2NyaWJlcnMuc2l6ZSA9PT0gMCkge1xuICAgICAgICAgICAgICBlbnF1ZUZvckRlbGV0aW9uKGNhY2hlRW50cnksIGNvbnRhaW5lcik7XG4gICAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gZW5xdWVGb3JEZWxldGlvbihjYWNoZUVudHJ5LCBjb250YWluZXIpIHtcbiAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGlmIChjYWNoZUVudHJ5LnN1YnNjcmliZXJzLnNpemUgPT09IDApIHtcbiAgICAgICAgICAgICAgZGVsQXJyYXlJdGVtKGNvbnRhaW5lciwgY2FjaGVFbnRyeSk7XG4gICAgICAgICAgfVxuICAgICAgfSwgMzAwMCk7XG4gIH1cblxuICB2YXIgY2FjaGVNaWRkbGV3YXJlID0ge1xuICAgICAgc3RhY2s6ICdkYmNvcmUnLFxuICAgICAgbGV2ZWw6IDAsXG4gICAgICBuYW1lOiAnQ2FjaGUnLFxuICAgICAgY3JlYXRlOiBmdW5jdGlvbiAoY29yZSkge1xuICAgICAgICAgIHZhciBkYk5hbWUgPSBjb3JlLnNjaGVtYS5uYW1lO1xuICAgICAgICAgIHZhciBjb3JlTVcgPSBfX2Fzc2lnbihfX2Fzc2lnbih7fSwgY29yZSksIHsgdHJhbnNhY3Rpb246IGZ1bmN0aW9uIChzdG9yZXMsIG1vZGUsIG9wdGlvbnMpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBpZGJ0cmFucyA9IGNvcmUudHJhbnNhY3Rpb24oc3RvcmVzLCBtb2RlLCBvcHRpb25zKTtcbiAgICAgICAgICAgICAgICAgIGlmIChtb2RlID09PSAncmVhZHdyaXRlJykge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBhY18xID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBzaWduYWwgPSBhY18xLnNpZ25hbDtcbiAgICAgICAgICAgICAgICAgICAgICB2YXIgZW5kVHJhbnNhY3Rpb24gPSBmdW5jdGlvbiAod2FzQ29tbWl0dGVkKSB7IHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGFjXzEuYWJvcnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG1vZGUgPT09ICdyZWFkd3JpdGUnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgYWZmZWN0ZWRTdWJzY3JpYmVyc18xID0gbmV3IFNldCgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgX2kgPSAwLCBzdG9yZXNfMSA9IHN0b3JlczsgX2kgPCBzdG9yZXNfMS5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgc3RvcmVOYW1lID0gc3RvcmVzXzFbX2ldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YmxDYWNoZSA9IGNhY2hlW1wiaWRiOi8vXCIuY29uY2F0KGRiTmFtZSwgXCIvXCIpLmNvbmNhdChzdG9yZU5hbWUpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodGJsQ2FjaGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHRhYmxlID0gY29yZS50YWJsZShzdG9yZU5hbWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgb3BzID0gdGJsQ2FjaGUub3B0aW1pc3RpY09wcy5maWx0ZXIoZnVuY3Rpb24gKG9wKSB7IHJldHVybiBvcC50cmFucyA9PT0gaWRidHJhbnM7IH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaWRidHJhbnMuX2V4cGxpY2l0ICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3YXNDb21taXR0ZWQgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkYnRyYW5zLm11dGF0ZWRQYXJ0cykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgX2EgPSAwLCBfYiA9IE9iamVjdC52YWx1ZXModGJsQ2FjaGUucXVlcmllcy5xdWVyeSk7IF9hIDwgX2IubGVuZ3RoOyBfYSsrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGVudHJpZXMgPSBfYltfYV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yICh2YXIgX2MgPSAwLCBfZCA9IGVudHJpZXMuc2xpY2UoKTsgX2MgPCBfZC5sZW5ndGg7IF9jKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGVudHJ5ID0gX2RbX2NdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob2JzU2V0c092ZXJsYXAoZW50cnkub2JzU2V0LCBpZGJ0cmFucy5tdXRhdGVkUGFydHMpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxBcnJheUl0ZW0oZW50cmllcywgZW50cnkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZW50cnkuc3Vic2NyaWJlcnMuZm9yRWFjaChmdW5jdGlvbiAocmVxdWVyeSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBhZmZlY3RlZFN1YnNjcmliZXJzXzEuYWRkKHJlcXVlcnkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAob3BzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRibENhY2hlLm9wdGltaXN0aWNPcHMgPSB0YmxDYWNoZS5vcHRpbWlzdGljT3BzLmZpbHRlcihmdW5jdGlvbiAob3ApIHsgcmV0dXJuIG9wLnRyYW5zICE9PSBpZGJ0cmFuczsgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBfZSA9IDAsIF9mID0gT2JqZWN0LnZhbHVlcyh0YmxDYWNoZS5xdWVyaWVzLnF1ZXJ5KTsgX2UgPCBfZi5sZW5ndGg7IF9lKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZW50cmllcyA9IF9mW19lXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBfZyA9IDAsIF9oID0gZW50cmllcy5zbGljZSgpOyBfZyA8IF9oLmxlbmd0aDsgX2crKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZW50cnkgPSBfaFtfZ107XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChlbnRyeS5yZXMgIT0gbnVsbCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWRidHJhbnMubXV0YXRlZFBhcnRzXG4gICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHdhc0NvbW1pdHRlZCAmJiAhZW50cnkuZGlydHkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZnJlZXplUmVzdWx0cyA9IE9iamVjdC5pc0Zyb3plbihlbnRyeS5yZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBtb2RSZXMgPSBhcHBseU9wdGltaXN0aWNPcHMoZW50cnkucmVzLCBlbnRyeS5yZXEsIG9wcywgdGFibGUsIGVudHJ5LCBmcmVlemVSZXN1bHRzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZW50cnkuZGlydHkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsQXJyYXlJdGVtKGVudHJpZXMsIGVudHJ5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZW50cnkuc3Vic2NyaWJlcnMuZm9yRWFjaChmdW5jdGlvbiAocmVxdWVyeSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGFmZmVjdGVkU3Vic2NyaWJlcnNfMS5hZGQocmVxdWVyeSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChtb2RSZXMgIT09IGVudHJ5LnJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbnRyeS5yZXMgPSBtb2RSZXM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVudHJ5LnByb21pc2UgPSBEZXhpZVByb21pc2UucmVzb2x2ZSh7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXN1bHQ6IG1vZFJlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGVudHJ5LmRpcnR5KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbEFycmF5SXRlbShlbnRyaWVzLCBlbnRyeSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVudHJ5LnN1YnNjcmliZXJzLmZvckVhY2goZnVuY3Rpb24gKHJlcXVlcnkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGFmZmVjdGVkU3Vic2NyaWJlcnNfMS5hZGQocmVxdWVyeSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhZmZlY3RlZFN1YnNjcmliZXJzXzEuZm9yRWFjaChmdW5jdGlvbiAocmVxdWVyeSkgeyByZXR1cm4gcmVxdWVyeSgpOyB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIH07IH07XG4gICAgICAgICAgICAgICAgICAgICAgaWRidHJhbnMuYWRkRXZlbnRMaXN0ZW5lcignYWJvcnQnLCBlbmRUcmFuc2FjdGlvbihmYWxzZSksIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2lnbmFsOiBzaWduYWwsXG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgaWRidHJhbnMuYWRkRXZlbnRMaXN0ZW5lcignZXJyb3InLCBlbmRUcmFuc2FjdGlvbihmYWxzZSksIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2lnbmFsOiBzaWduYWwsXG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgaWRidHJhbnMuYWRkRXZlbnRMaXN0ZW5lcignY29tcGxldGUnLCBlbmRUcmFuc2FjdGlvbih0cnVlKSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBzaWduYWw6IHNpZ25hbCxcbiAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIHJldHVybiBpZGJ0cmFucztcbiAgICAgICAgICAgICAgfSwgdGFibGU6IGZ1bmN0aW9uICh0YWJsZU5hbWUpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBkb3duVGFibGUgPSBjb3JlLnRhYmxlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgICB2YXIgcHJpbUtleSA9IGRvd25UYWJsZS5zY2hlbWEucHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgIHZhciB0YWJsZU1XID0gX19hc3NpZ24oX19hc3NpZ24oe30sIGRvd25UYWJsZSksIHsgbXV0YXRlOiBmdW5jdGlvbiAocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0cmFucyA9IFBTRC50cmFucztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHByaW1LZXkub3V0Ym91bmQgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zLmRiLl9vcHRpb25zLmNhY2hlID09PSAnZGlzYWJsZWQnIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0cmFucy5leHBsaWNpdCB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnMuaWRidHJhbnMubW9kZSAhPT0gJ3JlYWR3cml0ZSdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZG93blRhYmxlLm11dGF0ZShyZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YmxDYWNoZSA9IGNhY2hlW1wiaWRiOi8vXCIuY29uY2F0KGRiTmFtZSwgXCIvXCIpLmNvbmNhdCh0YWJsZU5hbWUpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCF0YmxDYWNoZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBkb3duVGFibGUubXV0YXRlKHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcm9taXNlID0gZG93blRhYmxlLm11dGF0ZShyZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoKHJlcS50eXBlID09PSAnYWRkJyB8fCByZXEudHlwZSA9PT0gJ3B1dCcpICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAocmVxLnZhbHVlcy5sZW5ndGggPj0gNTAgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRFZmZlY3RpdmVLZXlzKHByaW1LZXksIHJlcSkuc29tZShmdW5jdGlvbiAoa2V5KSB7IHJldHVybiBrZXkgPT0gbnVsbDsgfSkpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9taXNlLnRoZW4oZnVuY3Rpb24gKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciByZXFXaXRoUmVzb2x2ZWRLZXlzID0gX19hc3NpZ24oX19hc3NpZ24oe30sIHJlcSksIHsgdmFsdWVzOiByZXEudmFsdWVzLm1hcChmdW5jdGlvbiAodmFsdWUsIGkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBfYTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXMuZmFpbHVyZXNbaV0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHZhbHVlV2l0aEtleSA9ICgoX2EgPSBwcmltS2V5LmtleVBhdGgpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5pbmNsdWRlcygnLicpKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gZGVlcENsb25lKHZhbHVlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogX19hc3NpZ24oe30sIHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldEJ5S2V5UGF0aCh2YWx1ZVdpdGhLZXksIHByaW1LZXkua2V5UGF0aCwgcmVzLnJlc3VsdHNbaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlV2l0aEtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSkgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGFkanVzdGVkUmVxID0gYWRqdXN0T3B0aW1pc3RpY0Zyb21GYWlsdXJlcyh0YmxDYWNoZSwgcmVxV2l0aFJlc29sdmVkS2V5cywgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YmxDYWNoZS5vcHRpbWlzdGljT3BzLnB1c2goYWRqdXN0ZWRSZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXVlTWljcm90YXNrKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcS5tdXRhdGVkUGFydHMgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNpZ25hbFN1YnNjcmliZXJzTGF6aWx5KHJlcS5tdXRhdGVkUGFydHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YmxDYWNoZS5vcHRpbWlzdGljT3BzLnB1c2gocmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5tdXRhdGVkUGFydHMgJiYgc2lnbmFsU3Vic2NyaWJlcnNMYXppbHkocmVxLm11dGF0ZWRQYXJ0cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9taXNlLnRoZW4oZnVuY3Rpb24gKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXMubnVtRmFpbHVyZXMgPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbEFycmF5SXRlbSh0YmxDYWNoZS5vcHRpbWlzdGljT3BzLCByZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgYWRqdXN0ZWRSZXEgPSBhZGp1c3RPcHRpbWlzdGljRnJvbUZhaWx1cmVzKHRibENhY2hlLCByZXEsIHJlcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChhZGp1c3RlZFJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGJsQ2FjaGUub3B0aW1pc3RpY09wcy5wdXNoKGFkanVzdGVkUmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEubXV0YXRlZFBhcnRzICYmIHNpZ25hbFN1YnNjcmliZXJzTGF6aWx5KHJlcS5tdXRhdGVkUGFydHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvbWlzZS5jYXRjaChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsQXJyYXlJdGVtKHRibENhY2hlLm9wdGltaXN0aWNPcHMsIHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm11dGF0ZWRQYXJ0cyAmJiBzaWduYWxTdWJzY3JpYmVyc0xhemlseShyZXEubXV0YXRlZFBhcnRzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBwcm9taXNlO1xuICAgICAgICAgICAgICAgICAgICAgIH0sIHF1ZXJ5OiBmdW5jdGlvbiAocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBfYTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFpc0NhY2hhYmxlQ29udGV4dChQU0QsIGRvd25UYWJsZSkgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICFpc0NhY2hhYmxlUmVxdWVzdCgncXVlcnknLCByZXEpKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRvd25UYWJsZS5xdWVyeShyZXEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZnJlZXplUmVzdWx0cyA9ICgoX2EgPSBQU0QudHJhbnMpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5kYi5fb3B0aW9ucy5jYWNoZSkgPT09XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnaW1tdXRhYmxlJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIF9iID0gUFNELCByZXF1ZXJ5ID0gX2IucmVxdWVyeSwgc2lnbmFsID0gX2Iuc2lnbmFsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgX2MgPSBmaW5kQ29tcGF0aWJsZVF1ZXJ5KGRiTmFtZSwgdGFibGVOYW1lLCAncXVlcnknLCByZXEpLCBjYWNoZUVudHJ5ID0gX2NbMF0sIGV4YWN0TWF0Y2ggPSBfY1sxXSwgdGJsQ2FjaGUgPSBfY1syXSwgY29udGFpbmVyID0gX2NbM107XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjYWNoZUVudHJ5ICYmIGV4YWN0TWF0Y2gpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhY2hlRW50cnkub2JzU2V0ID0gcmVxLm9ic1NldDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcm9taXNlID0gZG93blRhYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnF1ZXJ5KHJlcSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IHJlcy5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNhY2hlRW50cnkpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhY2hlRW50cnkucmVzID0gcmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChmcmVlemVSZXN1bHRzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvciAodmFyIGkgPSAwLCBsID0gcmVzdWx0Lmxlbmd0aDsgaSA8IGw7ICsraSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgT2JqZWN0LmZyZWV6ZShyZXN1bHRbaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIE9iamVjdC5mcmVlemUocmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmNhdGNoKGZ1bmN0aW9uIChlcnJvcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjb250YWluZXIgJiYgY2FjaGVFbnRyeSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsQXJyYXlJdGVtKGNvbnRhaW5lciwgY2FjaGVFbnRyeSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFByb21pc2UucmVqZWN0KGVycm9yKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FjaGVFbnRyeSA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvYnNTZXQ6IHJlcS5vYnNTZXQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvbWlzZTogcHJvbWlzZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdWJzY3JpYmVyczogbmV3IFNldCgpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdxdWVyeScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxOiByZXEsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlydHk6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjb250YWluZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb250YWluZXIucHVzaChjYWNoZUVudHJ5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRhaW5lciA9IFtjYWNoZUVudHJ5XTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIXRibENhY2hlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRibENhY2hlID0gY2FjaGVbXCJpZGI6Ly9cIi5jb25jYXQoZGJOYW1lLCBcIi9cIikuY29uY2F0KHRhYmxlTmFtZSldID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVlcmllczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb3VudDoge30sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb2JqczogbmV3IE1hcCgpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW1pc3RpY09wczogW10sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bnNpZ25hbGVkUGFydHM6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YmxDYWNoZS5xdWVyaWVzLnF1ZXJ5W3JlcS5xdWVyeS5pbmRleC5uYW1lIHx8ICcnXSA9IGNvbnRhaW5lcjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBzdWJzY3JpYmVUb0NhY2hlRW50cnkoY2FjaGVFbnRyeSwgY29udGFpbmVyLCByZXF1ZXJ5LCBzaWduYWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gY2FjaGVFbnRyeS5wcm9taXNlLnRoZW4oZnVuY3Rpb24gKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHJlc3VsdCA9IGFwcGx5T3B0aW1pc3RpY09wcyhyZXMucmVzdWx0LCByZXEsIHRibENhY2hlID09PSBudWxsIHx8IHRibENhY2hlID09PSB2b2lkIDAgPyB2b2lkIDAgOiB0YmxDYWNoZS5vcHRpbWlzdGljT3BzLCBkb3duVGFibGUsIGNhY2hlRW50cnksIGZyZWV6ZVJlc3VsdHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXN1bHQ6IGZyZWV6ZVJlc3VsdHMgPyByZXN1bHQgOiBkZWVwQ2xvbmUocmVzdWx0KSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgIH0gfSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGVNVztcbiAgICAgICAgICAgICAgfSB9KTtcbiAgICAgICAgICByZXR1cm4gY29yZU1XO1xuICAgICAgfSxcbiAgfTtcblxuICBmdW5jdGlvbiB2aXBpZnkodGFyZ2V0LCB2aXBEYikge1xuICAgICAgcmV0dXJuIG5ldyBQcm94eSh0YXJnZXQsIHtcbiAgICAgICAgICBnZXQ6IGZ1bmN0aW9uICh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG4gICAgICAgICAgICAgIGlmIChwcm9wID09PSAnZGInKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIHZpcERiO1xuICAgICAgICAgICAgICByZXR1cm4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcik7XG4gICAgICAgICAgfSxcbiAgICAgIH0pO1xuICB9XG5cbiAgdmFyIERleGllJDEgPSAgKGZ1bmN0aW9uICgpIHtcbiAgICAgIGZ1bmN0aW9uIERleGllKG5hbWUsIG9wdGlvbnMpIHtcbiAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgIHRoaXMuX21pZGRsZXdhcmVzID0ge307XG4gICAgICAgICAgdGhpcy52ZXJubyA9IDA7XG4gICAgICAgICAgdmFyIGRlcHMgPSBEZXhpZS5kZXBlbmRlbmNpZXM7XG4gICAgICAgICAgdGhpcy5fb3B0aW9ucyA9IG9wdGlvbnMgPSBfX2Fzc2lnbih7XG4gICAgICAgICAgICAgIGFkZG9uczogRGV4aWUuYWRkb25zLCBhdXRvT3BlbjogdHJ1ZSxcbiAgICAgICAgICAgICAgaW5kZXhlZERCOiBkZXBzLmluZGV4ZWREQiwgSURCS2V5UmFuZ2U6IGRlcHMuSURCS2V5UmFuZ2UsIGNhY2hlOiAnY2xvbmVkJywgbWF4Q29ubmVjdGlvbnM6IERFRkFVTFRfTUFYX0NPTk5FQ1RJT05TIH0sIG9wdGlvbnMpO1xuICAgICAgICAgIHRoaXMuX2RlcHMgPSB7XG4gICAgICAgICAgICAgIGluZGV4ZWREQjogb3B0aW9ucy5pbmRleGVkREIsXG4gICAgICAgICAgICAgIElEQktleVJhbmdlOiBvcHRpb25zLklEQktleVJhbmdlLFxuICAgICAgICAgIH07XG4gICAgICAgICAgdmFyIGFkZG9ucyA9IG9wdGlvbnMuYWRkb25zO1xuICAgICAgICAgIHRoaXMuX2RiU2NoZW1hID0ge307XG4gICAgICAgICAgdGhpcy5fdmVyc2lvbnMgPSBbXTtcbiAgICAgICAgICB0aGlzLl9zdG9yZU5hbWVzID0gW107XG4gICAgICAgICAgdGhpcy5fYWxsVGFibGVzID0ge307XG4gICAgICAgICAgdGhpcy5pZGJkYiA9IG51bGw7XG4gICAgICAgICAgdGhpcy5fbm92aXAgPSB0aGlzO1xuICAgICAgICAgIHZhciBzdGF0ZSA9IHtcbiAgICAgICAgICAgICAgZGJPcGVuRXJyb3I6IG51bGwsXG4gICAgICAgICAgICAgIGlzQmVpbmdPcGVuZWQ6IGZhbHNlLFxuICAgICAgICAgICAgICBvblJlYWR5QmVpbmdGaXJlZDogbnVsbCxcbiAgICAgICAgICAgICAgb3BlbkNvbXBsZXRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgZGJSZWFkeVJlc29sdmU6IG5vcCxcbiAgICAgICAgICAgICAgZGJSZWFkeVByb21pc2U6IG51bGwsXG4gICAgICAgICAgICAgIGNhbmNlbE9wZW46IG5vcCxcbiAgICAgICAgICAgICAgb3BlbkNhbmNlbGxlcjogbnVsbCxcbiAgICAgICAgICAgICAgYXV0b1NjaGVtYTogdHJ1ZSxcbiAgICAgICAgICAgICAgUFIxMzk4X21heExvb3A6IDMsXG4gICAgICAgICAgICAgIGF1dG9PcGVuOiBvcHRpb25zLmF1dG9PcGVuLFxuICAgICAgICAgIH07XG4gICAgICAgICAgc3RhdGUuZGJSZWFkeVByb21pc2UgPSBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlKSB7XG4gICAgICAgICAgICAgIHN0YXRlLmRiUmVhZHlSZXNvbHZlID0gcmVzb2x2ZTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBzdGF0ZS5vcGVuQ2FuY2VsbGVyID0gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAoXywgcmVqZWN0KSB7XG4gICAgICAgICAgICAgIHN0YXRlLmNhbmNlbE9wZW4gPSByZWplY3Q7XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5fc3RhdGUgPSBzdGF0ZTtcbiAgICAgICAgICB0aGlzLm5hbWUgPSBuYW1lO1xuICAgICAgICAgIHRoaXMub24gPSBFdmVudHModGhpcywgJ3BvcHVsYXRlJywgJ2Jsb2NrZWQnLCAndmVyc2lvbmNoYW5nZScsICdjbG9zZScsIHtcbiAgICAgICAgICAgICAgcmVhZHk6IFtwcm9taXNhYmxlQ2hhaW4sIG5vcF0sXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5vbmNlID0gZnVuY3Rpb24gKGV2ZW50LCBjYWxsYmFjaykge1xuICAgICAgICAgICAgICB2YXIgZm4gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgYXJncyA9IFtdO1xuICAgICAgICAgICAgICAgICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGFyZ3VtZW50cy5sZW5ndGg7IF9pKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICBhcmdzW19pXSA9IGFyZ3VtZW50c1tfaV07XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBfdGhpcy5vbihldmVudCkudW5zdWJzY3JpYmUoZm4pO1xuICAgICAgICAgICAgICAgICAgY2FsbGJhY2suYXBwbHkoX3RoaXMsIGFyZ3MpO1xuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICByZXR1cm4gX3RoaXMub24oZXZlbnQsIGZuKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIHRoaXMub24ucmVhZHkuc3Vic2NyaWJlID0gb3ZlcnJpZGUodGhpcy5vbi5yZWFkeS5zdWJzY3JpYmUsIGZ1bmN0aW9uIChzdWJzY3JpYmUpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uIChzdWJzY3JpYmVyLCBiU3RpY2t5KSB7XG4gICAgICAgICAgICAgICAgICBEZXhpZS52aXAoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIHZhciBzdGF0ZSA9IF90aGlzLl9zdGF0ZTtcbiAgICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGUub3BlbkNvbXBsZXRlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmICghc3RhdGUuZGJPcGVuRXJyb3IpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBEZXhpZVByb21pc2UucmVzb2x2ZSgpLnRoZW4oc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChiU3RpY2t5KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Vic2NyaWJlKHN1YnNjcmliZXIpO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChzdGF0ZS5vblJlYWR5QmVpbmdGaXJlZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5vblJlYWR5QmVpbmdGaXJlZC5wdXNoKHN1YnNjcmliZXIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoYlN0aWNreSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN1YnNjcmliZShzdWJzY3JpYmVyKTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHN1YnNjcmliZShzdWJzY3JpYmVyKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGRiXzEgPSBfdGhpcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFiU3RpY2t5KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Vic2NyaWJlKGZ1bmN0aW9uIHVuc3Vic2NyaWJlKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRiXzEub24ucmVhZHkudW5zdWJzY3JpYmUoc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGJfMS5vbi5yZWFkeS51bnN1YnNjcmliZSh1bnN1YnNjcmliZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICB0aGlzLkNvbGxlY3Rpb24gPSBjcmVhdGVDb2xsZWN0aW9uQ29uc3RydWN0b3IodGhpcyk7XG4gICAgICAgICAgdGhpcy5UYWJsZSA9IGNyZWF0ZVRhYmxlQ29uc3RydWN0b3IodGhpcyk7XG4gICAgICAgICAgdGhpcy5UcmFuc2FjdGlvbiA9IGNyZWF0ZVRyYW5zYWN0aW9uQ29uc3RydWN0b3IodGhpcyk7XG4gICAgICAgICAgdGhpcy5WZXJzaW9uID0gY3JlYXRlVmVyc2lvbkNvbnN0cnVjdG9yKHRoaXMpO1xuICAgICAgICAgIHRoaXMuV2hlcmVDbGF1c2UgPSBjcmVhdGVXaGVyZUNsYXVzZUNvbnN0cnVjdG9yKHRoaXMpO1xuICAgICAgICAgIHRoaXMub24oJ3ZlcnNpb25jaGFuZ2UnLCBmdW5jdGlvbiAoZXYpIHtcbiAgICAgICAgICAgICAgaWYgKGV2Lm5ld1ZlcnNpb24gPiAwKVxuICAgICAgICAgICAgICAgICAgY29uc29sZS53YXJuKFwiQW5vdGhlciBjb25uZWN0aW9uIHdhbnRzIHRvIHVwZ3JhZGUgZGF0YWJhc2UgJ1wiLmNvbmNhdChfdGhpcy5uYW1lLCBcIicuIENsb3NpbmcgZGIgbm93IHRvIHJlc3VtZSB0aGUgdXBncmFkZS5cIikpO1xuICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCJBbm90aGVyIGNvbm5lY3Rpb24gd2FudHMgdG8gZGVsZXRlIGRhdGFiYXNlICdcIi5jb25jYXQoX3RoaXMubmFtZSwgXCInLiBDbG9zaW5nIGRiIG5vdyB0byByZXN1bWUgdGhlIGRlbGV0ZSByZXF1ZXN0LlwiKSk7XG4gICAgICAgICAgICAgIF90aGlzLmNsb3NlKHsgZGlzYWJsZUF1dG9PcGVuOiBmYWxzZSB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICB0aGlzLm9uKCdibG9ja2VkJywgZnVuY3Rpb24gKGV2KSB7XG4gICAgICAgICAgICAgIGlmICghZXYubmV3VmVyc2lvbiB8fCBldi5uZXdWZXJzaW9uIDwgZXYub2xkVmVyc2lvbilcbiAgICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihcIkRleGllLmRlbGV0ZSgnXCIuY29uY2F0KF90aGlzLm5hbWUsIFwiJykgd2FzIGJsb2NrZWRcIikpO1xuICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCJVcGdyYWRlICdcIi5jb25jYXQoX3RoaXMubmFtZSwgXCInIGJsb2NrZWQgYnkgb3RoZXIgY29ubmVjdGlvbiBob2xkaW5nIHZlcnNpb24gXCIpLmNvbmNhdChldi5vbGRWZXJzaW9uIC8gMTApKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICB0aGlzLl9tYXhLZXkgPSBnZXRNYXhLZXkob3B0aW9ucy5JREJLZXlSYW5nZSk7XG4gICAgICAgICAgdGhpcy5fY3JlYXRlVHJhbnNhY3Rpb24gPSBmdW5jdGlvbiAobW9kZSwgc3RvcmVOYW1lcywgZGJzY2hlbWEsIHBhcmVudFRyYW5zYWN0aW9uKSB7XG4gICAgICAgICAgICAgIHJldHVybiBuZXcgX3RoaXMuVHJhbnNhY3Rpb24obW9kZSwgc3RvcmVOYW1lcywgZGJzY2hlbWEsIF90aGlzLl9vcHRpb25zLmNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eSwgcGFyZW50VHJhbnNhY3Rpb24pO1xuICAgICAgICAgIH07XG4gICAgICAgICAgdGhpcy5fZmlyZU9uQmxvY2tlZCA9IGZ1bmN0aW9uIChldikge1xuICAgICAgICAgICAgICBfdGhpcy5vbignYmxvY2tlZCcpLmZpcmUoZXYpO1xuICAgICAgICAgICAgICBjb25uZWN0aW9uc1xuICAgICAgICAgICAgICAgICAgLnRvQXJyYXkoKVxuICAgICAgICAgICAgICAgICAgLmZpbHRlcihmdW5jdGlvbiAoYykgeyByZXR1cm4gYy5uYW1lID09PSBfdGhpcy5uYW1lICYmIGMgIT09IF90aGlzICYmICFjLl9zdGF0ZS52Y0ZpcmVkOyB9KVxuICAgICAgICAgICAgICAgICAgLm1hcChmdW5jdGlvbiAoYykgeyByZXR1cm4gYy5vbigndmVyc2lvbmNoYW5nZScpLmZpcmUoZXYpOyB9KTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIHRoaXMudXNlKGNhY2hlRXhpc3RpbmdWYWx1ZXNNaWRkbGV3YXJlKTtcbiAgICAgICAgICB0aGlzLnVzZShjYWNoZU1pZGRsZXdhcmUpO1xuICAgICAgICAgIHRoaXMudXNlKG9ic2VydmFiaWxpdHlNaWRkbGV3YXJlKTtcbiAgICAgICAgICB0aGlzLnVzZSh2aXJ0dWFsSW5kZXhNaWRkbGV3YXJlKTtcbiAgICAgICAgICB0aGlzLnVzZShob29rc01pZGRsZXdhcmUpO1xuICAgICAgICAgIHZhciB2aXBEQiA9IG5ldyBQcm94eSh0aGlzLCB7XG4gICAgICAgICAgICAgIGdldDogZnVuY3Rpb24gKF8sIHByb3AsIHJlY2VpdmVyKSB7XG4gICAgICAgICAgICAgICAgICBpZiAocHJvcCA9PT0gJ192aXAnKVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgICAgICAgaWYgKHByb3AgPT09ICd0YWJsZScpXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uICh0YWJsZU5hbWUpIHsgcmV0dXJuIHZpcGlmeShfdGhpcy50YWJsZSh0YWJsZU5hbWUpLCB2aXBEQik7IH07XG4gICAgICAgICAgICAgICAgICB2YXIgcnYgPSBSZWZsZWN0LmdldChfLCBwcm9wLCByZWNlaXZlcik7XG4gICAgICAgICAgICAgICAgICBpZiAocnYgaW5zdGFuY2VvZiBUYWJsZSlcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdmlwaWZ5KHJ2LCB2aXBEQik7XG4gICAgICAgICAgICAgICAgICBpZiAocHJvcCA9PT0gJ3RhYmxlcycpXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJ2Lm1hcChmdW5jdGlvbiAodCkgeyByZXR1cm4gdmlwaWZ5KHQsIHZpcERCKTsgfSk7XG4gICAgICAgICAgICAgICAgICBpZiAocHJvcCA9PT0gJ19jcmVhdGVUcmFuc2FjdGlvbicpXG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHR4ID0gcnYuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHZpcGlmeSh0eCwgdmlwREIpO1xuICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy52aXAgPSB2aXBEQjtcbiAgICAgICAgICBhZGRvbnMuZm9yRWFjaChmdW5jdGlvbiAoYWRkb24pIHsgcmV0dXJuIGFkZG9uKF90aGlzKTsgfSk7XG4gICAgICB9XG4gICAgICBEZXhpZS5wcm90b3R5cGUudmVyc2lvbiA9IGZ1bmN0aW9uICh2ZXJzaW9uTnVtYmVyKSB7XG4gICAgICAgICAgaWYgKGlzTmFOKHZlcnNpb25OdW1iZXIpIHx8IHZlcnNpb25OdW1iZXIgPCAwLjEpXG4gICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlR5cGUoXCJHaXZlbiB2ZXJzaW9uIGlzIG5vdCBhIHBvc2l0aXZlIG51bWJlclwiKTtcbiAgICAgICAgICB2ZXJzaW9uTnVtYmVyID0gTWF0aC5yb3VuZCh2ZXJzaW9uTnVtYmVyICogMTApIC8gMTA7XG4gICAgICAgICAgaWYgKHRoaXMuaWRiZGIgfHwgdGhpcy5fc3RhdGUuaXNCZWluZ09wZW5lZClcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuU2NoZW1hKCdDYW5ub3QgYWRkIHZlcnNpb24gd2hlbiBkYXRhYmFzZSBpcyBvcGVuJyk7XG4gICAgICAgICAgdGhpcy52ZXJubyA9IE1hdGgubWF4KHRoaXMudmVybm8sIHZlcnNpb25OdW1iZXIpO1xuICAgICAgICAgIHZhciB2ZXJzaW9ucyA9IHRoaXMuX3ZlcnNpb25zO1xuICAgICAgICAgIHZhciB2ZXJzaW9uSW5zdGFuY2UgPSB2ZXJzaW9ucy5maWx0ZXIoZnVuY3Rpb24gKHYpIHsgcmV0dXJuIHYuX2NmZy52ZXJzaW9uID09PSB2ZXJzaW9uTnVtYmVyOyB9KVswXTtcbiAgICAgICAgICBpZiAodmVyc2lvbkluc3RhbmNlKVxuICAgICAgICAgICAgICByZXR1cm4gdmVyc2lvbkluc3RhbmNlO1xuICAgICAgICAgIHZlcnNpb25JbnN0YW5jZSA9IG5ldyB0aGlzLlZlcnNpb24odmVyc2lvbk51bWJlcik7XG4gICAgICAgICAgdmVyc2lvbnMucHVzaCh2ZXJzaW9uSW5zdGFuY2UpO1xuICAgICAgICAgIHZlcnNpb25zLnNvcnQobG93ZXJWZXJzaW9uRmlyc3QpO1xuICAgICAgICAgIHZlcnNpb25JbnN0YW5jZS5zdG9yZXMoe30pO1xuICAgICAgICAgIHRoaXMuX3N0YXRlLmF1dG9TY2hlbWEgPSBmYWxzZTtcbiAgICAgICAgICByZXR1cm4gdmVyc2lvbkluc3RhbmNlO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS5fd2hlblJlYWR5ID0gZnVuY3Rpb24gKGZuKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICByZXR1cm4gdGhpcy5pZGJkYiAmJlxuICAgICAgICAgICAgICAodGhpcy5fc3RhdGUub3BlbkNvbXBsZXRlIHx8IFBTRC5sZXRUaHJvdWdoIHx8IHRoaXMuX3ZpcClcbiAgICAgICAgICAgICAgPyBmbigpXG4gICAgICAgICAgICAgIDogbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgICAgICBpZiAoX3RoaXMuX3N0YXRlLm9wZW5Db21wbGV0ZSkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZWplY3QobmV3IGV4Y2VwdGlvbnMuRGF0YWJhc2VDbG9zZWQoX3RoaXMuX3N0YXRlLmRiT3BlbkVycm9yKSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBpZiAoIV90aGlzLl9zdGF0ZS5pc0JlaW5nT3BlbmVkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKCFfdGhpcy5fc3RhdGUuYXV0b09wZW4pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcmVqZWN0KG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKCkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIF90aGlzLm9wZW4oKS5jYXRjaChub3ApO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgX3RoaXMuX3N0YXRlLmRiUmVhZHlQcm9taXNlLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgfSkudGhlbihmbik7XG4gICAgICB9O1xuICAgICAgRGV4aWUucHJvdG90eXBlLnVzZSA9IGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgIHZhciBzdGFjayA9IF9hLnN0YWNrLCBjcmVhdGUgPSBfYS5jcmVhdGUsIGxldmVsID0gX2EubGV2ZWwsIG5hbWUgPSBfYS5uYW1lO1xuICAgICAgICAgIGlmIChuYW1lKVxuICAgICAgICAgICAgICB0aGlzLnVudXNlKHsgc3RhY2s6IHN0YWNrLCBuYW1lOiBuYW1lIH0pO1xuICAgICAgICAgIHZhciBtaWRkbGV3YXJlcyA9IHRoaXMuX21pZGRsZXdhcmVzW3N0YWNrXSB8fCAodGhpcy5fbWlkZGxld2FyZXNbc3RhY2tdID0gW10pO1xuICAgICAgICAgIG1pZGRsZXdhcmVzLnB1c2goe1xuICAgICAgICAgICAgICBzdGFjazogc3RhY2ssXG4gICAgICAgICAgICAgIGNyZWF0ZTogY3JlYXRlLFxuICAgICAgICAgICAgICBsZXZlbDogbGV2ZWwgPT0gbnVsbCA/IDEwIDogbGV2ZWwsXG4gICAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgbWlkZGxld2FyZXMuc29ydChmdW5jdGlvbiAoYSwgYikgeyByZXR1cm4gYS5sZXZlbCAtIGIubGV2ZWw7IH0pO1xuICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS51bnVzZSA9IGZ1bmN0aW9uIChfYSkge1xuICAgICAgICAgIHZhciBzdGFjayA9IF9hLnN0YWNrLCBuYW1lID0gX2EubmFtZSwgY3JlYXRlID0gX2EuY3JlYXRlO1xuICAgICAgICAgIGlmIChzdGFjayAmJiB0aGlzLl9taWRkbGV3YXJlc1tzdGFja10pIHtcbiAgICAgICAgICAgICAgdGhpcy5fbWlkZGxld2FyZXNbc3RhY2tdID0gdGhpcy5fbWlkZGxld2FyZXNbc3RhY2tdLmZpbHRlcihmdW5jdGlvbiAobXcpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBjcmVhdGVcbiAgICAgICAgICAgICAgICAgICAgICA/IG13LmNyZWF0ZSAhPT0gY3JlYXRlXG4gICAgICAgICAgICAgICAgICAgICAgOiBuYW1lXG4gICAgICAgICAgICAgICAgICAgICAgICAgID8gbXcubmFtZSAhPT0gbmFtZVxuICAgICAgICAgICAgICAgICAgICAgICAgICA6IGZhbHNlO1xuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICB9O1xuICAgICAgRGV4aWUucHJvdG90eXBlLm9wZW4gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIF90aGlzID0gdGhpcztcbiAgICAgICAgICByZXR1cm4gdXNlUFNEKGdsb2JhbFBTRCxcbiAgICAgICAgICBmdW5jdGlvbiAoKSB7IHJldHVybiBkZXhpZU9wZW4oX3RoaXMpOyB9KTtcbiAgICAgIH07XG4gICAgICBEZXhpZS5wcm90b3R5cGUuX2Nsb3NlID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHRoaXMub24uY2xvc2UuZmlyZShuZXcgQ3VzdG9tRXZlbnQoJ2Nsb3NlJykpO1xuICAgICAgICAgIHZhciBzdGF0ZSA9IHRoaXMuX3N0YXRlO1xuICAgICAgICAgIGNvbm5lY3Rpb25zLnJlbW92ZSh0aGlzKTtcbiAgICAgICAgICBpZiAodGhpcy5pZGJkYikge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgdGhpcy5pZGJkYi5jbG9zZSgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGNhdGNoIChlKSB7IH1cbiAgICAgICAgICAgICAgdGhpcy5pZGJkYiA9IG51bGw7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmICghc3RhdGUuaXNCZWluZ09wZW5lZCkge1xuICAgICAgICAgICAgICBzdGF0ZS5kYlJlYWR5UHJvbWlzZSA9IG5ldyBEZXhpZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUpIHtcbiAgICAgICAgICAgICAgICAgIHN0YXRlLmRiUmVhZHlSZXNvbHZlID0gcmVzb2x2ZTtcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIHN0YXRlLm9wZW5DYW5jZWxsZXIgPSBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChfLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgIHN0YXRlLmNhbmNlbE9wZW4gPSByZWplY3Q7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgIH07XG4gICAgICBEZXhpZS5wcm90b3R5cGUuY2xvc2UgPSBmdW5jdGlvbiAoX2EpIHtcbiAgICAgICAgICB2YXIgX2IgPSBfYSA9PT0gdm9pZCAwID8geyBkaXNhYmxlQXV0b09wZW46IHRydWUgfSA6IF9hLCBkaXNhYmxlQXV0b09wZW4gPSBfYi5kaXNhYmxlQXV0b09wZW47XG4gICAgICAgICAgdmFyIHN0YXRlID0gdGhpcy5fc3RhdGU7XG4gICAgICAgICAgaWYgKGRpc2FibGVBdXRvT3Blbikge1xuICAgICAgICAgICAgICBpZiAoc3RhdGUuaXNCZWluZ09wZW5lZCkge1xuICAgICAgICAgICAgICAgICAgc3RhdGUuY2FuY2VsT3BlbihuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCgpKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLl9jbG9zZSgpO1xuICAgICAgICAgICAgICBzdGF0ZS5hdXRvT3BlbiA9IGZhbHNlO1xuICAgICAgICAgICAgICBzdGF0ZS5kYk9wZW5FcnJvciA9IG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICB0aGlzLl9jbG9zZSgpO1xuICAgICAgICAgICAgICBzdGF0ZS5hdXRvT3BlbiA9IHRoaXMuX29wdGlvbnMuYXV0b09wZW4gfHwgc3RhdGUuaXNCZWluZ09wZW5lZDtcbiAgICAgICAgICAgICAgc3RhdGUub3BlbkNvbXBsZXRlID0gZmFsc2U7XG4gICAgICAgICAgICAgIHN0YXRlLmRiT3BlbkVycm9yID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICB9O1xuICAgICAgRGV4aWUucHJvdG90eXBlLmRlbGV0ZSA9IGZ1bmN0aW9uIChjbG9zZU9wdGlvbnMpIHtcbiAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgIGlmIChjbG9zZU9wdGlvbnMgPT09IHZvaWQgMCkgeyBjbG9zZU9wdGlvbnMgPSB7IGRpc2FibGVBdXRvT3BlbjogdHJ1ZSB9OyB9XG4gICAgICAgICAgdmFyIGhhc0ludmFsaWRBcmd1bWVudHMgPSBhcmd1bWVudHMubGVuZ3RoID4gMCAmJiB0eXBlb2YgYXJndW1lbnRzWzBdICE9PSAnb2JqZWN0JztcbiAgICAgICAgICB2YXIgc3RhdGUgPSB0aGlzLl9zdGF0ZTtcbiAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgICAgIHZhciBkb0RlbGV0ZSA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgIF90aGlzLmNsb3NlKGNsb3NlT3B0aW9ucyk7XG4gICAgICAgICAgICAgICAgICB2YXIgcmVxID0gX3RoaXMuX2RlcHMuaW5kZXhlZERCLmRlbGV0ZURhdGFiYXNlKF90aGlzLm5hbWUpO1xuICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHdyYXAoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgIF9vbkRhdGFiYXNlRGVsZXRlZChfdGhpcy5fZGVwcywgX3RoaXMubmFtZSk7XG4gICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICByZXEub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICAgICAgICAgICAgcmVxLm9uYmxvY2tlZCA9IF90aGlzLl9maXJlT25CbG9ja2VkO1xuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBpZiAoaGFzSW52YWxpZEFyZ3VtZW50cylcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudCgnSW52YWxpZCBjbG9zZU9wdGlvbnMgYXJndW1lbnQgdG8gZGIuZGVsZXRlKCknKTtcbiAgICAgICAgICAgICAgaWYgKHN0YXRlLmlzQmVpbmdPcGVuZWQpIHtcbiAgICAgICAgICAgICAgICAgIHN0YXRlLmRiUmVhZHlQcm9taXNlLnRoZW4oZG9EZWxldGUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgZG9EZWxldGUoKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS5iYWNrZW5kREIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuaWRiZGI7XG4gICAgICB9O1xuICAgICAgRGV4aWUucHJvdG90eXBlLmlzT3BlbiA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5pZGJkYiAhPT0gbnVsbDtcbiAgICAgIH07XG4gICAgICBEZXhpZS5wcm90b3R5cGUuaGFzQmVlbkNsb3NlZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB2YXIgZGJPcGVuRXJyb3IgPSB0aGlzLl9zdGF0ZS5kYk9wZW5FcnJvcjtcbiAgICAgICAgICByZXR1cm4gZGJPcGVuRXJyb3IgJiYgZGJPcGVuRXJyb3IubmFtZSA9PT0gJ0RhdGFiYXNlQ2xvc2VkRXJyb3InO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS5oYXNGYWlsZWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlLmRiT3BlbkVycm9yICE9PSBudWxsO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS5keW5hbWljYWxseU9wZW5lZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5fc3RhdGUuYXV0b1NjaGVtYTtcbiAgICAgIH07XG4gICAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoRGV4aWUucHJvdG90eXBlLCBcInRhYmxlc1wiLCB7XG4gICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIHZhciBfdGhpcyA9IHRoaXM7XG4gICAgICAgICAgICAgIHJldHVybiBrZXlzKHRoaXMuX2FsbFRhYmxlcykubWFwKGZ1bmN0aW9uIChuYW1lKSB7IHJldHVybiBfdGhpcy5fYWxsVGFibGVzW25hbWVdOyB9KTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZVxuICAgICAgfSk7XG4gICAgICBEZXhpZS5wcm90b3R5cGUudHJhbnNhY3Rpb24gPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgdmFyIGFyZ3MgPSBleHRyYWN0VHJhbnNhY3Rpb25BcmdzLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3RyYW5zYWN0aW9uLmFwcGx5KHRoaXMsIGFyZ3MpO1xuICAgICAgfTtcbiAgICAgIERleGllLnByb3RvdHlwZS5fdHJhbnNhY3Rpb24gPSBmdW5jdGlvbiAobW9kZSwgdGFibGVzLCBzY29wZUZ1bmMpIHtcbiAgICAgICAgICB2YXIgX3RoaXMgPSB0aGlzO1xuICAgICAgICAgIHZhciBwYXJlbnRUcmFuc2FjdGlvbiA9IFBTRC50cmFucztcbiAgICAgICAgICBpZiAoIXBhcmVudFRyYW5zYWN0aW9uIHx8XG4gICAgICAgICAgICAgIHBhcmVudFRyYW5zYWN0aW9uLmRiICE9PSB0aGlzIHx8XG4gICAgICAgICAgICAgIG1vZGUuaW5kZXhPZignIScpICE9PSAtMSlcbiAgICAgICAgICAgICAgcGFyZW50VHJhbnNhY3Rpb24gPSBudWxsO1xuICAgICAgICAgIHZhciBvbmx5SWZDb21wYXRpYmxlID0gbW9kZS5pbmRleE9mKCc/JykgIT09IC0xO1xuICAgICAgICAgIG1vZGUgPSBtb2RlLnJlcGxhY2UoJyEnLCAnJykucmVwbGFjZSgnPycsICcnKTtcbiAgICAgICAgICB2YXIgaWRiTW9kZSwgc3RvcmVOYW1lcztcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBzdG9yZU5hbWVzID0gdGFibGVzLm1hcChmdW5jdGlvbiAodGFibGUpIHtcbiAgICAgICAgICAgICAgICAgIHZhciBzdG9yZU5hbWUgPSB0YWJsZSBpbnN0YW5jZW9mIF90aGlzLlRhYmxlID8gdGFibGUubmFtZSA6IHRhYmxlO1xuICAgICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzdG9yZU5hbWUgIT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0ludmFsaWQgdGFibGUgYXJndW1lbnQgdG8gRGV4aWUudHJhbnNhY3Rpb24oKS4gT25seSBUYWJsZSBvciBTdHJpbmcgYXJlIGFsbG93ZWQnKTtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBzdG9yZU5hbWU7XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICBpZiAobW9kZSA9PSAncicgfHwgbW9kZSA9PT0gUkVBRE9OTFkpXG4gICAgICAgICAgICAgICAgICBpZGJNb2RlID0gUkVBRE9OTFk7XG4gICAgICAgICAgICAgIGVsc2UgaWYgKG1vZGUgPT0gJ3J3JyB8fCBtb2RlID09IFJFQURXUklURSlcbiAgICAgICAgICAgICAgICAgIGlkYk1vZGUgPSBSRUFEV1JJVEU7XG4gICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudCgnSW52YWxpZCB0cmFuc2FjdGlvbiBtb2RlOiAnICsgbW9kZSk7XG4gICAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbikge1xuICAgICAgICAgICAgICAgICAgaWYgKHBhcmVudFRyYW5zYWN0aW9uLm1vZGUgPT09IFJFQURPTkxZICYmIGlkYk1vZGUgPT09IFJFQURXUklURSkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmIChvbmx5SWZDb21wYXRpYmxlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHBhcmVudFRyYW5zYWN0aW9uID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5TdWJUcmFuc2FjdGlvbignQ2Fubm90IGVudGVyIGEgc3ViLXRyYW5zYWN0aW9uIHdpdGggUkVBRFdSSVRFIG1vZGUgd2hlbiBwYXJlbnQgdHJhbnNhY3Rpb24gaXMgUkVBRE9OTFknKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgIHN0b3JlTmFtZXMuZm9yRWFjaChmdW5jdGlvbiAoc3RvcmVOYW1lKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyZW50VHJhbnNhY3Rpb24uc3RvcmVOYW1lcy5pbmRleE9mKHN0b3JlTmFtZSkgPT09IC0xKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob25seUlmQ29tcGF0aWJsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcmVudFRyYW5zYWN0aW9uID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5TdWJUcmFuc2FjdGlvbignVGFibGUgJyArIHN0b3JlTmFtZSArICcgbm90IGluY2x1ZGVkIGluIHBhcmVudCB0cmFuc2FjdGlvbi4nKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgaWYgKG9ubHlJZkNvbXBhdGlibGUgJiZcbiAgICAgICAgICAgICAgICAgICAgICBwYXJlbnRUcmFuc2FjdGlvbiAmJlxuICAgICAgICAgICAgICAgICAgICAgICFwYXJlbnRUcmFuc2FjdGlvbi5hY3RpdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgICBwYXJlbnRUcmFuc2FjdGlvbiA9IG51bGw7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHBhcmVudFRyYW5zYWN0aW9uXG4gICAgICAgICAgICAgICAgICA/IHBhcmVudFRyYW5zYWN0aW9uLl9wcm9taXNlKG51bGwsIGZ1bmN0aW9uIChfLCByZWplY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZWplY3QoZSk7XG4gICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgOiByZWplY3Rpb24oZSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciBlbnRlclRyYW5zYWN0aW9uID0gZW50ZXJUcmFuc2FjdGlvblNjb3BlLmJpbmQobnVsbCwgdGhpcywgaWRiTW9kZSwgc3RvcmVOYW1lcywgcGFyZW50VHJhbnNhY3Rpb24sIHNjb3BlRnVuYyk7XG4gICAgICAgICAgcmV0dXJuIHBhcmVudFRyYW5zYWN0aW9uXG4gICAgICAgICAgICAgID8gcGFyZW50VHJhbnNhY3Rpb24uX3Byb21pc2UoaWRiTW9kZSwgZW50ZXJUcmFuc2FjdGlvbiwgJ2xvY2snKVxuICAgICAgICAgICAgICA6IFBTRC50cmFuc1xuICAgICAgICAgICAgICAgICAgP1xuICAgICAgICAgICAgICAgICAgICAgIHVzZVBTRChQU0QudHJhbnNsZXNzLCBmdW5jdGlvbiAoKSB7IHJldHVybiBfdGhpcy5fd2hlblJlYWR5KGVudGVyVHJhbnNhY3Rpb24pOyB9KVxuICAgICAgICAgICAgICAgICAgOiB0aGlzLl93aGVuUmVhZHkoZW50ZXJUcmFuc2FjdGlvbik7XG4gICAgICB9O1xuICAgICAgRGV4aWUucHJvdG90eXBlLnRhYmxlID0gZnVuY3Rpb24gKHRhYmxlTmFtZSkge1xuICAgICAgICAgIGlmICghaGFzT3duKHRoaXMuX2FsbFRhYmxlcywgdGFibGVOYW1lKSkge1xuICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5JbnZhbGlkVGFibGUoXCJUYWJsZSBcIi5jb25jYXQodGFibGVOYW1lLCBcIiBkb2VzIG5vdCBleGlzdFwiKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aGlzLl9hbGxUYWJsZXNbdGFibGVOYW1lXTtcbiAgICAgIH07XG4gICAgICByZXR1cm4gRGV4aWU7XG4gIH0oKSk7XG5cbiAgdmFyIHN5bWJvbE9ic2VydmFibGUgPSB0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiAnb2JzZXJ2YWJsZScgaW4gU3ltYm9sXG4gICAgICA/IFN5bWJvbC5vYnNlcnZhYmxlXG4gICAgICA6ICdAQG9ic2VydmFibGUnO1xuICB2YXIgT2JzZXJ2YWJsZSA9ICAoZnVuY3Rpb24gKCkge1xuICAgICAgZnVuY3Rpb24gT2JzZXJ2YWJsZShzdWJzY3JpYmUpIHtcbiAgICAgICAgICB0aGlzLl9zdWJzY3JpYmUgPSBzdWJzY3JpYmU7XG4gICAgICB9XG4gICAgICBPYnNlcnZhYmxlLnByb3RvdHlwZS5zdWJzY3JpYmUgPSBmdW5jdGlvbiAoeCwgZXJyb3IsIGNvbXBsZXRlKSB7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuX3N1YnNjcmliZSgheCB8fCB0eXBlb2YgeCA9PT0gJ2Z1bmN0aW9uJyA/IHsgbmV4dDogeCwgZXJyb3I6IGVycm9yLCBjb21wbGV0ZTogY29tcGxldGUgfSA6IHgpO1xuICAgICAgfTtcbiAgICAgIE9ic2VydmFibGUucHJvdG90eXBlW3N5bWJvbE9ic2VydmFibGVdID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgfTtcbiAgICAgIHJldHVybiBPYnNlcnZhYmxlO1xuICB9KCkpO1xuXG4gIHZhciBkb21EZXBzO1xuICB0cnkge1xuICAgICAgZG9tRGVwcyA9IHtcbiAgICAgICAgICBpbmRleGVkREI6IF9nbG9iYWwuaW5kZXhlZERCIHx8XG4gICAgICAgICAgICAgIF9nbG9iYWwubW96SW5kZXhlZERCIHx8XG4gICAgICAgICAgICAgIF9nbG9iYWwud2Via2l0SW5kZXhlZERCIHx8XG4gICAgICAgICAgICAgIF9nbG9iYWwubXNJbmRleGVkREIsXG4gICAgICAgICAgSURCS2V5UmFuZ2U6IF9nbG9iYWwuSURCS2V5UmFuZ2UgfHwgX2dsb2JhbC53ZWJraXRJREJLZXlSYW5nZSxcbiAgICAgIH07XG4gIH1cbiAgY2F0Y2ggKGUpIHtcbiAgICAgIGRvbURlcHMgPSB7IGluZGV4ZWREQjogbnVsbCwgSURCS2V5UmFuZ2U6IG51bGwgfTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGxpdmVRdWVyeShxdWVyaWVyKSB7XG4gICAgICB2YXIgaGFzVmFsdWUgPSBmYWxzZTtcbiAgICAgIHZhciBjdXJyZW50VmFsdWU7XG4gICAgICB2YXIgb2JzZXJ2YWJsZSA9IG5ldyBPYnNlcnZhYmxlKGZ1bmN0aW9uIChvYnNlcnZlcikge1xuICAgICAgICAgIHZhciBzY29wZUZ1bmNJc0FzeW5jID0gaXNBc3luY0Z1bmN0aW9uKHF1ZXJpZXIpO1xuICAgICAgICAgIGZ1bmN0aW9uIGV4ZWN1dGUoY3R4KSB7XG4gICAgICAgICAgICAgIHZhciB3YXNSb290RXhlYyA9IGJlZ2luTWljcm9UaWNrU2NvcGUoKTtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIGlmIChzY29wZUZ1bmNJc0FzeW5jKSB7XG4gICAgICAgICAgICAgICAgICAgICAgaW5jcmVtZW50RXhwZWN0ZWRBd2FpdHMoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIHZhciBydiA9IG5ld1Njb3BlKHF1ZXJpZXIsIGN0eCk7XG4gICAgICAgICAgICAgICAgICBpZiAoc2NvcGVGdW5jSXNBc3luYykge1xuICAgICAgICAgICAgICAgICAgICAgIHJ2ID0gcnYuZmluYWxseShkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cyk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgZmluYWxseSB7XG4gICAgICAgICAgICAgICAgICB3YXNSb290RXhlYyAmJiBlbmRNaWNyb1RpY2tTY29wZSgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciBjbG9zZWQgPSBmYWxzZTtcbiAgICAgICAgICB2YXIgYWJvcnRDb250cm9sbGVyO1xuICAgICAgICAgIHZhciBhY2N1bU11dHMgPSB7fTtcbiAgICAgICAgICB2YXIgY3VycmVudE9icyA9IHt9O1xuICAgICAgICAgIHZhciBzdWJzY3JpcHRpb24gPSB7XG4gICAgICAgICAgICAgIGdldCBjbG9zZWQoKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gY2xvc2VkO1xuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICB1bnN1YnNjcmliZTogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgaWYgKGNsb3NlZClcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICBjbG9zZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgaWYgKGFib3J0Q29udHJvbGxlcilcbiAgICAgICAgICAgICAgICAgICAgICBhYm9ydENvbnRyb2xsZXIuYWJvcnQoKTtcbiAgICAgICAgICAgICAgICAgIGlmIChzdGFydGVkTGlzdGVuaW5nKVxuICAgICAgICAgICAgICAgICAgICAgIGdsb2JhbEV2ZW50cy5zdG9yYWdlbXV0YXRlZC51bnN1YnNjcmliZShtdXRhdGlvbkxpc3RlbmVyKTtcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICB9O1xuICAgICAgICAgIG9ic2VydmVyLnN0YXJ0ICYmIG9ic2VydmVyLnN0YXJ0KHN1YnNjcmlwdGlvbik7XG4gICAgICAgICAgdmFyIHN0YXJ0ZWRMaXN0ZW5pbmcgPSBmYWxzZTtcbiAgICAgICAgICB2YXIgZG9RdWVyeSA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGV4ZWNJbkdsb2JhbENvbnRleHQoX2RvUXVlcnkpOyB9O1xuICAgICAgICAgIGZ1bmN0aW9uIHNob3VsZE5vdGlmeSgpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIG9ic1NldHNPdmVybGFwKGN1cnJlbnRPYnMsIGFjY3VtTXV0cyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHZhciBtdXRhdGlvbkxpc3RlbmVyID0gZnVuY3Rpb24gKHBhcnRzKSB7XG4gICAgICAgICAgICAgIGV4dGVuZE9ic2VydmFiaWxpdHlTZXQoYWNjdW1NdXRzLCBwYXJ0cyk7XG4gICAgICAgICAgICAgIGlmIChzaG91bGROb3RpZnkoKSkge1xuICAgICAgICAgICAgICAgICAgZG9RdWVyeSgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfTtcbiAgICAgICAgICB2YXIgX2RvUXVlcnkgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgIGlmIChjbG9zZWQgfHxcbiAgICAgICAgICAgICAgICAgICFkb21EZXBzLmluZGV4ZWREQilcbiAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBhY2N1bU11dHMgPSB7fTtcbiAgICAgICAgICAgICAgdmFyIHN1YnNjciA9IHt9O1xuICAgICAgICAgICAgICBpZiAoYWJvcnRDb250cm9sbGVyKVxuICAgICAgICAgICAgICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KCk7XG4gICAgICAgICAgICAgIGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgICAgICAgICAgICAgdmFyIGN0eCA9IHtcbiAgICAgICAgICAgICAgICAgIHN1YnNjcjogc3Vic2NyLFxuICAgICAgICAgICAgICAgICAgc2lnbmFsOiBhYm9ydENvbnRyb2xsZXIuc2lnbmFsLFxuICAgICAgICAgICAgICAgICAgcmVxdWVyeTogZG9RdWVyeSxcbiAgICAgICAgICAgICAgICAgIHF1ZXJpZXI6IHF1ZXJpZXIsXG4gICAgICAgICAgICAgICAgICB0cmFuczogbnVsbCxcbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgdmFyIHJldCA9IGV4ZWN1dGUoY3R4KTtcbiAgICAgICAgICAgICAgaWYgKCFzdGFydGVkTGlzdGVuaW5nKSB7XG4gICAgICAgICAgICAgICAgICBnbG9iYWxFdmVudHMuc3RvcmFnZW11dGF0ZWQuc3Vic2NyaWJlKG11dGF0aW9uTGlzdGVuZXIpO1xuICAgICAgICAgICAgICAgICAgc3RhcnRlZExpc3RlbmluZyA9IHRydWU7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgUHJvbWlzZS5yZXNvbHZlKHJldCkudGhlbihmdW5jdGlvbiAocmVzdWx0KSB7XG4gICAgICAgICAgICAgICAgICBoYXNWYWx1ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICBjdXJyZW50VmFsdWUgPSByZXN1bHQ7XG4gICAgICAgICAgICAgICAgICBpZiAoY2xvc2VkIHx8IGN0eC5zaWduYWwuYWJvcnRlZCkge1xuICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGlmIChzaG91bGROb3RpZnkoKSkge1xuICAgICAgICAgICAgICAgICAgICAgIGRvUXVlcnkoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRPYnMgPSBzdWJzY3I7XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKHNob3VsZE5vdGlmeSgpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGRvUXVlcnkoKTtcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGFjY3VtTXV0cyA9IHt9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICBleGVjSW5HbG9iYWxDb250ZXh0KGZ1bmN0aW9uICgpIHsgcmV0dXJuICFjbG9zZWQgJiYgb2JzZXJ2ZXIubmV4dCAmJiBvYnNlcnZlci5uZXh0KHJlc3VsdCk7IH0pO1xuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfSwgZnVuY3Rpb24gKGVycikge1xuICAgICAgICAgICAgICAgICAgaWYgKGNsb3NlZCB8fCBjdHguc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBoYXNWYWx1ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgaWYgKCFbJ0RhdGFiYXNlQ2xvc2VkRXJyb3InLCAnQWJvcnRFcnJvciddLmluY2x1ZGVzKGVyciA9PT0gbnVsbCB8fCBlcnIgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGVyci5uYW1lKSkge1xuICAgICAgICAgICAgICAgICAgICAgIGlmICghY2xvc2VkKVxuICAgICAgICAgICAgICAgICAgICAgICAgICBleGVjSW5HbG9iYWxDb250ZXh0KGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjbG9zZWQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb2JzZXJ2ZXIuZXJyb3IgJiYgb2JzZXJ2ZXIuZXJyb3IoZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH07XG4gICAgICAgICAgc2V0VGltZW91dChkb1F1ZXJ5LCAwKTtcbiAgICAgICAgICByZXR1cm4gc3Vic2NyaXB0aW9uO1xuICAgICAgfSk7XG4gICAgICBvYnNlcnZhYmxlLmhhc1ZhbHVlID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gaGFzVmFsdWU7IH07XG4gICAgICBvYnNlcnZhYmxlLmdldFZhbHVlID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gY3VycmVudFZhbHVlOyB9O1xuICAgICAgcmV0dXJuIG9ic2VydmFibGU7XG4gIH1cblxuICB2YXIgRGV4aWUgPSBEZXhpZSQxO1xuICBwcm9wcyhEZXhpZSwgX19hc3NpZ24oX19hc3NpZ24oe30sIGZ1bGxOYW1lRXhjZXB0aW9ucyksIHtcbiAgICAgIGRlbGV0ZTogZnVuY3Rpb24gKGRhdGFiYXNlTmFtZSkge1xuICAgICAgICAgIHZhciBkYiA9IG5ldyBEZXhpZShkYXRhYmFzZU5hbWUsIHsgYWRkb25zOiBbXSB9KTtcbiAgICAgICAgICByZXR1cm4gZGIuZGVsZXRlKCk7XG4gICAgICB9LFxuICAgICAgZXhpc3RzOiBmdW5jdGlvbiAobmFtZSkge1xuICAgICAgICAgIHJldHVybiBuZXcgRGV4aWUobmFtZSwgeyBhZGRvbnM6IFtdIH0pXG4gICAgICAgICAgICAgIC5vcGVuKClcbiAgICAgICAgICAgICAgLnRoZW4oZnVuY3Rpb24gKGRiKSB7XG4gICAgICAgICAgICAgIGRiLmNsb3NlKCk7XG4gICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC5jYXRjaCgnTm9TdWNoRGF0YWJhc2VFcnJvcicsIGZ1bmN0aW9uICgpIHsgcmV0dXJuIGZhbHNlOyB9KTtcbiAgICAgIH0sXG4gICAgICBnZXREYXRhYmFzZU5hbWVzOiBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICByZXR1cm4gZ2V0RGF0YWJhc2VOYW1lcyhEZXhpZS5kZXBlbmRlbmNpZXMpLnRoZW4oY2IpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjYXRjaCAoX2EpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5NaXNzaW5nQVBJKCkpO1xuICAgICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBkZWZpbmVDbGFzczogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGZ1bmN0aW9uIENsYXNzKGNvbnRlbnQpIHtcbiAgICAgICAgICAgICAgZXh0ZW5kKHRoaXMsIGNvbnRlbnQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gQ2xhc3M7XG4gICAgICB9LCBpZ25vcmVUcmFuc2FjdGlvbjogZnVuY3Rpb24gKHNjb3BlRnVuYykge1xuICAgICAgICAgIHJldHVybiBQU0QudHJhbnNcbiAgICAgICAgICAgICAgPyB1c2VQU0QoUFNELnRyYW5zbGVzcyB8fCBnbG9iYWxQU0QsIHNjb3BlRnVuYylcbiAgICAgICAgICAgICAgOiBzY29wZUZ1bmMoKTtcbiAgICAgIH0sIHZpcDogdmlwLCBhc3luYzogZnVuY3Rpb24gKGdlbmVyYXRvckZuKSB7XG4gICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgIHZhciBydiA9IGF3YWl0SXRlcmF0b3IoZ2VuZXJhdG9yRm4uYXBwbHkodGhpcywgYXJndW1lbnRzKSk7XG4gICAgICAgICAgICAgICAgICBpZiAoIXJ2IHx8IHR5cGVvZiBydi50aGVuICE9PSAnZnVuY3Rpb24nKVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZShydik7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9O1xuICAgICAgfSwgc3Bhd246IGZ1bmN0aW9uIChnZW5lcmF0b3JGbiwgYXJncywgdGhpeikge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHZhciBydiA9IGF3YWl0SXRlcmF0b3IoZ2VuZXJhdG9yRm4uYXBwbHkodGhpeiwgYXJncyB8fCBbXSkpO1xuICAgICAgICAgICAgICBpZiAoIXJ2IHx8IHR5cGVvZiBydi50aGVuICE9PSAnZnVuY3Rpb24nKVxuICAgICAgICAgICAgICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKHJ2KTtcbiAgICAgICAgICAgICAgcmV0dXJuIHJ2O1xuICAgICAgICAgIH1cbiAgICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKGUpO1xuICAgICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBjdXJyZW50VHJhbnNhY3Rpb246IHtcbiAgICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIFBTRC50cmFucyB8fCBudWxsOyB9LFxuICAgICAgfSwgd2FpdEZvcjogZnVuY3Rpb24gKHByb21pc2VPckZ1bmN0aW9uLCBvcHRpb25hbFRpbWVvdXQpIHtcbiAgICAgICAgICB2YXIgcHJvbWlzZSA9IERleGllUHJvbWlzZS5yZXNvbHZlKHR5cGVvZiBwcm9taXNlT3JGdW5jdGlvbiA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICAgICAgICA/IERleGllLmlnbm9yZVRyYW5zYWN0aW9uKHByb21pc2VPckZ1bmN0aW9uKVxuICAgICAgICAgICAgICA6IHByb21pc2VPckZ1bmN0aW9uKS50aW1lb3V0KG9wdGlvbmFsVGltZW91dCB8fCA2MDAwMCk7XG4gICAgICAgICAgcmV0dXJuIFBTRC50cmFucyA/IFBTRC50cmFucy53YWl0Rm9yKHByb21pc2UpIDogcHJvbWlzZTtcbiAgICAgIH0sXG4gICAgICBQcm9taXNlOiBEZXhpZVByb21pc2UsXG4gICAgICBkZWJ1Zzoge1xuICAgICAgICAgIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVidWc7IH0sXG4gICAgICAgICAgc2V0OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICAgICAgc2V0RGVidWcodmFsdWUpO1xuICAgICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgZGVyaXZlOiBkZXJpdmUsIGV4dGVuZDogZXh0ZW5kLCBwcm9wczogcHJvcHMsIG92ZXJyaWRlOiBvdmVycmlkZSxcbiAgICAgIEV2ZW50czogRXZlbnRzLCBvbjogZ2xvYmFsRXZlbnRzLCBsaXZlUXVlcnk6IGxpdmVRdWVyeSwgZXh0ZW5kT2JzZXJ2YWJpbGl0eVNldDogZXh0ZW5kT2JzZXJ2YWJpbGl0eVNldCxcbiAgICAgIGdldEJ5S2V5UGF0aDogZ2V0QnlLZXlQYXRoLCBzZXRCeUtleVBhdGg6IHNldEJ5S2V5UGF0aCwgZGVsQnlLZXlQYXRoOiBkZWxCeUtleVBhdGgsIHNoYWxsb3dDbG9uZTogc2hhbGxvd0Nsb25lLCBkZWVwQ2xvbmU6IGRlZXBDbG9uZSwgZ2V0T2JqZWN0RGlmZjogZ2V0T2JqZWN0RGlmZiwgY21wOiBjbXAsIGFzYXA6IGFzYXAkMSxcbiAgICAgIG1pbktleTogbWluS2V5LFxuICAgICAgYWRkb25zOiBbXSxcbiAgICAgIGNvbm5lY3Rpb25zOiB7XG4gICAgICAgICAgZ2V0OiBjb25uZWN0aW9ucy50b0FycmF5LFxuICAgICAgfSxcbiAgICAgIGVycm5hbWVzOiBlcnJuYW1lcyxcbiAgICAgIGRlcGVuZGVuY2llczogZG9tRGVwcywgY2FjaGU6IGNhY2hlLFxuICAgICAgc2VtVmVyOiBERVhJRV9WRVJTSU9OLCB2ZXJzaW9uOiBERVhJRV9WRVJTSU9OLnNwbGl0KCcuJylcbiAgICAgICAgICAubWFwKGZ1bmN0aW9uIChuKSB7IHJldHVybiBwYXJzZUludChuKTsgfSlcbiAgICAgICAgICAucmVkdWNlKGZ1bmN0aW9uIChwLCBjLCBpKSB7IHJldHVybiBwICsgYyAvIE1hdGgucG93KDEwLCBpICogMik7IH0pIH0pKTtcbiAgRGV4aWUubWF4S2V5ID0gZ2V0TWF4S2V5KERleGllLmRlcGVuZGVuY2llcy5JREJLZXlSYW5nZSk7XG5cbiAgaWYgKHR5cGVvZiBkaXNwYXRjaEV2ZW50ICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgdHlwZW9mIGFkZEV2ZW50TGlzdGVuZXIgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICBnbG9iYWxFdmVudHMoREVYSUVfU1RPUkFHRV9NVVRBVEVEX0VWRU5UX05BTUUsIGZ1bmN0aW9uICh1cGRhdGVkUGFydHMpIHtcbiAgICAgICAgICBpZiAoIXByb3BhZ2F0aW5nTG9jYWxseSkge1xuICAgICAgICAgICAgICB2YXIgZXZlbnRfMTtcbiAgICAgICAgICAgICAgZXZlbnRfMSA9IG5ldyBDdXN0b21FdmVudChTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsIHtcbiAgICAgICAgICAgICAgICAgIGRldGFpbDogdXBkYXRlZFBhcnRzLFxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgcHJvcGFnYXRpbmdMb2NhbGx5ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgZGlzcGF0Y2hFdmVudChldmVudF8xKTtcbiAgICAgICAgICAgICAgcHJvcGFnYXRpbmdMb2NhbGx5ID0gZmFsc2U7XG4gICAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBhZGRFdmVudExpc3RlbmVyKFNUT1JBR0VfTVVUQVRFRF9ET01fRVZFTlRfTkFNRSwgZnVuY3Rpb24gKF9hKSB7XG4gICAgICAgICAgdmFyIGRldGFpbCA9IF9hLmRldGFpbDtcbiAgICAgICAgICBpZiAoIXByb3BhZ2F0aW5nTG9jYWxseSkge1xuICAgICAgICAgICAgICBwcm9wYWdhdGVMb2NhbGx5KGRldGFpbCk7XG4gICAgICAgICAgfVxuICAgICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gcHJvcGFnYXRlTG9jYWxseSh1cGRhdGVQYXJ0cykge1xuICAgICAgdmFyIHdhc01lID0gcHJvcGFnYXRpbmdMb2NhbGx5O1xuICAgICAgdHJ5IHtcbiAgICAgICAgICBwcm9wYWdhdGluZ0xvY2FsbHkgPSB0cnVlO1xuICAgICAgICAgIGdsb2JhbEV2ZW50cy5zdG9yYWdlbXV0YXRlZC5maXJlKHVwZGF0ZVBhcnRzKTtcbiAgICAgICAgICBzaWduYWxTdWJzY3JpYmVyc05vdyh1cGRhdGVQYXJ0cywgdHJ1ZSk7XG4gICAgICB9XG4gICAgICBmaW5hbGx5IHtcbiAgICAgICAgICBwcm9wYWdhdGluZ0xvY2FsbHkgPSB3YXNNZTtcbiAgICAgIH1cbiAgfVxuICB2YXIgcHJvcGFnYXRpbmdMb2NhbGx5ID0gZmFsc2U7XG5cbiAgdmFyIGJjO1xuICB2YXIgY3JlYXRlQkMgPSBmdW5jdGlvbiAoKSB7IH07XG4gIGlmICh0eXBlb2YgQnJvYWRjYXN0Q2hhbm5lbCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIGNyZWF0ZUJDID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGJjID0gbmV3IEJyb2FkY2FzdENoYW5uZWwoU1RPUkFHRV9NVVRBVEVEX0RPTV9FVkVOVF9OQU1FKTtcbiAgICAgICAgICBiYy5vbm1lc3NhZ2UgPSBmdW5jdGlvbiAoZXYpIHsgcmV0dXJuIGV2LmRhdGEgJiYgcHJvcGFnYXRlTG9jYWxseShldi5kYXRhKTsgfTtcbiAgICAgIH07XG4gICAgICBjcmVhdGVCQygpO1xuICAgICAgaWYgKHR5cGVvZiBiYy51bnJlZiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGJjLnVucmVmKCk7XG4gICAgICB9XG4gICAgICBnbG9iYWxFdmVudHMoREVYSUVfU1RPUkFHRV9NVVRBVEVEX0VWRU5UX05BTUUsIGZ1bmN0aW9uIChjaGFuZ2VkUGFydHMpIHtcbiAgICAgICAgICBpZiAoIXByb3BhZ2F0aW5nTG9jYWxseSkge1xuICAgICAgICAgICAgICBiYy5wb3N0TWVzc2FnZShjaGFuZ2VkUGFydHMpO1xuICAgICAgICAgIH1cbiAgICAgIH0pO1xuICB9XG5cbiAgaWYgKHR5cGVvZiBhZGRFdmVudExpc3RlbmVyICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgICAgICBpZiAoIURleGllJDEuZGlzYWJsZUJmQ2FjaGUgJiYgZXZlbnQucGVyc2lzdGVkKSB7XG4gICAgICAgICAgICAgIGlmIChkZWJ1ZylcbiAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZGVidWcoJ0RleGllOiBoYW5kbGluZyBwZXJzaXN0ZWQgcGFnZWhpZGUnKTtcbiAgICAgICAgICAgICAgYmMgPT09IG51bGwgfHwgYmMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGJjLmNsb3NlKCk7XG4gICAgICAgICAgICAgIGZvciAodmFyIF9pID0gMCwgX2EgPSBjb25uZWN0aW9ucy50b0FycmF5KCk7IF9pIDwgX2EubGVuZ3RoOyBfaSsrKSB7XG4gICAgICAgICAgICAgICAgICB2YXIgZGIgPSBfYVtfaV07XG4gICAgICAgICAgICAgICAgICBkYi5jbG9zZSh7IGRpc2FibGVBdXRvT3BlbjogZmFsc2UgfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VzaG93JywgZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgICAgICAgaWYgKCFEZXhpZSQxLmRpc2FibGVCZkNhY2hlICYmIGV2ZW50LnBlcnNpc3RlZCkge1xuICAgICAgICAgICAgICBpZiAoZGVidWcpXG4gICAgICAgICAgICAgICAgICBjb25zb2xlLmRlYnVnKCdEZXhpZTogaGFuZGxpbmcgcGVyc2lzdGVkIHBhZ2VzaG93Jyk7XG4gICAgICAgICAgICAgIGNyZWF0ZUJDKCk7XG4gICAgICAgICAgICAgIHByb3BhZ2F0ZUxvY2FsbHkoeyBhbGw6IG5ldyBSYW5nZVNldCgtSW5maW5pdHksIFtbXV0pIH0pO1xuICAgICAgICAgIH1cbiAgICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gYWRkKHZhbHVlKSB7XG4gICAgICByZXR1cm4gbmV3IFByb3BNb2RpZmljYXRpb24oeyBhZGQ6IHZhbHVlIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcmVtb3ZlKHZhbHVlKSB7XG4gICAgICByZXR1cm4gbmV3IFByb3BNb2RpZmljYXRpb24oeyByZW1vdmU6IHZhbHVlIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcmVwbGFjZVByZWZpeChhLCBiKSB7XG4gICAgICByZXR1cm4gbmV3IFByb3BNb2RpZmljYXRpb24oeyByZXBsYWNlUHJlZml4OiBbYSwgYl0gfSk7XG4gIH1cblxuICBEZXhpZVByb21pc2UucmVqZWN0aW9uTWFwcGVyID0gbWFwRXJyb3I7XG4gIHNldERlYnVnKGRlYnVnKTtcblxuICB2YXIgbmFtZWRFeHBvcnRzID0gLyojX19QVVJFX18qL09iamVjdC5mcmVlemUoe1xuICAgIF9fcHJvdG9fXzogbnVsbCxcbiAgICBERUZBVUxUX01BWF9DT05ORUNUSU9OUzogREVGQVVMVF9NQVhfQ09OTkVDVElPTlMsXG4gICAgRGV4aWU6IERleGllJDEsXG4gICAgRW50aXR5OiBFbnRpdHksXG4gICAgUHJvcE1vZGlmaWNhdGlvbjogUHJvcE1vZGlmaWNhdGlvbixcbiAgICBSYW5nZVNldDogUmFuZ2VTZXQsXG4gICAgYWRkOiBhZGQsXG4gICAgY21wOiBjbXAsXG4gICAgZGVmYXVsdDogRGV4aWUkMSxcbiAgICBsaXZlUXVlcnk6IGxpdmVRdWVyeSxcbiAgICBtZXJnZVJhbmdlczogbWVyZ2VSYW5nZXMsXG4gICAgcmFuZ2VzT3ZlcmxhcDogcmFuZ2VzT3ZlcmxhcCxcbiAgICByZW1vdmU6IHJlbW92ZSxcbiAgICByZXBsYWNlUHJlZml4OiByZXBsYWNlUHJlZml4XG4gIH0pO1xuXG4gIF9fYXNzaWduKERleGllJDEsIG5hbWVkRXhwb3J0cywgeyBkZWZhdWx0OiBEZXhpZSQxIH0pO1xuXG4gIHJldHVybiBEZXhpZSQxO1xuXG59KSk7XG4vLyMgc291cmNlTWFwcGluZ1VSTD1kZXhpZS5qcy5tYXBcbiIsIi8vIE1ha2luZyB0aGUgbW9kdWxlIHZlcnNpb24gY29uc3VtYWJsZSB2aWEgcmVxdWlyZSAtIHRvIHByb2hpYml0XG4vLyBtdWx0aXBsZSBvY2N1cnJhbmNpZXMgb2YgdGhlIHNhbWUgbW9kdWxlIGluIHRoZSBzYW1lIGFwcFxuLy8gKGR1YWwgcGFja2FnZSBoYXphcmQsIGh0dHBzOi8vbm9kZWpzLm9yZy9hcGkvcGFja2FnZXMuaHRtbCNkdWFsLXBhY2thZ2UtaGF6YXJkKVxuaW1wb3J0IF9EZXhpZSBmcm9tIFwiLi9kaXN0L2RleGllLmpzXCI7XG5jb25zdCBEZXhpZVN5bWJvbCA9IFN5bWJvbC5mb3IoXCJEZXhpZVwiKTtcbmNvbnN0IERleGllID0gZ2xvYmFsVGhpc1tEZXhpZVN5bWJvbF0gfHwgKGdsb2JhbFRoaXNbRGV4aWVTeW1ib2xdID0gX0RleGllKTtcbmlmIChfRGV4aWUuc2VtVmVyICE9PSBEZXhpZS5zZW1WZXIpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFR3byBkaWZmZXJlbnQgdmVyc2lvbnMgb2YgRGV4aWUgbG9hZGVkIGluIHRoZSBzYW1lIGFwcDogJHtfRGV4aWUuc2VtVmVyfSBhbmQgJHtEZXhpZS5zZW1WZXJ9YCk7XG59XG5jb25zdCB7IGxpdmVRdWVyeSwgbWVyZ2VSYW5nZXMsIHJhbmdlc092ZXJsYXAsIFJhbmdlU2V0LCBjbXAsIEVudGl0eSxcbiAgICBQcm9wTW9kaWZpY2F0aW9uLCByZXBsYWNlUHJlZml4LCBhZGQsIHJlbW92ZSxcbiAgICBEZXhpZVlQcm92aWRlciB9ID0gRGV4aWU7XG5leHBvcnQgeyBsaXZlUXVlcnksIG1lcmdlUmFuZ2VzLCByYW5nZXNPdmVybGFwLCBSYW5nZVNldCwgY21wLCBEZXhpZSwgRW50aXR5LFxuICAgIFByb3BNb2RpZmljYXRpb24sIHJlcGxhY2VQcmVmaXgsIGFkZCwgcmVtb3ZlLFxuICAgIERleGllWVByb3ZpZGVyfTtcbiAgICBcbmV4cG9ydCBkZWZhdWx0IERleGllO1xuIiwiaW1wb3J0IHR5cGUgeyBDYXB0dXJlU2V0dGluZ3MgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0VUVElOR1M6IENhcHR1cmVTZXR0aW5ncyA9IHtcbiAgZW5hYmxlZDogdHJ1ZSxcbiAgZXhjbHVkZWREb21haW5zOiBbXSxcbiAgY29sbGVjdFBhZ2VDb250ZW50OiB0cnVlLFxuICBjb2xsZWN0Q2xpY2tzOiB0cnVlLFxuICBjb2xsZWN0U2Nyb2xsOiB0cnVlLFxuICBjb2xsZWN0U2VhcmNoZXM6IHRydWUsXG4gIGNvbGxlY3RNZWRpYTogdHJ1ZSxcbiAgbWF4UGFnZUNoYXJhY3RlcnM6IDUwXzAwMFxufTtcblxuZXhwb3J0IGNvbnN0IERCX05BTUUgPSAnQnJvd3Nlck1lbW9yeURCJztcbmV4cG9ydCBjb25zdCBTRVNTSU9OX1NUT1JBR0VfS0VZID0gJ2Jyb3dzZXJNZW1vcnkuc2Vzc2lvbklkJztcbmV4cG9ydCBjb25zdCBBQ1RJVkVfVEFCX1NUT1JBR0VfS0VZID0gJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJztcbmV4cG9ydCBjb25zdCBTRVRUSU5HU19TVE9SQUdFX0tFWSA9ICdicm93c2VyTWVtb3J5LnNldHRpbmdzJztcbmV4cG9ydCBjb25zdCBUSEVNRV9TVE9SQUdFX0tFWSA9ICdicm93c2VyTWVtb3J5LnRoZW1lJztcblxuZXhwb3J0IGZ1bmN0aW9uIGdldERvbWFpbih1cmw/OiBzdHJpbmcpOiBzdHJpbmcgfCB1bmRlZmluZWQge1xuICBpZiAoIXVybCkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBjb25zdCBwYXJzZWQgPSBuZXcgVVJMKHVybCk7XG4gICAgcmV0dXJuIHBhcnNlZC5ob3N0bmFtZS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL153d3dcXC4vLCAnJyk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzU3VwcG9ydGVkUGFnZSh1cmw/OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgaWYgKCF1cmwpIHJldHVybiBmYWxzZTtcbiAgdHJ5IHtcbiAgICBjb25zdCBwYXJzZWQgPSBuZXcgVVJMKHVybCk7XG4gICAgcmV0dXJuIHBhcnNlZC5wcm90b2NvbCA9PT0gJ2h0dHA6JyB8fCBwYXJzZWQucHJvdG9jb2wgPT09ICdodHRwczonO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzRXhjbHVkZWQodXJsOiBzdHJpbmcsIGV4Y2x1ZGVkRG9tYWluczogc3RyaW5nW10pOiBib29sZWFuIHtcbiAgY29uc3QgZG9tYWluID0gZ2V0RG9tYWluKHVybCk7XG4gIGlmICghZG9tYWluKSByZXR1cm4gdHJ1ZTtcbiAgcmV0dXJuIGV4Y2x1ZGVkRG9tYWlucy5zb21lKChleGNsdWRlZCkgPT4ge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSBleGNsdWRlZC50cmltKCkudG9Mb3dlckNhc2UoKS5yZXBsYWNlKC9eaHR0cHM/OlxcL1xcLy8sICcnKS5yZXBsYWNlKC9ed3d3XFwuLywgJycpLnJlcGxhY2UoL1xcLyQvLCAnJyk7XG4gICAgcmV0dXJuIG5vcm1hbGl6ZWQubGVuZ3RoID4gMCAmJiAoZG9tYWluID09PSBub3JtYWxpemVkIHx8IGRvbWFpbi5lbmRzV2l0aChgLiR7bm9ybWFsaXplZH1gKSk7XG4gIH0pO1xufVxuIiwiaW1wb3J0IERleGllLCB7IHR5cGUgVGFibGUgfSBmcm9tICdkZXhpZSc7XG5pbXBvcnQgdHlwZSB7IEFjdGl2aXR5RXZlbnQsIEJvb2ttYXJrUmVjb3JkLCBCcmlkZ2VDaGFuZ2UsIERvd25sb2FkUmVjb3JkLCBIaWdobGlnaHRSZWNvcmQsIFBhZ2VSZWNvcmQsIFZpc2l0UmVjb3JkIH0gZnJvbSAnLi4vc2hhcmVkL3R5cGVzJztcbmltcG9ydCB7IERCX05BTUUgfSBmcm9tICcuLi9zaGFyZWQvZGVmYXVsdHMnO1xuXG5leHBvcnQgY2xhc3MgQnJvd3Nlck1lbW9yeURhdGFiYXNlIGV4dGVuZHMgRGV4aWUge1xuICBldmVudHMhOiBUYWJsZTxBY3Rpdml0eUV2ZW50LCBzdHJpbmc+O1xuICBwYWdlcyE6IFRhYmxlPFBhZ2VSZWNvcmQsIHN0cmluZz47XG4gIGRvd25sb2FkcyE6IFRhYmxlPERvd25sb2FkUmVjb3JkLCBzdHJpbmc+O1xuICBib29rbWFya3MhOiBUYWJsZTxCb29rbWFya1JlY29yZCwgc3RyaW5nPjtcbiAgdmlzaXRzITogVGFibGU8VmlzaXRSZWNvcmQsIHN0cmluZz47XG4gIGhpZ2hsaWdodHMhOiBUYWJsZTxIaWdobGlnaHRSZWNvcmQsIHN0cmluZz47XG4gIGJyaWRnZU91dGJveCE6IFRhYmxlPEJyaWRnZUNoYW5nZSwgbnVtYmVyPjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcihEQl9OQU1FKTtcbiAgICB0aGlzLnZlcnNpb24oMSkuc3RvcmVzKHtcbiAgICAgIGV2ZW50czogJyZpZCx0eXBlLG9jY3VycmVkQXQsZG9tYWluLHVybCx0YWJJZCx3aW5kb3dJZCxzZXNzaW9uSWQsW3R5cGUrb2NjdXJyZWRBdF0sW2RvbWFpbitvY2N1cnJlZEF0XScsXG4gICAgICBwYWdlczogJyZpZCx1cmwsZG9tYWluLHRpdGxlLGZpcnN0U2VlbkF0LGxhc3RTZWVuQXQsdmlzaXRDb3VudCcsXG4gICAgICBkb3dubG9hZHM6ICcmaWQsZG93bmxvYWRJZCxzdGFydGVkQXQsZmlsZW5hbWUsc3RhdGUnLFxuICAgICAgYm9va21hcmtzOiAnJmlkLGJvb2ttYXJrSWQsdGl0bGUsdXJsLGRhdGVBZGRlZCxyZW1vdmVkQXQnXG4gICAgfSk7XG4gICAgdGhpcy52ZXJzaW9uKDIpLnN0b3Jlcyh7XG4gICAgICBldmVudHM6ICcmaWQsdHlwZSxvY2N1cnJlZEF0LGRvbWFpbix1cmwsdGFiSWQsd2luZG93SWQsc2Vzc2lvbklkLFt0eXBlK29jY3VycmVkQXRdLFtkb21haW4rb2NjdXJyZWRBdF0nLFxuICAgICAgcGFnZXM6ICcmaWQsdXJsLGRvbWFpbix0aXRsZSxmaXJzdFNlZW5BdCxsYXN0U2VlbkF0LHZpc2l0Q291bnQnLFxuICAgICAgZG93bmxvYWRzOiAnJmlkLGRvd25sb2FkSWQsc3RhcnRlZEF0LGZpbGVuYW1lLHN0YXRlJyxcbiAgICAgIGJvb2ttYXJrczogJyZpZCxib29rbWFya0lkLHRpdGxlLHVybCxkYXRlQWRkZWQscmVtb3ZlZEF0JyxcbiAgICAgIHZpc2l0czogJyZpZCxzZXNzaW9uSWQsdGFiSWQsd2luZG93SWQsdXJsLGNhbm9uaWNhbFVybCxkb21haW4sdGl0bGUsc3RhcnRlZEF0LGVuZGVkQXQsW2RvbWFpbitzdGFydGVkQXRdLFtzZXNzaW9uSWQrc3RhcnRlZEF0XScsXG4gICAgICBoaWdobGlnaHRzOiAnJmlkLHVybCxjYW5vbmljYWxVcmwsZG9tYWluLHRpdGxlLGNyZWF0ZWRBdCwqdGFncydcbiAgICB9KTtcbiAgICB0aGlzLnZlcnNpb24oMykuc3RvcmVzKHtcbiAgICAgIGV2ZW50czogJyZpZCx0eXBlLG9jY3VycmVkQXQsZG9tYWluLHVybCx0YWJJZCx3aW5kb3dJZCxzZXNzaW9uSWQsW3R5cGUrb2NjdXJyZWRBdF0sW2RvbWFpbitvY2N1cnJlZEF0XScsXG4gICAgICBwYWdlczogJyZpZCx1cmwsZG9tYWluLHRpdGxlLGZpcnN0U2VlbkF0LGxhc3RTZWVuQXQsdmlzaXRDb3VudCcsXG4gICAgICBkb3dubG9hZHM6ICcmaWQsZG93bmxvYWRJZCxzdGFydGVkQXQsZmlsZW5hbWUsc3RhdGUnLFxuICAgICAgYm9va21hcmtzOiAnJmlkLGJvb2ttYXJrSWQsdGl0bGUsdXJsLGRhdGVBZGRlZCxyZW1vdmVkQXQnLFxuICAgICAgdmlzaXRzOiAnJmlkLHNlc3Npb25JZCx0YWJJZCx3aW5kb3dJZCx1cmwsY2Fub25pY2FsVXJsLGRvbWFpbix0aXRsZSxzdGFydGVkQXQsZW5kZWRBdCxbZG9tYWluK3N0YXJ0ZWRBdF0sW3Nlc3Npb25JZCtzdGFydGVkQXRdJyxcbiAgICAgIGhpZ2hsaWdodHM6ICcmaWQsdXJsLGNhbm9uaWNhbFVybCxkb21haW4sdGl0bGUsY3JlYXRlZEF0LCp0YWdzJyxcbiAgICAgIGJyaWRnZU91dGJveDogJysraWQsc3RvcmUsb3BlcmF0aW9uLHJlY29yZElkLHF1ZXVlZEF0J1xuICAgIH0pO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBkYiA9IG5ldyBCcm93c2VyTWVtb3J5RGF0YWJhc2UoKTtcbiIsImltcG9ydCB7IGJyb3dzZXIgfSBmcm9tICd3eHQvYnJvd3Nlcic7XG5pbXBvcnQgeyBkYiB9IGZyb20gJy4uL2RiL2RhdGFiYXNlJztcbmltcG9ydCB0eXBlIHsgQnJpZGdlQ2hhbmdlLCBCcmlkZ2VTdG9yZSB9IGZyb20gJy4uL3NoYXJlZC90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBOQVRJVkVfSE9TVF9JRCA9ICdjb20uYnJvd3Nlcm1lbW9yeS5oZXJtZXMnO1xuY29uc3QgTUlSUk9SRURfU1RPUkVTOiBCcmlkZ2VTdG9yZVtdID0gWydldmVudHMnLCAncGFnZXMnLCAndmlzaXRzJywgJ2Rvd25sb2FkcycsICdib29rbWFya3MnXTtcbmxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0VGltZW91dD4gfCB1bmRlZmluZWQ7XG5sZXQgZmx1c2hpbmcgPSBmYWxzZTtcbmxldCBmbHVzaEFnYWluID0gZmFsc2U7XG5sZXQgaW5pdGlhbGl6aW5nID0gZmFsc2U7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwdXRBbmRRdWV1ZTxUIGV4dGVuZHMgeyBpZDogc3RyaW5nIH0+KHN0b3JlOiBCcmlkZ2VTdG9yZSwgcmVjb3JkOiBUKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHRhYmxlID0gZGIudGFibGUoc3RvcmUpO1xuICBhd2FpdCBkYi50cmFuc2FjdGlvbigncncnLCB0YWJsZSwgZGIuYnJpZGdlT3V0Ym94LCBhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgdGFibGUucHV0KHJlY29yZCk7XG4gICAgYXdhaXQgZGIuYnJpZGdlT3V0Ym94LmFkZCh7IHN0b3JlLCBvcGVyYXRpb246ICd1cHNlcnQnLCByZWNvcmRJZDogcmVjb3JkLmlkLCBwYXlsb2FkOiByZWNvcmQsIHF1ZXVlZEF0OiBEYXRlLm5vdygpIH0pO1xuICB9KTtcbiAgc2NoZWR1bGVCcmlkZ2VGbHVzaCgpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlQW5kUXVldWUoc3RvcmU6IEJyaWRnZVN0b3JlLCBpZDogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHRhYmxlID0gZGIudGFibGUoc3RvcmUpO1xuICBhd2FpdCBkYi50cmFuc2FjdGlvbigncncnLCB0YWJsZSwgZGIuYnJpZGdlT3V0Ym94LCBhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgdGFibGUuZGVsZXRlKGlkKTtcbiAgICBhd2FpdCBkYi5icmlkZ2VPdXRib3guYWRkKHsgc3RvcmUsIG9wZXJhdGlvbjogJ2RlbGV0ZScsIHJlY29yZElkOiBpZCwgcXVldWVkQXQ6IERhdGUubm93KCkgfSk7XG4gIH0pO1xuICBzY2hlZHVsZUJyaWRnZUZsdXNoKCk7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVNYW55QW5kUXVldWUoc3RvcmU6IEJyaWRnZVN0b3JlLCBpZHM6IHN0cmluZ1tdKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmICghaWRzLmxlbmd0aCkgcmV0dXJuO1xuICBjb25zdCB0YWJsZSA9IGRiLnRhYmxlKHN0b3JlKTtcbiAgYXdhaXQgZGIudHJhbnNhY3Rpb24oJ3J3JywgdGFibGUsIGRiLmJyaWRnZU91dGJveCwgYXN5bmMgKCkgPT4ge1xuICAgIGF3YWl0IHRhYmxlLmJ1bGtEZWxldGUoaWRzKTtcbiAgICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICAgIGF3YWl0IGRiLmJyaWRnZU91dGJveC5idWxrQWRkKGlkcy5tYXAoKHJlY29yZElkKSA9PiAoeyBzdG9yZSwgb3BlcmF0aW9uOiAnZGVsZXRlJyBhcyBjb25zdCwgcmVjb3JkSWQsIHF1ZXVlZEF0OiBub3cgfSkpKTtcbiAgfSk7XG4gIHNjaGVkdWxlQnJpZGdlRmx1c2goKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGVucXVldWVGdWxsU25hcHNob3QoKTogUHJvbWlzZTx7IHF1ZXVlZDogbnVtYmVyOyBzeW5jZWQ6IGJvb2xlYW4gfT4ge1xuICBsZXQgcXVldWVkID0gMDtcbiAgZm9yIChjb25zdCBzdG9yZSBvZiBNSVJST1JFRF9TVE9SRVMpIHtcbiAgICBjb25zdCB0YWJsZSA9IGRiLnRhYmxlKHN0b3JlKTtcbiAgICBsZXQgb2Zmc2V0ID0gMDtcbiAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgY29uc3QgcmVjb3JkcyA9IGF3YWl0IHRhYmxlLm9yZGVyQnkoJ2lkJykub2Zmc2V0KG9mZnNldCkubGltaXQoNTApLnRvQXJyYXkoKSBhcyBBcnJheTx7IGlkOiBzdHJpbmcgfSAmIG9iamVjdD47XG4gICAgICBpZiAoIXJlY29yZHMubGVuZ3RoKSBicmVhaztcbiAgICAgIGNvbnN0IGNoYW5nZXM6IEJyaWRnZUNoYW5nZVtdID0gcmVjb3Jkcy5tYXAoKHBheWxvYWQpID0+ICh7IHN0b3JlLCBvcGVyYXRpb246ICd1cHNlcnQnLCByZWNvcmRJZDogcGF5bG9hZC5pZCwgcGF5bG9hZCwgcXVldWVkQXQ6IERhdGUubm93KCkgfSkpO1xuICAgICAgYXdhaXQgZGIuYnJpZGdlT3V0Ym94LmJ1bGtBZGQoY2hhbmdlcyk7XG4gICAgICBxdWV1ZWQgKz0gY2hhbmdlcy5sZW5ndGg7XG4gICAgICBvZmZzZXQgKz0gcmVjb3Jkcy5sZW5ndGg7XG4gICAgfVxuICB9XG4gIGNvbnN0IHN5bmNlZCA9IGF3YWl0IGZsdXNoQnJpZGdlT3V0Ym94KCk7XG4gIHJldHVybiB7IHF1ZXVlZCwgc3luY2VkIH07XG59XG5cbi8qKiBCb290c3RyYXAgdGhlIG1pcnJvciBvbmNlLCB0aGVuIGtlZXAgaXQgY3VycmVudCBmcm9tIHRoZSBkdXJhYmxlIG91dGJveC4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBpbml0aWFsaXplQnJpZGdlKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoaW5pdGlhbGl6aW5nKSByZXR1cm47XG4gIGluaXRpYWxpemluZyA9IHRydWU7XG4gIHRyeSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHN0YXR1cyA9IGF3YWl0IGJyb3dzZXIucnVudGltZS5zZW5kTmF0aXZlTWVzc2FnZShOQVRJVkVfSE9TVF9JRCwgeyBvcGVyYXRpb246ICdnZXRfc3RhdHVzJyB9KSBhcyB7XG4gICAgICAgIG9rPzogYm9vbGVhbjtcbiAgICAgICAgcmVjb3JkX2NvdW50PzogbnVtYmVyO1xuICAgICAgfTtcbiAgICAgIGlmIChzdGF0dXM/Lm9rKSB7XG4gICAgICAgIGNvbnN0IFtldmVudHMsIHBhZ2VzLCB2aXNpdHMsIGRvd25sb2FkcywgYm9va21hcmtzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgICAgICBkYi5ldmVudHMuY291bnQoKSwgZGIucGFnZXMuY291bnQoKSwgZGIudmlzaXRzLmNvdW50KCksIGRiLmRvd25sb2Fkcy5jb3VudCgpLCBkYi5ib29rbWFya3MuY291bnQoKVxuICAgICAgICBdKTtcbiAgICAgICAgY29uc3QgbG9jYWxDb3VudCA9IGV2ZW50cyArIHBhZ2VzICsgdmlzaXRzICsgZG93bmxvYWRzICsgYm9va21hcmtzO1xuICAgICAgICBpZiAoc3RhdHVzLnJlY29yZF9jb3VudCA9PT0gMCAmJiBsb2NhbENvdW50ID4gMCkge1xuICAgICAgICAgIGF3YWl0IGVucXVldWVGdWxsU25hcHNob3QoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5hdGl2ZSBob3N0IHNldHVwIGlzIG9wdGlvbmFsIHVudGlsIHRoZSB1c2VyIGluc3RhbGxzIGFuZCByZWdpc3RlcnMgaXQuXG4gICAgfVxuXG4gICAgYXdhaXQgZmx1c2hCcmlkZ2VPdXRib3goKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBpbml0aWFsaXppbmcgPSBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmx1c2hCcmlkZ2VPdXRib3goKTogUHJvbWlzZTxib29sZWFuPiB7XG4gIGlmIChmbHVzaGluZykge1xuICAgIGZsdXNoQWdhaW4gPSB0cnVlO1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBmbHVzaGluZyA9IHRydWU7XG4gIGxldCBzdWNjZXNzID0gdHJ1ZTtcbiAgdHJ5IHtcbiAgICBkbyB7XG4gICAgICBmbHVzaEFnYWluID0gZmFsc2U7XG4gICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICBjb25zdCBiYXRjaCA9IGF3YWl0IGRiLmJyaWRnZU91dGJveC5vcmRlckJ5KCdpZCcpLmxpbWl0KDgpLnRvQXJyYXkoKTtcbiAgICAgICAgaWYgKCFiYXRjaC5sZW5ndGgpIGJyZWFrO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYnJvd3Nlci5ydW50aW1lLnNlbmROYXRpdmVNZXNzYWdlKE5BVElWRV9IT1NUX0lELCB7XG4gICAgICAgICAgICBvcGVyYXRpb246ICdhcHBseV9jaGFuZ2VzJyxcbiAgICAgICAgICAgIGNoYW5nZXM6IGJhdGNoLm1hcCgoeyBpZDogX2lkLCAuLi5jaGFuZ2UgfSkgPT4gY2hhbmdlKVxuICAgICAgICAgIH0pIGFzIHsgb2s/OiBib29sZWFuOyBhY2tub3dsZWRnZWQ/OiBudW1iZXIgfTtcbiAgICAgICAgICBpZiAoIXJlc3BvbnNlPy5vayB8fCByZXNwb25zZS5hY2tub3dsZWRnZWQgIT09IGJhdGNoLmxlbmd0aCkge1xuICAgICAgICAgICAgc3VjY2VzcyA9IGZhbHNlO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICAgIGF3YWl0IGRiLmJyaWRnZU91dGJveC5idWxrRGVsZXRlKGJhdGNoLm1hcCgoY2hhbmdlKSA9PiBjaGFuZ2UuaWQhKSk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIHN1Y2Nlc3MgPSBmYWxzZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gd2hpbGUgKGZsdXNoQWdhaW4gJiYgc3VjY2Vzcyk7XG4gIH0gZmluYWxseSB7XG4gICAgZmx1c2hpbmcgPSBmYWxzZTtcbiAgfVxuICByZXR1cm4gc3VjY2Vzcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNjaGVkdWxlQnJpZGdlRmx1c2goKTogdm9pZCB7XG4gIGlmICh0aW1lcikgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICB0aW1lciA9IHVuZGVmaW5lZDtcbiAgICB2b2lkIGZsdXNoQnJpZGdlT3V0Ym94KCk7XG4gIH0sIDMwMCk7XG59XG4iLCJpbXBvcnQgeyBicm93c2VyIH0gZnJvbSAnd3h0L2Jyb3dzZXInO1xuaW1wb3J0IHsgZGIgfSBmcm9tICcuLi9kYi9kYXRhYmFzZSc7XG5pbXBvcnQgeyBwdXRBbmRRdWV1ZSB9IGZyb20gJy4vYnJpZGdlJztcbmltcG9ydCB7IERFRkFVTFRfU0VUVElOR1MsIFNFVFRJTkdTX1NUT1JBR0VfS0VZLCBTRVNTSU9OX1NUT1JBR0VfS0VZLCBnZXREb21haW4sIGlzRXhjbHVkZWQsIGlzU3VwcG9ydGVkUGFnZSB9IGZyb20gJy4uL3NoYXJlZC9kZWZhdWx0cyc7XG5pbXBvcnQgdHlwZSB7IEFjdGl2aXR5RXZlbnQsIEFjdGl2ZVRhYlN0YXRlLCBDYXB0dXJlU2V0dGluZ3MsIENvbnRlbnRNZXNzYWdlLCBFdmVudFR5cGUsIFBhZ2VSZWNvcmQgfSBmcm9tICcuLi9zaGFyZWQvdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBnZXRTZXR0aW5ncygpOiBQcm9taXNlPENhcHR1cmVTZXR0aW5ncz4ge1xuICBjb25zdCBzYXZlZCA9IGF3YWl0IGJyb3dzZXIuc3RvcmFnZS5sb2NhbC5nZXQoU0VUVElOR1NfU1RPUkFHRV9LRVkpO1xuICByZXR1cm4geyAuLi5ERUZBVUxUX1NFVFRJTkdTLCAuLi4oc2F2ZWRbU0VUVElOR1NfU1RPUkFHRV9LRVldIGFzIFBhcnRpYWw8Q2FwdHVyZVNldHRpbmdzPiB8IHVuZGVmaW5lZCkgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0U2Vzc2lvbklkKCk6IFByb21pc2U8c3RyaW5nPiB7XG4gIGNvbnN0IHNhdmVkID0gYXdhaXQgYnJvd3Nlci5zdG9yYWdlLmxvY2FsLmdldChTRVNTSU9OX1NUT1JBR0VfS0VZKTtcbiAgbGV0IHNlc3Npb25JZCA9IHNhdmVkW1NFU1NJT05fU1RPUkFHRV9LRVldIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgaWYgKCFzZXNzaW9uSWQpIHtcbiAgICBzZXNzaW9uSWQgPSBjcnlwdG8ucmFuZG9tVVVJRCgpO1xuICAgIGF3YWl0IGJyb3dzZXIuc3RvcmFnZS5sb2NhbC5zZXQoeyBbU0VTU0lPTl9TVE9SQUdFX0tFWV06IHNlc3Npb25JZCB9KTtcbiAgfVxuICByZXR1cm4gc2Vzc2lvbklkO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2hvdWxkQ2FwdHVyZSh1cmw/OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgaWYgKCF1cmwgfHwgIWlzU3VwcG9ydGVkUGFnZSh1cmwpKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IHNldHRpbmdzID0gYXdhaXQgZ2V0U2V0dGluZ3MoKTtcbiAgcmV0dXJuIHNldHRpbmdzLmVuYWJsZWQgJiYgIWlzRXhjbHVkZWQodXJsLCBzZXR0aW5ncy5leGNsdWRlZERvbWFpbnMpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVjb3JkRXZlbnQoXG4gIHR5cGU6IEV2ZW50VHlwZSxcbiAgZGV0YWlsczogeyBpZD86IHN0cmluZzsgdXJsPzogc3RyaW5nOyB0aXRsZT86IHN0cmluZzsgdGFiSWQ/OiBudW1iZXI7IHdpbmRvd0lkPzogbnVtYmVyOyBvY2N1cnJlZEF0PzogbnVtYmVyOyBkZXRhaWxzPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfSA9IHt9XG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc2V0dGluZ3MgPSBhd2FpdCBnZXRTZXR0aW5ncygpO1xuICBpZiAoIXNldHRpbmdzLmVuYWJsZWQpIHJldHVybjtcbiAgaWYgKGRldGFpbHMudXJsICYmICghaXNTdXBwb3J0ZWRQYWdlKGRldGFpbHMudXJsKSB8fCBpc0V4Y2x1ZGVkKGRldGFpbHMudXJsLCBzZXR0aW5ncy5leGNsdWRlZERvbWFpbnMpKSkgcmV0dXJuO1xuICBjb25zdCBldmVudDogQWN0aXZpdHlFdmVudCA9IHtcbiAgICBpZDogZGV0YWlscy5pZCA/PyBjcnlwdG8ucmFuZG9tVVVJRCgpLFxuICAgIHR5cGUsXG4gICAgb2NjdXJyZWRBdDogZGV0YWlscy5vY2N1cnJlZEF0ID8/IERhdGUubm93KCksXG4gICAgdXJsOiBkZXRhaWxzLnVybCxcbiAgICBkb21haW46IGdldERvbWFpbihkZXRhaWxzLnVybCksXG4gICAgdGl0bGU6IGRldGFpbHMudGl0bGUsXG4gICAgdGFiSWQ6IGRldGFpbHMudGFiSWQsXG4gICAgd2luZG93SWQ6IGRldGFpbHMud2luZG93SWQsXG4gICAgc2Vzc2lvbklkOiBhd2FpdCBnZXRTZXNzaW9uSWQoKSxcbiAgICBkZXRhaWxzOiBkZXRhaWxzLmRldGFpbHNcbiAgfTtcbiAgYXdhaXQgcHV0QW5kUXVldWUoJ2V2ZW50cycsIGV2ZW50KTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gc2F2ZVBhZ2VTbmFwc2hvdChwYXlsb2FkOiBFeHRyYWN0PENvbnRlbnRNZXNzYWdlLCB7IHR5cGU6ICdQQUdFX1NOQVBTSE9UJyB9PlsncGF5bG9hZCddLCB0YWJJZD86IG51bWJlcik6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzZXR0aW5ncyA9IGF3YWl0IGdldFNldHRpbmdzKCk7XG4gIGlmICghc2V0dGluZ3MuZW5hYmxlZCB8fCAhc2V0dGluZ3MuY29sbGVjdFBhZ2VDb250ZW50IHx8IGlzRXhjbHVkZWQocGF5bG9hZC51cmwsIHNldHRpbmdzLmV4Y2x1ZGVkRG9tYWlucykpIHJldHVybjtcbiAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcbiAgY29uc3QgZXhpc3RpbmcgPSBhd2FpdCBkYi5wYWdlcy53aGVyZSgndXJsJykuZXF1YWxzKHBheWxvYWQudXJsKS5maXJzdCgpO1xuICBjb25zdCByZWNvcmQ6IFBhZ2VSZWNvcmQgPSB7XG4gICAgLi4ucGF5bG9hZCxcbiAgICB0ZXh0Q29udGVudDogcGF5bG9hZC50ZXh0Q29udGVudD8uc2xpY2UoMCwgc2V0dGluZ3MubWF4UGFnZUNoYXJhY3RlcnMpLFxuICAgIGlkOiBleGlzdGluZz8uaWQgPz8gY3J5cHRvLnJhbmRvbVVVSUQoKSxcbiAgICBmaXJzdFNlZW5BdDogZXhpc3Rpbmc/LmZpcnN0U2VlbkF0ID8/IG5vdyxcbiAgICBsYXN0U2VlbkF0OiBub3csXG4gICAgdmlzaXRDb3VudDogKGV4aXN0aW5nPy52aXNpdENvdW50ID8/IDApICsgMVxuICB9O1xuICBhd2FpdCBwdXRBbmRRdWV1ZSgncGFnZXMnLCByZWNvcmQpO1xuICBjb25zdCBhY3RpdmUgPSAoYXdhaXQgYnJvd3Nlci5zdG9yYWdlLmxvY2FsLmdldCgnYnJvd3Nlck1lbW9yeS5hY3RpdmVUYWInKSlbJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJ10gYXMgQWN0aXZlVGFiU3RhdGUgfCB1bmRlZmluZWQ7XG4gIGlmIChhY3RpdmU/LnZpc2l0SWQgJiYgYWN0aXZlLnVybCA9PT0gcGF5bG9hZC51cmwpIHtcbiAgICBjb25zdCB2aXNpdCA9IGF3YWl0IGRiLnZpc2l0cy5nZXQoYWN0aXZlLnZpc2l0SWQpO1xuICAgIGlmICh2aXNpdCkgYXdhaXQgcHV0QW5kUXVldWUoJ3Zpc2l0cycsIHsgLi4udmlzaXQsIHRpdGxlOiBwYXlsb2FkLnRpdGxlLCBjYW5vbmljYWxVcmw6IHBheWxvYWQuY2Fub25pY2FsVXJsIH0pO1xuICB9XG4gIGF3YWl0IHJlY29yZEV2ZW50KCdwYWdlLXNuYXBzaG90JywgeyB1cmw6IHBheWxvYWQudXJsLCB0aXRsZTogcGF5bG9hZC50aXRsZSwgdGFiSWQsIGRldGFpbHM6IHsgY2hhcmFjdGVyczogcGF5bG9hZC50ZXh0Q29udGVudD8ubGVuZ3RoID8/IDAsIGhlYWRpbmdzOiBwYXlsb2FkLmhlYWRpbmdzLmxlbmd0aCB9IH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaGFuZGxlQ29udGVudE1lc3NhZ2UobWVzc2FnZTogQ29udGVudE1lc3NhZ2UsIHRhYklkPzogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiB7XG4gIHN3aXRjaCAobWVzc2FnZS50eXBlKSB7XG4gICAgY2FzZSAnUEFHRV9TTkFQU0hPVCc6XG4gICAgICBhd2FpdCBzYXZlUGFnZVNuYXBzaG90KG1lc3NhZ2UucGF5bG9hZCwgdGFiSWQpO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnQ0xJQ0snOiB7XG4gICAgICBjb25zdCBzZXR0aW5ncyA9IGF3YWl0IGdldFNldHRpbmdzKCk7XG4gICAgICBpZiAoc2V0dGluZ3MuY29sbGVjdENsaWNrcykgYXdhaXQgcmVjb3JkRXZlbnQoJ2NsaWNrJywgeyAuLi5tZXNzYWdlLnBheWxvYWQsIHRhYklkIH0pO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGNhc2UgJ1NDUk9MTCc6IHtcbiAgICAgIGNvbnN0IHNldHRpbmdzID0gYXdhaXQgZ2V0U2V0dGluZ3MoKTtcbiAgICAgIGlmIChzZXR0aW5ncy5jb2xsZWN0U2Nyb2xsKSBhd2FpdCByZWNvcmRFdmVudCgnc2Nyb2xsJywgeyB1cmw6IG1lc3NhZ2UucGF5bG9hZC51cmwsIHRpdGxlOiBtZXNzYWdlLnBheWxvYWQudGl0bGUsIHRhYklkLCBkZXRhaWxzOiB7IHBlcmNlbnQ6IG1lc3NhZ2UucGF5bG9hZC5wZXJjZW50IH0gfSk7XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgY2FzZSAnU0VBUkNIJzoge1xuICAgICAgY29uc3Qgc2V0dGluZ3MgPSBhd2FpdCBnZXRTZXR0aW5ncygpO1xuICAgICAgaWYgKHNldHRpbmdzLmNvbGxlY3RTZWFyY2hlcykgYXdhaXQgcmVjb3JkRXZlbnQoJ3NlYXJjaCcsIHsgdXJsOiBtZXNzYWdlLnBheWxvYWQudXJsLCB0aXRsZTogbWVzc2FnZS5wYXlsb2FkLnRpdGxlLCB0YWJJZCwgZGV0YWlsczogeyBxdWVyeTogbWVzc2FnZS5wYXlsb2FkLnF1ZXJ5LCBlbmdpbmU6IG1lc3NhZ2UucGF5bG9hZC5lbmdpbmUgfSB9KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlICdNRURJQSc6IHtcbiAgICAgIGNvbnN0IHNldHRpbmdzID0gYXdhaXQgZ2V0U2V0dGluZ3MoKTtcbiAgICAgIGlmIChzZXR0aW5ncy5jb2xsZWN0TWVkaWEpIGF3YWl0IHJlY29yZEV2ZW50KGBtZWRpYS0ke21lc3NhZ2UucGF5bG9hZC5hY3Rpb259YCBhcyBFdmVudFR5cGUsIHtcbiAgICAgICAgdXJsOiBtZXNzYWdlLnBheWxvYWQudXJsLFxuICAgICAgICB0aXRsZTogbWVzc2FnZS5wYXlsb2FkLnRpdGxlLFxuICAgICAgICB0YWJJZCxcbiAgICAgICAgZGV0YWlsczogeyBjdXJyZW50VGltZTogbWVzc2FnZS5wYXlsb2FkLmN1cnJlbnRUaW1lLCBkdXJhdGlvbjogbWVzc2FnZS5wYXlsb2FkLmR1cmF0aW9uIH1cbiAgICAgIH0pO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB0cmFja0FjdGl2ZVRhYih0YWJJZD86IG51bWJlciwgd2luZG93SWQ/OiBudW1iZXIsIHVybD86IHN0cmluZywgZm9jdXNlZCA9IHRydWUsIGlkbGUgPSBmYWxzZSk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBwcmV2aW91c1Jlc3VsdCA9IGF3YWl0IGJyb3dzZXIuc3RvcmFnZS5sb2NhbC5nZXQoJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJyk7XG4gIGNvbnN0IHByZXZpb3VzID0gcHJldmlvdXNSZXN1bHRbJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJ10gYXMgQWN0aXZlVGFiU3RhdGUgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG4gIGNvbnN0IGNhcHR1cmVBbGxvd2VkID0gdXJsID8gYXdhaXQgc2hvdWxkQ2FwdHVyZSh1cmwpIDogZmFsc2U7XG5cbiAgaWYgKHByZXZpb3VzICYmIHByZXZpb3VzLnRhYklkID09PSB0YWJJZCAmJiBwcmV2aW91cy53aW5kb3dJZCA9PT0gd2luZG93SWQgJiYgcHJldmlvdXMudXJsID09PSB1cmwgJiYgcHJldmlvdXMuZm9jdXNlZCA9PT0gZm9jdXNlZCAmJiBwcmV2aW91cy5pZGxlID09PSBpZGxlICYmIEJvb2xlYW4ocHJldmlvdXMudmlzaXRJZCkgPT09IChjYXB0dXJlQWxsb3dlZCAmJiBmb2N1c2VkICYmICFpZGxlKSkgcmV0dXJuO1xuXG4gIGlmIChwcmV2aW91cyAmJiBwcmV2aW91cy5mb2N1c2VkICYmICFwcmV2aW91cy5pZGxlICYmIG5vdyA+IHByZXZpb3VzLnN0YXJ0ZWRBdCkge1xuICAgIGF3YWl0IHJlY29yZEV2ZW50KCd0aW1lLXNlZ21lbnQnLCB7XG4gICAgICB1cmw6IHByZXZpb3VzLnVybCxcbiAgICAgIHRhYklkOiBwcmV2aW91cy50YWJJZCxcbiAgICAgIHdpbmRvd0lkOiBwcmV2aW91cy53aW5kb3dJZCxcbiAgICAgIG9jY3VycmVkQXQ6IG5vdyxcbiAgICAgIGRldGFpbHM6IHsgc3RhcnRlZEF0OiBwcmV2aW91cy5zdGFydGVkQXQsIGVuZGVkQXQ6IG5vdywgYWN0aXZlTXM6IG5vdyAtIHByZXZpb3VzLnN0YXJ0ZWRBdCB9XG4gICAgfSk7XG4gIH1cblxuICBpZiAocHJldmlvdXM/LnZpc2l0SWQpIHtcbiAgICBjb25zdCBlbGFwc2VkID0gcHJldmlvdXMuZm9jdXNlZCAmJiAhcHJldmlvdXMuaWRsZSA/IE1hdGgubWF4KDAsIG5vdyAtIHByZXZpb3VzLnN0YXJ0ZWRBdCkgOiAwO1xuICAgIGNvbnN0IHNhdmVkVmlzaXQgPSBhd2FpdCBkYi52aXNpdHMuZ2V0KHByZXZpb3VzLnZpc2l0SWQpO1xuICAgIGlmIChzYXZlZFZpc2l0KSBhd2FpdCBwdXRBbmRRdWV1ZSgndmlzaXRzJywgeyAuLi5zYXZlZFZpc2l0LCBlbmRlZEF0OiBub3csIGFjdGl2ZU1zOiBzYXZlZFZpc2l0LmFjdGl2ZU1zICsgZWxhcHNlZCB9KTtcbiAgfVxuXG4gIGxldCB2aXNpdElkOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHNlc3Npb25JZCA9IGF3YWl0IGdldFNlc3Npb25JZCgpO1xuICBpZiAodXJsICYmIGZvY3VzZWQgJiYgIWlkbGUgJiYgY2FwdHVyZUFsbG93ZWQpIHtcbiAgICB2aXNpdElkID0gY3J5cHRvLnJhbmRvbVVVSUQoKTtcbiAgICBjb25zdCB0YWIgPSB0YWJJZCA9PT0gdW5kZWZpbmVkID8gdW5kZWZpbmVkIDogYXdhaXQgYnJvd3Nlci50YWJzLmdldCh0YWJJZCkuY2F0Y2goKCkgPT4gdW5kZWZpbmVkKTtcbiAgICBhd2FpdCBwdXRBbmRRdWV1ZSgndmlzaXRzJywgeyBpZDogdmlzaXRJZCwgc2Vzc2lvbklkLCB0YWJJZCwgd2luZG93SWQsIHVybCwgZG9tYWluOiBnZXREb21haW4odXJsKSA/PyAnJywgdGl0bGU6IHRhYj8udGl0bGUgPz8gJycsIHN0YXJ0ZWRBdDogbm93LCBhY3RpdmVNczogMCB9KTtcbiAgfVxuICBjb25zdCBzdGF0ZTogQWN0aXZlVGFiU3RhdGUgPSB7IHRhYklkLCB3aW5kb3dJZCwgdXJsLCBkb21haW46IGdldERvbWFpbih1cmwpLCBzdGFydGVkQXQ6IG5vdywgZm9jdXNlZCwgaWRsZSwgdmlzaXRJZCB9O1xuICBhd2FpdCBicm93c2VyLnN0b3JhZ2UubG9jYWwuc2V0KHsgJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJzogc3RhdGUgfSk7XG4gIGlmICh1cmwpIHtcbiAgICBpZiAodmlzaXRJZCkgYXdhaXQgcmVjb3JkRXZlbnQoJ3RhYi1hY3RpdmF0ZWQnLCB7IHVybCwgdGFiSWQsIHdpbmRvd0lkLCBkZXRhaWxzOiB7IGZvY3VzZWQsIGlkbGUsIHZpc2l0SWQgfSB9KTtcbiAgICBjb25zdCBwYWdlID0gYXdhaXQgZGIucGFnZXMud2hlcmUoJ3VybCcpLmVxdWFscyh1cmwpLmZpcnN0KCk7XG4gICAgaWYgKHBhZ2UgJiYgdmlzaXRJZCkge1xuICAgICAgY29uc3QgdmlzaXQgPSBhd2FpdCBkYi52aXNpdHMuZ2V0KHZpc2l0SWQpO1xuICAgICAgaWYgKHZpc2l0KSBhd2FpdCBwdXRBbmRRdWV1ZSgndmlzaXRzJywgeyAuLi52aXNpdCwgdGl0bGU6IHBhZ2UudGl0bGUsIGNhbm9uaWNhbFVybDogcGFnZS5jYW5vbmljYWxVcmwgfSk7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjaGVja3BvaW50QWN0aXZlVmlzaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHNhdmVkID0gYXdhaXQgYnJvd3Nlci5zdG9yYWdlLmxvY2FsLmdldCgnYnJvd3Nlck1lbW9yeS5hY3RpdmVUYWInKTtcbiAgY29uc3QgYWN0aXZlID0gc2F2ZWRbJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJ10gYXMgQWN0aXZlVGFiU3RhdGUgfCB1bmRlZmluZWQ7XG4gIGlmICghYWN0aXZlPy52aXNpdElkIHx8ICFhY3RpdmUuZm9jdXNlZCB8fCBhY3RpdmUuaWRsZSkgcmV0dXJuO1xuICBpZiAoIShhd2FpdCBzaG91bGRDYXB0dXJlKGFjdGl2ZS51cmwpKSkge1xuICAgIGF3YWl0IHRyYWNrQWN0aXZlVGFiKGFjdGl2ZS50YWJJZCwgYWN0aXZlLndpbmRvd0lkLCBhY3RpdmUudXJsLCBhY3RpdmUuZm9jdXNlZCwgYWN0aXZlLmlkbGUpO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuICBjb25zdCBlbGFwc2VkID0gTWF0aC5tYXgoMCwgbm93IC0gYWN0aXZlLnN0YXJ0ZWRBdCk7XG4gIGlmICghZWxhcHNlZCkgcmV0dXJuO1xuICBjb25zdCB2aXNpdCA9IGF3YWl0IGRiLnZpc2l0cy5nZXQoYWN0aXZlLnZpc2l0SWQpO1xuICBpZiAoIXZpc2l0KSByZXR1cm47XG4gIGF3YWl0IHB1dEFuZFF1ZXVlKCd2aXNpdHMnLCB7IC4uLnZpc2l0LCBhY3RpdmVNczogdmlzaXQuYWN0aXZlTXMgKyBlbGFwc2VkIH0pO1xuICBhd2FpdCByZWNvcmRFdmVudCgndGltZS1zZWdtZW50Jywge1xuICAgIHVybDogYWN0aXZlLnVybCwgdGFiSWQ6IGFjdGl2ZS50YWJJZCwgd2luZG93SWQ6IGFjdGl2ZS53aW5kb3dJZCwgb2NjdXJyZWRBdDogbm93LFxuICAgIGRldGFpbHM6IHsgc3RhcnRlZEF0OiBhY3RpdmUuc3RhcnRlZEF0LCBlbmRlZEF0OiBub3csIGFjdGl2ZU1zOiBlbGFwc2VkLCB2aXNpdElkOiBhY3RpdmUudmlzaXRJZCB9XG4gIH0pO1xuICBhd2FpdCBicm93c2VyLnN0b3JhZ2UubG9jYWwuc2V0KHsgJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJzogeyAuLi5hY3RpdmUsIHN0YXJ0ZWRBdDogbm93IH0gfSk7XG59XG4iLCJpbXBvcnQgeyBicm93c2VyIH0gZnJvbSAnd3h0L2Jyb3dzZXInO1xuaW1wb3J0IHsgZGIgfSBmcm9tICcuLi9zcmMvZGIvZGF0YWJhc2UnO1xuaW1wb3J0IHsgZW5xdWV1ZUZ1bGxTbmFwc2hvdCwgZmx1c2hCcmlkZ2VPdXRib3gsIGluaXRpYWxpemVCcmlkZ2UsIHB1dEFuZFF1ZXVlIH0gZnJvbSAnLi4vc3JjL2JhY2tncm91bmQvYnJpZGdlJztcbmltcG9ydCB7IGNoZWNrcG9pbnRBY3RpdmVWaXNpdCwgaGFuZGxlQ29udGVudE1lc3NhZ2UsIHJlY29yZEV2ZW50LCBzaG91bGRDYXB0dXJlLCB0cmFja0FjdGl2ZVRhYiB9IGZyb20gJy4uL3NyYy9iYWNrZ3JvdW5kL3JlY29yZGVyJztcbmltcG9ydCB7IGdldERvbWFpbiwgaXNTdXBwb3J0ZWRQYWdlIH0gZnJvbSAnLi4vc3JjL3NoYXJlZC9kZWZhdWx0cyc7XG5pbXBvcnQgdHlwZSB7IENvbnRlbnRNZXNzYWdlIH0gZnJvbSAnLi4vc3JjL3NoYXJlZC90eXBlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUJhY2tncm91bmQoKCkgPT4ge1xuICB2b2lkIGJyb3dzZXIuYWxhcm1zLmNyZWF0ZSgnYnJvd3Nlci1tZW1vcnktY2hlY2twb2ludCcsIHsgcGVyaW9kSW5NaW51dGVzOiAxIH0pO1xuICBicm93c2VyLmFsYXJtcy5vbkFsYXJtLmFkZExpc3RlbmVyKChhbGFybSkgPT4ge1xuICAgIGlmIChhbGFybS5uYW1lID09PSAnYnJvd3Nlci1tZW1vcnktY2hlY2twb2ludCcpIHtcbiAgICAgIHZvaWQgY2hlY2twb2ludEFjdGl2ZVZpc2l0KCk7XG4gICAgICB2b2lkIGZsdXNoQnJpZGdlT3V0Ym94KCk7XG4gICAgfVxuICB9KTtcblxuICBicm93c2VyLnN0b3JhZ2Uub25DaGFuZ2VkLmFkZExpc3RlbmVyKChjaGFuZ2VzLCBhcmVhTmFtZSkgPT4ge1xuICAgIGlmIChhcmVhTmFtZSAhPT0gJ2xvY2FsJyB8fCAhY2hhbmdlc1snYnJvd3Nlck1lbW9yeS5zZXR0aW5ncyddKSByZXR1cm47XG4gICAgdm9pZCBicm93c2VyLnN0b3JhZ2UubG9jYWwuZ2V0KCdicm93c2VyTWVtb3J5LmFjdGl2ZVRhYicpLnRoZW4oYXN5bmMgKHNhdmVkKSA9PiB7XG4gICAgICBjb25zdCBhY3RpdmUgPSBzYXZlZFsnYnJvd3Nlck1lbW9yeS5hY3RpdmVUYWInXSBhcyB7IHRhYklkPzogbnVtYmVyOyB3aW5kb3dJZD86IG51bWJlcjsgdXJsPzogc3RyaW5nOyBmb2N1c2VkPzogYm9vbGVhbjsgaWRsZT86IGJvb2xlYW4gfSB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChhY3RpdmUpIGF3YWl0IHRyYWNrQWN0aXZlVGFiKGFjdGl2ZS50YWJJZCwgYWN0aXZlLndpbmRvd0lkLCBhY3RpdmUudXJsLCBhY3RpdmUuZm9jdXNlZCA/PyB0cnVlLCBhY3RpdmUuaWRsZSA/PyBmYWxzZSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGJyb3dzZXIucnVudGltZS5vbkluc3RhbGxlZC5hZGRMaXN0ZW5lcihhc3luYyAoZGV0YWlscykgPT4ge1xuICAgIGF3YWl0IGJyb3dzZXIuY29udGV4dE1lbnVzLnJlbW92ZUFsbCgpO1xuICAgIGlmIChkZXRhaWxzLnJlYXNvbiA9PT0gJ2luc3RhbGwnKSB7XG4gICAgICBhd2FpdCBicm93c2VyLnN0b3JhZ2UubG9jYWwuc2V0KHsgJ2Jyb3dzZXJNZW1vcnkuc2V0dGluZ3MnOiB7XG4gICAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICAgIGV4Y2x1ZGVkRG9tYWluczogW10sXG4gICAgICAgIGNvbGxlY3RQYWdlQ29udGVudDogdHJ1ZSxcbiAgICAgICAgY29sbGVjdENsaWNrczogdHJ1ZSxcbiAgICAgICAgY29sbGVjdFNjcm9sbDogdHJ1ZSxcbiAgICAgICAgY29sbGVjdFNlYXJjaGVzOiB0cnVlLFxuICAgICAgICBjb2xsZWN0TWVkaWE6IHRydWUsXG4gICAgICAgIG1heFBhZ2VDaGFyYWN0ZXJzOiA1MF8wMDBcbiAgICAgIH0gfSk7XG4gICAgfVxuXG4gIH0pO1xuXG4gIGJyb3dzZXIud2ViTmF2aWdhdGlvbi5vbkNvbW1pdHRlZC5hZGRMaXN0ZW5lcigoZGV0YWlscykgPT4ge1xuICAgIGlmIChkZXRhaWxzLmZyYW1lSWQgIT09IDAgfHwgIWlzU3VwcG9ydGVkUGFnZShkZXRhaWxzLnVybCkpIHJldHVybjtcbiAgICB2b2lkIHJlY29yZEV2ZW50KCduYXZpZ2F0aW9uJywgeyB1cmw6IGRldGFpbHMudXJsLCB0YWJJZDogZGV0YWlscy50YWJJZCwgZGV0YWlsczogeyB0cmFuc2l0aW9uVHlwZTogZGV0YWlscy50cmFuc2l0aW9uVHlwZSwgdHJhbnNpdGlvblF1YWxpZmllcnM6IGRldGFpbHMudHJhbnNpdGlvblF1YWxpZmllcnMgfSB9KTtcbiAgfSk7XG5cbiAgYnJvd3Nlci53ZWJOYXZpZ2F0aW9uLm9uSGlzdG9yeVN0YXRlVXBkYXRlZC5hZGRMaXN0ZW5lcigoZGV0YWlscykgPT4ge1xuICAgIGlmIChkZXRhaWxzLmZyYW1lSWQgIT09IDAgfHwgIWlzU3VwcG9ydGVkUGFnZShkZXRhaWxzLnVybCkpIHJldHVybjtcbiAgICB2b2lkIHJlY29yZEV2ZW50KCduYXZpZ2F0aW9uJywgeyB1cmw6IGRldGFpbHMudXJsLCB0YWJJZDogZGV0YWlscy50YWJJZCwgZGV0YWlsczogeyBzYW1lRG9jdW1lbnQ6IHRydWUsIG5hdmlnYXRpb25UeXBlOiAnaGlzdG9yeS1zdGF0ZScgfSB9KTtcbiAgfSk7XG5cbiAgYnJvd3Nlci50YWJzLm9uQ3JlYXRlZC5hZGRMaXN0ZW5lcigodGFiKSA9PiB7XG4gICAgdm9pZCByZWNvcmRFdmVudCgndGFiLWNyZWF0ZWQnLCB7IHVybDogdGFiLnVybCwgdGl0bGU6IHRhYi50aXRsZSwgdGFiSWQ6IHRhYi5pZCwgd2luZG93SWQ6IHRhYi53aW5kb3dJZCB9KTtcbiAgfSk7XG5cbiAgYnJvd3Nlci50YWJzLm9uQWN0aXZhdGVkLmFkZExpc3RlbmVyKGFzeW5jICh7IHRhYklkLCB3aW5kb3dJZCB9KSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHRhYiA9IGF3YWl0IGJyb3dzZXIudGFicy5nZXQodGFiSWQpO1xuICAgICAgYXdhaXQgdHJhY2tBY3RpdmVUYWIodGFiSWQsIHdpbmRvd0lkLCB0YWIudXJsLCB0cnVlLCBmYWxzZSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBhd2FpdCB0cmFja0FjdGl2ZVRhYih0YWJJZCwgd2luZG93SWQpO1xuICAgIH1cbiAgfSk7XG5cbiAgYnJvd3Nlci50YWJzLm9uVXBkYXRlZC5hZGRMaXN0ZW5lcigodGFiSWQsIGNoYW5nZUluZm8sIHRhYikgPT4ge1xuICAgIGlmIChjaGFuZ2VJbmZvLnVybCAmJiBpc1N1cHBvcnRlZFBhZ2UoY2hhbmdlSW5mby51cmwpKSB7XG4gICAgICB2b2lkIHJlY29yZEV2ZW50KCd0YWItdXBkYXRlZCcsIHsgdXJsOiBjaGFuZ2VJbmZvLnVybCwgdGl0bGU6IHRhYi50aXRsZSwgdGFiSWQsIHdpbmRvd0lkOiB0YWIud2luZG93SWQgfSk7XG4gICAgfVxuICB9KTtcblxuICBicm93c2VyLnRhYnMub25SZW1vdmVkLmFkZExpc3RlbmVyKCh0YWJJZCwgcmVtb3ZlSW5mbykgPT4ge1xuICAgIHZvaWQgcmVjb3JkRXZlbnQoJ3RhYi1jbG9zZWQnLCB7IHRhYklkLCB3aW5kb3dJZDogcmVtb3ZlSW5mby53aW5kb3dJZCB9KTtcbiAgICB2b2lkIGJyb3dzZXIuc3RvcmFnZS5sb2NhbC5nZXQoJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJykudGhlbihhc3luYyAoc2F2ZWQpID0+IHtcbiAgICAgIGNvbnN0IGFjdGl2ZSA9IHNhdmVkWydicm93c2VyTWVtb3J5LmFjdGl2ZVRhYiddIGFzIHsgdGFiSWQ/OiBudW1iZXI7IHdpbmRvd0lkPzogbnVtYmVyIH0gfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoYWN0aXZlPy50YWJJZCA9PT0gdGFiSWQpIGF3YWl0IHRyYWNrQWN0aXZlVGFiKHVuZGVmaW5lZCwgcmVtb3ZlSW5mby53aW5kb3dJZCwgdW5kZWZpbmVkLCBmYWxzZSwgZmFsc2UpO1xuICAgIH0pO1xuICB9KTtcblxuICBicm93c2VyLmRvd25sb2Fkcy5vbkNyZWF0ZWQuYWRkTGlzdGVuZXIoKGl0ZW0pID0+IHtcbiAgICBjb25zdCB1cmwgPSBpdGVtLnVybDtcbiAgICB2b2lkIChhc3luYyAoKSA9PiB7XG4gICAgICBpZiAodXJsICYmICEoYXdhaXQgc2hvdWxkQ2FwdHVyZSh1cmwpKSkgcmV0dXJuO1xuICAgICAgYXdhaXQgcHV0QW5kUXVldWUoJ2Rvd25sb2FkcycsIHtcbiAgICAgICAgaWQ6IFN0cmluZyhpdGVtLmlkKSxcbiAgICAgICAgZG93bmxvYWRJZDogaXRlbS5pZCxcbiAgICAgICAgdXJsLFxuICAgICAgICBmaWxlbmFtZTogaXRlbS5maWxlbmFtZS5zcGxpdCgvW1xcXFwvXS8pLnBvcCgpIHx8IGl0ZW0uZmlsZW5hbWUsXG4gICAgICAgIG1pbWU6IGl0ZW0ubWltZSxcbiAgICAgICAgc3RhcnRlZEF0OiBpdGVtLnN0YXJ0VGltZSA/IERhdGUucGFyc2UoaXRlbS5zdGFydFRpbWUpIDogRGF0ZS5ub3coKSxcbiAgICAgICAgc3RhdGU6IGl0ZW0uc3RhdGVcbiAgICAgIH0pO1xuICAgICAgY29uc3Qgc2FmZUZpbGVuYW1lID0gaXRlbS5maWxlbmFtZS5zcGxpdCgvW1xcXFwvXS8pLnBvcCgpIHx8IGl0ZW0uZmlsZW5hbWU7XG4gICAgICBhd2FpdCByZWNvcmRFdmVudCgnZG93bmxvYWQnLCB7IHVybCwgdGl0bGU6IHNhZmVGaWxlbmFtZSwgZGV0YWlsczogeyBkb3dubG9hZElkOiBpdGVtLmlkLCBmaWxlbmFtZTogc2FmZUZpbGVuYW1lLCBtaW1lOiBpdGVtLm1pbWUsIGZpbGVTaXplOiBpdGVtLmZpbGVTaXplIH0gfSk7XG4gICAgfSkoKTtcbiAgfSk7XG5cbiAgYnJvd3Nlci5ib29rbWFya3Mub25DcmVhdGVkLmFkZExpc3RlbmVyKChpZCwgbm9kZSkgPT4ge1xuICAgIGlmIChub2RlLnVybCkgdm9pZCBzaG91bGRDYXB0dXJlKG5vZGUudXJsKS50aGVuKChhbGxvd2VkKSA9PiB7XG4gICAgICBpZiAoYWxsb3dlZCkgcmV0dXJuIHB1dEFuZFF1ZXVlKCdib29rbWFya3MnLCB7IGlkLCBib29rbWFya0lkOiBpZCwgdGl0bGU6IG5vZGUudGl0bGUsIHVybDogbm9kZS51cmwsIGRhdGVBZGRlZDogbm9kZS5kYXRlQWRkZWQgfSk7XG4gICAgfSk7XG4gICAgdm9pZCByZWNvcmRFdmVudCgnYm9va21hcmstY3JlYXRlZCcsIHsgdXJsOiBub2RlLnVybCwgdGl0bGU6IG5vZGUudGl0bGUsIGRldGFpbHM6IHsgYm9va21hcmtJZDogaWQgfSB9KTtcbiAgfSk7XG5cbiAgYnJvd3Nlci5ib29rbWFya3Mub25SZW1vdmVkLmFkZExpc3RlbmVyKChpZCwgcmVtb3ZlSW5mbykgPT4ge1xuICAgIHZvaWQgZGIuYm9va21hcmtzLmdldChpZCkudGhlbigoYm9va21hcmspID0+IHtcbiAgICAgIGlmIChib29rbWFyaykgcmV0dXJuIHB1dEFuZFF1ZXVlKCdib29rbWFya3MnLCB7IC4uLmJvb2ttYXJrLCByZW1vdmVkQXQ6IERhdGUubm93KCkgfSk7XG4gICAgfSk7XG4gICAgdm9pZCByZWNvcmRFdmVudCgnYm9va21hcmstcmVtb3ZlZCcsIHsgdXJsOiByZW1vdmVJbmZvLm5vZGUudXJsLCB0aXRsZTogcmVtb3ZlSW5mby5ub2RlLnRpdGxlLCBkZXRhaWxzOiB7IGJvb2ttYXJrSWQ6IGlkIH0gfSk7XG4gIH0pO1xuXG4gIGJyb3dzZXIuYm9va21hcmtzLm9uQ2hhbmdlZC5hZGRMaXN0ZW5lcigoaWQsIGNoYW5nZUluZm8pID0+IHtcbiAgICB2b2lkIChhc3luYyAoKSA9PiB7XG4gICAgICBpZiAoIWNoYW5nZUluZm8udXJsIHx8IGF3YWl0IHNob3VsZENhcHR1cmUoY2hhbmdlSW5mby51cmwpKSB7XG4gICAgICAgIGNvbnN0IGJvb2ttYXJrID0gYXdhaXQgZGIuYm9va21hcmtzLmdldChpZCk7XG4gICAgICAgIGlmIChib29rbWFyaykgYXdhaXQgcHV0QW5kUXVldWUoJ2Jvb2ttYXJrcycsIHsgLi4uYm9va21hcmssIHRpdGxlOiBjaGFuZ2VJbmZvLnRpdGxlLCB1cmw6IGNoYW5nZUluZm8udXJsIH0pO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgdm9pZCByZWNvcmRFdmVudCgnYm9va21hcmstY2hhbmdlZCcsIHsgdXJsOiBjaGFuZ2VJbmZvLnVybCwgdGl0bGU6IGNoYW5nZUluZm8udGl0bGUsIGRldGFpbHM6IHsgYm9va21hcmtJZDogaWQgfSB9KTtcbiAgfSk7XG5cbiAgYnJvd3Nlci5pZGxlLnNldERldGVjdGlvbkludGVydmFsKDYwKTtcbiAgYnJvd3Nlci5pZGxlLm9uU3RhdGVDaGFuZ2VkLmFkZExpc3RlbmVyKChzdGF0ZSkgPT4ge1xuICAgIHZvaWQgcmVjb3JkRXZlbnQoJ2lkbGUtc3RhdGUnLCB7IGRldGFpbHM6IHsgc3RhdGUgfSB9KTtcbiAgICB2b2lkIGJyb3dzZXIuc3RvcmFnZS5sb2NhbC5nZXQoJ2Jyb3dzZXJNZW1vcnkuYWN0aXZlVGFiJykudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGNvbnN0IGFjdGl2ZSA9IHNhdmVkWydicm93c2VyTWVtb3J5LmFjdGl2ZVRhYiddIGFzIHsgdGFiSWQ/OiBudW1iZXI7IHdpbmRvd0lkPzogbnVtYmVyOyB1cmw/OiBzdHJpbmc7IGZvY3VzZWQ/OiBib29sZWFuIH0gfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoYWN0aXZlKSB2b2lkIHRyYWNrQWN0aXZlVGFiKGFjdGl2ZS50YWJJZCwgYWN0aXZlLndpbmRvd0lkLCBhY3RpdmUudXJsLCBhY3RpdmUuZm9jdXNlZCA/PyB0cnVlLCBzdGF0ZSAhPT0gJ2FjdGl2ZScpO1xuICAgIH0pO1xuICB9KTtcblxuICBicm93c2VyLndpbmRvd3Mub25Gb2N1c0NoYW5nZWQuYWRkTGlzdGVuZXIoKHdpbmRvd0lkKSA9PiB7XG4gICAgdm9pZCBicm93c2VyLnN0b3JhZ2UubG9jYWwuZ2V0KCdicm93c2VyTWVtb3J5LmFjdGl2ZVRhYicpLnRoZW4oYXN5bmMgKHNhdmVkKSA9PiB7XG4gICAgICBjb25zdCBwcmV2aW91cyA9IHNhdmVkWydicm93c2VyTWVtb3J5LmFjdGl2ZVRhYiddIGFzIHsgdGFiSWQ/OiBudW1iZXI7IHdpbmRvd0lkPzogbnVtYmVyOyB1cmw/OiBzdHJpbmc7IGlkbGU/OiBib29sZWFuIH0gfCB1bmRlZmluZWQ7XG4gICAgICBpZiAod2luZG93SWQgPT09IC0xKSB7XG4gICAgICAgIGlmIChwcmV2aW91cykgYXdhaXQgdHJhY2tBY3RpdmVUYWIocHJldmlvdXMudGFiSWQsIHByZXZpb3VzLndpbmRvd0lkLCBwcmV2aW91cy51cmwsIGZhbHNlLCBwcmV2aW91cy5pZGxlID8/IGZhbHNlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgdGFicyA9IGF3YWl0IGJyb3dzZXIudGFicy5xdWVyeSh7IGFjdGl2ZTogdHJ1ZSwgd2luZG93SWQgfSk7XG4gICAgICBjb25zdCB0YWIgPSB0YWJzWzBdO1xuICAgICAgYXdhaXQgdHJhY2tBY3RpdmVUYWIodGFiPy5pZCwgd2luZG93SWQsIHRhYj8udXJsLCB0cnVlLCBwcmV2aW91cz8uaWRsZSA/PyBmYWxzZSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGltcG9ydEV4aXN0aW5nRGF0YSgpOiBQcm9taXNlPHsgaGlzdG9yeTogbnVtYmVyOyBkb3dubG9hZHM6IG51bWJlcjsgYm9va21hcmtzOiBudW1iZXIgfT4ge1xuICAgIGNvbnN0IGN1dG9mZiA9IERhdGUubm93KCkgLSAzMCAqIDI0ICogNjAgKiA2MCAqIDEwMDA7XG4gICAgbGV0IGhpc3RvcnlDb3VudCA9IDA7XG4gICAgbGV0IGRvd25sb2FkQ291bnQgPSAwO1xuICAgIGxldCBib29rbWFya0NvdW50ID0gMDtcblxuICAgIGNvbnN0IGhpc3RvcnlJdGVtcyA9IGF3YWl0IGJyb3dzZXIuaGlzdG9yeS5zZWFyY2goeyB0ZXh0OiAnJywgc3RhcnRUaW1lOiBjdXRvZmYsIG1heFJlc3VsdHM6IDUwMDAgfSk7XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIGhpc3RvcnlJdGVtcykge1xuICAgICAgaWYgKCFpdGVtLnVybCB8fCAhaXNTdXBwb3J0ZWRQYWdlKGl0ZW0udXJsKSB8fCAhKGF3YWl0IHNob3VsZENhcHR1cmUoaXRlbS51cmwpKSkgY29udGludWU7XG4gICAgICBjb25zdCBvY2N1cnJlZEF0ID0gaXRlbS5sYXN0VmlzaXRUaW1lID8/IERhdGUubm93KCk7XG4gICAgICBjb25zdCBpZCA9IGBoaXN0b3J5LWJhY2tmaWxsLSR7YXdhaXQgc3RhYmxlSGFzaChgJHtpdGVtLnVybH18JHtvY2N1cnJlZEF0fWApfWA7XG4gICAgICBjb25zdCBpc05ldyA9ICEoYXdhaXQgZGIuZXZlbnRzLmdldChpZCkpO1xuICAgICAgYXdhaXQgcmVjb3JkRXZlbnQoJ2hpc3RvcnktYmFja2ZpbGwnLCB7XG4gICAgICAgIGlkLFxuICAgICAgICB1cmw6IGl0ZW0udXJsLFxuICAgICAgICB0aXRsZTogaXRlbS50aXRsZSxcbiAgICAgICAgb2NjdXJyZWRBdCxcbiAgICAgICAgZGV0YWlsczogeyBsYXN0VmlzaXRUaW1lOiBpdGVtLmxhc3RWaXNpdFRpbWUsIHZpc2l0Q291bnQ6IGl0ZW0udmlzaXRDb3VudCwgdHlwZWRDb3VudDogaXRlbS50eXBlZENvdW50IH1cbiAgICAgIH0pO1xuICAgICAgaWYgKGlzTmV3KSBoaXN0b3J5Q291bnQgKz0gMTtcbiAgICB9XG5cbiAgICBjb25zdCBkb3dubG9hZHMgPSBhd2FpdCBicm93c2VyLmRvd25sb2Fkcy5zZWFyY2goeyBzdGFydGVkQWZ0ZXI6IG5ldyBEYXRlKGN1dG9mZikudG9JU09TdHJpbmcoKSwgbGltaXQ6IDUwMDAgfSk7XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIGRvd25sb2Fkcykge1xuICAgICAgaWYgKGl0ZW0udXJsICYmICEoYXdhaXQgc2hvdWxkQ2FwdHVyZShpdGVtLnVybCkpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGlzTmV3ID0gIShhd2FpdCBkYi5kb3dubG9hZHMuZ2V0KFN0cmluZyhpdGVtLmlkKSkpO1xuICAgICAgY29uc3Qgc2FmZUZpbGVuYW1lID0gaXRlbS5maWxlbmFtZS5zcGxpdCgvW1xcXFwvXS8pLnBvcCgpIHx8IGl0ZW0uZmlsZW5hbWU7XG4gICAgICBhd2FpdCBwdXRBbmRRdWV1ZSgnZG93bmxvYWRzJywge1xuICAgICAgICBpZDogU3RyaW5nKGl0ZW0uaWQpLCBkb3dubG9hZElkOiBpdGVtLmlkLCB1cmw6IGl0ZW0udXJsLCBmaWxlbmFtZTogc2FmZUZpbGVuYW1lLFxuICAgICAgICBtaW1lOiBpdGVtLm1pbWUsIHN0YXJ0ZWRBdDogaXRlbS5zdGFydFRpbWUgPyBEYXRlLnBhcnNlKGl0ZW0uc3RhcnRUaW1lKSA6IERhdGUubm93KCksIHN0YXRlOiBpdGVtLnN0YXRlXG4gICAgICB9KTtcbiAgICAgIGlmIChpc05ldykgZG93bmxvYWRDb3VudCArPSAxO1xuICAgIH1cblxuICAgIGNvbnN0IHRyZWUgPSBhd2FpdCBicm93c2VyLmJvb2ttYXJrcy5nZXRUcmVlKCk7XG4gICAgY29uc3QgdmlzaXROb2RlcyA9IGFzeW5jIChub2RlczogY2hyb21lLmJvb2ttYXJrcy5Cb29rbWFya1RyZWVOb2RlW10pOiBQcm9taXNlPHZvaWQ+ID0+IHtcbiAgICAgIGZvciAoY29uc3Qgbm9kZSBvZiBub2Rlcykge1xuICAgICAgICBpZiAobm9kZS51cmwgJiYgKGF3YWl0IHNob3VsZENhcHR1cmUobm9kZS51cmwpKSkge1xuICAgICAgICAgIGNvbnN0IGlzTmV3ID0gIShhd2FpdCBkYi5ib29rbWFya3MuZ2V0KG5vZGUuaWQpKTtcbiAgICAgICAgICBhd2FpdCBwdXRBbmRRdWV1ZSgnYm9va21hcmtzJywgeyBpZDogbm9kZS5pZCwgYm9va21hcmtJZDogbm9kZS5pZCwgdGl0bGU6IG5vZGUudGl0bGUsIHVybDogbm9kZS51cmwsIGRhdGVBZGRlZDogbm9kZS5kYXRlQWRkZWQgfSk7XG4gICAgICAgICAgaWYgKGlzTmV3KSBib29rbWFya0NvdW50ICs9IDE7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vZGUuY2hpbGRyZW4/Lmxlbmd0aCkgYXdhaXQgdmlzaXROb2Rlcyhub2RlLmNoaWxkcmVuKTtcbiAgICAgIH1cbiAgICB9O1xuICAgIGF3YWl0IHZpc2l0Tm9kZXModHJlZSk7XG4gICAgcmV0dXJuIHsgaGlzdG9yeTogaGlzdG9yeUNvdW50LCBkb3dubG9hZHM6IGRvd25sb2FkQ291bnQsIGJvb2ttYXJrczogYm9va21hcmtDb3VudCB9O1xuICB9XG5cbiAgYnJvd3Nlci5ydW50aW1lLm9uTWVzc2FnZS5hZGRMaXN0ZW5lcigobWVzc2FnZTogdW5rbm93biwgc2VuZGVyKSA9PiB7XG4gICAgaWYgKHR5cGVvZiBtZXNzYWdlID09PSAnb2JqZWN0JyAmJiBtZXNzYWdlICE9PSBudWxsICYmICd0eXBlJyBpbiBtZXNzYWdlICYmIG1lc3NhZ2UudHlwZSA9PT0gJ0dFVF9TVEFUUycpIHtcbiAgICAgIHJldHVybiBQcm9taXNlLmFsbChbZGIuZXZlbnRzLmNvdW50KCksIGRiLnBhZ2VzLmNvdW50KCksIGRiLmRvd25sb2Fkcy5jb3VudCgpLCBkYi5ib29rbWFya3MuY291bnQoKSwgZGIudmlzaXRzLmNvdW50KCldKS50aGVuKChbZXZlbnRzLCBwYWdlcywgZG93bmxvYWRzLCBib29rbWFya3MsIHZpc2l0c10pID0+ICh7IGV2ZW50cywgcGFnZXMsIGRvd25sb2FkcywgYm9va21hcmtzLCB2aXNpdHMgfSkpO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG1lc3NhZ2UgPT09ICdvYmplY3QnICYmIG1lc3NhZ2UgIT09IG51bGwgJiYgJ3R5cGUnIGluIG1lc3NhZ2UgJiYgbWVzc2FnZS50eXBlID09PSAnR0VUX0FSQ0hJVkUnKSB7XG4gICAgICBpZiAoIXNlbmRlci51cmw/LnN0YXJ0c1dpdGgoYnJvd3Nlci5ydW50aW1lLmdldFVSTCgnLycpKSkgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh7IGVycm9yOiAnRXh0ZW5zaW9uIHBhZ2VzIG9ubHkuJyB9KTtcbiAgICAgIGNvbnN0IHNpbmNlID0gJ3NpbmNlJyBpbiBtZXNzYWdlICYmIHR5cGVvZiBtZXNzYWdlLnNpbmNlID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUobWVzc2FnZS5zaW5jZSkgPyBtZXNzYWdlLnNpbmNlIDogdW5kZWZpbmVkO1xuICAgICAgcmV0dXJuIFByb21pc2UuYWxsKFtkYi5ldmVudHMudG9BcnJheSgpLCBkYi5wYWdlcy50b0FycmF5KCksIGRiLnZpc2l0cy50b0FycmF5KCksIGRiLmRvd25sb2Fkcy50b0FycmF5KCksIGRiLmJvb2ttYXJrcy50b0FycmF5KCldKS50aGVuKChbZXZlbnRzLCBwYWdlcywgdmlzaXRzLCBkb3dubG9hZHMsIGJvb2ttYXJrc10pID0+ICh7XG4gICAgICAgIHNjaGVtYTogJ2Jyb3dzZXItbWVtb3J5LWFyY2hpdmUnLCBzY2hlbWFWZXJzaW9uOiAxLCBleHBvcnRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksIHNpbmNlOiBzaW5jZSAhPT0gdW5kZWZpbmVkID8gbmV3IERhdGUoc2luY2UpLnRvSVNPU3RyaW5nKCkgOiBudWxsLFxuICAgICAgICBldmVudHM6IGV2ZW50cy5maWx0ZXIoKGl0ZW0pID0+ICFzaW5jZSB8fCBpdGVtLm9jY3VycmVkQXQgPj0gc2luY2UpLFxuICAgICAgICBwYWdlczogcGFnZXMuZmlsdGVyKChpdGVtKSA9PiAhc2luY2UgfHwgaXRlbS5sYXN0U2VlbkF0ID49IHNpbmNlKSxcbiAgICAgICAgdmlzaXRzOiB2aXNpdHMuZmlsdGVyKChpdGVtKSA9PiAhc2luY2UgfHwgaXRlbS5zdGFydGVkQXQgPj0gc2luY2UpLFxuICAgICAgICBkb3dubG9hZHM6IGRvd25sb2Fkcy5maWx0ZXIoKGl0ZW0pID0+ICFzaW5jZSB8fCBpdGVtLnN0YXJ0ZWRBdCA+PSBzaW5jZSksXG4gICAgICAgIGJvb2ttYXJrczogYm9va21hcmtzLmZpbHRlcigoaXRlbSkgPT4gIXNpbmNlIHx8IChpdGVtLmRhdGVBZGRlZCA/PyAwKSA+PSBzaW5jZSlcbiAgICAgIH0pKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBtZXNzYWdlID09PSAnb2JqZWN0JyAmJiBtZXNzYWdlICE9PSBudWxsICYmICd0eXBlJyBpbiBtZXNzYWdlICYmIG1lc3NhZ2UudHlwZSA9PT0gJ0JSSURHRV9TWU5DX0FMTCcpIHtcbiAgICAgIGlmICghc2VuZGVyLnVybD8uc3RhcnRzV2l0aChicm93c2VyLnJ1bnRpbWUuZ2V0VVJMKCcvJykpKSByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKHsgZXJyb3I6ICdFeHRlbnNpb24gcGFnZXMgb25seS4nIH0pO1xuICAgICAgcmV0dXJuIGVucXVldWVGdWxsU25hcHNob3QoKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBtZXNzYWdlID09PSAnb2JqZWN0JyAmJiBtZXNzYWdlICE9PSBudWxsICYmICd0eXBlJyBpbiBtZXNzYWdlICYmIG1lc3NhZ2UudHlwZSA9PT0gJ0lNUE9SVF9FWElTVElORycpIHtcbiAgICAgIGlmICghc2VuZGVyLnVybD8uc3RhcnRzV2l0aChicm93c2VyLnJ1bnRpbWUuZ2V0VVJMKCcvJykpKSByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKHsgZXJyb3I6ICdFeHRlbnNpb24gcGFnZXMgb25seS4nIH0pO1xuICAgICAgcmV0dXJuIGltcG9ydEV4aXN0aW5nRGF0YSgpO1xuICAgIH1cbiAgICBjb25zdCB0YWJJZCA9IHNlbmRlci50YWI/LmlkO1xuICAgIHJldHVybiBoYW5kbGVDb250ZW50TWVzc2FnZShtZXNzYWdlIGFzIENvbnRlbnRNZXNzYWdlLCB0YWJJZClcbiAgICAgIC50aGVuKCgpID0+ICh7IG9rOiB0cnVlIH0pKVxuICAgICAgLmNhdGNoKChlcnJvcikgPT4geyBjb25zb2xlLmVycm9yKCdbQnJvd3NlciBNZW1vcnldIE1lc3NhZ2UgZmFpbGVkJywgZXJyb3IpOyByZXR1cm4geyBvazogZmFsc2UgfTsgfSk7XG4gIH0pO1xuXG4gIGJyb3dzZXIucnVudGltZS5vblN0YXJ0dXAuYWRkTGlzdGVuZXIoYXN5bmMgKCkgPT4ge1xuICAgIHZvaWQgaW5pdGlhbGl6ZUJyaWRnZSgpO1xuICAgIGNvbnN0IGFjdGl2ZVRhYnMgPSBhd2FpdCBicm93c2VyLnRhYnMucXVlcnkoeyBhY3RpdmU6IHRydWUsIGxhc3RGb2N1c2VkV2luZG93OiB0cnVlIH0pO1xuICAgIGNvbnN0IHRhYiA9IGFjdGl2ZVRhYnNbMF07XG4gICAgaWYgKHRhYj8uaWQgIT09IHVuZGVmaW5lZCkgYXdhaXQgdHJhY2tBY3RpdmVUYWIodGFiLmlkLCB0YWIud2luZG93SWQsIHRhYi51cmwsIHRydWUsIGZhbHNlKTtcbiAgfSk7XG5cbiAgLy8gRXh0ZW5zaW9uIHJlbG9hZHMgY2hlY2sgdGhlIG1pcnJvciBhbmQgYm9vdHN0cmFwIG9ubHkgd2hlbiBpdCBpcyBlbXB0eS5cbiAgdm9pZCBpbml0aWFsaXplQnJpZGdlKCk7XG5cbiAgY29uc29sZS5pbmZvKCdbQnJvd3NlciBNZW1vcnldIExvY2FsIHJlY29yZGVyIHN0YXJ0ZWQnKTtcbn0pO1xuXG5hc3luYyBmdW5jdGlvbiBzdGFibGVIYXNoKHZhbHVlOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZz4ge1xuICBjb25zdCBkaWdlc3QgPSBhd2FpdCBjcnlwdG8uc3VidGxlLmRpZ2VzdCgnU0hBLTI1NicsIG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZSh2YWx1ZSkpO1xuICByZXR1cm4gQXJyYXkuZnJvbShuZXcgVWludDhBcnJheShkaWdlc3QpLCAoYnl0ZSkgPT4gYnl0ZS50b1N0cmluZygxNikucGFkU3RhcnQoMiwgJzAnKSkuam9pbignJyk7XG59XG4iLCIvLyNyZWdpb24gc3JjL2luZGV4LnRzXG4vKipcbiogQ2xhc3MgZm9yIHBhcnNpbmcgYW5kIHBlcmZvcm1pbmcgb3BlcmF0aW9ucyBvbiBtYXRjaCBwYXR0ZXJucy5cbipcbiogQGV4YW1wbGVcbiogICBjb25zdCBwYXR0ZXJuID0gbmV3IE1hdGNoUGF0dGVybignKjovL2dvb2dsZS5jb20vKicpO1xuKlxuKiAgIHBhdHRlcm4uaW5jbHVkZXMoJ2h0dHBzOi8vZ29vZ2xlLmNvbScpOyAvLyB0cnVlXG4qICAgcGF0dGVybi5pbmNsdWRlcygnaHR0cDovL3lvdXR1YmUuY29tL3dhdGNoP3Y9MTIzJyk7IC8vIGZhbHNlXG4qL1xudmFyIE1hdGNoUGF0dGVybiA9IGNsYXNzIE1hdGNoUGF0dGVybiB7XG5cdHN0YXRpYyB7XG5cdFx0dGhpcy5QUk9UT0NPTFMgPSBbXG5cdFx0XHRcImh0dHBcIixcblx0XHRcdFwiaHR0cHNcIixcblx0XHRcdFwiZmlsZVwiLFxuXHRcdFx0XCJmdHBcIixcblx0XHRcdFwidXJuXCIsXG5cdFx0XHRcIndzXCIsXG5cdFx0XHRcIndzc1wiXG5cdFx0XTtcblx0fVxuXHQvKipcblx0KiBQYXJzZSBhIG1hdGNoIHBhdHRlcm4gc3RyaW5nLiBJZiBpdCBpcyBpbnZhbGlkLCB0aGUgY29uc3RydWN0b3Igd2lsbCB0aHJvdyBhblxuXHQqIGBJbnZhbGlkTWF0Y2hQYXR0ZXJuYCBlcnJvci5cblx0KlxuXHQqIEBwYXJhbSBtYXRjaFBhdHRlcm4gVGhlIG1hdGNoIHBhdHRlcm4gdG8gcGFyc2UuXG5cdCovXG5cdGNvbnN0cnVjdG9yKG1hdGNoUGF0dGVybikge1xuXHRcdGlmIChtYXRjaFBhdHRlcm4gPT09IFwiPGFsbF91cmxzPlwiKSB7XG5cdFx0XHR0aGlzLmlzQWxsVXJscyA9IHRydWU7XG5cdFx0XHR0aGlzLnByb3RvY29sTWF0Y2hlcyA9IFsuLi5NYXRjaFBhdHRlcm4uUFJPVE9DT0xTXTtcblx0XHRcdHRoaXMuaG9zdG5hbWVNYXRjaCA9IFwiKlwiO1xuXHRcdFx0dGhpcy5wYXRobmFtZU1hdGNoID0gXCIqXCI7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnN0IGdyb3VwcyA9IC8oLiopOlxcL1xcLyguKj8pKFxcLy4qKS8uZXhlYyhtYXRjaFBhdHRlcm4pO1xuXHRcdFx0aWYgKGdyb3VwcyA9PSBudWxsKSB0aHJvdyBuZXcgSW52YWxpZE1hdGNoUGF0dGVybihtYXRjaFBhdHRlcm4sIFwiSW5jb3JyZWN0IGZvcm1hdFwiKTtcblx0XHRcdGNvbnN0IFtfLCBwcm90b2NvbCwgaG9zdG5hbWUsIHBhdGhuYW1lXSA9IGdyb3Vwcztcblx0XHRcdHZhbGlkYXRlUHJvdG9jb2wobWF0Y2hQYXR0ZXJuLCBwcm90b2NvbCk7XG5cdFx0XHR2YWxpZGF0ZUhvc3RuYW1lKG1hdGNoUGF0dGVybiwgaG9zdG5hbWUpO1xuXHRcdFx0dGhpcy5wcm90b2NvbE1hdGNoZXMgPSBwcm90b2NvbCA9PT0gXCIqXCIgPyBbXCJodHRwXCIsIFwiaHR0cHNcIl0gOiBbcHJvdG9jb2xdO1xuXHRcdFx0dGhpcy5ob3N0bmFtZU1hdGNoID0gaG9zdG5hbWU7XG5cdFx0XHR0aGlzLnBhdGhuYW1lTWF0Y2ggPSBwYXRobmFtZTtcblx0XHR9XG5cdH1cblx0LyoqIENoZWNrIGlmIGEgVVJMIGlzIGluY2x1ZGVkIGluIGEgcGF0dGVybi4gKi9cblx0aW5jbHVkZXModXJsKSB7XG5cdFx0Y29uc3QgdSA9IHR5cGVvZiB1cmwgPT09IFwic3RyaW5nXCIgPyBuZXcgVVJMKHVybCkgOiB1cmwgaW5zdGFuY2VvZiBMb2NhdGlvbiA/IG5ldyBVUkwodXJsLmhyZWYpIDogdXJsO1xuXHRcdGlmICh0aGlzLmlzQWxsVXJscykgcmV0dXJuICF0aGlzLmlzVW5rbm93blByb3RvY29sKHUpO1xuXHRcdHJldHVybiAhIXRoaXMucHJvdG9jb2xNYXRjaGVzLmZpbmQoKHByb3RvY29sKSA9PiB7XG5cdFx0XHRpZiAocHJvdG9jb2wgPT09IFwiaHR0cFwiKSByZXR1cm4gdGhpcy5pc0h0dHBNYXRjaCh1KTtcblx0XHRcdGlmIChwcm90b2NvbCA9PT0gXCJodHRwc1wiKSByZXR1cm4gdGhpcy5pc0h0dHBzTWF0Y2godSk7XG5cdFx0XHRpZiAocHJvdG9jb2wgPT09IFwiZmlsZVwiKSByZXR1cm4gdGhpcy5pc0ZpbGVNYXRjaCh1KTtcblx0XHRcdGlmIChwcm90b2NvbCA9PT0gXCJmdHBcIikgcmV0dXJuIHRoaXMuaXNGdHBNYXRjaCh1KTtcblx0XHRcdGlmIChwcm90b2NvbCA9PT0gXCJ1cm5cIikgcmV0dXJuIHRoaXMuaXNVcm5NYXRjaCh1KTtcblx0XHR9KTtcblx0fVxuXHRpc0h0dHBNYXRjaCh1cmwpIHtcblx0XHRyZXR1cm4gdXJsLnByb3RvY29sID09PSBcImh0dHA6XCIgJiYgdGhpcy5pc0hvc3RQYXRoTWF0Y2godXJsKTtcblx0fVxuXHRpc0h0dHBzTWF0Y2godXJsKSB7XG5cdFx0cmV0dXJuIHVybC5wcm90b2NvbCA9PT0gXCJodHRwczpcIiAmJiB0aGlzLmlzSG9zdFBhdGhNYXRjaCh1cmwpO1xuXHR9XG5cdGlzSG9zdFBhdGhNYXRjaCh1cmwpIHtcblx0XHRpZiAoIXRoaXMuaG9zdG5hbWVNYXRjaCB8fCAhdGhpcy5wYXRobmFtZU1hdGNoKSByZXR1cm4gZmFsc2U7XG5cdFx0Y29uc3QgaG9zdG5hbWVNYXRjaFJlZ2V4cyA9IFt0aGlzLmNvbnZlcnRQYXR0ZXJuVG9SZWdleCh0aGlzLmhvc3RuYW1lTWF0Y2gpLCB0aGlzLmNvbnZlcnRQYXR0ZXJuVG9SZWdleCh0aGlzLmhvc3RuYW1lTWF0Y2gucmVwbGFjZSgvXlxcKlxcLi8sIFwiXCIpKV07XG5cdFx0Y29uc3QgcGF0aG5hbWVNYXRjaFJlZ2V4ID0gdGhpcy5jb252ZXJ0UGF0dGVyblRvUmVnZXgodGhpcy5wYXRobmFtZU1hdGNoKTtcblx0XHRyZXR1cm4gISFob3N0bmFtZU1hdGNoUmVnZXhzLmZpbmQoKHJlZ2V4KSA9PiByZWdleC50ZXN0KHVybC5ob3N0bmFtZSkpICYmIHBhdGhuYW1lTWF0Y2hSZWdleC50ZXN0KHVybC5wYXRobmFtZSk7XG5cdH1cblx0aXNVbmtub3duUHJvdG9jb2wodXJsKSB7XG5cdFx0cmV0dXJuICF0aGlzLnByb3RvY29sTWF0Y2hlcy5pbmNsdWRlcyh1cmwucHJvdG9jb2wuc2xpY2UoMCwgLTEpKTtcblx0fVxuXHRpc1BhdGhNYXRjaCh1cmwpIHtcblx0XHRpZiAoIXRoaXMucGF0aG5hbWVNYXRjaCkgcmV0dXJuIGZhbHNlO1xuXHRcdHJldHVybiB0aGlzLmNvbnZlcnRQYXR0ZXJuVG9SZWdleCh0aGlzLnBhdGhuYW1lTWF0Y2gpLnRlc3QodXJsLnBhdGhuYW1lKTtcblx0fVxuXHRpc0ZpbGVNYXRjaCh1cmwpIHtcblx0XHRyZXR1cm4gdXJsLnByb3RvY29sID09PSBcImZpbGU6XCIgJiYgdGhpcy5pc1BhdGhNYXRjaCh1cmwpO1xuXHR9XG5cdGlzRnRwTWF0Y2goX3VybCkge1xuXHRcdHRocm93IEVycm9yKFwiTm90IGltcGxlbWVudGVkOiBmdHA6Ly8gcGF0dGVybiBtYXRjaGluZy4gT3BlbiBhIFBSIHRvIGFkZCBzdXBwb3J0XCIpO1xuXHR9XG5cdGlzVXJuTWF0Y2goX3VybCkge1xuXHRcdHRocm93IEVycm9yKFwiTm90IGltcGxlbWVudGVkOiB1cm46Ly8gcGF0dGVybiBtYXRjaGluZy4gT3BlbiBhIFBSIHRvIGFkZCBzdXBwb3J0XCIpO1xuXHR9XG5cdGNvbnZlcnRQYXR0ZXJuVG9SZWdleChwYXR0ZXJuKSB7XG5cdFx0Y29uc3Qgc3RhcnNSZXBsYWNlZCA9IHRoaXMuZXNjYXBlRm9yUmVnZXgocGF0dGVybikucmVwbGFjZSgvXFxcXFxcKi9nLCBcIi4qXCIpO1xuXHRcdHJldHVybiBSZWdFeHAoYF4ke3N0YXJzUmVwbGFjZWR9JGApO1xuXHR9XG5cdGVzY2FwZUZvclJlZ2V4KHN0cmluZykge1xuXHRcdHJldHVybiBzdHJpbmcucmVwbGFjZSgvWy4qKz9eJHt9KCl8W1xcXVxcXFxdL2csIFwiXFxcXCQmXCIpO1xuXHR9XG59O1xudmFyIEludmFsaWRNYXRjaFBhdHRlcm4gPSBjbGFzcyBleHRlbmRzIEVycm9yIHtcblx0Y29uc3RydWN0b3IobWF0Y2hQYXR0ZXJuLCByZWFzb24pIHtcblx0XHRzdXBlcihgSW52YWxpZCBtYXRjaCBwYXR0ZXJuIFwiJHttYXRjaFBhdHRlcm59XCI6ICR7cmVhc29ufWApO1xuXHR9XG59O1xuZnVuY3Rpb24gdmFsaWRhdGVQcm90b2NvbChtYXRjaFBhdHRlcm4sIHByb3RvY29sKSB7XG5cdGlmICghTWF0Y2hQYXR0ZXJuLlBST1RPQ09MUy5pbmNsdWRlcyhwcm90b2NvbCkgJiYgcHJvdG9jb2wgIT09IFwiKlwiKSB0aHJvdyBuZXcgSW52YWxpZE1hdGNoUGF0dGVybihtYXRjaFBhdHRlcm4sIGAke3Byb3RvY29sfSBub3QgYSB2YWxpZCBwcm90b2NvbCAoJHtNYXRjaFBhdHRlcm4uUFJPVE9DT0xTLmpvaW4oXCIsIFwiKX0pYCk7XG59XG5mdW5jdGlvbiB2YWxpZGF0ZUhvc3RuYW1lKG1hdGNoUGF0dGVybiwgaG9zdG5hbWUpIHtcblx0aWYgKGhvc3RuYW1lLmluY2x1ZGVzKFwiOlwiKSkgdGhyb3cgbmV3IEludmFsaWRNYXRjaFBhdHRlcm4obWF0Y2hQYXR0ZXJuLCBgSG9zdG5hbWUgY2Fubm90IGluY2x1ZGUgYSBwb3J0YCk7XG5cdGlmIChob3N0bmFtZS5pbmNsdWRlcyhcIipcIikgJiYgaG9zdG5hbWUubGVuZ3RoID4gMSAmJiAhaG9zdG5hbWUuc3RhcnRzV2l0aChcIiouXCIpKSB0aHJvdyBuZXcgSW52YWxpZE1hdGNoUGF0dGVybihtYXRjaFBhdHRlcm4sIGBJZiB1c2luZyBhIHdpbGRjYXJkICgqKSwgaXQgbXVzdCBnbyBhdCB0aGUgc3RhcnQgb2YgdGhlIGhvc3RuYW1lYCk7XG59XG4vLyNlbmRyZWdpb25cbmV4cG9ydCB7IEludmFsaWRNYXRjaFBhdHRlcm4sIE1hdGNoUGF0dGVybiB9O1xuIl0sImlnbm9yZUxpc3QiOlswLDEsMiwzLDQsMTBdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Q0FDQSxTQUFTLGlCQUFpQixLQUFLO0VBQzlCLElBQUksT0FBTyxRQUFRLE9BQU8sUUFBUSxZQUFZLE9BQU8sRUFBRSxNQUFNLElBQUk7RUFDakUsT0FBTztDQUNSOzs7Ozs7Ozs7Ozs7Ozs7O0NFWUEsSUFBTSxVRGZpQixXQUFXLFNBQVMsU0FBUyxLQUNoRCxXQUFXLFVBQ1gsV0FBVzs7OztFRVVmLENBQUMsU0FBVSxRQUFRLFNBQVM7R0FDMUIsT0FBTyxZQUFZLFlBQVksT0FBTyxXQUFXLGNBQWMsT0FBTyxVQUFVLFFBQVEsSUFDeEYsT0FBTyxXQUFXLGNBQWMsT0FBTyxNQUFNLE9BQU8sT0FBTyxLQUMxRCxTQUFTLE9BQU8sZUFBZSxjQUFjLGFBQWEsVUFBVSxNQUFNLE9BQU8sUUFBUSxRQUFRO0VBQ3BHLEVBQUEsQ0FBQyxTQUFTLFdBQVk7R0FBRTtHQUV0QixJQUFJLGdCQUFnQixTQUFTLEdBQUcsR0FBRztJQUNqQyxnQkFBZ0IsT0FBTyxrQkFDbEIsRUFBRSxXQUFXLENBQUMsRUFBRSxhQUFhLFNBQVMsU0FBVSxHQUFHLEdBQUc7S0FBRSxFQUFFLFlBQVk7SUFBRyxLQUMxRSxTQUFVLEdBQUcsR0FBRztLQUFFLEtBQUssSUFBSSxLQUFLLEdBQUcsSUFBSSxPQUFPLFVBQVUsZUFBZSxLQUFLLEdBQUcsQ0FBQyxHQUFHLEVBQUUsS0FBSyxFQUFFO0lBQUk7SUFDcEcsT0FBTyxjQUFjLEdBQUcsQ0FBQztHQUMzQjtHQUNBLFNBQVMsVUFBVSxHQUFHLEdBQUc7SUFDdkIsSUFBSSxPQUFPLE1BQU0sY0FBYyxNQUFNLE1BQ2pDLE1BQU0sSUFBSSxVQUFVLHlCQUF5QixPQUFPLENBQUMsSUFBSSwrQkFBK0I7SUFDNUYsY0FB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