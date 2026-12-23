function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t$1 = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$2 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$2(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$2({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t$1, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C$1 = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C$1, f2 = cd.transition;
  cd.transition = null;
  try {
    C$1 = 1, fd(a, b, c, d);
  } finally {
    C$1 = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C$1, f2 = cd.transition;
  cd.transition = null;
  try {
    C$1 = 4, fd(a, b, c, d);
  } finally {
    C$1 = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Nd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C$1;
    try {
      var c = eg;
      for (C$1 = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C$1 = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C$1;
  C$1 = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C$1 = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C$1;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C$1;
  try {
    if (ok.transition = null, C$1 = 1, a) return a();
  } finally {
    C$1 = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C$1, e = ok.transition;
  try {
    ok.transition = null, C$1 = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C$1 = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C$1;
    C$1 = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C$1 = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C$1;
    try {
      ok.transition = null;
      C$1 = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C$1 = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C$1;
};
Ic = function(a, b) {
  var c = C$1;
  try {
    return C$1 = a, b();
  } finally {
    C$1 = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}
function temperatureGains(t2) {
  const k2 = Math.max(-100, Math.min(100, Number(t2) || 0)) / 100;
  if (k2 >= 0) return [1, 1 - 0.1 * k2, 1 - 0.35 * k2];
  return [1 + 0.35 * k2, 1 + 0.1 * k2, 1];
}
const clamp$1 = (v2, min, max) => Math.min(max, Math.max(min, v2));
const CH_FILTER_ID = "starx-channel-comp";
function channelFilter(r2, g, b) {
  let matrix = document.getElementById(CH_FILTER_ID + "-m");
  if (!matrix) {
    const NS = "http://www.w3.org/2000/svg";
    const svg2 = document.createElementNS(NS, "svg");
    svg2.setAttribute("width", "0");
    svg2.setAttribute("height", "0");
    svg2.setAttribute("aria-hidden", "true");
    svg2.style.position = "absolute";
    const filter = document.createElementNS(NS, "filter");
    filter.setAttribute("id", CH_FILTER_ID);
    filter.setAttribute("color-interpolation-filters", "sRGB");
    matrix = document.createElementNS(NS, "feColorMatrix");
    matrix.setAttribute("id", CH_FILTER_ID + "-m");
    matrix.setAttribute("type", "matrix");
    filter.appendChild(matrix);
    svg2.appendChild(filter);
    document.body.appendChild(svg2);
  }
  matrix.setAttribute("values", ` 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`);
  return `url(#${CH_FILTER_ID})`;
}
function applyAppCompensation(s, active) {
  const root = document.documentElement;
  if (!active) {
    root.style.filter = "";
    return;
  }
  const bright = clamp$1(1 + s.brightness + s.exposure, 0, 3);
  const contrast = clamp$1(1 + s.contrast, 0, 3);
  const sat = clamp$1(1 + s.saturation * 0.75, 0, 4) * clamp$1(1 + s.vibrance * 0.4, 0, 3);
  const parts = [];
  if (s.hueRotation !== 0) parts.push(`hue-rotate(${-s.hueRotation}deg)`);
  if (sat > 0.01 && sat !== 1) parts.push(`saturate(${(1 / sat).toFixed(4)})`);
  if (contrast > 0.01 && contrast !== 1) parts.push(`contrast(${(1 / contrast).toFixed(4)})`);
  if (bright > 0.01 && bright !== 1) parts.push(`brightness(${(1 / bright).toFixed(4)})`);
  const [tr, tg2, tb2] = temperatureGains(s.temperature);
  const gains = [s.redChannel / 100 * tr, s.greenChannel / 100 * tg2, s.blueChannel / 100 * tb2];
  if (gains.some((v2) => Math.abs(v2 - 1) > 1e-3)) {
    const inv = gains.map((v2) => (1 / Math.max(0.05, v2)).toFixed(4));
    parts.push(channelFilter(+inv[0], +inv[1], +inv[2]));
  }
  root.style.filter = parts.join(" ");
}
const DEFAULT_SETTINGS = {
  brightness: 0,
  contrast: 0,
  exposure: 0,
  gamma: 0,
  saturation: 0,
  vibrance: 0,
  temperature: 0,
  hueRotation: 0,
  redChannel: 100,
  greenChannel: 100,
  blueChannel: 100
};
const AppContext = reactExports.createContext(null);
function AppProvider({ children }) {
  const [screen, setScreen] = reactExports.useState("activation");
  const [license, setLicense] = reactExports.useState(null);
  const [settings, setSettings] = reactExports.useState(DEFAULT_SETTINGS);
  const [profiles, setProfiles] = reactExports.useState([]);
  const [activeProfileId, setActiveProfileId] = reactExports.useState(null);
  const [lang, setLangState] = reactExports.useState("EN");
  const [masterOn, setMasterOnState] = reactExports.useState(true);
  const [statusText, setStatusText] = reactExports.useState("STATUS  Ready.");
  const setStatus = reactExports.useCallback((text) => setStatusText(text), []);
  reactExports.useEffect(() => {
    const init = async () => {
      try {
        const api = window.starx;
        if (!api) {
          return;
        }
        const [storedSettings, storedProfiles, activeId, storedLang, storedMaster] = await Promise.all([
          api.settings.get(),
          api.profiles.getAll(),
          api.profiles.getActive(),
          api.app.getLanguage(),
          api.app.getMasterOn()
        ]);
        if (storedSettings) setSettings({ ...DEFAULT_SETTINGS });
        if (storedProfiles && storedProfiles.length > 0) setProfiles(storedProfiles);
        else setProfiles([{ id: "preset-starx", name: "StarX", settings: { ...DEFAULT_SETTINGS }, isPreset: true }]);
        if (activeId) setActiveProfileId(activeId);
        if (storedLang) setLangState(storedLang);
        if (storedMaster !== void 0) setMasterOnState(storedMaster);
        const check = await api.license.check();
        if (check.valid) {
          const rec = await api.license.get();
          setLicense(rec);
        }
      } catch (e) {
        console.error("Init error:", e);
      }
    };
    init();
  }, []);
  reactExports.useEffect(() => {
    if (!window.starx?.license.onRevoked) return;
    return window.starx.license.onRevoked((msg) => {
      sessionStorage.setItem("starx.revoked", msg);
      setLicense(null);
      setScreen("activation");
    });
  }, []);
  reactExports.useEffect(() => {
    if (!window.starx?.onSettingsChanged) return;
    return window.starx.onSettingsChanged((s) => {
      setSettings((cur) => ({ ...cur, ...s.settings }));
      setMasterOnState(s.masterOn);
    });
  }, []);
  reactExports.useEffect(() => {
    if (!window.starx) return;
    window.starx.filter.apply(settings, masterOn);
  }, [settings, masterOn]);
  const [windowFocused, setWindowFocused] = reactExports.useState(document.hasFocus());
  reactExports.useEffect(() => {
    const onFocus = () => setWindowFocused(true);
    const onBlur = () => setWindowFocused(false);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
    };
  }, []);
  reactExports.useEffect(() => {
    applyAppCompensation(settings, masterOn);
  }, [settings, masterOn, windowFocused]);
  const saveSettings = reactExports.useCallback(async () => {
    if (!window.starx) return;
    await window.starx.settings.save(settings);
    await window.starx.filter.apply(settings, masterOn);
    setStatus("STATUS  Saved and applied.");
  }, [settings, masterOn]);
  const resetSettings = reactExports.useCallback(async () => {
    if (!window.starx) return;
    const result = await window.starx.settings.reset();
    if (result.success) {
      setSettings({ ...DEFAULT_SETTINGS, ...result.settings });
      await window.starx.filter.apply(result.settings, masterOn);
      setStatus("STATUS  Reset to defaults.");
    }
  }, [masterOn]);
  const setActiveProfile = reactExports.useCallback(async (id2) => {
    await window.starx.profiles.setActive(id2);
    setActiveProfileId(id2);
    const newSettings = await window.starx.settings.get();
    if (newSettings) setSettings(newSettings);
    setStatus("STATUS  Profile loaded.");
  }, []);
  const saveCurrentAsProfile = reactExports.useCallback(async (name) => {
    const id2 = `profile-${Date.now()}`;
    const profile = {
      id: id2,
      name,
      settings: { ...settings },
      isPreset: false
    };
    await window.starx.profiles.save(profile);
    setProfiles((prev) => [...prev, profile]);
    setActiveProfileId(id2);
    await window.starx.profiles.setActive(id2);
    setStatus(`STATUS  Profile "${name}" saved.`);
  }, [settings]);
  const deleteProfile = reactExports.useCallback(async (id2) => {
    await window.starx.profiles.delete(id2);
    setProfiles((prev) => prev.filter((p2) => p2.id !== id2));
    if (activeProfileId === id2) {
      setActiveProfileId("preset-starx");
    }
    setStatus("STATUS  Profile deleted.");
  }, [activeProfileId]);
  const renameProfile = reactExports.useCallback(async (id2, name) => {
    const result = await window.starx.profiles.rename(id2, name);
    if (result.success) {
      setProfiles((prev) => prev.map((p2) => p2.id === id2 ? { ...p2, name } : p2));
      setStatus(`STATUS  Renamed to "${name}".`);
    }
    return result;
  }, []);
  const importProfile = reactExports.useCallback(async (profile) => {
    const imported = { ...profile, isPreset: false };
    await window.starx.profiles.save(imported);
    setProfiles((prev) => {
      const existing = prev.findIndex((p2) => p2.id === imported.id);
      if (existing >= 0) {
        const copy = [...prev];
        copy[existing] = imported;
        return copy;
      }
      return [...prev, imported];
    });
    setStatus(`STATUS  Profile "${imported.name}" imported.`);
  }, []);
  const setLang = reactExports.useCallback(async (l2) => {
    await window.starx.app.setLanguage(l2);
    setLangState(l2);
  }, []);
  const setMasterOn = reactExports.useCallback(async (v2) => {
    await window.starx.app.setMasterOn(v2);
    setMasterOnState(v2);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AppContext.Provider,
    {
      value: {
        screen,
        setScreen,
        license,
        setLicense,
        settings,
        setSettings,
        saveSettings,
        resetSettings,
        profiles,
        activeProfileId,
        setActiveProfile,
        saveCurrentAsProfile,
        deleteProfile,
        renameProfile,
        importProfile,
        lang,
        setLang,
        masterOn,
        setMasterOn,
        statusText,
        setStatus
      },
      children
    }
  );
}
function useApp() {
  const ctx = reactExports.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
const DEFAULTS$1 = {
  mode: "default",
  guiOpacity: 71,
  matteBlur: false,
  useImage: false,
  backdrop: "off",
  dim: 40,
  blur: 0,
  windowOpacity: 100
};
const KEY = "starx.appearance";
function load() {
  try {
    return { ...DEFAULTS$1, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return { ...DEFAULTS$1 };
  }
}
const AppearanceContext = reactExports.createContext(null);
function AppearanceProvider({ children }) {
  const [look, setLook] = reactExports.useState(load);
  const [image, setImage] = reactExports.useState(null);
  reactExports.useEffect(() => {
    window.starx?.appearance.getImage().then(setImage).catch(() => setImage(null));
  }, []);
  reactExports.useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(look));
  }, [look]);
  const hasPicture = look.useImage && !!image;
  reactExports.useEffect(() => {
    const root = document.documentElement.style;
    const a = look.guiOpacity / 100;
    const slate = look.mode === "slate";
    root.setProperty("--app-bg", hasPicture || look.backdrop !== "off" ? "transparent" : "#000000");
    root.setProperty("--panel-bg", slate ? `rgba(0,0,0,${a})` : "#000000");
    root.setProperty("--card-bg", slate ? `rgba(17,17,17,${a})` : "#111111");
    root.setProperty("--panel-blur", slate && look.matteBlur ? "blur(14px)" : "none");
    root.setProperty("--titlebar-bg", hasPicture ? "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.15))" : "var(--panel-bg)");
    root.setProperty("--titlebar-border", hasPicture ? "transparent" : "rgba(64,64,64,0.4)");
  }, [look.mode, look.guiOpacity, look.matteBlur, look.backdrop, hasPicture]);
  reactExports.useEffect(() => {
    window.starx?.window.setOpacity(look.windowOpacity / 100);
  }, [look.windowOpacity]);
  const update = reactExports.useCallback((patch) => setLook((l2) => ({ ...l2, ...patch })), []);
  const pickImage = reactExports.useCallback(async () => {
    const res = await window.starx.appearance.pickImage();
    if (res.ok && res.dataUrl) {
      setImage(res.dataUrl);
      setLook((l2) => ({ ...l2, useImage: true }));
      return null;
    }
    return res.error ?? null;
  }, []);
  const clearImage = reactExports.useCallback(async () => {
    await window.starx.appearance.clearImage();
    setImage(null);
    setLook((l2) => ({ ...l2, useImage: false }));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppearanceContext.Provider, { value: { look, update, image, pickImage, clearImage }, children });
}
function useAppearance() {
  const ctx = reactExports.useContext(AppearanceContext);
  if (!ctx) throw new Error("useAppearance outside AppearanceProvider");
  return ctx;
}
function BackgroundLayer() {
  const { look, image } = useAppearance();
  const [inFront, setInFront] = reactExports.useState(document.hasFocus());
  reactExports.useEffect(() => {
    const on = () => setInFront(true);
    const off = () => setInFront(false);
    window.addEventListener("focus", on);
    window.addEventListener("blur", off);
    return () => {
      window.removeEventListener("focus", on);
      window.removeEventListener("blur", off);
    };
  }, []);
  if (look.useImage && image) {
    const isGif = image.startsWith("data:image/gif");
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 -z-10 overflow-hidden bg-black pointer-events-none", children: [
      (!isGif || inFront) && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: image,
          alt: "",
          className: "w-full h-full object-cover",
          style: { filter: look.blur ? `blur(${look.blur}px)` : void 0, transform: look.blur ? "scale(1.05)" : void 0 }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black", style: { opacity: look.dim / 100 } })
    ] });
  }
  if (look.backdrop === "off") return null;
  const bg2 = look.backdrop === "soft" ? "radial-gradient(60% 70% at 50% 40%, rgba(34,197,94,0.16), transparent 70%), #000" : [
    "radial-gradient(30% 35% at 18% 22%, rgba(34,197,94,0.22), transparent 70%)",
    "radial-gradient(28% 32% at 82% 18%, rgba(56,189,248,0.18), transparent 70%)",
    "radial-gradient(32% 36% at 70% 82%, rgba(168,85,247,0.16), transparent 70%)",
    "radial-gradient(26% 30% at 25% 78%, rgba(244,114,182,0.14), transparent 70%)",
    "#000"
  ].join(", ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 pointer-events-none", style: { background: bg2 } });
}
const OUTER = 372;
const INNER = 114;
const C = 512;
const STAR_PATH = Array.from({ length: 16 }, (_, i) => {
  const r2 = i % 2 === 0 ? OUTER : INNER;
  const a = Math.PI / 8 * i - Math.PI / 2;
  return `${i === 0 ? "M" : "L"}${(C + r2 * Math.cos(a)).toFixed(1)},${(C + r2 * Math.sin(a)).toFixed(1)}`;
}).join(" ") + "Z";
function StarXLogo({ size = 48, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "112 112 800 800",
      className,
      xmlns: "http://www.w3.org/2000/svg",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: STAR_PATH, fill: "#ffffff" })
    }
  );
}
function useVersion() {
  const [version, setVersion] = reactExports.useState("");
  reactExports.useEffect(() => {
    window.starx?.getVersion().then(setVersion).catch(() => {
    });
  }, []);
  return version;
}
function SplashScreen({ onDone, loading = false }) {
  const version = useVersion();
  const [progress, setProgress] = reactExports.useState(0);
  const [phase, setPhase] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (loading) {
      const steps2 = [
        { target: 40, delay: 0, duration: 300 },
        { target: 75, delay: 350, duration: 400 },
        { target: 100, delay: 800, duration: 300 }
      ];
      const timers2 = [];
      let last2 = 0;
      steps2.forEach(({ target, delay, duration }) => {
        const startVal = last2;
        last2 = target;
        const t2 = setTimeout(() => {
          const start = Date.now();
          const tick = () => {
            const pct = Math.min((Date.now() - start) / duration, 1);
            const eased = 1 - Math.pow(1 - pct, 3);
            setProgress(Math.round(startVal + (target - startVal) * eased));
            if (pct < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, delay);
        timers2.push(t2);
      });
      const done2 = setTimeout(onDone, 1400);
      timers2.push(done2);
      return () => timers2.forEach(clearTimeout);
    }
    const steps = [
      { target: 35, delay: 0, duration: 600 },
      { target: 65, delay: 650, duration: 500 },
      { target: 88, delay: 1200, duration: 600 },
      { target: 100, delay: 2e3, duration: 400 }
    ];
    const timers = [];
    let last = 0;
    steps.forEach(({ target, delay, duration }) => {
      const startVal = last;
      last = target;
      const t2 = setTimeout(() => {
        const start = Date.now();
        const tick = () => {
          const pct = Math.min((Date.now() - start) / duration, 1);
          const eased = 1 - Math.pow(1 - pct, 3);
          setProgress(Math.round(startVal + (target - startVal) * eased));
          if (pct < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, delay);
      timers.push(t2);
    });
    const p1 = setTimeout(() => setPhase(1), 400);
    const p2 = setTimeout(() => setPhase(2), 900);
    const p3 = setTimeout(() => setPhase(3), 1400);
    const done = setTimeout(onDone, 3e3);
    timers.push(p1, p2, p3, done);
    return () => timers.forEach(clearTimeout);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 bg-black flex flex-col items-center justify-center select-none overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-900/20 rounded-full blur-[120px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-900/15 rounded-full blur-[80px]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none opacity-5",
        style: {
          backgroundImage: "linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-6 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarXLogo, { size: 80 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl font-black tracking-[0.3em] text-white uppercase mb-1", children: "STARX" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-[0.4em] text-green-400 uppercase", children: "DISPLAY & COLOR TOOL" })
      ] }),
      !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 text-sm font-medium text-neutral-400 h-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "transition-all duration-500",
            style: { opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0)" : "translateY(8px)" },
            children: "Sharper visuals."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "transition-all duration-500",
            style: { opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? "translateY(0)" : "translateY(8px)" },
            children: "Better gameplay."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "transition-all duration-500 text-green-400",
            style: { opacity: phase >= 3 ? 1 : 0, transform: phase >= 3 ? "translateY(0)" : "translateY(8px)" },
            children: "Visuals beyond default."
          }
        )
      ] }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-neutral-500 h-5 tracking-widest", children: "Setting up…" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 w-72", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-neutral-500 font-mono", children: loading ? "Launching…" : "Loading…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-green-400 font-mono font-semibold", children: [
            progress,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full bg-neutral-800 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full transition-all duration-200",
            style: { width: `${progress}%` }
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-6 text-xs text-neutral-700 font-mono tracking-widest", children: version ? `v${version} · StarX` : "StarX" })
  ] });
}
function ActivationScreen() {
  const { setScreen, setLicense } = useApp();
  const version = useVersion();
  const [key, setKey] = reactExports.useState("");
  const revoked = sessionStorage.getItem("starx.revoked");
  const [state, setState] = reactExports.useState(revoked ? "error" : "idle");
  const [errorMsg, setErrorMsg] = reactExports.useState(revoked ?? "");
  if (revoked) sessionStorage.removeItem("starx.revoked");
  const handleKeyInput = (e) => {
    const val = e.target.value.replace(/[^A-Za-z0-9-]/g, "");
    if (val.length <= 22) setKey(val);
    if (state === "error") setState("idle");
  };
  const handleActivate = async () => {
    if (!key.trim()) return;
    setState("loading");
    setErrorMsg("");
    try {
      const result = await window.starx.license.activate(key);
      if (result.success && result.record) {
        setLicense(result.record);
        setState("success");
        setTimeout(() => setScreen("loading"), 800);
      } else {
        setState("error");
        setErrorMsg(result.error ?? "Invalid license key. Please check and try again.");
      }
    } catch {
      setState("error");
      setErrorMsg("An unexpected error occurred. Please try again.");
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleActivate();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 bg-black flex flex-col select-none overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "drag-region h-8 flex items-center justify-end px-4 gap-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "no-drag flex gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => window.starx.window.minimize(),
          className: "w-3 h-3 rounded-full bg-neutral-700 hover:bg-yellow-500 transition-colors"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => window.starx.window.maximize(),
          className: "w-3 h-3 rounded-full bg-neutral-700 hover:bg-green-500 transition-colors"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => window.starx.window.close(),
          className: "w-3 h-3 rounded-full bg-neutral-700 hover:bg-red-500 transition-colors"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-900/15 rounded-full blur-[150px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-[0.03]",
          style: {
            backgroundImage: "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-[440px] animate-slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#111827]/80 backdrop-blur border border-neutral-700/40 rounded-2xl p-10 shadow-2xl shadow-black/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarXLogo, { size: 56 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 text-3xl font-black tracking-[0.25em] text-white uppercase", children: "STARX" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-neutral-400 font-medium", children: "Enter your license key to activate" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-bold tracking-widest text-neutral-500 uppercase mb-2", children: "License Key" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: key,
              onChange: handleKeyInput,
              onKeyDown: handleKeyDown,
              placeholder: "Enter your key here...",
              maxLength: 22,
              spellCheck: false,
              autoComplete: "off",
              className: `
                  w-full px-4 py-3.5 rounded-xl font-mono text-sm
                  bg-[#0d1526] border transition-all duration-200
                  text-white placeholder-neutral-600 outline-none tracking-widest
                  ${state === "error" ? "border-rose-500/70 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20" : "border-neutral-700/60 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"}
                `
            }
          )
        ] }),
        state === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 px-3 py-2.5 rounded-lg bg-rose-900/20 border border-rose-700/40 flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-rose-400 mt-0.5", children: "⚠" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-rose-300", children: errorMsg })
        ] }),
        state === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 px-3 py-2.5 rounded-lg bg-green-900/20 border border-green-700/40 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: "✓" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-green-300", children: "Activation successful! Launching StarX…" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: handleActivate,
            disabled: state === "loading" || state === "success" || !key.trim(),
            className: `
                w-full py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-200
                ${state === "loading" || state === "success" || !key.trim() ? "bg-green-600/40 text-green-200/50 cursor-not-allowed" : "bg-green-500 hover:bg-green-400 text-neutral-950 shadow-lg shadow-green-900/30 hover:shadow-green-900/50 active:scale-[0.98]"}
              `,
            children: state === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 animate-spin", viewBox: "0 0 24 24", fill: "none", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" })
              ] }),
              "Activating…"
            ] }) : "Activate"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-center text-xs text-neutral-700", children: [
        "StarX · Display & Color Tool",
        version && ` · v${version}`
      ] })
    ] }) })
  ] });
}
function TitleBar() {
  const { license, lang, setLang, masterOn, setMasterOn, setScreen } = useApp();
  const isLifetime = license?.type === "lifetime";
  const expiresAt = license?.expiresAt ? new Date(license.expiresAt).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" }) : null;
  const planLabel = isLifetime ? "Lifetime | Unlimited" : expiresAt ? `1 Month | Expires ${expiresAt}` : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "drag-region flex items-center justify-between px-5 h-14 shrink-0 titlebar-bg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 no-drag", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StarXLogo, { size: 32 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-black tracking-[0.2em] text-white uppercase", children: "STARX" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] font-semibold tracking-[0.3em] text-green-400 uppercase mt-0.5", children: "Display & Color Tool" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "no-drag flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-neutral-400 font-medium", children: planLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "status-pill bg-green-900/40 text-green-400 border border-green-700/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-green-400" }),
          "ACTIVE"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-px bg-neutral-700/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 bg-neutral-800/60 rounded-lg p-0.5 border border-neutral-700/40", children: ["EN", "DE", "RU"].map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setLang(l2),
          className: `
                px-2.5 py-1 rounded-md text-xs font-bold tracking-wider transition-all duration-150
                ${lang === l2 ? "bg-green-600 text-white shadow-sm" : "text-neutral-400 hover:text-neutral-200"}
              `,
          children: l2
        },
        l2
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-neutral-400 tracking-widest", children: masterOn ? "ON" : "OFF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMasterOn(!masterOn),
            className: `
              relative w-11 h-6 rounded-full transition-colors duration-200
              ${masterOn ? "bg-green-500" : "bg-neutral-700"}
            `,
            "aria-label": "Master toggle",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `
                absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm
                transition-transform duration-200
                ${masterOn ? "translate-x-5" : "translate-x-0"}
              `
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-px bg-neutral-700/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => window.starx.window.minimize(),
            className: "w-7 h-7 rounded-lg bg-neutral-800/60 border border-neutral-700/40 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors flex items-center justify-center text-sm font-bold",
            title: "Minimize",
            children: "−"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => window.starx.window.maximize(),
            className: "w-7 h-7 rounded-lg bg-neutral-800/60 border border-neutral-700/40 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors flex items-center justify-center text-xs",
            title: "Maximize",
            children: "⤢"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => window.starx.window.close(),
            className: "w-7 h-7 rounded-lg bg-neutral-800/60 border border-rose-700/30 text-neutral-400 hover:text-white hover:bg-rose-600 transition-colors flex items-center justify-center text-sm font-bold",
            title: "Close",
            children: "×"
          }
        )
      ] })
    ] })
  ] });
}
const EN = {
  privateVisualSetup: "DISPLAY & COLOR TOOL",
  active: "ACTIVE",
  lifetime: "Lifetime",
  oneMonth: "1 Month",
  expires: "Expires",
  unlimited: "Unlimited",
  readyPresets: "Ready Presets",
  myProfiles: "My Profiles",
  support247: "24/7 SUPPORT",
  needHelp: "Need help? Join our Discord",
  openDiscord: "Open Discord",
  statusSaved: "STATUS  Saved and applied.",
  statusApplied: "STATUS  Applied.",
  statusReset: "STATUS  Reset to defaults.",
  basicLightTone: "BASIC — Light & Tone",
  brightness: "Brightness",
  contrast: "Contrast",
  exposure: "Exposure",
  gamma: "Gamma",
  colorSaturation: "COLOR — Color & Saturation",
  saturation: "Saturation",
  vibrance: "Vibrance",
  temperature: "Temperature",
  hueRotation: "Hue Rotation",
  resetBlock: "Reset Block",
  addProfile: "ADD PROFILE",
  createProfile: "Create Profile",
  profileName: "Profile name…",
  saveProfile: "+ Save Profile",
  renameSelected: "Rename Selected",
  presetFiles: "PRESET FILES",
  yourConfigs: "Your Configs",
  importHint: "Import a JSON profile — it will appear in the left sidebar automatically.",
  importJSON: "Import JSON",
  exportJSON: "Export JSON",
  deleteProfile: "Delete Profile",
  reset: "Reset",
  save: "Save",
  enterLicenseKey: "Enter your license key to activate",
  activate: "Activate",
  activating: "Activating…",
  invalidKey: "Invalid license key. Please check and try again.",
  expiredKey: "This license key has expired.",
  keyPlaceholder: "StarX-XXXXXX-XXXXXX-LF",
  sharpVisuals: "Sharper visuals.",
  betterGameplay: "Better gameplay.",
  tagline: "Visuals beyond default.",
  loading: "Loading…",
  keyGenerator: "Key Generator",
  generateKey: "Generate Key",
  keyType: "Key Type",
  oneMonthKey: "1 Month",
  lifetimeKey: "Lifetime",
  generateCount: "Count",
  generatedKeys: "Generated Keys",
  copyKey: "Copy",
  copied: "Copied!",
  keyStatus: "Status",
  statusActive: "Active",
  statusExpired: "Expired",
  statusLifetime: "Lifetime",
  clearAll: "Clear All",
  backToApp: "Back to App"
};
const DE = {
  privateVisualSetup: "ANZEIGE- & FARBTOOL",
  active: "AKTIV",
  lifetime: "Lebenslang",
  oneMonth: "1 Monat",
  expires: "Läuft ab",
  unlimited: "Unbegrenzt",
  readyPresets: "Fertige Voreinstellungen",
  myProfiles: "Meine Profile",
  support247: "24/7 SUPPORT",
  needHelp: "Hilfe benötigt? Tritt unserem Discord bei",
  openDiscord: "Discord öffnen",
  statusSaved: "STATUS  Gespeichert und angewendet.",
  statusApplied: "STATUS  Angewendet.",
  statusReset: "STATUS  Auf Standard zurückgesetzt.",
  basicLightTone: "BASIS — Licht & Ton",
  brightness: "Helligkeit",
  contrast: "Kontrast",
  exposure: "Belichtung",
  gamma: "Gamma",
  colorSaturation: "FARBE — Farbe & Sättigung",
  saturation: "Sättigung",
  vibrance: "Lebendigkeit",
  temperature: "Farbtemperatur",
  hueRotation: "Farbtonrotation",
  resetBlock: "Block zurücksetzen",
  addProfile: "PROFIL HINZUFÜGEN",
  createProfile: "Profil erstellen",
  profileName: "Profilname…",
  saveProfile: "+ Profil speichern",
  renameSelected: "Ausgewähltes umbenennen",
  presetFiles: "VOREINSTELLUNGSDATEIEN",
  yourConfigs: "Deine Konfigurationen",
  importHint: "JSON-Profil importieren — es erscheint automatisch in der linken Seitenleiste.",
  importJSON: "JSON importieren",
  exportJSON: "JSON exportieren",
  deleteProfile: "Profil löschen",
  reset: "Zurücksetzen",
  save: "Speichern",
  enterLicenseKey: "Lizenzschlüssel eingeben",
  activate: "Aktivieren",
  activating: "Aktivierung…",
  invalidKey: "Ungültiger Lizenzschlüssel.",
  expiredKey: "Dieser Lizenzschlüssel ist abgelaufen.",
  keyPlaceholder: "StarX-XXXXXX-XXXXXX-LF",
  sharpVisuals: "Schärfere Grafik.",
  betterGameplay: "Besseres Gameplay.",
  tagline: "Visuals jenseits des Standards.",
  loading: "Wird geladen…",
  keyGenerator: "Schlüsselgenerator",
  generateKey: "Schlüssel generieren",
  keyType: "Schlüsseltyp",
  oneMonthKey: "1 Monat",
  lifetimeKey: "Lebenslang",
  generateCount: "Anzahl",
  generatedKeys: "Generierte Schlüssel",
  copyKey: "Kopieren",
  copied: "Kopiert!",
  keyStatus: "Status",
  statusActive: "Aktiv",
  statusExpired: "Abgelaufen",
  statusLifetime: "Lebenslang",
  clearAll: "Alle löschen",
  backToApp: "Zurück zur App"
};
const RU = {
  privateVisualSetup: "ИНСТРУМЕНТ ЭКРАНА И ЦВЕТА",
  active: "АКТИВНО",
  lifetime: "Навсегда",
  oneMonth: "1 месяц",
  expires: "Истекает",
  unlimited: "Безлимит",
  readyPresets: "Готовые пресеты",
  myProfiles: "Мои профили",
  support247: "ПОДДЕРЖКА 24/7",
  needHelp: "Нужна помощь? Присоединитесь к Discord",
  openDiscord: "Открыть Discord",
  statusSaved: "СТАТУС  Сохранено и применено.",
  statusApplied: "СТАТУС  Применено.",
  statusReset: "СТАТУС  Сброс до стандартных.",
  basicLightTone: "БАЗОВЫЕ — Свет и тон",
  brightness: "Яркость",
  contrast: "Контраст",
  exposure: "Экспозиция",
  gamma: "Гамма",
  colorSaturation: "ЦВЕТ — Цвет и насыщенность",
  saturation: "Насыщенность",
  vibrance: "Вибранс",
  temperature: "Температура",
  hueRotation: "Поворот оттенка",
  resetBlock: "Сбросить блок",
  addProfile: "ДОБАВИТЬ ПРОФИЛЬ",
  createProfile: "Создать профиль",
  profileName: "Название профиля…",
  saveProfile: "+ Сохранить профиль",
  renameSelected: "Переименовать выбранный",
  presetFiles: "ФАЙЛЫ ПРЕСЕТОВ",
  yourConfigs: "Ваши конфигурации",
  importHint: "Импортируйте JSON-профиль — он автоматически появится в левой панели.",
  importJSON: "Импорт JSON",
  exportJSON: "Экспорт JSON",
  deleteProfile: "Удалить профиль",
  reset: "Сброс",
  save: "Сохранить",
  enterLicenseKey: "Введите лицензионный ключ для активации",
  activate: "Активировать",
  activating: "Активация…",
  invalidKey: "Неверный лицензионный ключ.",
  expiredKey: "Этот лицензионный ключ истёк.",
  keyPlaceholder: "StarX-XXXXXX-XXXXXX-LF",
  sharpVisuals: "Чёткая картинка.",
  betterGameplay: "Лучший геймплей.",
  tagline: "Визуал за пределами стандартного.",
  loading: "Загрузка…",
  keyGenerator: "Генератор ключей",
  generateKey: "Создать ключ",
  keyType: "Тип ключа",
  oneMonthKey: "1 месяц",
  lifetimeKey: "Навсегда",
  generateCount: "Количество",
  generatedKeys: "Созданные ключи",
  copyKey: "Копировать",
  copied: "Скопировано!",
  keyStatus: "Статус",
  statusActive: "Активно",
  statusExpired: "Истекло",
  statusLifetime: "Навсегда",
  clearAll: "Очистить всё",
  backToApp: "Вернуться в приложение"
};
const translations = { EN, DE, RU };
function t(lang, key) {
  return translations[lang][key] ?? translations["EN"][key] ?? key;
}
function LeftSidebar() {
  const { profiles, activeProfileId, setActiveProfile, lang, statusText } = useApp();
  const presets = profiles.filter((p2) => p2.isPreset);
  const myProfiles = profiles.filter((p2) => !p2.isPreset);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-56 shrink-0 flex flex-col panel-bg border-r border-neutral-700/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-3 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "section-header", children: t(lang, "readyPresets") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: presets.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProfileItem,
          {
            name: p2.name,
            active: activeProfileId === p2.id,
            isPreset: true,
            onClick: () => setActiveProfile(p2.id)
          },
          p2.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "section-header", children: t(lang, "myProfiles") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: myProfiles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-600 italic px-2", children: "No custom profiles yet." }) : myProfiles.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProfileItem,
          {
            name: p2.name,
            active: activeProfileId === p2.id,
            isPreset: false,
            onClick: () => setActiveProfile(p2.id)
          },
          p2.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2.5 border-t border-neutral-700/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-neutral-500 tracking-wider truncate", children: statusText }) })
  ] });
}
function ProfileItem({
  name,
  active,
  isPreset,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      onClick,
      className: `
        w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150 no-drag text-left
        ${active ? "bg-[#111111] border border-green-500 text-white" : "text-neutral-400 hover:bg-neutral-700/40 hover:text-neutral-200 border border-transparent"}
      `,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `w-1.5 h-1.5 rounded-full shrink-0 ${active ? "bg-green-400" : isPreset ? "bg-green-500/60" : "bg-neutral-600"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: name }),
        isPreset && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[9px] font-bold tracking-widest text-neutral-600 uppercase", children: "preset" })
      ]
    }
  );
}
const DEFAULTS = {
  brightness: 0,
  contrast: 0,
  exposure: 0,
  gamma: 0,
  saturation: 0,
  vibrance: 0,
  temperature: 0,
  hueRotation: 0,
  redChannel: 100,
  greenChannel: 100,
  blueChannel: 100
};
const RANGES = {
  brightness: { min: -2, max: 2, step: 0.01 },
  contrast: { min: -2, max: 2, step: 0.01 },
  exposure: { min: -2, max: 2, step: 0.01 },
  gamma: { min: -2, max: 2, step: 0.01 },
  saturation: { min: -3, max: 3, step: 0.01 },
  vibrance: { min: -3, max: 3, step: 0.01 },
  temperature: { min: -100, max: 100, step: 1 },
  hueRotation: { min: -180, max: 180, step: 1 },
  redChannel: { min: 0, max: 200, step: 1 },
  greenChannel: { min: 0, max: 200, step: 1 },
  blueChannel: { min: 0, max: 200, step: 1 }
};
function CenterPanels() {
  const { settings, setSettings, saveSettings, resetSettings, setStatus, lang } = useApp();
  const update = reactExports.useCallback((key, value) => {
    setSettings({ ...settings, [key]: value });
  }, [settings, setSettings]);
  const resetBasic = () => {
    setSettings({ ...settings, brightness: 0, contrast: 0, exposure: 0, gamma: 0 });
    setStatus("STATUS  Basic block reset.");
  };
  const resetColor = () => {
    setSettings({ ...settings, saturation: 0, vibrance: 0, temperature: 0, hueRotation: 0 });
    setStatus("STATUS  Color block reset.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: t(lang, "basicLightTone"), onReset: resetBasic, resetLabel: t(lang, "resetBlock"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "brightness"), paramKey: "brightness", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "contrast"), paramKey: "contrast", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "exposure"), paramKey: "exposure", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "gamma"), paramKey: "gamma", settings, onChange: update })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: t(lang, "colorSaturation"), onReset: resetColor, resetLabel: t(lang, "resetBlock"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "saturation"), paramKey: "saturation", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "vibrance"), paramKey: "vibrance", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "temperature"), paramKey: "temperature", settings, onChange: update }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SliderRow, { label: t(lang, "hueRotation"), paramKey: "hueRotation", settings, onChange: update })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetSettings, className: "btn btn-ghost", children: t(lang, "reset") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: saveSettings, className: "btn btn-green", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4", viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 3H5a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V5l-2-2zm-5 14a3 3 0 110-6 3 3 0 010 6zm3-10H7V4h8v3z" }) }),
        t(lang, "save")
      ] })
    ] })
  ] });
}
function Panel({ title, onReset, resetLabel, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-black tracking-widest text-neutral-300 uppercase", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onReset, className: "btn btn-ghost btn-sm", children: [
        "↺ ",
        resetLabel
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children })
  ] });
}
function SliderRow({ label, paramKey, settings, onChange }) {
  const range = RANGES[paramKey];
  const value = settings[paramKey] ?? DEFAULTS[paramKey];
  const total = range.max - range.min;
  const pct = (value - range.min) / total * 100;
  const center = (0 - range.min) / total * 100;
  const left = Math.min(pct, center);
  const right = Math.max(pct, center);
  const isColor = paramKey === "saturation" || paramKey === "vibrance";
  const fill = isColor ? "#22c55e" : "#ffffff";
  const displayValue = paramKey === "temperature" ? `  ${value > 0 ? "+" : ""}${value.toFixed(0)}` : paramKey === "hueRotation" ? `${value > 0 ? "+" : ""}${value.toFixed(0)}°` : `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-28 text-sm font-medium text-neutral-300 shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute w-px h-3 bg-neutral-500 pointer-events-none z-10",
          style: { left: `${center}%`, top: "50%", transform: "translateY(-50%)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "range",
          min: range.min,
          max: range.max,
          step: range.step,
          value,
          onChange: (e) => onChange(paramKey, parseFloat(e.target.value)),
          className: "w-full h-1 rounded-full cursor-pointer outline-none appearance-none",
          style: {
            background: `linear-gradient(to right, #2a2a2a ${left}%, ${fill} ${left}%, ${fill} ${right}%, #2a2a2a ${right}%)`
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16 py-1.5 text-center font-mono text-sm font-semibold shrink-0 rounded-lg bg-black border border-[#2e2e2e] text-white", children: displayValue }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => onChange(paramKey, DEFAULTS[paramKey]),
        className: "w-6 h-6 flex items-center justify-center rounded text-neutral-600 hover:text-neutral-300 hover:bg-neutral-700/60 transition-colors text-xs shrink-0",
        children: "↺"
      }
    )
  ] });
}
function RightSidebar() {
  const {
    lang,
    profiles,
    activeProfileId,
    settings,
    saveCurrentAsProfile,
    deleteProfile,
    renameProfile,
    importProfile,
    saveSettings,
    resetSettings,
    setStatus
  } = useApp();
  const [newName, setNewName] = reactExports.useState("");
  const [renameVal, setRenameVal] = reactExports.useState("");
  const [renameActive, setRenameActive] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const activeProfile = profiles.find((p2) => p2.id === activeProfileId);
  const handleSaveProfile = async () => {
    const name = newName.trim();
    if (!name) return;
    await saveCurrentAsProfile(name);
    setNewName("");
  };
  const handleStartRename = () => {
    if (activeProfile && !activeProfile.isPreset) {
      setRenameVal(activeProfile.name);
      setRenameActive(true);
    }
  };
  const handleConfirmRename = async () => {
    if (!activeProfileId || !renameVal.trim()) return;
    await renameProfile(activeProfileId, renameVal.trim());
    setRenameActive(false);
  };
  const handleDelete = async () => {
    if (!activeProfileId) return;
    if (activeProfile?.isPreset) {
      setStatus("STATUS  Cannot delete a built-in preset.");
      return;
    }
    await deleteProfile(activeProfileId);
  };
  const handleExportJSON = () => {
    if (!activeProfile) return;
    const json = JSON.stringify(activeProfile, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeProfile.name.replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus(`STATUS  Exported "${activeProfile.name}".`);
  };
  const handleImportJSON = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (!data.id || !data.name || !data.settings) throw new Error("Invalid profile format");
      await importProfile(data);
    } catch {
      setStatus("STATUS  Failed to import — invalid JSON profile.");
    }
    e.target.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-64 shrink-0 flex flex-col panel-bg border-l border-neutral-700/30 overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-4 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "section-header", children: t(lang, "addProfile") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 font-semibold uppercase tracking-wider", children: t(lang, "createProfile") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: newName,
              onChange: (e) => setNewName(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSaveProfile(),
              placeholder: t(lang, "profileName"),
              className: "w-full px-3 py-2 rounded-lg bg-neutral-900/80 border border-neutral-700/50 text-sm text-white placeholder-neutral-600 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30 transition-all"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleSaveProfile, className: "btn btn-green btn-sm w-full justify-center", children: t(lang, "saveProfile") }),
          renameActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                value: renameVal,
                onChange: (e) => setRenameVal(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Enter") handleConfirmRename();
                  if (e.key === "Escape") setRenameActive(false);
                },
                className: "flex-1 px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-green-600/50 text-sm text-white outline-none",
                autoFocus: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleConfirmRename, className: "btn btn-blue btn-sm", children: "✓" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRenameActive(false), className: "btn btn-ghost btn-sm", children: "✕" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: handleStartRename,
              disabled: !activeProfile || activeProfile.isPreset,
              className: "btn btn-ghost btn-sm w-full justify-center disabled:opacity-30",
              children: t(lang, "renameSelected")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "section-header", children: t(lang, "presetFiles") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 font-semibold uppercase tracking-wider", children: t(lang, "yourConfigs") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-600 leading-relaxed", children: t(lang, "importHint") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileInputRef,
              type: "file",
              accept: ".json",
              className: "hidden",
              onChange: handleFileChange
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleImportJSON, className: "btn btn-ghost btn-sm w-full justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fillRule: "evenodd", d: "M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z", clipRule: "evenodd" }) }),
              t(lang, "importJSON")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleExportJSON, className: "btn btn-ghost btn-sm w-full justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fillRule: "evenodd", d: "M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-9.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z", clipRule: "evenodd" }) }),
              t(lang, "exportJSON")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handleDelete,
                disabled: !activeProfile || activeProfile.isPreset,
                className: "btn btn-danger btn-sm w-full justify-center disabled:opacity-30",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fillRule: "evenodd", d: "M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z", clipRule: "evenodd" }) }),
                  t(lang, "deleteProfile")
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-t border-neutral-700/30 flex gap-2 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetSettings, className: "btn btn-ghost btn-sm flex-1 justify-center", children: t(lang, "reset") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveSettings, className: "btn btn-green btn-sm flex-1 justify-center", children: t(lang, "save") })
    ] })
  ] });
}
const NAMED_RATIOS = [[16, 9], [16, 10], [4, 3], [5, 4], [21, 9], [32, 9], [3, 2], [1, 1]];
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}
function aspect(w2, h) {
  const r2 = w2 / h;
  let best = "";
  let bestDiff = Infinity;
  for (const [a, b] of NAMED_RATIOS) {
    const diff = Math.abs(r2 - a / b) / (a / b);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = `${a}:${b}`;
    }
  }
  if (bestDiff < 0.03) return best;
  const g = gcd(w2, h);
  return `${w2 / g}:${h / g}`;
}
const is43 = (m2) => m2.width * 3 === m2.height * 4;
const sameSize = (a, b) => a.width === b.width && a.height === b.height;
const hzLabel = (hz) => Math.round(hz) <= 1 ? "Default" : `${Math.round(hz)} Hz`;
const sizeLabel = (m2) => `${m2.width} × ${m2.height}`;
function uniqueSizes(modes) {
  const seen = /* @__PURE__ */ new Set();
  return modes.filter((m2) => {
    const k2 = `${m2.width}x${m2.height}`;
    if (seen.has(k2)) return false;
    seen.add(k2);
    return true;
  });
}
function ratesFor(modes, size) {
  const rates = new Set(modes.filter((m2) => sameSize(m2, size)).map((m2) => Math.round(m2.refreshRate)));
  return [...rates].sort((a, b) => b - a);
}
const chip = (active, disabled = false) => `
  h-9 px-3 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap
  ${disabled ? "opacity-40 cursor-not-allowed border-[#222] text-neutral-500 bg-black" : active ? "bg-white text-black border-white" : "bg-black text-neutral-300 border-[#2e2e2e] hover:border-neutral-500 hover:text-white"}
`;
function ResolutionPage() {
  const { setStatus } = useApp();
  const [displays, setDisplays] = reactExports.useState([]);
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [countdown, setCountdown] = reactExports.useState(null);
  const [custom, setCustom] = reactExports.useState({ w: "", h: "", hz: "" });
  const [gamesState, setGamesState] = reactExports.useState(null);
  reactExports.useEffect(() => {
    window.starx.games.get().then(setGamesState);
  }, []);
  const load2 = reactExports.useCallback(async () => {
    const r2 = await window.starx.resolution.list();
    setLoading(false);
    if (!r2.success) {
      setError(r2.error ?? "Could not read displays.");
      return;
    }
    setDisplays(r2.displays);
    setSelectedId((id2) => id2 && r2.displays.some((d) => d.id === id2) ? id2 : r2.displays[0]?.id ?? null);
  }, []);
  reactExports.useEffect(() => {
    load2();
    let t2 = null;
    const offChanged = window.starx.resolution.onChanged(() => {
      if (t2) clearTimeout(t2);
      t2 = setTimeout(load2, 400);
    });
    const offReverted = window.starx.resolution.onReverted(() => {
      setCountdown(null);
      setStatus("STATUS  No answer, old resolution restored.");
    });
    return () => {
      offChanged();
      offReverted();
      if (t2) clearTimeout(t2);
    };
  }, [load2, setStatus]);
  reactExports.useEffect(() => {
    if (countdown === null || countdown <= 0) return;
    const t2 = setTimeout(() => setCountdown((c) => c === null ? null : c - 1), 1e3);
    return () => clearTimeout(t2);
  }, [countdown]);
  const display = displays.find((d) => d.id === selectedId) ?? null;
  const displayIndex = display ? displays.indexOf(display) + 1 : 1;
  const apply = async (mode, scaling) => {
    if (!display || busy) return;
    setBusy(true);
    setError(null);
    const r2 = await window.starx.resolution.apply(display.id, mode, scaling);
    setBusy(false);
    if (!r2.success) {
      setError(r2.error ?? "The change failed.");
      return;
    }
    if (r2.note) setError(r2.note);
    setCountdown(r2.confirmSeconds ?? 15);
    setStatus(`STATUS  ${sizeLabel(mode)} applied. Keep or revert.`);
    load2();
  };
  const keep = async () => {
    await window.starx.resolution.confirm();
    setCountdown(null);
    setStatus("STATUS  Resolution kept.");
  };
  const revert = async () => {
    setCountdown(null);
    const r2 = await window.starx.resolution.revert();
    if (!r2.success) setError(r2.error ?? "Could not restore the old mode.");
    setStatus("STATUS  Old resolution restored.");
    load2();
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center text-sm text-neutral-500", children: "Reading displays…" });
  }
  if (!display) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center text-sm text-neutral-400 px-6 text-center", children: error ?? "No display found." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-white", children: "Resolution" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-400 mt-1", children: "Change resolution and refresh rate without leaving StarX." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-neutral-300", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border border-green-500 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-green-400" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: "Live" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-neutral-400", children: [
          "Display ",
          displayIndex,
          " · ",
          sizeLabel(display.current),
          ", ",
          hzLabel(display.current.refreshRate)
        ] })
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-red-600/60 bg-red-950/30 px-4 py-2.5 text-sm text-red-300 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setError(null), className: "text-red-300 hover:text-white text-xs", children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[minmax(0,1fr)_320px] gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CurrentModeCard, { display, index: displayIndex, busy, onApply: apply }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PresetsCard, { display, busy, onApply: apply, gamesState, onGamesState: setGamesState })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CustomCard, { display, custom, setCustom, busy, onApply: apply }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-3", children: "Display" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: display.id,
          onChange: (e) => setSelectedId(e.target.value),
          className: "w-full h-10 px-3 rounded-lg bg-black border border-[#2e2e2e] text-sm text-neutral-200 outline-none focus:border-neutral-500",
          children: displays.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: d.id, children: [
            "Display ",
            i + 1,
            " · ",
            d.name,
            d.primary ? " (main)" : ""
          ] }, d.id))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScalingCard, { display, busy, onApply: apply }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShareCard, { display, busy, onApply: apply }),
    gamesState && /* @__PURE__ */ jsxRuntimeExports.jsx(GameRulesCard, { display, state: gamesState, onState: setGamesState }),
    countdown !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmDialog, { seconds: Math.max(0, countdown), mode: display.current, onKeep: keep, onRevert: revert })
  ] });
}
function CurrentModeCard({ display, index, busy, onApply }) {
  const { current, native, modes } = display;
  const sizes = reactExports.useMemo(() => uniqueSizes(modes), [modes]);
  const rates = reactExports.useMemo(() => ratesFor(modes, current), [modes, current]);
  const nativeAspect = aspect(native.width, native.height);
  const isNative = sameSize(current, native);
  const mp = (current.pixelWidth * current.pixelHeight / 1e6).toFixed(2);
  const pickSize = (m2) => {
    const r2 = ratesFor(modes, m2);
    const hz = r2.includes(Math.round(current.refreshRate)) ? Math.round(current.refreshRate) : r2[0] ?? 0;
    onApply({ width: m2.width, height: m2.height, refreshRate: hz });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-neutral-400", children: [
          "Now on Display ",
          index
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl font-bold text-white mt-1 tracking-tight", children: sizeLabel(current) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-neutral-400 mt-1", children: [
          hzLabel(current.refreshRate),
          " · ",
          aspect(current.width, current.height),
          isNative ? " · native" : "",
          current.hidpi ? " · Retina" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AspectPreview, { display, mp })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-6 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-white", children: "Resolution" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-neutral-500", children: [
        sizes.length,
        " sizes · ",
        modes.length,
        " modes this display supports"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: sizes.map((m2) => {
      const a = aspect(m2.width, m2.height);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { disabled: busy, onClick: () => pickSize(m2), className: chip(sameSize(m2, current), busy), children: [
        sizeLabel(m2),
        a !== nativeAspect && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-[10px] font-medium opacity-60", children: a })
      ] }, `${m2.width}x${m2.height}`);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-6 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-white", children: "Refresh rate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-neutral-500", children: "Highest first" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-5 gap-2", children: rates.map((hz) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        disabled: busy,
        onClick: () => onApply({ width: current.width, height: current.height, refreshRate: hz }),
        className: chip(hz === Math.round(current.refreshRate), busy),
        children: hzLabel(hz)
      },
      hz
    )) })
  ] });
}
function AspectPreview({ display, mp }) {
  const { current, native, scaling } = display;
  const boxW = 150;
  const boxH = Math.round(boxW * native.height / native.width);
  const ratio2 = current.width / current.height;
  const nativeRatio = native.width / native.height;
  const sameAspect = Math.abs(ratio2 - nativeRatio) < 0.01;
  const stretched = sameAspect || scaling === "stretch";
  const innerW = stretched ? boxW : ratio2 < nativeRatio ? Math.round(boxH * ratio2) : boxW;
  const innerH = stretched ? boxH : ratio2 < nativeRatio ? boxH : Math.round(boxW / ratio2);
  const caption = sameAspect ? "fills the panel" : scaling === "stretch" ? "stretched to fill" : "black bars at the sides";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative border border-neutral-500 bg-black flex items-center justify-center", style: { width: boxW, height: boxH }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0.5 left-1 text-[9px] text-neutral-500", children: aspect(native.width, native.height) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#1f1f1f] flex items-center justify-center text-xs font-bold text-white", style: { width: innerW, height: innerH }, children: [
        mp,
        " MP"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-neutral-500 mt-1", children: caption })
  ] });
}
function PresetsCard({ display, busy, onApply, gamesState, onGamesState }) {
  const { current, native, modes, scaling } = display;
  const sizes = uniqueSizes(modes);
  const fourThree = sizes.filter((m2) => is43(m2) && m2.height <= native.height);
  const stretched = fourThree[0];
  const low = fourThree.find((m2) => stretched && m2.height < stretched.height);
  const best = (m2) => ratesFor(modes, m2)[0] ?? 0;
  const win = scaling !== null;
  const presets = [
    {
      name: "Native",
      mode: native,
      scaling: win ? "default" : void 0,
      text: "Sharpest picture and the full field of view. Nothing is stretched or cropped."
    },
    {
      name: "Stretched 4:3",
      mode: stretched,
      scaling: win ? "stretch" : void 0,
      text: "Player models come out wider and it runs faster than native. You lose some view at the left and right."
    },
    {
      name: "Low 4:3",
      mode: low,
      scaling: win ? "stretch" : void 0,
      text: "The most frames per second. The softest picture of the three."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-white", children: "PvP presets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-neutral-500", children: "CS2, Fortnite, Rust" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      presets.map((p2) => {
        const inUse = !!p2.mode && sameSize(current, p2.mode) && (!win || p2.name === "Native" || scaling === "stretch");
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: p2.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-400 ml-2", children: p2.mode ? `${sizeLabel(p2.mode)} · ${aspect(p2.mode.width, p2.mode.height)}` : "not offered" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-0.5 leading-relaxed", children: p2.text })
          ] }),
          inUse ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-green-400 whitespace-nowrap flex items-center gap-1 mt-0.5", children: "✓ In use" }) : !p2.mode ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              disabled: busy,
              onClick: () => p2.mode && onApply({ width: p2.mode.width, height: p2.mode.height, refreshRate: best(p2.mode) }, p2.scaling),
              className: "btn btn-ghost btn-sm shrink-0 disabled:opacity-40",
              children: "Use"
            }
          )
        ] }, p2.name);
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-white", children: "Per-game rules" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-0.5 leading-relaxed", children: "Pick a game further down this page to give it a launch resolution." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Toggle$3,
          {
            on: !!gamesState?.enabled,
            disabled: !gamesState,
            onChange: async (on) => onGamesState(await window.starx.games.setEnabled(on))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-neutral-500 mt-5 pt-4 border-t border-[#262626] leading-relaxed", children: "ⓘ Every change asks before it stays. If you don't answer within 15 seconds, the old mode comes back." })
  ] });
}
function CustomCard({ display, custom, setCustom, busy, onApply }) {
  const { native } = display;
  const [localError, setLocalError] = reactExports.useState(null);
  const suggestions = reactExports.useMemo(() => {
    const list = [
      { width: native.height, height: native.height },
      { width: Math.round(native.height * 4 / 3), height: native.height },
      { width: 1280, height: 960 },
      { width: 1024, height: 768 }
    ].filter((m2) => m2.width <= native.width && m2.height <= native.height);
    return list.filter((m2, i) => list.findIndex((x2) => sameSize(x2, m2)) === i);
  }, [native]);
  const submit = () => {
    const w2 = Number(custom.w), h = Number(custom.h), hz = custom.hz.trim() ? Number(custom.hz) : 0;
    if (!Number.isInteger(w2) || !Number.isInteger(h) || w2 < 320 || h < 200 || w2 > 16384 || h > 16384) {
      setLocalError("Enter a width and height in pixels, e.g. 1440 × 1080.");
      return;
    }
    if (!Number.isInteger(hz) || hz < 0 || hz > 1e3) {
      setLocalError("Hz must be a whole number, or leave it empty.");
      return;
    }
    setLocalError(null);
    onApply({ width: w2, height: h, refreshRate: hz });
  };
  const input = "h-9 rounded-lg bg-black border border-[#2e2e2e] px-3 text-sm text-white outline-none focus:border-neutral-500 placeholder:text-neutral-600";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Custom" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: `${input} w-24`,
              placeholder: "Width",
              inputMode: "numeric",
              value: custom.w,
              onChange: (e) => setCustom({ ...custom, w: e.target.value.replace(/\D/g, "") })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-500", children: "×" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: `${input} w-24`,
              placeholder: "Height",
              inputMode: "numeric",
              value: custom.h,
              onChange: (e) => setCustom({ ...custom, h: e.target.value.replace(/\D/g, "") })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-500 text-sm", children: "at" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: `${input} w-20`,
              placeholder: "Hz",
              inputMode: "numeric",
              value: custom.hz,
              onChange: (e) => setCustom({ ...custom, hz: e.target.value.replace(/\D/g, "") }),
              onKeyDown: (e) => e.key === "Enter" && submit()
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: busy, onClick: submit, className: "btn btn-ghost btn-sm h-9 disabled:opacity-40", children: "Apply" })
        ] })
      ] }),
      localError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-400 mt-2 text-right", children: localError })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-3", children: "Sizes for Custom" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-neutral-400 mr-2", children: [
          "Your monitor is ",
          sizeLabel(native),
          "."
        ] }),
        suggestions.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setCustom({ ...custom, w: String(m2.width), h: String(m2.height) }),
            className: `${chip(false)} min-w-[110px]`,
            children: sizeLabel(m2)
          },
          `${m2.width}x${m2.height}`
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-3", children: "Pick one to fill the Custom boxes, or type any size your monitor reports. If it refuses one, nothing changes." })
    ] })
  ] });
}
function ScalingCard({ display, busy, onApply }) {
  const options = [
    { value: "default", label: "Aspect ratio" },
    { value: "center", label: "No scaling" },
    { value: "stretch", label: "Full screen" },
    { value: "integer", label: "Integer" }
  ];
  const [showIntegerNote, setShowIntegerNote] = reactExports.useState(false);
  const supported = display.scaling !== null;
  const { current } = display;
  const pick = (value) => {
    if (value === "integer") {
      setShowIntegerNote(true);
      return;
    }
    setShowIntegerNote(false);
    onApply({ width: current.width, height: current.height, refreshRate: Math.round(current.refreshRate) }, value);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Scaling" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-400 mt-1 mb-3", children: "How a resolution below the monitor's native one fills the screen. Applies to the display picked above." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        disabled: busy || !supported,
        onClick: () => pick(o.value),
        className: chip(supported && display.scaling === o.value, busy || !supported),
        children: o.label
      },
      o.value
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-3", children: !supported ? "Scaling is a Windows setting. On a Mac, macOS scales every resolution itself." : showIntegerNote ? "Windows has no Integer setting of its own. Turn it on in NVIDIA Control Panel (Adjust desktop size and position) or in AMD / Intel graphics settings." : "Windows reports Integer back as Aspect ratio, so its chip won’t light up. Check NVIDIA Control Panel to see it." })
  ] });
}
function Toggle$3({ on, disabled, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      disabled,
      onClick: () => onChange(!on),
      "aria-pressed": on,
      className: `relative w-10 h-[22px] shrink-0 rounded-full transition-colors duration-200 mt-0.5 ${on ? "bg-green-500" : "bg-neutral-700"} disabled:opacity-40`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-0.5 left-0.5 w-[18px] h-[18px] rounded-full bg-white transition-transform duration-200 ${on ? "translate-x-[18px]" : ""}` })
    }
  );
}
const SCALINGS = ["default", "stretch", "center"];
function checksum(s) {
  let sum = 0;
  for (let i = 0; i < s.length; i++) sum = (sum * 31 + s.charCodeAt(i)) % 1296;
  return sum.toString(36).toUpperCase().padStart(2, "0");
}
function encodeCode(w2, h, hz, scaling) {
  const s = scaling ? SCALINGS.indexOf(scaling) + 1 : 0;
  const n2 = ((w2 * 16384 + h) * 1024 + Math.min(1023, Math.round(hz))) * 4 + s;
  const body = n2.toString(36).toUpperCase().padStart(8, "0");
  return `STX-${body}${checksum(body)}`;
}
function decodeCode(code) {
  const m2 = /^STX-([0-9A-Z]{8})([0-9A-Z]{2})$/.exec(code.trim().toUpperCase());
  if (!m2 || checksum(m2[1]) !== m2[2]) return null;
  let n2 = parseInt(m2[1], 36);
  const s = n2 % 4;
  n2 = Math.floor(n2 / 4);
  const hz = n2 % 1024;
  n2 = Math.floor(n2 / 1024);
  const h = n2 % 16384;
  const w2 = Math.floor(n2 / 16384);
  if (w2 < 320 || h < 200 || w2 > 16383) return null;
  return { width: w2, height: h, refreshRate: hz, scaling: s ? SCALINGS[s - 1] : void 0 };
}
function ShareCard({ display, busy, onApply }) {
  const [code, setCode] = reactExports.useState("");
  const [note, setNote] = reactExports.useState(null);
  const { current, scaling } = display;
  const mine = encodeCode(current.width, current.height, current.refreshRate, scaling);
  const copy = async () => {
    await navigator.clipboard.writeText(mine);
    setNote({ ok: true, text: `Copied ${mine}` });
  };
  const applyCode = () => {
    const d = decodeCode(code);
    if (!d) {
      setNote({ ok: false, text: "That code is not valid. It looks like STX-XXXXXXXXXX." });
      return;
    }
    setNote({ ok: true, text: `${sizeLabel(d)} at ${hzLabel(d.refreshRate)}` });
    onApply(d, scaling !== null ? d.scaling : void 0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Share" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-400 mt-1 mb-3", children: "Paste a code to use somebody's exact setup, or copy yours to send." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: code,
          onChange: (e) => setCode(e.target.value.toUpperCase()),
          onKeyDown: (e) => e.key === "Enter" && applyCode(),
          placeholder: "STX-XXXXXXXXXX",
          spellCheck: false,
          className: "h-9 w-56 rounded-lg bg-black border border-[#2e2e2e] px-3 text-sm font-mono text-white outline-none focus:border-neutral-500 placeholder:text-neutral-600"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: copy, className: "text-sm font-semibold text-neutral-300 hover:text-white px-2", children: "Copy screen code" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: busy || !code.trim(), onClick: applyCode, className: "btn btn-ghost btn-sm h-9 px-5 disabled:opacity-40", children: "Apply" })
    ] }),
    note && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xs mt-2 ${note.ok ? "text-neutral-400" : "text-red-400"}`, children: note.text })
  ] });
}
function GameRulesCard({ display, state, onState }) {
  const [gameId, setGameId] = reactExports.useState("");
  const sizes = reactExports.useMemo(() => uniqueSizes(display.modes), [display.modes]);
  const rule = gameId ? state.rules[gameId] : void 0;
  const nativeAspect = aspect(display.native.width, display.native.height);
  const ruleCount = Object.keys(state.rules).length;
  const pick = async (m2) => {
    if (!gameId) return;
    if (!m2) {
      onState(await window.starx.games.setRule(gameId, null));
      return;
    }
    const stretch = display.scaling !== null && aspect(m2.width, m2.height) !== nativeAspect;
    onState(await window.starx.games.setRule(gameId, {
      displayId: display.id,
      width: m2.width,
      height: m2.height,
      refreshRate: ratesFor(display.modes, m2)[0] ?? 0,
      scaling: stretch ? "stretch" : display.scaling !== null ? "default" : void 0
    }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "When a game launches" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs ${state.enabled ? "text-green-400" : "text-neutral-500"}`, children: state.enabled ? `On · ${ruleCount} game${ruleCount === 1 ? "" : "s"}` : "Per-game rules are off" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        value: gameId,
        onChange: (e) => setGameId(e.target.value),
        className: "mt-3 w-64 h-9 px-3 rounded-lg bg-black border border-[#2e2e2e] text-sm text-neutral-200 outline-none focus:border-neutral-500",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Desktop (pick a game)" }),
          state.games.map((g) => {
            const r2 = state.rules[g.id];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: g.id, children: [
              g.name,
              r2 ? ` · ${sizeLabel(r2)}` : ""
            ] }, g.id);
          })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-3 mb-3", children: gameId ? "StarX switches to this resolution when the game starts and switches back when it closes." : "Pick a game above to set a launch resolution for it." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: !gameId, onClick: () => pick(null), className: chip(!!gameId && !rule, !gameId), children: "Don't change" }),
      sizes.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          disabled: !gameId,
          onClick: () => pick(m2),
          className: chip(!!rule && sameSize(rule, m2), !gameId),
          children: sizeLabel(m2)
        },
        `${m2.width}x${m2.height}`
      ))
    ] }),
    gameId && !state.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400/80 mt-3", children: "Turn on Per-game rules in PvP presets so this runs." })
  ] });
}
function ConfirmDialog({ seconds, mode, onKeep, onRevert }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 w-[380px] text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-white", children: "Keep this resolution?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-neutral-400 mt-2", children: [
      sizeLabel(mode),
      " at ",
      hzLabel(mode.refreshRate),
      ".",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "Going back in ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold", children: seconds }),
      " s."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onRevert, className: "btn btn-ghost flex-1", children: "Revert" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onKeep, className: "btn btn-green flex-1", children: "Keep" })
    ] })
  ] }) });
}
const svg = (children, fill = "none") => /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill, stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children });
const ITEMS = [
  {
    id: "display",
    label: "Display",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "8.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3.5a8.5 8.5 0 0 1 0 17z", fill: "currentColor" })
    ] })
  },
  {
    id: "resolution",
    label: "Resolution",
    icon: svg(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "4", width: "18", height: "12", rx: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 20h8M12 16v4M7 8v4h4M17 12V8h-4" })
    ] }))
  },
  { id: "monitor", label: "Monitor", icon: svg(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "4", width: "18", height: "12", rx: "1.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 20h8M12 16v4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "10", r: "2" })
  ] })) },
  { id: "customize", label: "Customize", icon: svg(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 4v16M12.5 9h4M12.5 13h4" })
  ] })) },
  { id: "crosshair", label: "Crosshair", icon: svg(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2v5M12 17v5M2 12h5M17 12h5" })
  ] })) }
];
function NavRail({ page, onChange }) {
  const [version, setVersion] = reactExports.useState("");
  reactExports.useEffect(() => {
    window.starx.getVersion().then(setVersion);
  }, []);
  const btn = (id2, label, icon, locked) => {
    const active = page === id2;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => onChange(id2),
        className: `relative w-[64px] py-2 rounded-lg flex flex-col items-center gap-1 text-[11px] leading-[13px] text-center font-medium transition-colors no-drag
          ${active ? "bg-[#161616] text-white" : "text-neutral-500 hover:text-neutral-200 hover:bg-[#0f0f0f]"}`,
        children: [
          active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-1.5 top-2 bottom-2 w-0.5 rounded-full bg-green-500" }),
          icon,
          label,
          locked && /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "absolute top-2 right-1 w-2.5 h-2.5 text-neutral-500", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 10V8a6 6 0 1 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h8V8a4 4 0 1 0-8 0z" }) })
        ]
      },
      id2
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "w-[76px] shrink-0 flex flex-col items-center gap-1 py-3 panel-bg border-r border-neutral-700/30 overflow-y-auto", children: [
    ITEMS.map((it) => btn(it.id, it.label, it.icon, it.locked)),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex flex-col items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MoreButton, { page, onChange }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-neutral-600 font-mono", children: version && `v${version}` })
    ] })
  ] });
}
const GEAR = "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z";
function MoreButton({ page, onChange }) {
  const [open, setOpen] = reactExports.useState(false);
  const [pos, setPos] = reactExports.useState({ left: 0, bottom: 0 });
  const btnRef = reactExports.useRef(null);
  const menuRef = reactExports.useRef(null);
  const active = page === "settings" || page === "account";
  reactExports.useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      const t2 = e.target;
      if (!menuRef.current?.contains(t2) && !btnRef.current?.contains(t2)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const close = () => setOpen(false);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
    };
  }, [open]);
  const toggle = () => {
    const r2 = btnRef.current?.getBoundingClientRect();
    if (r2) setPos({ left: r2.right + 8, bottom: window.innerHeight - r2.bottom });
    setOpen((o) => !o);
  };
  const pick = (p2) => {
    setOpen(false);
    onChange(p2);
  };
  const item = (id2, label, icon) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      onClick: () => pick(id2),
      className: `w-full flex items-center gap-3 px-3 h-10 rounded text-sm transition-colors
        ${page === id2 ? "bg-white/10 text-white" : "text-neutral-200 hover:bg-white/10 hover:text-white"}`,
      children: [
        icon,
        label
      ]
    },
    id2
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        ref: btnRef,
        onClick: toggle,
        className: `relative w-[64px] py-2 rounded-lg flex flex-col items-center gap-1 text-[11px] leading-[13px] text-center font-medium transition-colors no-drag
          ${active || open ? "bg-[#161616] text-white" : "text-neutral-500 hover:text-neutral-200 hover:bg-[#0f0f0f]"}`,
        children: [
          active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-1.5 top-2 bottom-2 w-0.5 rounded-full bg-green-500" }),
          svg(/* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: GEAR })
          ] })),
          "More"
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: menuRef,
        role: "menu",
        className: "fixed z-50 w-44 p-1.5 rounded-md bg-[#2b2b2b] border border-[#3a3a3a] shadow-2xl shadow-black/60 no-drag animate-fade-in",
        style: { left: pos.left, bottom: pos.bottom },
        children: [
          item(
            "settings",
            "Settings",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: GEAR })
            ] })
          ),
          item(
            "account",
            "Account",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 21a8 8 0 0 1 16 0" })
            ] })
          )
        ]
      }
    )
  ] });
}
const TEXT = {
  monitor: "Your monitor's own settings, without reaching round the back.",
  customize: "Make StarX look the way you like.",
  crosshair: "Add an on-screen crosshair.",
  more: "App settings and info."
};
function ComingSoon({ page }) {
  const title = page.charAt(0).toUpperCase() + page.slice(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: TEXT[page] ?? "" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-5 text-sm text-neutral-400", children: "Coming soon." })
  ] });
}
const DISCORD_URL = "https://discord.gg/starxtool";
function SupportCard() {
  const { lang } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-black tracking-widest text-green-400 uppercase mb-1", children: t(lang, "support247") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-400 mb-3 leading-relaxed", children: t(lang, "needHelp") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => window.starx.shell.openExternal(DISCORD_URL),
        className: "btn btn-blue btn-sm w-full justify-center no-drag",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.044.033.056a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" }) }),
          t(lang, "openDiscord")
        ]
      }
    )
  ] });
}
const LANGS = [
  { id: "EN", label: "English" },
  { id: "DE", label: "Deutsch" },
  { id: "RU", label: "Русский" }
];
function toAccelerator(e) {
  const mods = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift"].filter(Boolean);
  let key = "";
  if (/^Key[A-Z]$/.test(e.code)) key = e.code.slice(3);
  else if (/^Digit[0-9]$/.test(e.code)) key = e.code.slice(5);
  else if (/^F([1-9]|1[0-9]|2[0-4])$/.test(e.code)) key = e.code;
  else if (["Space", "Insert", "Home", "End", "PageUp", "PageDown"].includes(e.code)) key = e.code;
  if (!key || mods.length === 0) return null;
  return [...mods, key].join("+");
}
const pretty = (acc) => acc ? acc.split("+").join(" + ") : "Not set";
function SettingsPage() {
  const { lang, setLang } = useApp();
  const [autoStart, setAutoStart] = reactExports.useState(null);
  const [shortcut, setShortcut] = reactExports.useState(null);
  const [recording, setRecording] = reactExports.useState(false);
  const [shortcutError, setShortcutError] = reactExports.useState("");
  const [version, setVersion] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [discord, setDiscord] = reactExports.useState(null);
  const [engine, setEngine] = reactExports.useState(null);
  const [pc2, setPc] = reactExports.useState(null);
  const [upd, setUpd] = reactExports.useState(null);
  const [appIdDraft, setAppIdDraft] = reactExports.useState("");
  const [appIdMsg, setAppIdMsg] = reactExports.useState("");
  reactExports.useEffect(() => {
    window.starx.app.getAutoStart().then(setAutoStart).catch(() => setAutoStart(false));
    window.starx.app.getShortcut().then(setShortcut);
    window.starx.getVersion().then(setVersion);
    window.starx.discord.get().then((d) => {
      setDiscord(d);
      setAppIdDraft(d.appId);
    });
    window.starx.app.displayEngine().then(setEngine).catch(() => setEngine(null));
    window.starx.app.pcInfo().then(setPc).catch(() => setPc(null));
    window.starx.update.get().then(setUpd);
    const offUpd = window.starx.update.onState(setUpd);
    const offDiscord = window.starx.discord.onStatus((status) => setDiscord((d) => d ? { ...d, status } : d));
    return () => {
      offUpd();
      offDiscord();
    };
  }, []);
  reactExports.useEffect(() => {
    if (!recording) return;
    const onKey = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") {
        setRecording(false);
        return;
      }
      const acc = toAccelerator(e);
      if (!acc) return;
      setRecording(false);
      const r2 = await window.starx.app.setShortcut(acc);
      if (r2.ok) {
        setShortcut(r2.shortcut ?? null);
        setShortcutError("");
      } else setShortcutError(r2.error ?? "That shortcut could not be used.");
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [recording]);
  const clearShortcut = async () => {
    const r2 = await window.starx.app.setShortcut(null);
    if (r2.ok) {
      setShortcut(null);
      setShortcutError("");
    }
  };
  const copyDiagnostics = async () => {
    await navigator.clipboard.writeText(await window.starx.app.diagnostics());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const updateHint = !upd ? "" : upd.status === "dev" ? "Updates only work in the installed app." : upd.status === "checking" ? "Looking for a newer version…" : upd.status === "downloading" ? `Downloading version ${upd.version}…` : upd.status === "ready" ? `Version ${upd.version} is ready. Restart to install it; your settings stay.` : upd.status === "error" ? upd.error ?? "Could not check for updates." : upd.status === "none" ? "You have the newest version." : "Closing the window keeps StarX in the tray. Right-click the tray icon and pick Quit to close it.";
  const updateHintClass = upd?.status === "ready" ? "text-green-400" : upd?.status === "error" ? "text-amber-400" : void 0;
  const saveAppId = async () => {
    const r2 = await window.starx.discord.setAppId(appIdDraft);
    setDiscord(r2.state);
    setAppIdMsg(r2.ok ? "Saved." : r2.error ?? "Could not save.");
    setTimeout(() => setAppIdMsg(""), 2500);
  };
  const discordHint = !discord ? "" : !discord.hasAppId ? "Not set up yet: paste your Discord Application ID below." : discord.enabled && discord.status === "bad-app-id" ? "Discord says that Application ID is wrong. Check it below." : !discord.enabled ? "Lets people on Discord see you are using StarX." : discord.status === "connected" ? "Showing on your Discord profile now." : "Waiting for the Discord app to be open on this PC.";
  const discordHintColour = discord?.enabled && discord.status === "bad-app-id" ? "text-rose-400" : discord?.enabled && discord.status === "connected" ? "text-green-400" : discord?.enabled && discord.status !== "off" ? "text-amber-400" : "text-neutral-500";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "How StarX starts, its shortcut and language." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 max-w-3xl space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Launch with Windows", hint: "Starts in the tray and puts your look back.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Toggle$2,
            {
              on: !!autoStart,
              disabled: autoStart === null,
              onChange: async () => setAutoStart(await window.starx.app.setAutoStart(!autoStart))
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Quick vibrance shortcut", hint: shortcutError || "Opens the small window over any game. Press it again to close.", hintClass: shortcutError ? "text-rose-400" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm ${recording ? "text-amber-300" : shortcut ? "text-neutral-200" : "text-neutral-500"}`, children: recording ? "Press keys…" : pretty(shortcut) }),
            shortcut && !recording && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clearShortcut, className: "text-xs text-neutral-500 hover:text-white", children: "Clear" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
              setShortcutError("");
              setRecording(!recording);
            }, className: "outline-btn", children: recording ? "Cancel" : "Change" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Display engine", hint: engine?.detail ?? "Picked automatically for your graphics card.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-neutral-200", children: engine?.label ?? "…" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Language", hint: "The language of the app.", last: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border border-neutral-600 rounded-[4px] p-0.5", children: LANGS.map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setLang(l2.id),
              className: `px-3 py-1 rounded-[3px] text-sm ${lang === l2.id ? "bg-white text-black font-medium" : "text-white"}`,
              children: l2.label
            },
            l2.id
          )) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: "This PC" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-neutral-500 mt-0.5 mb-3", children: "What StarX measured when it started." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto] gap-y-1.5 text-sm max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Fact,
              {
                label: "Screen colour changes",
                value: !pc2 ? "…" : pc2.colour === "working" ? "Working" : pc2.colour === "failed" ? "Not working" : "Starting…",
                tone: pc2?.colour === "failed" ? "bad" : void 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { label: "Running as administrator", value: !pc2 ? "…" : pc2.admin ? "Yes" : "No (not needed)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { label: "HDR", value: pc2?.hdr ?? "…", tone: pc2 && pc2.hdr.startsWith("On") ? "warn" : void 0 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { label: "Graphics", value: pc2?.graphics ?? "…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { label: "Monitors", value: pc2 ? String(pc2.monitors) : "…" })
          ] }),
          pc2 && pc2.hdr.startsWith("On") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400/90 mt-3", children: "With HDR on, colour changes look much stronger. Use small values, or turn HDR off in Windows Display settings." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: `StarX ${version} · checked every two hours`, hint: updateHint, hintClass: updateHintClass, last: true, children: upd?.status === "ready" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.starx.update.install(), className: "btn btn-green btn-sm", children: "Restart to update" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: async () => setUpd(await window.starx.update.check()),
            disabled: !upd || upd.status === "checking" || upd.status === "downloading" || upd.status === "dev",
            className: "outline-btn disabled:opacity-40",
            children: upd?.status === "checking" ? "Checking…" : upd?.status === "downloading" ? `Downloading ${upd.percent ?? 0}%` : "Check for updates"
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Diagnostics", hint: "Copies these facts for us - no personal details.", last: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: copyDiagnostics, className: "outline-btn", children: copied ? "Copied" : "Copy diagnostics" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$3, { title: "Show StarX on my Discord profile", hint: discordHint, hintClass: discordHintColour, last: !!discord?.builtIn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Toggle$2,
            {
              on: !!discord?.enabled,
              disabled: !discord,
              onChange: async () => setDiscord(await window.starx.discord.set(!discord?.enabled))
            }
          ) }),
          discord && !discord.builtIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Row$3,
            {
              title: "Discord Application ID",
              hint: appIdMsg || "From discord.com/developers/applications > your StarX app > General Information.",
              hintClass: appIdMsg && appIdMsg !== "Saved." ? "text-rose-400" : appIdMsg ? "text-green-400" : void 0,
              last: true,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: appIdDraft,
                    onChange: (e) => setAppIdDraft(e.target.value.replace(/\D/g, "").slice(0, 20)),
                    onKeyDown: (e) => e.key === "Enter" && saveAppId(),
                    placeholder: "123456789012345678",
                    inputMode: "numeric",
                    className: "w-48 h-8 px-2 rounded-[4px] bg-black border border-[#333] font-mono text-sm text-white placeholder-neutral-700 outline-none focus:border-neutral-400"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveAppId, disabled: appIdDraft === discord.appId, className: "outline-btn disabled:opacity-40", children: "Save" })
              ] })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "w-64 shrink-0 sticky top-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SupportCard, {}) })
    ] })
  ] });
}
function Fact({ label, value, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold text-right ${tone === "bad" ? "text-rose-400" : tone === "warn" ? "text-amber-400" : "text-white"}`, children: value })
  ] });
}
function Card({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card px-5 py-1", children });
}
function Row$3({ title, hint, hintClass, last, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between gap-6 py-3.5 ${last ? "" : "border-b border-[#262626]"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-xs mt-0.5 ${hintClass ?? "text-neutral-500"}`, children: hint })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children })
  ] });
}
function Toggle$2({ on, onChange, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick: onChange,
      disabled,
      className: `relative w-11 h-6 rounded-full border transition-colors disabled:opacity-40 ${on ? "bg-white border-white" : "bg-transparent border-neutral-500"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-[3px] left-[3px] w-4 h-4 rounded-full transition-transform ${on ? "translate-x-5 bg-black" : "bg-neutral-400"}` })
    }
  );
}
const SUBSCRIPTION_URL = DISCORD_URL;
const MONTHLY_PRICE = "€4.99";
const fmt = (iso) => iso ? new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }) : "—";
const mask = (key) => key.replace(/^(StarX-)([A-Z0-9]{6})-([A-Z0-9]{6})(-\w+)$/i, "$1••••••-••••••$4");
function AccountPage() {
  const { license, setLicense, setScreen } = useApp();
  const [show, setShow] = reactExports.useState(false);
  const [copied, setCopied] = reactExports.useState(false);
  const [confirming, setConfirming] = reactExports.useState(false);
  const lifetime = license?.type === "lifetime";
  const expired = !!license?.expiresAt && new Date(license.expiresAt).getTime() < Date.now();
  const daysLeft = license?.expiresAt ? Math.max(0, Math.ceil((new Date(license.expiresAt).getTime() - Date.now()) / 864e5)) : null;
  const planName = lifetime ? "Lifetime plan" : "Monthly plan";
  const copy = async () => {
    if (!license) return;
    await navigator.clipboard.writeText(license.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const removeLicense = async () => {
    await window.starx.license.deactivate();
    setLicense(null);
    setScreen("activation");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: "Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "Your StarX plan on this PC." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 max-w-3xl space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card px-5 py-4", children: !license ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 py-2", children: "No license found on this PC." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-neutral-500", children: "Your plan" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[28px] leading-9 font-bold text-white", children: planName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `flex items-center gap-1.5 text-sm font-semibold ${expired ? "text-rose-400" : "text-white"}`, children: [
              expired ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 9l6 6M15 9l-6 6", strokeLinecap: "round" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 text-green-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 12l3 3 5-6", strokeLinecap: "round", strokeLinejoin: "round" })
              ] }),
              expired ? "Expired" : "Active"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-300 mt-1 pb-4 border-b border-[#262626]", children: expired ? "This key has run out. Get a new key to unlock StarX again." : `Everything in ${lifetime ? "Lifetime" : "Monthly"} is unlocked on this PC.` }),
          !lifetime && MONTHLY_PRICE && /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$2, { label: "Price", children: [
            MONTHLY_PRICE,
            " / month"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$2, { label: lifetime ? "Valid until" : "Renewal", children: lifetime ? "Never expires" : expired ? `Ran out on ${fmt(license.expiresAt)}` : `Valid until ${fmt(license.expiresAt)}${daysLeft !== null ? ` · ${daysLeft} day${daysLeft === 1 ? "" : "s"} left` : ""}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$2, { label: "Signed in", children: [
            "Activated on this PC on ",
            fmt(license.activatedAt)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$2, { label: "License key", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: show ? license.key : mask(license.key) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShow(!show), className: "text-xs px-2 py-0.5 rounded border border-neutral-600 text-neutral-300 hover:bg-white/5", children: show ? "Hide" : "Show" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: copy, className: "text-xs px-2 py-0.5 rounded border border-neutral-600 text-neutral-300 hover:bg-white/5", children: copied ? "Copied" : "Copy" })
          ] }) }),
          !lifetime && /* @__PURE__ */ jsxRuntimeExports.jsx(Row$2, { label: "Change or cancel", last: true, children: "On the StarX Discord" }),
          !lifetime && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => window.starx.shell.openExternal(SUBSCRIPTION_URL), className: "outline-btn gap-2 mt-4 mb-1", children: [
            "Manage subscription",
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" }) })
          ] })
        ] }) }),
        license && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: "Remove license from this PC" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-neutral-500 mt-0.5", children: "StarX goes back to the activation screen. Keep your key: you need it to activate again." })
          ] }),
          confirming ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setConfirming(false), className: "btn btn-ghost btn-sm", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: removeLicense, className: "btn btn-danger btn-sm", children: "Remove" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setConfirming(true), className: "btn btn-danger btn-sm shrink-0", children: "Remove" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "w-64 shrink-0 sticky top-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SupportCard, {}) })
    ] })
  ] });
}
function Row$2({ label, last, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between gap-6 py-3.5 ${last ? "" : "border-b border-[#262626]"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-neutral-200", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-neutral-200 text-right", children })
  ] });
}
let savedLowBlue = 0;
let savedWarmth = 0;
const clamp = (v2, min, max) => Math.min(max, Math.max(min, v2));
function MonitorPage() {
  const { settings, setSettings } = useApp();
  const [lowBlue, setLowBlue] = reactExports.useState(savedLowBlue);
  const [warmth, setWarmth] = reactExports.useState(savedWarmth);
  const brightness = Math.round(50 + settings.brightness * 50);
  const contrast = Math.round(settings.contrast * 100);
  const gamma = Math.round(100 + settings.gamma * 50);
  reactExports.useEffect(() => {
    if (settings.blueChannel === 100 && settings.greenChannel === 100 && (savedLowBlue || savedWarmth)) {
      savedLowBlue = 0;
      savedWarmth = 0;
      setLowBlue(0);
      setWarmth(0);
    }
  }, [settings.blueChannel, settings.greenChannel]);
  const applyTint = (lb2, w2, base = settings) => {
    savedLowBlue = lb2;
    savedWarmth = w2;
    setLowBlue(lb2);
    setWarmth(w2);
    setSettings({
      ...base,
      blueChannel: Math.round(100 - lb2 * 0.5 - w2 * 0.3),
      greenChannel: Math.round(100 - w2 * 0.2)
    });
  };
  const restoreMonitor = () => {
    savedLowBlue = 0;
    savedWarmth = 0;
    setLowBlue(0);
    setWarmth(0);
    setSettings({
      brightness: 0,
      contrast: 0,
      exposure: 0,
      gamma: 0,
      saturation: 0,
      vibrance: 0,
      temperature: 0,
      hueRotation: 0,
      redChannel: 100,
      greenChannel: 100,
      blueChannel: 100
    });
  };
  const resetColour = () => {
    savedLowBlue = 0;
    savedWarmth = 0;
    setLowBlue(0);
    setWarmth(0);
    setSettings({ ...settings, gamma: 0, greenChannel: 100, blueChannel: 100 });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: "Monitor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "Your monitor's own settings, without reaching round the back." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[420px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-3", children: "Test Monitor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider$2,
            {
              label: "Brightness",
              value: brightness,
              min: 0,
              max: 100,
              onChange: (v2) => setSettings({ ...settings, brightness: clamp((v2 - 50) / 50, -1, 1) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider$2,
            {
              label: "Contrast",
              value: contrast,
              min: 0,
              max: 100,
              onChange: (v2) => setSettings({ ...settings, contrast: v2 / 100 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Slider$2,
              {
                label: "Low blue light",
                value: lowBlue,
                min: 0,
                max: 100,
                onChange: (v2) => applyTint(v2, warmth)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-3", children: "Warmer for late sessions. Cuts blue light on any monitor." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mt-6 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "This monitor's colour" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "StarX adjusts this screen itself. Works on every monitor." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetColour, className: "outline-btn shrink-0 ml-4", children: "Reset" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider$2,
            {
              label: "Gamma",
              value: gamma,
              min: 0,
              max: 200,
              onChange: (v2) => setSettings({ ...settings, gamma: clamp((v2 - 100) / 50, -2, 2) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider$2,
            {
              label: "Warmth",
              value: warmth,
              min: 0,
              max: 100,
              onChange: (v2) => applyTint(lowBlue, v2)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: restoreMonitor, className: "outline-btn shrink-0", children: "Restore my monitor" })
    ] }) })
  ] });
}
function Slider$2({ label, value, min, max, onChange }) {
  const pct = (value - min) / (max - min) * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm text-neutral-200 mb-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
        value,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        min,
        max,
        step: 1,
        value,
        onChange: (e) => onChange(parseInt(e.target.value, 10)),
        className: "w-full h-0.5 rounded-full cursor-pointer outline-none appearance-none",
        style: { background: `linear-gradient(to right, #ffffff ${pct}%, #333333 ${pct}%)` }
      }
    )
  ] });
}
const lin = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const lum = (r2, g, b) => 0.2126 * lin(r2) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
function CustomizePage() {
  const { look, update, image, pickImage, clearImage } = useAppearance();
  const [error, setError] = reactExports.useState("");
  const slate = look.mode === "slate";
  const hasPicture = look.useImage && !!image;
  const text = lum(163, 163, 163);
  let panel = lum(17, 17, 17);
  if (slate) {
    const behind = hasPicture ? 255 * (1 - look.dim / 100) : look.backdrop === "off" ? 0 : 40;
    const a = look.guiOpacity / 100;
    const v2 = a * 17 + (1 - a) * behind;
    panel = lum(v2, v2, v2);
  }
  const contrast = ratio(text, panel);
  const readable = contrast >= 4.5;
  const onPick = async () => {
    setError("");
    const err = await pickImage();
    if (err) setError(err);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: "Customize" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "Make StarX look the way you like." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Colour mode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-neutral-500", children: slate ? "Slate" : "Default" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ModeCard,
              {
                id: "default",
                current: look.mode,
                onPick: (m2) => update({ mode: m2 }),
                title: "Default",
                text: "Solid panels. Your picture shows around them."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ModeCard,
              {
                id: "slate",
                current: look.mode,
                onPick: (m2) => update({ mode: m2 }),
                title: "Slate (see-through)",
                text: "Dark matte panels. Your picture shows through."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$1, { title: "GUI opacity", hint: "Slate only.", disabled: !slate, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider$1,
            {
              value: look.guiOpacity,
              min: 20,
              max: 100,
              disabled: !slate,
              onChange: (v2) => update({ guiOpacity: v2 })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$1, { title: "Matte blur", hint: "Slate only.", disabled: !slate, last: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle$1, { on: look.matteBlur, disabled: !slate, onChange: (v2) => update({ matteBlur: v2 }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$1, { title: "Backdrop", hint: "What is drawn behind the app.", first: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["petals", "soft", "off"].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => update({ backdrop: b }),
              className: `px-4 py-1.5 rounded-[4px] text-sm font-medium border transition-colors ${look.backdrop === b ? "bg-white text-black border-white" : "text-white border-neutral-600 hover:border-neutral-300"}`,
              children: b === "petals" ? "Petals" : b === "soft" ? "Soft" : "Off"
            },
            b
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$1, { title: "Dim", hint: "Needs a background picture.", disabled: !hasPicture, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Slider$1, { value: look.dim, min: 0, max: 90, disabled: !hasPicture, onChange: (v2) => update({ dim: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row$1, { title: "Blur", hint: "Needs a background picture.", disabled: !hasPicture, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Slider$1, { value: look.blur, min: 0, max: 30, disabled: !hasPicture, onChange: (v2) => update({ blur: v2 }), unit: "px" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Row$1,
            {
              title: "Window opacity",
              hint: look.windowOpacity === 100 ? "Fully opaque. This is the smoothest the window gets." : "See-through. Windows redraws what is behind it.",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Slider$1, { value: look.windowOpacity, min: 40, max: 100, onChange: (v2) => update({ windowOpacity: v2 }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 pt-3", children: "All settings are saved automatically." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Background" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border border-neutral-600 rounded-[4px] p-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => update({ useImage: false }),
                  className: `px-3 py-1 rounded-[3px] text-sm ${!look.useImage ? "bg-white text-black font-medium" : "text-white"}`,
                  children: "None"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => image ? update({ useImage: true }) : onPick(),
                  className: `px-3 py-1 rounded-[3px] text-sm ${look.useImage ? "bg-white text-black font-medium" : "text-white"}`,
                  children: "Image / GIF"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-300 mb-3", children: hasPicture ? "Your picture is behind the app." : "No picture. The window is plain." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onPick, className: "outline-btn gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 16V4M7 9l5-5 5 5M5 20h14" }) }),
              image ? "Change image or GIF" : "Choose image or GIF"
            ] }),
            image && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clearImage, className: "outline-btn", children: "Remove" })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-rose-400 mt-2", children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[#262626] mt-4 pt-3 flex gap-2 text-xs text-neutral-500", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 shrink-0 text-sky-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 11v5M12 8h.01", strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "A GIF plays only while StarX is open and in front. It stops while a game runs. Only you see it; nothing is uploaded." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-3", children: "Text check" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
            readable ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 text-green-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 12l3 3 5-6", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 text-amber-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3l10 18H2z", strokeLinejoin: "round" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 10v4M12 17h.01", strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: readable ? "Readable" : "Hard to read" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-neutral-300", children: [
              contrast.toFixed(1),
              " : 1"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-2", children: slate ? readable ? "Text stays clear even over a bright picture." : "Raise GUI opacity or Dim so text stays clear." : "Solid panels: your picture never sits behind text." })
        ] })
      ] })
    ] })
  ] });
}
function ModeCard({ id: id2, current, onPick, title, text }) {
  const active = current === id2;
  const panel = id2 === "slate" ? "bg-[#0d0d0d] border-[#1f1f1f]" : "bg-[#161616] border-[#2a2a2a]";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      onClick: () => onPick(id2),
      className: `text-left rounded-md border p-3 transition-colors ${active ? "border-white" : "border-[#333] hover:border-neutral-500"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 h-24 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-5 rounded-sm border ${panel}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-3 rounded-sm border ${panel}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex-1 rounded-sm border ${panel}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-7 flex gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex-[2] rounded-sm border ${panel}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex-1 rounded-sm border ${panel}` })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-white", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-neutral-400 mt-0.5", children: text })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center ${active ? "border-white bg-white" : "border-neutral-500"}`, children: active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-black" }) })
        ] })
      ]
    }
  );
}
function Row$1({ title, hint, disabled, first, last, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between gap-4 py-3 ${first ? "pt-0" : "border-t border-[#262626]"} ${last ? "pb-0" : ""} ${first ? "" : "mt-0"} ${disabled ? "opacity-40" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-neutral-500", children: hint })
    ] }),
    children
  ] });
}
function Slider$1({ value, min, max, onChange, disabled, unit = "%" }) {
  const pct = (value - min) / (max - min) * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 w-72 shrink-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-12 text-right text-sm font-semibold text-neutral-200", children: [
      value,
      unit
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        min,
        max,
        step: 1,
        value,
        disabled,
        onChange: (e) => onChange(parseInt(e.target.value, 10)),
        className: "flex-1 h-0.5 rounded-full outline-none appearance-none cursor-pointer disabled:cursor-not-allowed",
        style: { background: `linear-gradient(to right, #ffffff ${pct}%, #333333 ${pct}%)` }
      }
    )
  ] });
}
function Toggle$1({ on, onChange, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick: () => onChange(!on),
      disabled,
      className: `relative w-10 h-[22px] rounded-full border transition-colors disabled:cursor-not-allowed ${on ? "bg-white border-white" : "bg-transparent border-neutral-500"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-[3px] left-[3px] w-3.5 h-3.5 rounded-full transition-transform ${on ? "translate-x-[18px] bg-black" : "bg-neutral-400"}` })
    }
  );
}
const DEFAULT_CROSSHAIR = {
  lines: true,
  tStyle: false,
  length: 6,
  thickness: 2,
  gap: 3,
  centerDot: false,
  dotSize: 2,
  circle: false,
  circleRadius: 10,
  color: "#00ff66",
  opacity: 100,
  outline: true,
  outlineThickness: 1
};
const CROSSHAIR_CANVAS = 128;
const num$1 = (v2, min, max, def) => {
  const n2 = Math.round(Number(v2));
  return Number.isFinite(n2) ? Math.min(max, Math.max(min, n2)) : def;
};
function cleanCrosshair(raw) {
  const r2 = raw && typeof raw === "object" ? raw : {};
  const d = DEFAULT_CROSSHAIR;
  const color = typeof r2.color === "string" && /^#[0-9a-fA-F]{6}$/.test(r2.color) ? r2.color : d.color;
  return {
    lines: typeof r2.lines === "boolean" ? r2.lines : d.lines,
    tStyle: typeof r2.tStyle === "boolean" ? r2.tStyle : d.tStyle,
    length: num$1(r2.length, 1, 40, d.length),
    thickness: num$1(r2.thickness, 1, 10, d.thickness),
    gap: num$1(r2.gap, 0, 30, d.gap),
    centerDot: typeof r2.centerDot === "boolean" ? r2.centerDot : d.centerDot,
    dotSize: num$1(r2.dotSize, 1, 12, d.dotSize),
    circle: typeof r2.circle === "boolean" ? r2.circle : d.circle,
    circleRadius: num$1(r2.circleRadius, 2, 50, d.circleRadius),
    color,
    opacity: num$1(r2.opacity, 10, 100, d.opacity),
    outline: typeof r2.outline === "boolean" ? r2.outline : d.outline,
    outlineThickness: num$1(r2.outlineThickness, 1, 4, d.outlineThickness)
  };
}
function crosshairSvg(input) {
  const c = cleanCrosshair(input);
  const S2 = CROSSHAIR_CANVAS;
  const mid = S2 / 2;
  const t2 = c.thickness;
  const o = c.outline ? c.outlineThickness : 0;
  const start = Math.round(mid - t2 / 2);
  const rects = [];
  if (c.lines) {
    const rightX = mid + c.gap;
    const bottomY = mid + c.gap;
    rects.push({ x: rightX, y: start, w: c.length, h: t2 });
    rects.push({ x: 2 * start + t2 - rightX - c.length, y: start, w: c.length, h: t2 });
    rects.push({ x: start, y: bottomY, w: t2, h: c.length });
    if (!c.tStyle) rects.push({ x: start, y: 2 * start + t2 - bottomY - c.length, w: t2, h: c.length });
  }
  if (c.centerDot) {
    const s = c.dotSize;
    const p2 = Math.round(mid - s / 2);
    rects.push({ x: p2, y: p2, w: s, h: s });
  }
  const rect = (r2, grow, fill) => `<rect x="${r2.x - grow}" y="${r2.y - grow}" width="${r2.w + grow * 2}" height="${r2.h + grow * 2}" fill="${fill}"/>`;
  let under = "";
  let over = "";
  if (c.circle) {
    if (o) under += `<circle cx="${mid}" cy="${mid}" r="${c.circleRadius}" shape-rendering="geometricPrecision" fill="none" stroke="#000" stroke-width="${t2 + o * 2}"/>`;
    over += `<circle cx="${mid}" cy="${mid}" r="${c.circleRadius}" shape-rendering="geometricPrecision" fill="none" stroke="${c.color}" stroke-width="${t2}"/>`;
  }
  for (const r2 of rects) {
    if (o) under += rect(r2, o, "#000");
    over += rect(r2, 0, c.color);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S2}" height="${S2}" viewBox="0 0 ${S2} ${S2}" shape-rendering="crispEdges"><g opacity="${c.opacity / 100}">${under}${over}</g></svg>`;
}
const DESIGN_CANVAS = 256;
const MAX_LAYERS = 30;
const MAX_IMAGE_CHARS = 3e6;
const num = (v2, min, max, def, digits = 0) => {
  const n2 = Number(v2);
  if (!Number.isFinite(n2)) return def;
  const f2 = Math.pow(10, digits);
  return Math.min(max, Math.max(min, Math.round(n2 * f2) / f2));
};
const colour = (v2, def) => typeof v2 === "string" && (v2 === "none" || /^#[0-9a-fA-F]{6}$/.test(v2)) ? v2 : def;
const str = (v2, max, def = "") => typeof v2 === "string" ? v2.slice(0, max) : def;
const IMG_RE = /^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/;
function newLayer(kind, n2) {
  const base = {
    id: `l-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: `${kind === "rect" ? "Rectangle" : kind === "ellipse" ? "Ellipse" : kind === "text" ? "Text" : "Image"} ${n2}`,
    kind,
    visible: true,
    x: 0,
    y: 0,
    w: 24,
    h: 4,
    rotation: 0,
    opacity: 1,
    fill: "#00ff66",
    stroke: "none",
    strokeWidth: 1,
    text: "",
    fontSize: 16,
    src: ""
  };
  if (kind === "ellipse") return { ...base, w: 16, h: 16, fill: "none", stroke: "#00ff66", strokeWidth: 2 };
  if (kind === "text") return { ...base, w: 60, h: 20, text: "StarX" };
  if (kind === "image") return { ...base, w: 124, h: 124, fill: "none" };
  return base;
}
function cleanLayer(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r2 = raw;
  const kind = ["rect", "ellipse", "text", "image"].find((k2) => k2 === r2.kind);
  if (!kind) return null;
  const src = typeof r2.src === "string" && r2.src.length <= MAX_IMAGE_CHARS && IMG_RE.test(r2.src) ? r2.src : "";
  if (kind === "image" && !src) return null;
  const d = newLayer(kind, 1);
  return {
    id: str(r2.id, 64, d.id) || d.id,
    name: str(r2.name, 40, d.name) || d.name,
    kind,
    visible: typeof r2.visible === "boolean" ? r2.visible : true,
    x: num(r2.x, -DESIGN_CANVAS, DESIGN_CANVAS, 0, 1),
    y: num(r2.y, -DESIGN_CANVAS, DESIGN_CANVAS, 0, 1),
    w: num(r2.w, 1, DESIGN_CANVAS * 2, d.w, 1),
    h: num(r2.h, 1, DESIGN_CANVAS * 2, d.h, 1),
    rotation: num(r2.rotation, -360, 360, 0),
    opacity: num(r2.opacity, 0, 1, 1, 2),
    fill: colour(r2.fill, d.fill),
    stroke: colour(r2.stroke, d.stroke),
    strokeWidth: num(r2.strokeWidth, 0, 20, d.strokeWidth, 1),
    text: str(r2.text, 40),
    fontSize: num(r2.fontSize, 4, 120, d.fontSize),
    src
  };
}
function cleanDesign(raw) {
  const layers = raw && typeof raw === "object" && Array.isArray(raw.layers) ? raw.layers : [];
  return { layers: layers.slice(0, MAX_LAYERS).map(cleanLayer).filter((l2) => !!l2) };
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function layerSvg(l2) {
  const c = DESIGN_CANVAS / 2;
  const paint = `fill="${l2.fill}" stroke="${l2.stroke}" stroke-width="${l2.stroke === "none" ? 0 : l2.strokeWidth}"`;
  let shape = "";
  if (l2.kind === "rect") shape = `<rect x="${-l2.w / 2}" y="${-l2.h / 2}" width="${l2.w}" height="${l2.h}" ${paint} shape-rendering="crispEdges"/>`;
  else if (l2.kind === "ellipse") shape = `<ellipse cx="0" cy="0" rx="${l2.w / 2}" ry="${l2.h / 2}" ${paint}/>`;
  else if (l2.kind === "text") shape = `<text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="${l2.fontSize}" ${paint}>${esc(l2.text)}</text>`;
  else if (l2.kind === "image") shape = `<image href="${l2.src}" x="${-l2.w / 2}" y="${-l2.h / 2}" width="${l2.w}" height="${l2.h}" preserveAspectRatio="none"/>`;
  return `<g transform="translate(${c + l2.x} ${c + l2.y}) rotate(${l2.rotation})" opacity="${l2.opacity}">${shape}</g>`;
}
function designSvg(input) {
  const d = cleanDesign(input);
  const S2 = DESIGN_CANVAS;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S2}" height="${S2}" viewBox="0 0 ${S2} ${S2}">` + d.layers.filter((l2) => l2.visible).map(layerSvg).join("") + "</svg>";
}
const SNAP = 3;
const clone = (d) => ({ layers: d.layers.map((l2) => ({ ...l2 })) });
function CrosshairDesigner({ initial, saved, onCommit, onSave }) {
  const [design, setDesign] = reactExports.useState(() => clone(initial));
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [zoom, setZoom] = reactExports.useState(2);
  const [lockAspect, setLockAspect] = reactExports.useState(false);
  const committed = reactExports.useRef(clone(initial));
  const past = reactExports.useRef([]);
  const future = reactExports.useRef([]);
  const [, force] = reactExports.useState(0);
  const commit = reactExports.useCallback((next) => {
    past.current = [...past.current.slice(-99), committed.current];
    future.current = [];
    committed.current = clone(next);
    setDesign(next);
    onCommit(next);
    force((n2) => n2 + 1);
  }, [onCommit]);
  const undo = reactExports.useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(committed.current);
    committed.current = prev;
    setDesign(clone(prev));
    onCommit(prev);
    force((n2) => n2 + 1);
  }, [onCommit]);
  const redo = reactExports.useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(committed.current);
    committed.current = next;
    setDesign(clone(next));
    onCommit(next);
    force((n2) => n2 + 1);
  }, [onCommit]);
  const selected = design.layers.find((l2) => l2.id === selectedId) ?? null;
  const updateLayer = (id2, patch, live = false) => {
    const next = { layers: design.layers.map((l2) => l2.id === id2 ? { ...l2, ...patch } : l2) };
    if (live) setDesign(next);
    else commit(next);
  };
  const addLayer = (kind, extra = {}) => {
    if (design.layers.length >= MAX_LAYERS) {
      setError(`Up to ${MAX_LAYERS} layers.`);
      return;
    }
    const l2 = { ...newLayer(kind, design.layers.length + 1), ...extra };
    commit({ layers: [...design.layers, l2] });
    setSelectedId(l2.id);
    setError("");
  };
  const removeLayer = (id2) => {
    commit({ layers: design.layers.filter((l2) => l2.id !== id2) });
    if (selectedId === id2) setSelectedId(null);
  };
  const duplicate = (id2) => {
    const src = design.layers.find((l2) => l2.id === id2);
    if (!src || design.layers.length >= MAX_LAYERS) return;
    const copy = { ...newLayer(src.kind, 0), ...src, id: newLayer(src.kind, 0).id, name: `${src.name} copy`.slice(0, 40), x: src.x + 6, y: src.y + 6 };
    const i = design.layers.findIndex((l2) => l2.id === id2);
    const layers = [...design.layers];
    layers.splice(i + 1, 0, copy);
    commit({ layers });
    setSelectedId(copy.id);
  };
  const move = (id2, dir) => {
    const i = design.layers.findIndex((l2) => l2.id === id2);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= design.layers.length) return;
    const layers = [...design.layers];
    [layers[i], layers[j]] = [layers[j], layers[i]];
    commit({ layers });
  };
  const fileRef = reactExports.useRef(null);
  const onFile = (e) => {
    const f2 = e.target.files?.[0];
    e.target.value = "";
    if (!f2) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      if (src.length > MAX_IMAGE_CHARS) {
        setError("That image is too big. Use one under 2 MB.");
        return;
      }
      if (!/^data:image\/(png|jpeg|gif|webp);base64,/.test(src)) {
        setError("Use a PNG, JPG, GIF or WEBP image.");
        return;
      }
      const img = new Image();
      img.onload = () => {
        const k2 = Math.min(1, 124 / Math.max(img.width, img.height));
        addLayer("image", { src, w: Math.max(1, Math.round(img.width * k2)), h: Math.max(1, Math.round(img.height * k2)), name: f2.name.slice(0, 40) });
      };
      img.onerror = () => setError("That image could not be read.");
      img.src = src;
    };
    reader.readAsDataURL(f2);
  };
  const wsRef = reactExports.useRef(null);
  reactExports.useLayoutEffect(() => {
    const el2 = wsRef.current;
    if (!el2) return;
    const ro = new ResizeObserver(() => {
      const avail = Math.min(el2.clientWidth - 40, el2.clientHeight - 150);
      setZoom(Math.max(1, Math.min(3, Math.floor(avail / DESIGN_CANVAS * 4) / 4)));
    });
    ro.observe(el2);
    return () => ro.disconnect();
  }, []);
  const drag = reactExports.useRef(null);
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.mx) / zoom;
    const dy = (e.clientY - d.my) / zoom;
    if (d.kind === "move") {
      let x2 = Math.round(d.start.x + dx);
      let y2 = Math.round(d.start.y + dy);
      if (!e.altKey) {
        if (Math.abs(x2) <= SNAP) x2 = 0;
        if (Math.abs(y2) <= SNAP) y2 = 0;
      }
      updateLayer(d.id, { x: x2, y: y2 }, true);
    } else {
      let w2 = Math.max(1, Math.round(d.start.w + 2 * dx * d.sx));
      let h = Math.max(1, Math.round(d.start.h + 2 * dy * d.sy));
      if (lockAspect || e.shiftKey) {
        const k2 = Math.max(w2 / d.start.w, h / d.start.h);
        w2 = Math.max(1, Math.round(d.start.w * k2));
        h = Math.max(1, Math.round(d.start.h * k2));
      }
      updateLayer(d.id, { w: w2, h }, true);
    }
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    commit(design);
  };
  reactExports.useEffect(() => {
    const onKey = (e) => {
      const t2 = e.target;
      if (t2 && (t2.tagName === "INPUT" || t2.tagName === "TEXTAREA" || t2.isContentEditable)) return;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === "z") {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
        return;
      }
      if (ctrl && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
        return;
      }
      if (!selected) return;
      if (ctrl && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicate(selected.id);
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        removeLayer(selected.id);
        return;
      }
      const step = e.shiftKey ? 10 : 1;
      const nudge = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      const n2 = nudge[e.key];
      if (n2) {
        e.preventDefault();
        updateLayer(selected.id, { x: selected.x + n2[0], y: selected.y + n2[1] });
      }
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const svg2 = reactExports.useMemo(() => designSvg(design), [design]);
  const px = DESIGN_CANVAS * zoom;
  const designerSaves = saved.filter((s) => s.mode === "designer" && s.design);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex min-h-[540px] glass-card overflow-hidden !rounded-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: wsRef,
        className: "flex-1 relative min-w-0 bg-[#141414] overflow-hidden select-none",
        onPointerMove,
        onPointerUp: endDrag,
        onPointerLeave: endDrag,
        onPointerDown: (e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-0 bottom-0 w-px bg-[#2a2a2a] pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-0 right-0 h-px bg-[#2a2a2a] pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-0 left-0 right-0 h-11 px-3 flex items-center gap-2 bg-[#161616] border-b border-[#262626] z-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                maxLength: 40,
                placeholder: "Untitled",
                className: "w-44 h-7 px-2 rounded bg-black border border-[#333] text-xs text-white placeholder-neutral-600 outline-none focus:border-neutral-400"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => {
                  if (name.trim()) onSave(name.trim(), design);
                },
                disabled: !name.trim() || design.layers.length === 0,
                className: "h-7 px-3 rounded text-xs font-semibold bg-white text-black disabled:opacity-40",
                children: "Save"
              }
            ),
            designerSaves.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: "", onChange: (e) => {
              const s = designerSaves.find((x2) => x2.id === e.target.value);
              if (s?.design) {
                commit(clone(s.design));
                setName(s.name);
                setSelectedId(null);
              }
            }, className: "h-7 px-2 rounded bg-black border border-[#333] text-xs text-neutral-300 outline-none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Open saved…" }),
              designerSaves.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id, children: s.name }, s.id))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Undo (Ctrl+Z)", disabled: past.current.length === 0, onClick: undo, d: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Redo (Ctrl+Y)", disabled: future.current.length === 0, onClick: redo, d: "M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-[#333] mx-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Duplicate (Ctrl+D)", disabled: !selected, onClick: () => selected && duplicate(selected.id), d: "M8 8h12v12H8zM4 16V4h12" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { title: "Delete (Del)", disabled: !selected, onClick: () => selected && removeLayer(selected.id), d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-14 left-3 w-52 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] z-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 h-9 border-b border-[#262626] text-xs text-neutral-300", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3l9 5-9 5-9-5z" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 13l9 5 9-5" })
              ] }),
              "Layers",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-1.5 rounded bg-[#2a2a2a] text-[10px]", children: design.layers.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-64 overflow-y-auto p-1.5 space-y-1", children: [
              [...design.layers].reverse().map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  onClick: () => setSelectedId(l2.id),
                  className: `group flex items-center gap-2 px-2 h-8 rounded cursor-pointer text-xs ${selectedId === l2.id ? "bg-[#2e2e2e] text-white" : "text-neutral-400 hover:bg-[#232323]"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        title: l2.visible ? "Hide" : "Show",
                        onClick: (e) => {
                          e.stopPropagation();
                          updateLayer(l2.id, { visible: !l2.visible });
                        },
                        className: `shrink-0 ${l2.visible ? "text-neutral-300" : "text-neutral-600"}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: l2.visible ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" })
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 3l18 18M10.6 5.1A10 10 0 0122 12s-1.3 2.3-3.6 4.2M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 004.2-.9" }) })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate", children: l2.name }),
                    selectedId === l2.id && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex gap-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { title: "Bring forward", onClick: (e) => {
                        e.stopPropagation();
                        move(l2.id, 1);
                      }, className: "px-1 hover:text-white", children: "▲" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { title: "Send backward", onClick: (e) => {
                        e.stopPropagation();
                        move(l2.id, -1);
                      }, className: "px-1 hover:text-white", children: "▼" })
                    ] })
                  ]
                },
                l2.id
              )),
              design.layers.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 py-1.5 text-[11px] text-neutral-600", children: "No layers yet." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => addLayer("rect"), className: "w-full h-8 border-t border-[#262626] text-xs text-neutral-400 hover:text-white", children: "+ New Layer" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
              style: { width: px, height: px },
              onPointerDown: (e) => {
                if (e.target === e.currentTarget) setSelectedId(null);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border border-dashed border-[#2e2e2e] pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute left-0 top-0 pointer-events-none origin-top-left",
                    style: { width: DESIGN_CANVAS, height: DESIGN_CANVAS, transform: `scale(${zoom})`, imageRendering: "pixelated" },
                    dangerouslySetInnerHTML: { __html: svg2 }
                  }
                ),
                design.layers.filter((l2) => l2.visible).map((l2) => {
                  const isSel = l2.id === selectedId;
                  const box = {
                    left: (DESIGN_CANVAS / 2 + l2.x - l2.w / 2) * zoom,
                    top: (DESIGN_CANVAS / 2 + l2.y - l2.h / 2) * zoom,
                    width: Math.max(6, l2.w * zoom),
                    height: Math.max(6, l2.h * zoom),
                    transform: `rotate(${l2.rotation}deg)`
                  };
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `absolute cursor-move ${isSel ? "outline outline-1 outline-sky-500" : "hover:outline hover:outline-1 hover:outline-sky-500/50"}`,
                      style: box,
                      onPointerDown: (e) => {
                        e.stopPropagation();
                        wsRef.current?.setPointerCapture(e.pointerId);
                        setSelectedId(l2.id);
                        drag.current = { kind: "move", id: l2.id, mx: e.clientX, my: e.clientY, start: { ...l2 } };
                      },
                      children: isSel && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-5 left-0 px-1.5 py-0.5 rounded-sm bg-sky-500 text-[10px] text-white whitespace-nowrap pointer-events-none", children: l2.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute -bottom-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-sm bg-sky-500 text-[10px] text-white whitespace-nowrap pointer-events-none", children: [
                          Math.round(l2.w),
                          " × ",
                          Math.round(l2.h),
                          " px"
                        ] }),
                        [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "absolute w-2 h-2 bg-white border border-sky-500",
                            style: { left: sx < 0 ? -4 : void 0, right: sx > 0 ? -4 : void 0, top: sy < 0 ? -4 : void 0, bottom: sy > 0 ? -4 : void 0, cursor: sx === sy ? "nwse-resize" : "nesw-resize" },
                            onPointerDown: (e) => {
                              e.stopPropagation();
                              wsRef.current?.setPointerCapture(e.pointerId);
                              drag.current = { kind: "resize", id: l2.id, mx: e.clientX, my: e.clientY, start: { ...l2 }, sx, sy };
                            }
                          },
                          `${sx}${sy}`
                        ))
                      ] })
                    },
                    l2.id
                  );
                })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 h-11 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] z-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tool, { title: "Select", onClick: () => setSelectedId(null), d: "M5 3l14 8-6 2-2 6z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tool, { title: "Image", onClick: () => fileRef.current?.click(), d: "M4 5h16v14H4zM4 15l4-4 5 5 3-3 4 4M15 9h.01" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tool, { title: "Rectangle", onClick: () => addLayer("rect"), d: "M5 5h14v14H5z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tool, { title: "Ellipse", onClick: () => addLayer("ellipse"), d: "M12 4a8 8 0 100 16 8 8 0 000-16z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tool, { title: "Text", onClick: () => addLayer("text"), d: "M5 6V4h14v2M12 4v16M9 20h6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/png,image/jpeg,image/gif,image/webp", className: "hidden", onChange: onFile })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-20 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded bg-rose-600 text-xs text-white z-20", onClick: () => setError(""), children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-3 text-[10px] text-neutral-600 z-10", children: [
            Math.round(zoom * 100),
            "% · drag to move · corners to resize · Alt = no snap"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "w-64 shrink-0 border-l border-[#262626] bg-[#161616] overflow-y-auto", children: selected ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Props,
      {
        layer: selected,
        lockAspect,
        setLockAspect,
        update: (p2) => updateLayer(selected.id, p2)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 text-xs text-neutral-500 leading-relaxed space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-white", children: "Canvas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        DESIGN_CANVAS,
        " × ",
        DESIGN_CANVAS,
        " px. The point where the guides cross is the middle of your screen."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Add layers with the tools at the bottom, or upload an image. Click a layer to change it here." })
    ] }) })
  ] });
}
function Props({ layer: l2, update, lockAspect, setLockAspect }) {
  const setW = (w2) => update(lockAspect ? { w: w2, h: Math.max(1, Math.round(w2 * l2.h / l2.w)) } : { w: w2 });
  const setH = (h) => update(lockAspect ? { h, w: Math.max(1, Math.round(h * l2.w / l2.h)) } : { h });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 h-11 flex items-center border-b border-[#262626]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        value: l2.name,
        onChange: (e) => update({ name: e.target.value.slice(0, 40) }),
        className: "w-full bg-transparent text-sm font-semibold text-white outline-none"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Group, { title: "Position", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "X", value: l2.x, onChange: (x2) => update({ x: x2 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Y", value: l2.y, onChange: (y2) => update({ y: y2 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update({ x: 0, y: 0 }), className: "w-full h-7 rounded border border-[#333] text-neutral-300 hover:bg-white/5", children: "Center on crosshair" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Group, { title: l2.kind === "image" ? "Image" : "Shape", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_1fr_auto] gap-2 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Width", value: l2.w, min: 1, onChange: setW }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Height", value: l2.h, min: 1, onChange: setH }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            title: "Lock aspect ratio",
            onClick: () => setLockAspect(!lockAspect),
            className: `h-7 w-7 rounded border ${lockAspect ? "border-sky-500 text-sky-400" : "border-[#333] text-neutral-500"}`,
            children: "⛓"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Opacity", value: l2.opacity, min: 0, max: 1, step: 0.05, onChange: (opacity) => update({ opacity }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Rotation", value: l2.rotation, min: -360, max: 360, onChange: (rotation) => update({ rotation }) })
      ] })
    ] }),
    l2.kind === "text" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Group, { title: "Text", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: l2.text,
          maxLength: 40,
          onChange: (e) => update({ text: e.target.value }),
          className: "w-full h-7 px-2 rounded bg-black border border-[#333] text-white outline-none focus:border-neutral-400"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Font size", value: l2.fontSize, min: 4, max: 120, onChange: (fontSize) => update({ fontSize }) })
    ] }),
    l2.kind !== "image" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Group, { title: "Colour", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Paint, { label: "Fill", value: l2.fill, onChange: (fill) => update({ fill }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Paint, { label: "Outline", value: l2.stroke, onChange: (stroke) => update({ stroke }) }),
      l2.stroke !== "none" && /* @__PURE__ */ jsxRuntimeExports.jsx(Num, { label: "Outline width", value: l2.strokeWidth, min: 0, max: 20, step: 0.5, onChange: (strokeWidth) => update({ strokeWidth }) })
    ] })
  ] });
}
function Group({ title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-[#262626] space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider text-neutral-500", children: title }),
    children
  ] });
}
function Num({ label, value, onChange, min = -9999, max = 9999, step = 1 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] text-neutral-500 mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "number",
        value,
        min,
        max,
        step,
        onChange: (e) => {
          const v2 = parseFloat(e.target.value);
          if (Number.isFinite(v2)) onChange(Math.min(max, Math.max(min, v2)));
        },
        className: "w-full h-7 px-2 rounded bg-black border border-[#333] text-right text-white outline-none focus:border-neutral-400"
      }
    )
  ] });
}
function Paint({ label, value, onChange }) {
  const none = value === "none";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-14 text-neutral-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "color",
        value: none ? "#00ff66" : value,
        disabled: none,
        onChange: (e) => onChange(e.target.value),
        className: "w-8 h-7 rounded border border-[#333] bg-transparent cursor-pointer disabled:opacity-30"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-mono text-neutral-400", children: none ? "none" : value }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1 text-neutral-500 cursor-pointer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: none, onChange: (e) => onChange(e.target.checked ? "none" : "#00ff66") }),
      "None"
    ] })
  ] });
}
function IconBtn({ title, d, onClick, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      title,
      onClick,
      disabled,
      className: "w-7 h-7 flex items-center justify-center rounded text-neutral-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d }) })
    }
  );
}
function Tool({ title, d, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      title,
      onClick,
      className: "w-9 h-8 flex items-center justify-center rounded text-neutral-300 hover:text-white hover:bg-white/10",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d }) })
    }
  );
}
const SWATCHES = ["#00ff66", "#00ffff", "#ffff00", "#ff00ff", "#ff3b3b", "#ffffff"];
const PREVIEW_BG = [
  { id: "dark", label: "Dark", css: "#1a1a1a" },
  { id: "light", label: "Light", css: "#d9d4c7" },
  { id: "scene", label: "Scene", css: "linear-gradient(180deg, #7fb2d9 0%, #c9d8e0 48%, #8a7a5c 52%, #5b4f3a 100%)" }
];
function CrosshairPage() {
  const [enabled, setEnabled] = reactExports.useState(false);
  const [config, setConfig] = reactExports.useState({ ...DEFAULT_CROSSHAIR });
  const [saved, setSaved] = reactExports.useState([]);
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [bg2, setBg] = reactExports.useState("scene");
  const [mode, setMode] = reactExports.useState("classic");
  const [design, setDesign] = reactExports.useState({ layers: [] });
  const [loaded, setLoaded] = reactExports.useState(false);
  const [designerKey, setDesignerKey] = reactExports.useState(0);
  reactExports.useEffect(() => {
    window.starx.crosshair.get().then((s) => {
      setEnabled(s.enabled);
      setConfig(s.config);
      setSaved(s.saved);
      setMode(s.mode);
      setDesign(s.design);
      setLoaded(true);
    });
  }, []);
  const svg2 = reactExports.useMemo(() => crosshairSvg(config), [config]);
  const svgUrl = reactExports.useMemo(() => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg2), [svg2]);
  const change = (patch) => {
    const next = { ...config, ...patch };
    setConfig(next);
    window.starx.crosshair.set({ config: next });
  };
  const switchMode = (m2) => {
    setMode(m2);
    window.starx.crosshair.set({ mode: m2 });
  };
  const commitDesign = (d) => {
    setDesign(d);
    window.starx.crosshair.set({ mode: "designer", design: d });
  };
  const saveDesign = async (n2, d) => {
    const item = { id: `ch-${Date.now()}`, name: n2, mode: "designer", config, design: d };
    const s = await window.starx.crosshair.set({ saved: [...saved, item] });
    setSaved(s.saved);
  };
  const toggleEnabled = async () => {
    const s = await window.starx.crosshair.set({ enabled: !enabled });
    setEnabled(s.enabled);
  };
  const saveAs = async () => {
    const n2 = name.trim();
    if (!n2) return;
    const item = { id: `ch-${Date.now()}`, name: n2, mode: "classic", config };
    const s = await window.starx.crosshair.set({ saved: [...saved, item] });
    setSaved(s.saved);
    setSelectedId(item.id);
    setName("");
  };
  const overwrite = async (id2) => {
    const s = await window.starx.crosshair.set({ saved: saved.map((x2) => x2.id === id2 ? { ...x2, config } : x2) });
    setSaved(s.saved);
  };
  const use = (item) => {
    setSelectedId(item.id);
    if (item.mode === "designer" && item.design) {
      setMode("designer");
      commitDesign(item.design);
      setDesignerKey((k2) => k2 + 1);
      return;
    }
    setMode("classic");
    setConfig(item.config);
    window.starx.crosshair.set({ mode: "classic", config: item.config });
  };
  const remove = async (id2) => {
    const s = await window.starx.crosshair.set({ saved: saved.filter((x2) => x2.id !== id2) });
    setSaved(s.saved);
    if (selectedId === id2) setSelectedId(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-4 flex items-center justify-between gap-4 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-white", children: "Crosshair" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-neutral-400 mt-1", children: "Design your own crosshair and show it in the middle of your screen." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border border-neutral-600 rounded-[4px] p-0.5", children: ["classic", "designer"].map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => switchMode(m2),
            className: `px-3 py-1 rounded-[3px] text-sm ${mode === m2 ? "bg-white text-black font-medium" : "text-white"}`,
            children: m2 === "classic" ? "Classic" : "Designer"
          },
          m2
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-white", children: "Show crosshair" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: enabled, onChange: toggleEnabled })
      ] })
    ] }),
    mode === "designer" ? loaded && /* @__PURE__ */ jsxRuntimeExports.jsx(CrosshairDesigner, { initial: design, saved, onCommit: commitDesign, onSave: saveDesign }, designerKey) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-4 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Lines", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Show lines", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: config.lines, onChange: (v2) => change({ lines: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "T-style (no top line)", disabled: !config.lines, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: config.tStyle, disabled: !config.lines, onChange: (v2) => change({ tStyle: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Length", value: config.length, min: 1, max: 40, disabled: !config.lines, onChange: (v2) => change({ length: v2 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Thickness", value: config.thickness, min: 1, max: 10, onChange: (v2) => change({ thickness: v2 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Gap", value: config.gap, min: 0, max: 30, disabled: !config.lines, onChange: (v2) => change({ gap: v2 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Centre dot", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Show dot", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: config.centerDot, onChange: (v2) => change({ centerDot: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Dot size", value: config.dotSize, min: 1, max: 12, disabled: !config.centerDot, onChange: (v2) => change({ dotSize: v2 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Circle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Show circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: config.circle, onChange: (v2) => change({ circle: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Radius", value: config.circleRadius, min: 2, max: 50, disabled: !config.circle, onChange: (v2) => change({ circleRadius: v2 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Colour", last: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            SWATCHES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => change({ color: s }),
                title: s,
                className: `w-7 h-7 rounded-md border-2 ${config.color.toLowerCase() === s ? "border-white" : "border-transparent"}`,
                style: { background: s }
              },
              s
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "ml-2 flex items-center gap-2 text-xs text-neutral-400 cursor-pointer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: config.color,
                  onChange: (e) => change({ color: e.target.value }),
                  className: "w-7 h-7 rounded-md bg-transparent border border-[#333] cursor-pointer"
                }
              ),
              "Custom"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Opacity", value: config.opacity, min: 10, max: 100, unit: "%", onChange: (v2) => change({ opacity: v2 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Black outline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: config.outline, onChange: (v2) => change({ outline: v2 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Slider, { label: "Outline thickness", value: config.outlineThickness, min: 1, max: 4, disabled: !config.outline, onChange: (v2) => change({ outlineThickness: v2 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white", children: "Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: PREVIEW_BG.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setBg(b.id),
                className: `px-2.5 py-1 rounded-[4px] text-xs border ${bg2 === b.id ? "bg-white text-black border-white" : "text-neutral-300 border-neutral-600"}`,
                children: b.label
              },
              b.id
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-44 rounded-md border border-[#262626] flex items-center justify-center overflow-hidden",
              style: { background: PREVIEW_BG.find((b) => b.id === bg2)?.css },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: svgUrl, alt: "Crosshair preview", width: CROSSHAIR_CANVAS * 2, height: CROSSHAIR_CANVAS * 2, style: { imageRendering: "pixelated" } })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500 mt-2", children: "Preview is 2x size. On screen it is shown at real size." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setSelectedId(null);
            change({ ...DEFAULT_CROSSHAIR });
          }, className: "outline-btn mt-3", children: "Reset to default" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-3", children: "My crosshairs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && saveAs(),
                maxLength: 40,
                placeholder: "Name this crosshair",
                className: "flex-1 min-w-0 h-9 px-3 rounded-[4px] bg-black border border-[#333] text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-400"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveAs, disabled: !name.trim(), className: "outline-btn disabled:opacity-40", children: "Save" })
          ] }),
          saved.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neutral-500", children: "No saved crosshairs yet. Design one, name it and press Save." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: saved.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-3 px-2.5 py-2 rounded-md border ${selectedId === s.id ? "border-white bg-[#1a1a1a]" : "border-[#262626]"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded bg-[#1a1a1a] flex items-center justify-center overflow-hidden shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.mode === "designer" && s.design ? designSvg(s.design) : crosshairSvg(s.config)),
                    alt: "",
                    width: s.mode === "designer" ? 36 : CROSSHAIR_CANVAS / 2,
                    height: s.mode === "designer" ? 36 : CROSSHAIR_CANVAS / 2
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-sm text-white", children: s.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => use(s), className: "text-xs px-2 py-1 rounded border border-neutral-500 text-white hover:bg-white/10", children: "Use" }),
                selectedId === s.id && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => overwrite(s.id), className: "text-xs px-2 py-1 rounded border border-neutral-600 text-neutral-300 hover:bg-white/10", title: "Save current design over this one", children: "Update" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(s.id), className: "text-xs px-2 py-1 rounded text-rose-400 hover:bg-rose-500/10", children: "Delete" })
              ]
            },
            s.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-4 text-xs text-neutral-500 leading-relaxed", children: "The crosshair sits on top of every window and never blocks your clicks. For games, use windowed or borderless fullscreen; exclusive fullscreen can hide it." })
      ] })
    ] })
  ] });
}
function Section({ title, last, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: last ? "" : "pb-4 mb-4 border-b border-[#262626]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-white mb-2", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children })
  ] });
}
function Row({ label, disabled, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center justify-between ${disabled ? "opacity-40" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-neutral-200", children: label }),
    children
  ] });
}
function Slider({ label, value, min, max, onChange, disabled, unit = "px" }) {
  const pct = (value - min) / (max - min) * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: disabled ? "opacity-40" : "", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm text-neutral-200 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
        value,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        min,
        max,
        step: 1,
        value,
        disabled,
        onChange: (e) => onChange(parseInt(e.target.value, 10)),
        className: "w-full h-0.5 rounded-full outline-none appearance-none cursor-pointer disabled:cursor-not-allowed",
        style: { background: `linear-gradient(to right, #ffffff ${pct}%, #333333 ${pct}%)` }
      }
    )
  ] });
}
function Toggle({ on, onChange, disabled }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick: () => onChange(!on),
      disabled,
      className: `relative w-10 h-[22px] shrink-0 rounded-full transition-colors disabled:cursor-not-allowed ${on ? "bg-green-500" : "bg-neutral-700"}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white transition-transform ${on ? "translate-x-[18px]" : ""}` })
    }
  );
}
function MainScreen() {
  const { setStatus } = useApp();
  const [page, setPage] = reactExports.useState("display");
  reactExports.useEffect(() => window.starx.onStatus(setStatus), [setStatus]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 isolate flex flex-col bg-[var(--app-bg)] select-none overflow-hidden animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(BackgroundLayer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TitleBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(NavRail, { page, onChange: setPage }),
      page === "display" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LeftSidebar, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CenterPanels, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RightSidebar, {})
      ] }) : page === "resolution" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResolutionPage, {}) : page === "crosshair" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CrosshairPage, {}) : page === "customize" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CustomizePage, {}) : page === "settings" ? /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsPage, {}) : page === "account" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AccountPage, {}) : page === "monitor" ? /* @__PURE__ */ jsxRuntimeExports.jsx(MonitorPage, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(ComingSoon, { page })
    ] })
  ] });
}
function QuickWindow() {
  const [state, setState] = reactExports.useState(null);
  reactExports.useEffect(() => {
    window.starx.quick.get().then(setState);
    const off = window.starx.quick.onState(setState);
    const onKey = (e) => {
      if (e.key === "Escape") window.starx.quick.close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      off();
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  reactExports.useEffect(() => {
    if (state) applyAppCompensation(state.settings, state.masterOn);
  }, [state]);
  if (!state) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-[#111111]" });
  const v2 = state.settings.vibrance;
  const pct = (v2 + 3) / 6 * 100;
  const set = async (p2) => setState(await window.starx.quick.set(p2));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 bg-[#111111] border border-[#2e2e2e] flex flex-col select-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "drag-region flex items-center justify-between h-10 pl-3 pr-1 border-b border-[#262626]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StarXLogo, { size: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-black tracking-[0.2em] text-white", children: "STARX" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => window.starx.quick.close(),
          title: "Close (Esc)",
          className: "no-drag w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 rounded",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-4 py-3 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-white", children: "Colour effect" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => set({ masterOn: !state.masterOn }),
            className: `relative w-11 h-6 rounded-full transition-colors ${state.masterOn ? "bg-green-500" : "bg-neutral-700"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${state.masterOn ? "translate-x-5" : ""}` })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: state.masterOn ? "" : "opacity-40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-200", children: "Vibrance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-white", children: [
            v2 > 0 ? "+" : "",
            v2.toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: -3,
            max: 3,
            step: 0.01,
            value: v2,
            disabled: !state.masterOn,
            onChange: (e) => set({ vibrance: parseFloat(e.target.value) }),
            className: "w-full h-1 rounded-full appearance-none cursor-pointer outline-none",
            style: { background: `linear-gradient(to right, #22c55e ${pct}%, #2a2a2a ${pct}%)` }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between mt-2", children: [0, 0.5, 1, 1.5].map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            disabled: !state.masterOn,
            onClick: () => set({ vibrance: p2 }),
            className: `px-2.5 py-1 rounded text-xs border ${Math.abs(v2 - p2) < 5e-3 ? "bg-white text-black border-white" : "text-neutral-300 border-neutral-600 hover:border-neutral-300"}`,
            children: p2 === 0 ? "Off" : `+${p2}`
          },
          p2
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "flex items-center justify-between px-4 h-10 border-t border-[#262626] text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neutral-500", children: "Esc to close" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.starx.quick.openMain(), className: "text-neutral-300 hover:text-white", children: "Open StarX →" })
    ] })
  ] });
}
function Router() {
  const { screen, setScreen } = useApp();
  reactExports.useEffect(() => {
    const check = async () => {
      if (!window.starx) return;
      const result = await window.starx.license.check();
      if (result.valid) {
        setScreen("loading");
      }
    };
    check();
  }, []);
  switch (screen) {
    case "activation":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ActivationScreen, {});
    case "loading":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SplashScreen, { onDone: () => setScreen("main"), loading: true });
    case "main":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(MainScreen, {});
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ActivationScreen, {});
  }
}
function App() {
  if (window.location.hash === "#quick") return /* @__PURE__ */ jsxRuntimeExports.jsx(QuickWindow, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppearanceProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Router, {}) }) });
}
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
