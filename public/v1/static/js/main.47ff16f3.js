/*! For license information please see main.47ff16f3.js.LICENSE.txt */
(() => {
  var e = {
      251: (e, t) => {
        "use strict";
        var n;
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.Doctype =
            t.CDATA =
            t.Tag =
            t.Style =
            t.Script =
            t.Comment =
            t.Directive =
            t.Text =
            t.Root =
            t.isTag =
            t.ElementType =
              void 0),
          (function (e) {
            ((e.Root = "root"),
              (e.Text = "text"),
              (e.Directive = "directive"),
              (e.Comment = "comment"),
              (e.Script = "script"),
              (e.Style = "style"),
              (e.Tag = "tag"),
              (e.CDATA = "cdata"),
              (e.Doctype = "doctype"));
          })((n = t.ElementType || (t.ElementType = {}))),
          (t.isTag = function (e) {
            return (
              e.type === n.Tag || e.type === n.Script || e.type === n.Style
            );
          }),
          (t.Root = n.Root),
          (t.Text = n.Text),
          (t.Directive = n.Directive),
          (t.Comment = n.Comment),
          (t.Script = n.Script),
          (t.Style = n.Style),
          (t.Tag = n.Tag),
          (t.CDATA = n.CDATA),
          (t.Doctype = n.Doctype));
      },
      900: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.CASE_SENSITIVE_TAG_NAMES_MAP = t.CASE_SENSITIVE_TAG_NAMES =
            void 0),
          (t.CASE_SENSITIVE_TAG_NAMES = [
            "animateMotion",
            "animateTransform",
            "clipPath",
            "feBlend",
            "feColorMatrix",
            "feComponentTransfer",
            "feComposite",
            "feConvolveMatrix",
            "feDiffuseLighting",
            "feDisplacementMap",
            "feDropShadow",
            "feFlood",
            "feFuncA",
            "feFuncB",
            "feFuncG",
            "feFuncR",
            "feGaussianBlur",
            "feImage",
            "feMerge",
            "feMergeNode",
            "feMorphology",
            "feOffset",
            "fePointLight",
            "feSpecularLighting",
            "feSpotLight",
            "feTile",
            "feTurbulence",
            "foreignObject",
            "linearGradient",
            "radialGradient",
            "textPath",
          ]),
          (t.CASE_SENSITIVE_TAG_NAMES_MAP = t.CASE_SENSITIVE_TAG_NAMES.reduce(
            function (e, t) {
              return ((e[t.toLowerCase()] = t), e);
            },
            {},
          )));
      },
      606: (e, t) => {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = "html",
          r = "head",
          a = "body",
          o = /<([a-zA-Z]+[0-9]?)/,
          l = /<head[^]*>/i,
          i = /<body[^]*>/i,
          s = function (e, t) {
            throw new Error(
              "This browser does not support `document.implementation.createHTMLDocument`",
            );
          },
          u = function (e, t) {
            throw new Error(
              "This browser does not support `DOMParser.prototype.parseFromString`",
            );
          },
          c = "object" === typeof window && window.DOMParser;
        if ("function" === typeof c) {
          var d = new c();
          s = u = function (e, t) {
            return (
              t && (e = "<".concat(t, ">").concat(e, "</").concat(t, ">")),
              d.parseFromString(e, "text/html")
            );
          };
        }
        if ("object" === typeof document && document.implementation) {
          var f = document.implementation.createHTMLDocument();
          s = function (e, t) {
            if (t) {
              var n = f.documentElement.querySelector(t);
              return (n && (n.innerHTML = e), f);
            }
            return ((f.documentElement.innerHTML = e), f);
          };
        }
        var p,
          m =
            "object" === typeof document && document.createElement("template");
        (m &&
          m.content &&
          (p = function (e) {
            return ((m.innerHTML = e), m.content.childNodes);
          }),
          (t.default = function (e) {
            var t,
              c,
              d = e.match(o),
              f = d && d[1] ? d[1].toLowerCase() : "";
            switch (f) {
              case n:
                var m = u(e);
                if (!l.test(e))
                  null ===
                    (t =
                      null === (g = m.querySelector(r)) || void 0 === g
                        ? void 0
                        : g.parentNode) ||
                    void 0 === t ||
                    t.removeChild(g);
                if (!i.test(e))
                  null ===
                    (c =
                      null === (g = m.querySelector(a)) || void 0 === g
                        ? void 0
                        : g.parentNode) ||
                    void 0 === c ||
                    c.removeChild(g);
                return m.querySelectorAll(n);
              case r:
              case a:
                var h = s(e).querySelectorAll(f);
                return i.test(e) && l.test(e) ? h[0].parentNode.childNodes : h;
              default:
                return p ? p(e) : (g = s(e, a).querySelector(a)).childNodes;
                var g;
            }
          }));
      },
      149: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        var a = r(n(606)),
          o = n(389),
          l = /<(![a-zA-Z\s]+)>/;
        t.default = function (e) {
          if ("string" !== typeof e)
            throw new TypeError("First argument must be a string");
          if (!e) return [];
          var t = e.match(l),
            n = t ? t[1] : void 0;
          return (0, o.formatDOM)((0, a.default)(e), null, n);
        };
      },
      389: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.formatDOM = t.formatAttributes = void 0));
        var r = n(413),
          a = n(900);
        function o(e) {
          for (var t = {}, n = 0, r = e.length; n < r; n++) {
            var a = e[n];
            t[a.name] = a.value;
          }
          return t;
        }
        function l(e) {
          var t = (function (e) {
            return a.CASE_SENSITIVE_TAG_NAMES_MAP[e];
          })((e = e.toLowerCase()));
          return t || e;
        }
        ((t.formatAttributes = o),
          (t.formatDOM = function e(t, n, a) {
            void 0 === n && (n = null);
            for (var i, s = [], u = 0, c = t.length; u < c; u++) {
              var d = t[u];
              switch (d.nodeType) {
                case 1:
                  var f = l(d.nodeName);
                  (i = new r.Element(f, o(d.attributes))).children = e(
                    "template" === f ? d.content.childNodes : d.childNodes,
                    i,
                  );
                  break;
                case 3:
                  i = new r.Text(d.nodeValue);
                  break;
                case 8:
                  i = new r.Comment(d.nodeValue);
                  break;
                default:
                  continue;
              }
              var p = s[u - 1] || null;
              (p && (p.next = i),
                (i.parent = n),
                (i.prev = p),
                (i.next = null),
                s.push(i));
            }
            return (
              a &&
                (((i = new r.ProcessingInstruction(
                  a.substring(0, a.indexOf(" ")).toLowerCase(),
                  a,
                )).next = s[0] || null),
                (i.parent = n),
                s.unshift(i),
                s[1] && (s[1].prev = s[0])),
              s
            );
          }));
      },
      413: function (e, t, n) {
        "use strict";
        var r =
            (this && this.__createBinding) ||
            (Object.create
              ? function (e, t, n, r) {
                  void 0 === r && (r = n);
                  var a = Object.getOwnPropertyDescriptor(t, n);
                  ((a &&
                    !("get" in a
                      ? !t.__esModule
                      : a.writable || a.configurable)) ||
                    (a = {
                      enumerable: !0,
                      get: function () {
                        return t[n];
                      },
                    }),
                    Object.defineProperty(e, r, a));
                }
              : function (e, t, n, r) {
                  (void 0 === r && (r = n), (e[r] = t[n]));
                }),
          a =
            (this && this.__exportStar) ||
            function (e, t) {
              for (var n in e)
                "default" === n ||
                  Object.prototype.hasOwnProperty.call(t, n) ||
                  r(t, e, n);
            };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DomHandler = void 0));
        var o = n(251),
          l = n(85);
        a(n(85), t);
        var i = { withStartIndices: !1, withEndIndices: !1, xmlMode: !1 },
          s = (function () {
            function e(e, t, n) {
              ((this.dom = []),
                (this.root = new l.Document(this.dom)),
                (this.done = !1),
                (this.tagStack = [this.root]),
                (this.lastNode = null),
                (this.parser = null),
                "function" === typeof t && ((n = t), (t = i)),
                "object" === typeof e && ((t = e), (e = void 0)),
                (this.callback = null !== e && void 0 !== e ? e : null),
                (this.options = null !== t && void 0 !== t ? t : i),
                (this.elementCB = null !== n && void 0 !== n ? n : null));
            }
            return (
              (e.prototype.onparserinit = function (e) {
                this.parser = e;
              }),
              (e.prototype.onreset = function () {
                ((this.dom = []),
                  (this.root = new l.Document(this.dom)),
                  (this.done = !1),
                  (this.tagStack = [this.root]),
                  (this.lastNode = null),
                  (this.parser = null));
              }),
              (e.prototype.onend = function () {
                this.done ||
                  ((this.done = !0),
                  (this.parser = null),
                  this.handleCallback(null));
              }),
              (e.prototype.onerror = function (e) {
                this.handleCallback(e);
              }),
              (e.prototype.onclosetag = function () {
                this.lastNode = null;
                var e = this.tagStack.pop();
                (this.options.withEndIndices &&
                  (e.endIndex = this.parser.endIndex),
                  this.elementCB && this.elementCB(e));
              }),
              (e.prototype.onopentag = function (e, t) {
                var n = this.options.xmlMode ? o.ElementType.Tag : void 0,
                  r = new l.Element(e, t, void 0, n);
                (this.addNode(r), this.tagStack.push(r));
              }),
              (e.prototype.ontext = function (e) {
                var t = this.lastNode;
                if (t && t.type === o.ElementType.Text)
                  ((t.data += e),
                    this.options.withEndIndices &&
                      (t.endIndex = this.parser.endIndex));
                else {
                  var n = new l.Text(e);
                  (this.addNode(n), (this.lastNode = n));
                }
              }),
              (e.prototype.oncomment = function (e) {
                if (
                  this.lastNode &&
                  this.lastNode.type === o.ElementType.Comment
                )
                  this.lastNode.data += e;
                else {
                  var t = new l.Comment(e);
                  (this.addNode(t), (this.lastNode = t));
                }
              }),
              (e.prototype.oncommentend = function () {
                this.lastNode = null;
              }),
              (e.prototype.oncdatastart = function () {
                var e = new l.Text(""),
                  t = new l.CDATA([e]);
                (this.addNode(t), (e.parent = t), (this.lastNode = e));
              }),
              (e.prototype.oncdataend = function () {
                this.lastNode = null;
              }),
              (e.prototype.onprocessinginstruction = function (e, t) {
                var n = new l.ProcessingInstruction(e, t);
                this.addNode(n);
              }),
              (e.prototype.handleCallback = function (e) {
                if ("function" === typeof this.callback)
                  this.callback(e, this.dom);
                else if (e) throw e;
              }),
              (e.prototype.addNode = function (e) {
                var t = this.tagStack[this.tagStack.length - 1],
                  n = t.children[t.children.length - 1];
                (this.options.withStartIndices &&
                  (e.startIndex = this.parser.startIndex),
                  this.options.withEndIndices &&
                    (e.endIndex = this.parser.endIndex),
                  t.children.push(e),
                  n && ((e.prev = n), (n.next = e)),
                  (e.parent = t),
                  (this.lastNode = null));
              }),
              e
            );
          })();
        ((t.DomHandler = s), (t.default = s));
      },
      85: function (e, t, n) {
        "use strict";
        var r =
            (this && this.__extends) ||
            (function () {
              var e = function (t, n) {
                return (
                  (e =
                    Object.setPrototypeOf ||
                    ({ __proto__: [] } instanceof Array &&
                      function (e, t) {
                        e.__proto__ = t;
                      }) ||
                    function (e, t) {
                      for (var n in t)
                        Object.prototype.hasOwnProperty.call(t, n) &&
                          (e[n] = t[n]);
                    }),
                  e(t, n)
                );
              };
              return function (t, n) {
                if ("function" !== typeof n && null !== n)
                  throw new TypeError(
                    "Class extends value " +
                      String(n) +
                      " is not a constructor or null",
                  );
                function r() {
                  this.constructor = t;
                }
                (e(t, n),
                  (t.prototype =
                    null === n
                      ? Object.create(n)
                      : ((r.prototype = n.prototype), new r())));
              };
            })(),
          a =
            (this && this.__assign) ||
            function () {
              return (
                (a =
                  Object.assign ||
                  function (e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                      for (var a in (t = arguments[n]))
                        Object.prototype.hasOwnProperty.call(t, a) &&
                          (e[a] = t[a]);
                    return e;
                  }),
                a.apply(this, arguments)
              );
            };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.cloneNode =
            t.hasChildren =
            t.isDocument =
            t.isDirective =
            t.isComment =
            t.isText =
            t.isCDATA =
            t.isTag =
            t.Element =
            t.Document =
            t.CDATA =
            t.NodeWithChildren =
            t.ProcessingInstruction =
            t.Comment =
            t.Text =
            t.DataNode =
            t.Node =
              void 0));
        var o = n(251),
          l = (function () {
            function e() {
              ((this.parent = null),
                (this.prev = null),
                (this.next = null),
                (this.startIndex = null),
                (this.endIndex = null));
            }
            return (
              Object.defineProperty(e.prototype, "parentNode", {
                get: function () {
                  return this.parent;
                },
                set: function (e) {
                  this.parent = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              Object.defineProperty(e.prototype, "previousSibling", {
                get: function () {
                  return this.prev;
                },
                set: function (e) {
                  this.prev = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              Object.defineProperty(e.prototype, "nextSibling", {
                get: function () {
                  return this.next;
                },
                set: function (e) {
                  this.next = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              (e.prototype.cloneNode = function (e) {
                return (void 0 === e && (e = !1), k(this, e));
              }),
              e
            );
          })();
        t.Node = l;
        var i = (function (e) {
          function t(t) {
            var n = e.call(this) || this;
            return ((n.data = t), n);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeValue", {
              get: function () {
                return this.data;
              },
              set: function (e) {
                this.data = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(l);
        t.DataNode = i;
        var s = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Text), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 3;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.Text = s;
        var u = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Comment), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 8;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.Comment = u;
        var c = (function (e) {
          function t(t, n) {
            var r = e.call(this, n) || this;
            return ((r.name = t), (r.type = o.ElementType.Directive), r);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 1;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.ProcessingInstruction = c;
        var d = (function (e) {
          function t(t) {
            var n = e.call(this) || this;
            return ((n.children = t), n);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "firstChild", {
              get: function () {
                var e;
                return null !== (e = this.children[0]) && void 0 !== e
                  ? e
                  : null;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "lastChild", {
              get: function () {
                return this.children.length > 0
                  ? this.children[this.children.length - 1]
                  : null;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "childNodes", {
              get: function () {
                return this.children;
              },
              set: function (e) {
                this.children = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(l);
        t.NodeWithChildren = d;
        var f = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.CDATA), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 4;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        t.CDATA = f;
        var p = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Root), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 9;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        t.Document = p;
        var m = (function (e) {
          function t(t, n, r, a) {
            (void 0 === r && (r = []),
              void 0 === a &&
                (a =
                  "script" === t
                    ? o.ElementType.Script
                    : "style" === t
                      ? o.ElementType.Style
                      : o.ElementType.Tag));
            var l = e.call(this, r) || this;
            return ((l.name = t), (l.attribs = n), (l.type = a), l);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 1;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "tagName", {
              get: function () {
                return this.name;
              },
              set: function (e) {
                this.name = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "attributes", {
              get: function () {
                var e = this;
                return Object.keys(this.attribs).map(function (t) {
                  var n, r;
                  return {
                    name: t,
                    value: e.attribs[t],
                    namespace:
                      null === (n = e["x-attribsNamespace"]) || void 0 === n
                        ? void 0
                        : n[t],
                    prefix:
                      null === (r = e["x-attribsPrefix"]) || void 0 === r
                        ? void 0
                        : r[t],
                  };
                });
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        function h(e) {
          return (0, o.isTag)(e);
        }
        function g(e) {
          return e.type === o.ElementType.CDATA;
        }
        function v(e) {
          return e.type === o.ElementType.Text;
        }
        function y(e) {
          return e.type === o.ElementType.Comment;
        }
        function b(e) {
          return e.type === o.ElementType.Directive;
        }
        function w(e) {
          return e.type === o.ElementType.Root;
        }
        function k(e, t) {
          var n;
          if ((void 0 === t && (t = !1), v(e))) n = new s(e.data);
          else if (y(e)) n = new u(e.data);
          else if (h(e)) {
            var r = t ? x(e.children) : [],
              o = new m(e.name, a({}, e.attribs), r);
            (r.forEach(function (e) {
              return (e.parent = o);
            }),
              null != e.namespace && (o.namespace = e.namespace),
              e["x-attribsNamespace"] &&
                (o["x-attribsNamespace"] = a({}, e["x-attribsNamespace"])),
              e["x-attribsPrefix"] &&
                (o["x-attribsPrefix"] = a({}, e["x-attribsPrefix"])),
              (n = o));
          } else if (g(e)) {
            r = t ? x(e.children) : [];
            var l = new f(r);
            (r.forEach(function (e) {
              return (e.parent = l);
            }),
              (n = l));
          } else if (w(e)) {
            r = t ? x(e.children) : [];
            var i = new p(r);
            (r.forEach(function (e) {
              return (e.parent = i);
            }),
              e["x-mode"] && (i["x-mode"] = e["x-mode"]),
              (n = i));
          } else {
            if (!b(e)) throw new Error("Not implemented yet: ".concat(e.type));
            var d = new c(e.name, e.data);
            (null != e["x-name"] &&
              ((d["x-name"] = e["x-name"]),
              (d["x-publicId"] = e["x-publicId"]),
              (d["x-systemId"] = e["x-systemId"])),
              (n = d));
          }
          return (
            (n.startIndex = e.startIndex),
            (n.endIndex = e.endIndex),
            null != e.sourceCodeLocation &&
              (n.sourceCodeLocation = e.sourceCodeLocation),
            n
          );
        }
        function x(e) {
          for (
            var t = e.map(function (e) {
                return k(e, !0);
              }),
              n = 1;
            n < t.length;
            n++
          )
            ((t[n].prev = t[n - 1]), (t[n - 1].next = t[n]));
          return t;
        }
        ((t.Element = m),
          (t.isTag = h),
          (t.isCDATA = g),
          (t.isText = v),
          (t.isComment = y),
          (t.isDirective = b),
          (t.isDocument = w),
          (t.hasChildren = function (e) {
            return Object.prototype.hasOwnProperty.call(e, "children");
          }),
          (t.cloneNode = k));
      },
      54: (e, t, n) => {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var r = n(676),
          a = n(156),
          o = ["checked", "value"],
          l = ["input", "select", "textarea"],
          i = { reset: !0, submit: !0 };
        function s(e) {
          return r.possibleStandardNames[e];
        }
        t.default = function (e, t) {
          void 0 === e && (e = {});
          var n = {},
            u = Boolean(e.type && i[e.type]);
          for (var c in e) {
            var d = e[c];
            if ((0, r.isCustomAttribute)(c)) n[c] = d;
            else {
              var f = c.toLowerCase(),
                p = s(f);
              if (p) {
                var m = (0, r.getPropertyInfo)(p);
                switch (
                  (o.includes(p) &&
                    l.includes(t) &&
                    !u &&
                    (p = s("default" + f)),
                  (n[p] = d),
                  m && m.type)
                ) {
                  case r.BOOLEAN:
                    n[p] = !0;
                    break;
                  case r.OVERLOADED_BOOLEAN:
                    "" === d && (n[p] = !0);
                }
              } else a.PRESERVE_CUSTOM_ATTRIBUTES && (n[c] = d);
            }
          }
          return ((0, a.setStyleProp)(e.style, n), n);
        };
      },
      938: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        var a = n(950),
          o = r(n(54)),
          l = n(156),
          i = {
            cloneElement: a.cloneElement,
            createElement: a.createElement,
            isValidElement: a.isValidElement,
          };
        function s(e) {
          return (
            l.PRESERVE_CUSTOM_ATTRIBUTES &&
            "tag" === e.type &&
            (0, l.isCustomComponent)(e.name, e.attribs)
          );
        }
        t.default = function e(t, n) {
          for (
            var r = [],
              a =
                "function" ===
                typeof (null === n || void 0 === n ? void 0 : n.replace),
              u =
                (null === n || void 0 === n ? void 0 : n.transform) ||
                l.returnFirstArg,
              c = (null === n || void 0 === n ? void 0 : n.library) || i,
              d = c.cloneElement,
              f = c.createElement,
              p = c.isValidElement,
              m = t.length,
              h = 0;
            h < m;
            h++
          ) {
            var g = t[h];
            if (a) {
              var v = n.replace(g, h);
              if (p(v)) {
                (m > 1 && (v = d(v, { key: v.key || h })), r.push(u(v, g, h)));
                continue;
              }
            }
            if ("text" !== g.type) {
              var y = g,
                b = {};
              s(y)
                ? ((0, l.setStyleProp)(y.attribs.style, y.attribs),
                  (b = y.attribs))
                : y.attribs && (b = (0, o.default)(y.attribs, y.name));
              var w = void 0;
              switch (g.type) {
                case "script":
                case "style":
                  g.children[0] &&
                    (b.dangerouslySetInnerHTML = {
                      __html: g.children[0].data,
                    });
                  break;
                case "tag":
                  "textarea" === g.name && g.children[0]
                    ? (b.defaultValue = g.children[0].data)
                    : g.children && g.children.length && (w = e(g.children, n));
                  break;
                default:
                  continue;
              }
              (m > 1 && (b.key = h), r.push(u(f(g.name, b, w), g, h)));
            } else {
              var k = !g.data.trim().length;
              if (k && g.parent && !(0, l.canTextBeChildOfNode)(g.parent))
                continue;
              if ((null === n || void 0 === n ? void 0 : n.trim) && k) continue;
              r.push(u(g.data, g, h));
            }
          }
          return 1 === r.length ? r[0] : r;
        };
      },
      672: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.htmlToDOM =
            t.domToReact =
            t.attributesToProps =
            t.Text =
            t.ProcessingInstruction =
            t.Element =
            t.Comment =
              void 0));
        var a = r(n(149));
        t.htmlToDOM = a.default;
        var o = r(n(54));
        t.attributesToProps = o.default;
        var l = r(n(938));
        t.domToReact = l.default;
        var i = n(92);
        (Object.defineProperty(t, "Comment", {
          enumerable: !0,
          get: function () {
            return i.Comment;
          },
        }),
          Object.defineProperty(t, "Element", {
            enumerable: !0,
            get: function () {
              return i.Element;
            },
          }),
          Object.defineProperty(t, "ProcessingInstruction", {
            enumerable: !0,
            get: function () {
              return i.ProcessingInstruction;
            },
          }),
          Object.defineProperty(t, "Text", {
            enumerable: !0,
            get: function () {
              return i.Text;
            },
          }));
        var s = { lowerCaseAttributeNames: !1 };
        t.default = function (e, t) {
          if ("string" !== typeof e)
            throw new TypeError("First argument must be a string");
          return e
            ? (0, l.default)(
                (0, a.default)(
                  e,
                  (null === t || void 0 === t ? void 0 : t.htmlparser2) || s,
                ),
                t,
              )
            : [];
        };
      },
      156: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.returnFirstArg =
            t.canTextBeChildOfNode =
            t.ELEMENTS_WITH_NO_TEXT_CHILDREN =
            t.PRESERVE_CUSTOM_ATTRIBUTES =
            t.setStyleProp =
            t.isCustomComponent =
              void 0));
        var a = n(950),
          o = r(n(967)),
          l = new Set([
            "annotation-xml",
            "color-profile",
            "font-face",
            "font-face-src",
            "font-face-uri",
            "font-face-format",
            "font-face-name",
            "missing-glyph",
          ]);
        t.isCustomComponent = function (e, t) {
          return e.includes("-")
            ? !l.has(e)
            : Boolean(t && "string" === typeof t.is);
        };
        var i = { reactCompat: !0 };
        ((t.setStyleProp = function (e, t) {
          if ("string" === typeof e)
            if (e.trim())
              try {
                t.style = (0, o.default)(e, i);
              } catch (n) {
                t.style = {};
              }
            else t.style = {};
        }),
          (t.PRESERVE_CUSTOM_ATTRIBUTES =
            Number(a.version.split(".")[0]) >= 16),
          (t.ELEMENTS_WITH_NO_TEXT_CHILDREN = new Set([
            "tr",
            "tbody",
            "thead",
            "tfoot",
            "colgroup",
            "table",
            "head",
            "html",
            "frameset",
          ])));
        t.canTextBeChildOfNode = function (e) {
          return !t.ELEMENTS_WITH_NO_TEXT_CHILDREN.has(e.name);
        };
        t.returnFirstArg = function (e) {
          return e;
        };
      },
      92: function (e, t, n) {
        "use strict";
        var r =
            (this && this.__createBinding) ||
            (Object.create
              ? function (e, t, n, r) {
                  void 0 === r && (r = n);
                  var a = Object.getOwnPropertyDescriptor(t, n);
                  ((a &&
                    !("get" in a
                      ? !t.__esModule
                      : a.writable || a.configurable)) ||
                    (a = {
                      enumerable: !0,
                      get: function () {
                        return t[n];
                      },
                    }),
                    Object.defineProperty(e, r, a));
                }
              : function (e, t, n, r) {
                  (void 0 === r && (r = n), (e[r] = t[n]));
                }),
          a =
            (this && this.__exportStar) ||
            function (e, t) {
              for (var n in e)
                "default" === n ||
                  Object.prototype.hasOwnProperty.call(t, n) ||
                  r(t, e, n);
            };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DomHandler = void 0));
        var o = n(251),
          l = n(58);
        a(n(58), t);
        var i = { withStartIndices: !1, withEndIndices: !1, xmlMode: !1 },
          s = (function () {
            function e(e, t, n) {
              ((this.dom = []),
                (this.root = new l.Document(this.dom)),
                (this.done = !1),
                (this.tagStack = [this.root]),
                (this.lastNode = null),
                (this.parser = null),
                "function" === typeof t && ((n = t), (t = i)),
                "object" === typeof e && ((t = e), (e = void 0)),
                (this.callback = null !== e && void 0 !== e ? e : null),
                (this.options = null !== t && void 0 !== t ? t : i),
                (this.elementCB = null !== n && void 0 !== n ? n : null));
            }
            return (
              (e.prototype.onparserinit = function (e) {
                this.parser = e;
              }),
              (e.prototype.onreset = function () {
                ((this.dom = []),
                  (this.root = new l.Document(this.dom)),
                  (this.done = !1),
                  (this.tagStack = [this.root]),
                  (this.lastNode = null),
                  (this.parser = null));
              }),
              (e.prototype.onend = function () {
                this.done ||
                  ((this.done = !0),
                  (this.parser = null),
                  this.handleCallback(null));
              }),
              (e.prototype.onerror = function (e) {
                this.handleCallback(e);
              }),
              (e.prototype.onclosetag = function () {
                this.lastNode = null;
                var e = this.tagStack.pop();
                (this.options.withEndIndices &&
                  (e.endIndex = this.parser.endIndex),
                  this.elementCB && this.elementCB(e));
              }),
              (e.prototype.onopentag = function (e, t) {
                var n = this.options.xmlMode ? o.ElementType.Tag : void 0,
                  r = new l.Element(e, t, void 0, n);
                (this.addNode(r), this.tagStack.push(r));
              }),
              (e.prototype.ontext = function (e) {
                var t = this.lastNode;
                if (t && t.type === o.ElementType.Text)
                  ((t.data += e),
                    this.options.withEndIndices &&
                      (t.endIndex = this.parser.endIndex));
                else {
                  var n = new l.Text(e);
                  (this.addNode(n), (this.lastNode = n));
                }
              }),
              (e.prototype.oncomment = function (e) {
                if (
                  this.lastNode &&
                  this.lastNode.type === o.ElementType.Comment
                )
                  this.lastNode.data += e;
                else {
                  var t = new l.Comment(e);
                  (this.addNode(t), (this.lastNode = t));
                }
              }),
              (e.prototype.oncommentend = function () {
                this.lastNode = null;
              }),
              (e.prototype.oncdatastart = function () {
                var e = new l.Text(""),
                  t = new l.CDATA([e]);
                (this.addNode(t), (e.parent = t), (this.lastNode = e));
              }),
              (e.prototype.oncdataend = function () {
                this.lastNode = null;
              }),
              (e.prototype.onprocessinginstruction = function (e, t) {
                var n = new l.ProcessingInstruction(e, t);
                this.addNode(n);
              }),
              (e.prototype.handleCallback = function (e) {
                if ("function" === typeof this.callback)
                  this.callback(e, this.dom);
                else if (e) throw e;
              }),
              (e.prototype.addNode = function (e) {
                var t = this.tagStack[this.tagStack.length - 1],
                  n = t.children[t.children.length - 1];
                (this.options.withStartIndices &&
                  (e.startIndex = this.parser.startIndex),
                  this.options.withEndIndices &&
                    (e.endIndex = this.parser.endIndex),
                  t.children.push(e),
                  n && ((e.prev = n), (n.next = e)),
                  (e.parent = t),
                  (this.lastNode = null));
              }),
              e
            );
          })();
        ((t.DomHandler = s), (t.default = s));
      },
      58: function (e, t, n) {
        "use strict";
        var r =
            (this && this.__extends) ||
            (function () {
              var e = function (t, n) {
                return (
                  (e =
                    Object.setPrototypeOf ||
                    ({ __proto__: [] } instanceof Array &&
                      function (e, t) {
                        e.__proto__ = t;
                      }) ||
                    function (e, t) {
                      for (var n in t)
                        Object.prototype.hasOwnProperty.call(t, n) &&
                          (e[n] = t[n]);
                    }),
                  e(t, n)
                );
              };
              return function (t, n) {
                if ("function" !== typeof n && null !== n)
                  throw new TypeError(
                    "Class extends value " +
                      String(n) +
                      " is not a constructor or null",
                  );
                function r() {
                  this.constructor = t;
                }
                (e(t, n),
                  (t.prototype =
                    null === n
                      ? Object.create(n)
                      : ((r.prototype = n.prototype), new r())));
              };
            })(),
          a =
            (this && this.__assign) ||
            function () {
              return (
                (a =
                  Object.assign ||
                  function (e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                      for (var a in (t = arguments[n]))
                        Object.prototype.hasOwnProperty.call(t, a) &&
                          (e[a] = t[a]);
                    return e;
                  }),
                a.apply(this, arguments)
              );
            };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.cloneNode =
            t.hasChildren =
            t.isDocument =
            t.isDirective =
            t.isComment =
            t.isText =
            t.isCDATA =
            t.isTag =
            t.Element =
            t.Document =
            t.CDATA =
            t.NodeWithChildren =
            t.ProcessingInstruction =
            t.Comment =
            t.Text =
            t.DataNode =
            t.Node =
              void 0));
        var o = n(251),
          l = (function () {
            function e() {
              ((this.parent = null),
                (this.prev = null),
                (this.next = null),
                (this.startIndex = null),
                (this.endIndex = null));
            }
            return (
              Object.defineProperty(e.prototype, "parentNode", {
                get: function () {
                  return this.parent;
                },
                set: function (e) {
                  this.parent = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              Object.defineProperty(e.prototype, "previousSibling", {
                get: function () {
                  return this.prev;
                },
                set: function (e) {
                  this.prev = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              Object.defineProperty(e.prototype, "nextSibling", {
                get: function () {
                  return this.next;
                },
                set: function (e) {
                  this.next = e;
                },
                enumerable: !1,
                configurable: !0,
              }),
              (e.prototype.cloneNode = function (e) {
                return (void 0 === e && (e = !1), k(this, e));
              }),
              e
            );
          })();
        t.Node = l;
        var i = (function (e) {
          function t(t) {
            var n = e.call(this) || this;
            return ((n.data = t), n);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeValue", {
              get: function () {
                return this.data;
              },
              set: function (e) {
                this.data = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(l);
        t.DataNode = i;
        var s = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Text), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 3;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.Text = s;
        var u = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Comment), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 8;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.Comment = u;
        var c = (function (e) {
          function t(t, n) {
            var r = e.call(this, n) || this;
            return ((r.name = t), (r.type = o.ElementType.Directive), r);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 1;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(i);
        t.ProcessingInstruction = c;
        var d = (function (e) {
          function t(t) {
            var n = e.call(this) || this;
            return ((n.children = t), n);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "firstChild", {
              get: function () {
                var e;
                return null !== (e = this.children[0]) && void 0 !== e
                  ? e
                  : null;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "lastChild", {
              get: function () {
                return this.children.length > 0
                  ? this.children[this.children.length - 1]
                  : null;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "childNodes", {
              get: function () {
                return this.children;
              },
              set: function (e) {
                this.children = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(l);
        t.NodeWithChildren = d;
        var f = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.CDATA), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 4;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        t.CDATA = f;
        var p = (function (e) {
          function t() {
            var t = (null !== e && e.apply(this, arguments)) || this;
            return ((t.type = o.ElementType.Root), t);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 9;
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        t.Document = p;
        var m = (function (e) {
          function t(t, n, r, a) {
            (void 0 === r && (r = []),
              void 0 === a &&
                (a =
                  "script" === t
                    ? o.ElementType.Script
                    : "style" === t
                      ? o.ElementType.Style
                      : o.ElementType.Tag));
            var l = e.call(this, r) || this;
            return ((l.name = t), (l.attribs = n), (l.type = a), l);
          }
          return (
            r(t, e),
            Object.defineProperty(t.prototype, "nodeType", {
              get: function () {
                return 1;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "tagName", {
              get: function () {
                return this.name;
              },
              set: function (e) {
                this.name = e;
              },
              enumerable: !1,
              configurable: !0,
            }),
            Object.defineProperty(t.prototype, "attributes", {
              get: function () {
                var e = this;
                return Object.keys(this.attribs).map(function (t) {
                  var n, r;
                  return {
                    name: t,
                    value: e.attribs[t],
                    namespace:
                      null === (n = e["x-attribsNamespace"]) || void 0 === n
                        ? void 0
                        : n[t],
                    prefix:
                      null === (r = e["x-attribsPrefix"]) || void 0 === r
                        ? void 0
                        : r[t],
                  };
                });
              },
              enumerable: !1,
              configurable: !0,
            }),
            t
          );
        })(d);
        function h(e) {
          return (0, o.isTag)(e);
        }
        function g(e) {
          return e.type === o.ElementType.CDATA;
        }
        function v(e) {
          return e.type === o.ElementType.Text;
        }
        function y(e) {
          return e.type === o.ElementType.Comment;
        }
        function b(e) {
          return e.type === o.ElementType.Directive;
        }
        function w(e) {
          return e.type === o.ElementType.Root;
        }
        function k(e, t) {
          var n;
          if ((void 0 === t && (t = !1), v(e))) n = new s(e.data);
          else if (y(e)) n = new u(e.data);
          else if (h(e)) {
            var r = t ? x(e.children) : [],
              o = new m(e.name, a({}, e.attribs), r);
            (r.forEach(function (e) {
              return (e.parent = o);
            }),
              null != e.namespace && (o.namespace = e.namespace),
              e["x-attribsNamespace"] &&
                (o["x-attribsNamespace"] = a({}, e["x-attribsNamespace"])),
              e["x-attribsPrefix"] &&
                (o["x-attribsPrefix"] = a({}, e["x-attribsPrefix"])),
              (n = o));
          } else if (g(e)) {
            r = t ? x(e.children) : [];
            var l = new f(r);
            (r.forEach(function (e) {
              return (e.parent = l);
            }),
              (n = l));
          } else if (w(e)) {
            r = t ? x(e.children) : [];
            var i = new p(r);
            (r.forEach(function (e) {
              return (e.parent = i);
            }),
              e["x-mode"] && (i["x-mode"] = e["x-mode"]),
              (n = i));
          } else {
            if (!b(e)) throw new Error("Not implemented yet: ".concat(e.type));
            var d = new c(e.name, e.data);
            (null != e["x-name"] &&
              ((d["x-name"] = e["x-name"]),
              (d["x-publicId"] = e["x-publicId"]),
              (d["x-systemId"] = e["x-systemId"])),
              (n = d));
          }
          return (
            (n.startIndex = e.startIndex),
            (n.endIndex = e.endIndex),
            null != e.sourceCodeLocation &&
              (n.sourceCodeLocation = e.sourceCodeLocation),
            n
          );
        }
        function x(e) {
          for (
            var t = e.map(function (e) {
                return k(e, !0);
              }),
              n = 1;
            n < t.length;
            n++
          )
            ((t[n].prev = t[n - 1]), (t[n - 1].next = t[n]));
          return t;
        }
        ((t.Element = m),
          (t.isTag = h),
          (t.isCDATA = g),
          (t.isText = v),
          (t.isComment = y),
          (t.isDirective = b),
          (t.isDocument = w),
          (t.hasChildren = function (e) {
            return Object.prototype.hasOwnProperty.call(e, "children");
          }),
          (t.cloneNode = k));
      },
      814: (e) => {
        var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
          n = /\n/g,
          r = /^\s*/,
          a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
          o = /^:\s*/,
          l = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
          i = /^[;\s]*/,
          s = /^\s+|\s+$/g,
          u = "";
        function c(e) {
          return e ? e.replace(s, u) : u;
        }
        e.exports = function (e, s) {
          if ("string" !== typeof e)
            throw new TypeError("First argument must be a string");
          if (!e) return [];
          s = s || {};
          var d = 1,
            f = 1;
          function p(e) {
            var t = e.match(n);
            t && (d += t.length);
            var r = e.lastIndexOf("\n");
            f = ~r ? e.length - r : f + e.length;
          }
          function m() {
            var e = { line: d, column: f };
            return function (t) {
              return ((t.position = new h(e)), b(), t);
            };
          }
          function h(e) {
            ((this.start = e),
              (this.end = { line: d, column: f }),
              (this.source = s.source));
          }
          h.prototype.content = e;
          var g = [];
          function v(t) {
            var n = new Error(s.source + ":" + d + ":" + f + ": " + t);
            if (
              ((n.reason = t),
              (n.filename = s.source),
              (n.line = d),
              (n.column = f),
              (n.source = e),
              !s.silent)
            )
              throw n;
            g.push(n);
          }
          function y(t) {
            var n = t.exec(e);
            if (n) {
              var r = n[0];
              return (p(r), (e = e.slice(r.length)), n);
            }
          }
          function b() {
            y(r);
          }
          function w(e) {
            var t;
            for (e = e || []; (t = k()); ) !1 !== t && e.push(t);
            return e;
          }
          function k() {
            var t = m();
            if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
              for (
                var n = 2;
                u != e.charAt(n) &&
                ("*" != e.charAt(n) || "/" != e.charAt(n + 1));
              )
                ++n;
              if (((n += 2), u === e.charAt(n - 1)))
                return v("End of comment missing");
              var r = e.slice(2, n - 2);
              return (
                (f += 2),
                p(r),
                (e = e.slice(n)),
                (f += 2),
                t({ type: "comment", comment: r })
              );
            }
          }
          function x() {
            var e = m(),
              n = y(a);
            if (n) {
              if ((k(), !y(o))) return v("property missing ':'");
              var r = y(l),
                s = e({
                  type: "declaration",
                  property: c(n[0].replace(t, u)),
                  value: r ? c(r[0].replace(t, u)) : u,
                });
              return (y(i), s);
            }
          }
          return (
            b(),
            (function () {
              var e,
                t = [];
              for (w(t); (e = x()); ) !1 !== e && (t.push(e), w(t));
              return t;
            })()
          );
        };
      },
      345: (e, t, n) => {
        "use strict";
        var r = n(950),
          a = n(340);
        function o(e) {
          for (
            var t =
                "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
              n = 1;
            n < arguments.length;
            n++
          )
            t += "&args[]=" + encodeURIComponent(arguments[n]);
          return (
            "Minified React error #" +
            e +
            "; visit " +
            t +
            " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
          );
        }
        var l = new Set(),
          i = {};
        function s(e, t) {
          (u(e, t), u(e + "Capture", t));
        }
        function u(e, t) {
          for (i[e] = t, e = 0; e < t.length; e++) l.add(t[e]);
        }
        var c = !(
            "undefined" === typeof window ||
            "undefined" === typeof window.document ||
            "undefined" === typeof window.document.createElement
          ),
          d = Object.prototype.hasOwnProperty,
          f =
            /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
          p = {},
          m = {};
        function h(e, t, n, r, a, o, l) {
          ((this.acceptsBooleans = 2 === t || 3 === t || 4 === t),
            (this.attributeName = r),
            (this.attributeNamespace = a),
            (this.mustUseProperty = n),
            (this.propertyName = e),
            (this.type = t),
            (this.sanitizeURL = o),
            (this.removeEmptyString = l));
        }
        var g = {};
        ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
          .split(" ")
          .forEach(function (e) {
            g[e] = new h(e, 0, !1, e, null, !1, !1);
          }),
          [
            ["acceptCharset", "accept-charset"],
            ["className", "class"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
          ].forEach(function (e) {
            var t = e[0];
            g[t] = new h(t, 1, !1, e[1], null, !1, !1);
          }),
          ["contentEditable", "draggable", "spellCheck", "value"].forEach(
            function (e) {
              g[e] = new h(e, 2, !1, e.toLowerCase(), null, !1, !1);
            },
          ),
          [
            "autoReverse",
            "externalResourcesRequired",
            "focusable",
            "preserveAlpha",
          ].forEach(function (e) {
            g[e] = new h(e, 2, !1, e, null, !1, !1);
          }),
          "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
            .split(" ")
            .forEach(function (e) {
              g[e] = new h(e, 3, !1, e.toLowerCase(), null, !1, !1);
            }),
          ["checked", "multiple", "muted", "selected"].forEach(function (e) {
            g[e] = new h(e, 3, !0, e, null, !1, !1);
          }),
          ["capture", "download"].forEach(function (e) {
            g[e] = new h(e, 4, !1, e, null, !1, !1);
          }),
          ["cols", "rows", "size", "span"].forEach(function (e) {
            g[e] = new h(e, 6, !1, e, null, !1, !1);
          }),
          ["rowSpan", "start"].forEach(function (e) {
            g[e] = new h(e, 5, !1, e.toLowerCase(), null, !1, !1);
          }));
        var v = /[\-:]([a-z])/g;
        function y(e) {
          return e[1].toUpperCase();
        }
        function b(e, t, n, r) {
          var a = g.hasOwnProperty(t) ? g[t] : null;
          (null !== a
            ? 0 !== a.type
            : r ||
              !(2 < t.length) ||
              ("o" !== t[0] && "O" !== t[0]) ||
              ("n" !== t[1] && "N" !== t[1])) &&
            ((function (e, t, n, r) {
              if (
                null === t ||
                "undefined" === typeof t ||
                (function (e, t, n, r) {
                  if (null !== n && 0 === n.type) return !1;
                  switch (typeof t) {
                    case "function":
                    case "symbol":
                      return !0;
                    case "boolean":
                      return (
                        !r &&
                        (null !== n
                          ? !n.acceptsBooleans
                          : "data-" !== (e = e.toLowerCase().slice(0, 5)) &&
                            "aria-" !== e)
                      );
                    default:
                      return !1;
                  }
                })(e, t, n, r)
              )
                return !0;
              if (r) return !1;
              if (null !== n)
                switch (n.type) {
                  case 3:
                    return !t;
                  case 4:
                    return !1 === t;
                  case 5:
                    return isNaN(t);
                  case 6:
                    return isNaN(t) || 1 > t;
                }
              return !1;
            })(t, n, a, r) && (n = null),
            r || null === a
              ? (function (e) {
                  return (
                    !!d.call(m, e) ||
                    (!d.call(p, e) &&
                      (f.test(e) ? (m[e] = !0) : ((p[e] = !0), !1)))
                  );
                })(t) &&
                (null === n ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
              : a.mustUseProperty
                ? (e[a.propertyName] = null === n ? 3 !== a.type && "" : n)
                : ((t = a.attributeName),
                  (r = a.attributeNamespace),
                  null === n
                    ? e.removeAttribute(t)
                    : ((n =
                        3 === (a = a.type) || (4 === a && !0 === n)
                          ? ""
                          : "" + n),
                      r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
        }
        ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
          .split(" ")
          .forEach(function (e) {
            var t = e.replace(v, y);
            g[t] = new h(t, 1, !1, e, null, !1, !1);
          }),
          "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
            .split(" ")
            .forEach(function (e) {
              var t = e.replace(v, y);
              g[t] = new h(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
            }),
          ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
            var t = e.replace(v, y);
            g[t] = new h(
              t,
              1,
              !1,
              e,
              "http://www.w3.org/XML/1998/namespace",
              !1,
              !1,
            );
          }),
          ["tabIndex", "crossOrigin"].forEach(function (e) {
            g[e] = new h(e, 1, !1, e.toLowerCase(), null, !1, !1);
          }),
          (g.xlinkHref = new h(
            "xlinkHref",
            1,
            !1,
            "xlink:href",
            "http://www.w3.org/1999/xlink",
            !0,
            !1,
          )),
          ["src", "href", "action", "formAction"].forEach(function (e) {
            g[e] = new h(e, 1, !1, e.toLowerCase(), null, !0, !0);
          }));
        var w = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
          k = Symbol.for("react.element"),
          x = Symbol.for("react.portal"),
          S = Symbol.for("react.fragment"),
          _ = Symbol.for("react.strict_mode"),
          E = Symbol.for("react.profiler"),
          C = Symbol.for("react.provider"),
          N = Symbol.for("react.context"),
          T = Symbol.for("react.forward_ref"),
          P = Symbol.for("react.suspense"),
          M = Symbol.for("react.suspense_list"),
          O = Symbol.for("react.memo"),
          L = Symbol.for("react.lazy");
        (Symbol.for("react.scope"), Symbol.for("react.debug_trace_mode"));
        var F = Symbol.for("react.offscreen");
        (Symbol.for("react.legacy_hidden"),
          Symbol.for("react.cache"),
          Symbol.for("react.tracing_marker"));
        var I = Symbol.iterator;
        function D(e) {
          return null === e || "object" !== typeof e
            ? null
            : "function" === typeof (e = (I && e[I]) || e["@@iterator"])
              ? e
              : null;
        }
        var A,
          z = Object.assign;
        function R(e) {
          if (void 0 === A)
            try {
              throw Error();
            } catch (n) {
              var t = n.stack.trim().match(/\n( *(at )?)/);
              A = (t && t[1]) || "";
            }
          return "\n" + A + e;
        }
        var j = !1;
        function U(e, t) {
          if (!e || j) return "";
          j = !0;
          var n = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          try {
            if (t)
              if (
                ((t = function () {
                  throw Error();
                }),
                Object.defineProperty(t.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                "object" === typeof Reflect && Reflect.construct)
              ) {
                try {
                  Reflect.construct(t, []);
                } catch (u) {
                  var r = u;
                }
                Reflect.construct(e, [], t);
              } else {
                try {
                  t.call();
                } catch (u) {
                  r = u;
                }
                e.call(t.prototype);
              }
            else {
              try {
                throw Error();
              } catch (u) {
                r = u;
              }
              e();
            }
          } catch (u) {
            if (u && r && "string" === typeof u.stack) {
              for (
                var a = u.stack.split("\n"),
                  o = r.stack.split("\n"),
                  l = a.length - 1,
                  i = o.length - 1;
                1 <= l && 0 <= i && a[l] !== o[i];
              )
                i--;
              for (; 1 <= l && 0 <= i; l--, i--)
                if (a[l] !== o[i]) {
                  if (1 !== l || 1 !== i)
                    do {
                      if ((l--, 0 > --i || a[l] !== o[i])) {
                        var s = "\n" + a[l].replace(" at new ", " at ");
                        return (
                          e.displayName &&
                            s.includes("<anonymous>") &&
                            (s = s.replace("<anonymous>", e.displayName)),
                          s
                        );
                      }
                    } while (1 <= l && 0 <= i);
                  break;
                }
            }
          } finally {
            ((j = !1), (Error.prepareStackTrace = n));
          }
          return (e = e ? e.displayName || e.name : "") ? R(e) : "";
        }
        function B(e) {
          switch (e.tag) {
            case 5:
              return R(e.type);
            case 16:
              return R("Lazy");
            case 13:
              return R("Suspense");
            case 19:
              return R("SuspenseList");
            case 0:
            case 2:
            case 15:
              return (e = U(e.type, !1));
            case 11:
              return (e = U(e.type.render, !1));
            case 1:
              return (e = U(e.type, !0));
            default:
              return "";
          }
        }
        function V(e) {
          if (null == e) return null;
          if ("function" === typeof e) return e.displayName || e.name || null;
          if ("string" === typeof e) return e;
          switch (e) {
            case S:
              return "Fragment";
            case x:
              return "Portal";
            case E:
              return "Profiler";
            case _:
              return "StrictMode";
            case P:
              return "Suspense";
            case M:
              return "SuspenseList";
          }
          if ("object" === typeof e)
            switch (e.$$typeof) {
              case N:
                return (e.displayName || "Context") + ".Consumer";
              case C:
                return (e._context.displayName || "Context") + ".Provider";
              case T:
                var t = e.render;
                return (
                  (e = e.displayName) ||
                    (e =
                      "" !== (e = t.displayName || t.name || "")
                        ? "ForwardRef(" + e + ")"
                        : "ForwardRef"),
                  e
                );
              case O:
                return null !== (t = e.displayName || null)
                  ? t
                  : V(e.type) || "Memo";
              case L:
                ((t = e._payload), (e = e._init));
                try {
                  return V(e(t));
                } catch (n) {}
            }
          return null;
        }
        function H(e) {
          var t = e.type;
          switch (e.tag) {
            case 24:
              return "Cache";
            case 9:
              return (t.displayName || "Context") + ".Consumer";
            case 10:
              return (t._context.displayName || "Context") + ".Provider";
            case 18:
              return "DehydratedFragment";
            case 11:
              return (
                (e = (e = t.render).displayName || e.name || ""),
                t.displayName ||
                  ("" !== e ? "ForwardRef(" + e + ")" : "ForwardRef")
              );
            case 7:
              return "Fragment";
            case 5:
              return t;
            case 4:
              return "Portal";
            case 3:
              return "Root";
            case 6:
              return "Text";
            case 16:
              return V(t);
            case 8:
              return t === _ ? "StrictMode" : "Mode";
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
              if ("function" === typeof t)
                return t.displayName || t.name || null;
              if ("string" === typeof t) return t;
          }
          return null;
        }
        function W(e) {
          switch (typeof e) {
            case "boolean":
            case "number":
            case "string":
            case "undefined":
            case "object":
              return e;
            default:
              return "";
          }
        }
        function $(e) {
          var t = e.type;
          return (
            (e = e.nodeName) &&
            "input" === e.toLowerCase() &&
            ("checkbox" === t || "radio" === t)
          );
        }
        function q(e) {
          e._valueTracker ||
            (e._valueTracker = (function (e) {
              var t = $(e) ? "checked" : "value",
                n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
                r = "" + e[t];
              if (
                !e.hasOwnProperty(t) &&
                "undefined" !== typeof n &&
                "function" === typeof n.get &&
                "function" === typeof n.set
              ) {
                var a = n.get,
                  o = n.set;
                return (
                  Object.defineProperty(e, t, {
                    configurable: !0,
                    get: function () {
                      return a.call(this);
                    },
                    set: function (e) {
                      ((r = "" + e), o.call(this, e));
                    },
                  }),
                  Object.defineProperty(e, t, { enumerable: n.enumerable }),
                  {
                    getValue: function () {
                      return r;
                    },
                    setValue: function (e) {
                      r = "" + e;
                    },
                    stopTracking: function () {
                      ((e._valueTracker = null), delete e[t]);
                    },
                  }
                );
              }
            })(e));
        }
        function Q(e) {
          if (!e) return !1;
          var t = e._valueTracker;
          if (!t) return !0;
          var n = t.getValue(),
            r = "";
          return (
            e && (r = $(e) ? (e.checked ? "true" : "false") : e.value),
            (e = r) !== n && (t.setValue(e), !0)
          );
        }
        function Y(e) {
          if (
            "undefined" ===
            typeof (e =
              e || ("undefined" !== typeof document ? document : void 0))
          )
            return null;
          try {
            return e.activeElement || e.body;
          } catch (t) {
            return e.body;
          }
        }
        function X(e, t) {
          var n = t.checked;
          return z({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: null != n ? n : e._wrapperState.initialChecked,
          });
        }
        function K(e, t) {
          var n = null == t.defaultValue ? "" : t.defaultValue,
            r = null != t.checked ? t.checked : t.defaultChecked;
          ((n = W(null != t.value ? t.value : n)),
            (e._wrapperState = {
              initialChecked: r,
              initialValue: n,
              controlled:
                "checkbox" === t.type || "radio" === t.type
                  ? null != t.checked
                  : null != t.value,
            }));
        }
        function G(e, t) {
          null != (t = t.checked) && b(e, "checked", t, !1);
        }
        function Z(e, t) {
          G(e, t);
          var n = W(t.value),
            r = t.type;
          if (null != n)
            "number" === r
              ? ((0 === n && "" === e.value) || e.value != n) &&
                (e.value = "" + n)
              : e.value !== "" + n && (e.value = "" + n);
          else if ("submit" === r || "reset" === r)
            return void e.removeAttribute("value");
          (t.hasOwnProperty("value")
            ? ee(e, t.type, n)
            : t.hasOwnProperty("defaultValue") &&
              ee(e, t.type, W(t.defaultValue)),
            null == t.checked &&
              null != t.defaultChecked &&
              (e.defaultChecked = !!t.defaultChecked));
        }
        function J(e, t, n) {
          if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var r = t.type;
            if (
              !(
                ("submit" !== r && "reset" !== r) ||
                (void 0 !== t.value && null !== t.value)
              )
            )
              return;
            ((t = "" + e._wrapperState.initialValue),
              n || t === e.value || (e.value = t),
              (e.defaultValue = t));
          }
          ("" !== (n = e.name) && (e.name = ""),
            (e.defaultChecked = !!e._wrapperState.initialChecked),
            "" !== n && (e.name = n));
        }
        function ee(e, t, n) {
          ("number" === t && Y(e.ownerDocument) === e) ||
            (null == n
              ? (e.defaultValue = "" + e._wrapperState.initialValue)
              : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
        }
        var te = Array.isArray;
        function ne(e, t, n, r) {
          if (((e = e.options), t)) {
            t = {};
            for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
            for (n = 0; n < e.length; n++)
              ((a = t.hasOwnProperty("$" + e[n].value)),
                e[n].selected !== a && (e[n].selected = a),
                a && r && (e[n].defaultSelected = !0));
          } else {
            for (n = "" + W(n), t = null, a = 0; a < e.length; a++) {
              if (e[a].value === n)
                return (
                  (e[a].selected = !0),
                  void (r && (e[a].defaultSelected = !0))
                );
              null !== t || e[a].disabled || (t = e[a]);
            }
            null !== t && (t.selected = !0);
          }
        }
        function re(e, t) {
          if (null != t.dangerouslySetInnerHTML) throw Error(o(91));
          return z({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: "" + e._wrapperState.initialValue,
          });
        }
        function ae(e, t) {
          var n = t.value;
          if (null == n) {
            if (((n = t.children), (t = t.defaultValue), null != n)) {
              if (null != t) throw Error(o(92));
              if (te(n)) {
                if (1 < n.length) throw Error(o(93));
                n = n[0];
              }
              t = n;
            }
            (null == t && (t = ""), (n = t));
          }
          e._wrapperState = { initialValue: W(n) };
        }
        function oe(e, t) {
          var n = W(t.value),
            r = W(t.defaultValue);
          (null != n &&
            ((n = "" + n) !== e.value && (e.value = n),
            null == t.defaultValue &&
              e.defaultValue !== n &&
              (e.defaultValue = n)),
            null != r && (e.defaultValue = "" + r));
        }
        function le(e) {
          var t = e.textContent;
          t === e._wrapperState.initialValue &&
            "" !== t &&
            null !== t &&
            (e.value = t);
        }
        function ie(e) {
          switch (e) {
            case "svg":
              return "http://www.w3.org/2000/svg";
            case "math":
              return "http://www.w3.org/1998/Math/MathML";
            default:
              return "http://www.w3.org/1999/xhtml";
          }
        }
        function se(e, t) {
          return null == e || "http://www.w3.org/1999/xhtml" === e
            ? ie(t)
            : "http://www.w3.org/2000/svg" === e && "foreignObject" === t
              ? "http://www.w3.org/1999/xhtml"
              : e;
        }
        var ue,
          ce,
          de =
            ((ce = function (e, t) {
              if (
                "http://www.w3.org/2000/svg" !== e.namespaceURI ||
                "innerHTML" in e
              )
                e.innerHTML = t;
              else {
                for (
                  (ue = ue || document.createElement("div")).innerHTML =
                    "<svg>" + t.valueOf().toString() + "</svg>",
                    t = ue.firstChild;
                  e.firstChild;
                )
                  e.removeChild(e.firstChild);
                for (; t.firstChild; ) e.appendChild(t.firstChild);
              }
            }),
            "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction
              ? function (e, t, n, r) {
                  MSApp.execUnsafeLocalFunction(function () {
                    return ce(e, t);
                  });
                }
              : ce);
        function fe(e, t) {
          if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && 3 === n.nodeType)
              return void (n.nodeValue = t);
          }
          e.textContent = t;
        }
        var pe = {
            animationIterationCount: !0,
            aspectRatio: !0,
            borderImageOutset: !0,
            borderImageSlice: !0,
            borderImageWidth: !0,
            boxFlex: !0,
            boxFlexGroup: !0,
            boxOrdinalGroup: !0,
            columnCount: !0,
            columns: !0,
            flex: !0,
            flexGrow: !0,
            flexPositive: !0,
            flexShrink: !0,
            flexNegative: !0,
            flexOrder: !0,
            gridArea: !0,
            gridRow: !0,
            gridRowEnd: !0,
            gridRowSpan: !0,
            gridRowStart: !0,
            gridColumn: !0,
            gridColumnEnd: !0,
            gridColumnSpan: !0,
            gridColumnStart: !0,
            fontWeight: !0,
            lineClamp: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            tabSize: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0,
            fillOpacity: !0,
            floodOpacity: !0,
            stopOpacity: !0,
            strokeDasharray: !0,
            strokeDashoffset: !0,
            strokeMiterlimit: !0,
            strokeOpacity: !0,
            strokeWidth: !0,
          },
          me = ["Webkit", "ms", "Moz", "O"];
        function he(e, t, n) {
          return null == t || "boolean" === typeof t || "" === t
            ? ""
            : n ||
                "number" !== typeof t ||
                0 === t ||
                (pe.hasOwnProperty(e) && pe[e])
              ? ("" + t).trim()
              : t + "px";
        }
        function ge(e, t) {
          for (var n in ((e = e.style), t))
            if (t.hasOwnProperty(n)) {
              var r = 0 === n.indexOf("--"),
                a = he(n, t[n], r);
              ("float" === n && (n = "cssFloat"),
                r ? e.setProperty(n, a) : (e[n] = a));
            }
        }
        Object.keys(pe).forEach(function (e) {
          me.forEach(function (t) {
            ((t = t + e.charAt(0).toUpperCase() + e.substring(1)),
              (pe[t] = pe[e]));
          });
        });
        var ve = z(
          { menuitem: !0 },
          {
            area: !0,
            base: !0,
            br: !0,
            col: !0,
            embed: !0,
            hr: !0,
            img: !0,
            input: !0,
            keygen: !0,
            link: !0,
            meta: !0,
            param: !0,
            source: !0,
            track: !0,
            wbr: !0,
          },
        );
        function ye(e, t) {
          if (t) {
            if (
              ve[e] &&
              (null != t.children || null != t.dangerouslySetInnerHTML)
            )
              throw Error(o(137, e));
            if (null != t.dangerouslySetInnerHTML) {
              if (null != t.children) throw Error(o(60));
              if (
                "object" !== typeof t.dangerouslySetInnerHTML ||
                !("__html" in t.dangerouslySetInnerHTML)
              )
                throw Error(o(61));
            }
            if (null != t.style && "object" !== typeof t.style)
              throw Error(o(62));
          }
        }
        function be(e, t) {
          if (-1 === e.indexOf("-")) return "string" === typeof t.is;
          switch (e) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
              return !1;
            default:
              return !0;
          }
        }
        var we = null;
        function ke(e) {
          return (
            (e = e.target || e.srcElement || window).correspondingUseElement &&
              (e = e.correspondingUseElement),
            3 === e.nodeType ? e.parentNode : e
          );
        }
        var xe = null,
          Se = null,
          _e = null;
        function Ee(e) {
          if ((e = ba(e))) {
            if ("function" !== typeof xe) throw Error(o(280));
            var t = e.stateNode;
            t && ((t = ka(t)), xe(e.stateNode, e.type, t));
          }
        }
        function Ce(e) {
          Se ? (_e ? _e.push(e) : (_e = [e])) : (Se = e);
        }
        function Ne() {
          if (Se) {
            var e = Se,
              t = _e;
            if (((_e = Se = null), Ee(e), t))
              for (e = 0; e < t.length; e++) Ee(t[e]);
          }
        }
        function Te(e, t) {
          return e(t);
        }
        function Pe() {}
        var Me = !1;
        function Oe(e, t, n) {
          if (Me) return e(t, n);
          Me = !0;
          try {
            return Te(e, t, n);
          } finally {
            ((Me = !1), (null !== Se || null !== _e) && (Pe(), Ne()));
          }
        }
        function Le(e, t) {
          var n = e.stateNode;
          if (null === n) return null;
          var r = ka(n);
          if (null === r) return null;
          n = r[t];
          e: switch (t) {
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
              ((r = !r.disabled) ||
                (r = !(
                  "button" === (e = e.type) ||
                  "input" === e ||
                  "select" === e ||
                  "textarea" === e
                )),
                (e = !r));
              break e;
            default:
              e = !1;
          }
          if (e) return null;
          if (n && "function" !== typeof n) throw Error(o(231, t, typeof n));
          return n;
        }
        var Fe = !1;
        if (c)
          try {
            var Ie = {};
            (Object.defineProperty(Ie, "passive", {
              get: function () {
                Fe = !0;
              },
            }),
              window.addEventListener("test", Ie, Ie),
              window.removeEventListener("test", Ie, Ie));
          } catch (ce) {
            Fe = !1;
          }
        function De(e, t, n, r, a, o, l, i, s) {
          var u = Array.prototype.slice.call(arguments, 3);
          try {
            t.apply(n, u);
          } catch (c) {
            this.onError(c);
          }
        }
        var Ae = !1,
          ze = null,
          Re = !1,
          je = null,
          Ue = {
            onError: function (e) {
              ((Ae = !0), (ze = e));
            },
          };
        function Be(e, t, n, r, a, o, l, i, s) {
          ((Ae = !1), (ze = null), De.apply(Ue, arguments));
        }
        function Ve(e) {
          var t = e,
            n = e;
          if (e.alternate) for (; t.return; ) t = t.return;
          else {
            e = t;
            do {
              (0 !== (4098 & (t = e).flags) && (n = t.return), (e = t.return));
            } while (e);
          }
          return 3 === t.tag ? n : null;
        }
        function He(e) {
          if (13 === e.tag) {
            var t = e.memoizedState;
            if (
              (null === t &&
                null !== (e = e.alternate) &&
                (t = e.memoizedState),
              null !== t)
            )
              return t.dehydrated;
          }
          return null;
        }
        function We(e) {
          if (Ve(e) !== e) throw Error(o(188));
        }
        function $e(e) {
          return null !==
            (e = (function (e) {
              var t = e.alternate;
              if (!t) {
                if (null === (t = Ve(e))) throw Error(o(188));
                return t !== e ? null : e;
              }
              for (var n = e, r = t; ; ) {
                var a = n.return;
                if (null === a) break;
                var l = a.alternate;
                if (null === l) {
                  if (null !== (r = a.return)) {
                    n = r;
                    continue;
                  }
                  break;
                }
                if (a.child === l.child) {
                  for (l = a.child; l; ) {
                    if (l === n) return (We(a), e);
                    if (l === r) return (We(a), t);
                    l = l.sibling;
                  }
                  throw Error(o(188));
                }
                if (n.return !== r.return) ((n = a), (r = l));
                else {
                  for (var i = !1, s = a.child; s; ) {
                    if (s === n) {
                      ((i = !0), (n = a), (r = l));
                      break;
                    }
                    if (s === r) {
                      ((i = !0), (r = a), (n = l));
                      break;
                    }
                    s = s.sibling;
                  }
                  if (!i) {
                    for (s = l.child; s; ) {
                      if (s === n) {
                        ((i = !0), (n = l), (r = a));
                        break;
                      }
                      if (s === r) {
                        ((i = !0), (r = l), (n = a));
                        break;
                      }
                      s = s.sibling;
                    }
                    if (!i) throw Error(o(189));
                  }
                }
                if (n.alternate !== r) throw Error(o(190));
              }
              if (3 !== n.tag) throw Error(o(188));
              return n.stateNode.current === n ? e : t;
            })(e))
            ? qe(e)
            : null;
        }
        function qe(e) {
          if (5 === e.tag || 6 === e.tag) return e;
          for (e = e.child; null !== e; ) {
            var t = qe(e);
            if (null !== t) return t;
            e = e.sibling;
          }
          return null;
        }
        var Qe = a.unstable_scheduleCallback,
          Ye = a.unstable_cancelCallback,
          Xe = a.unstable_shouldYield,
          Ke = a.unstable_requestPaint,
          Ge = a.unstable_now,
          Ze = a.unstable_getCurrentPriorityLevel,
          Je = a.unstable_ImmediatePriority,
          et = a.unstable_UserBlockingPriority,
          tt = a.unstable_NormalPriority,
          nt = a.unstable_LowPriority,
          rt = a.unstable_IdlePriority,
          at = null,
          ot = null;
        var lt = Math.clz32
            ? Math.clz32
            : function (e) {
                return (
                  (e >>>= 0),
                  0 === e ? 32 : (31 - ((it(e) / st) | 0)) | 0
                );
              },
          it = Math.log,
          st = Math.LN2;
        var ut = 64,
          ct = 4194304;
        function dt(e) {
          switch (e & -e) {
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
              return 4194240 & e;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
              return 130023424 & e;
            case 134217728:
              return 134217728;
            case 268435456:
              return 268435456;
            case 536870912:
              return 536870912;
            case 1073741824:
              return 1073741824;
            default:
              return e;
          }
        }
        function ft(e, t) {
          var n = e.pendingLanes;
          if (0 === n) return 0;
          var r = 0,
            a = e.suspendedLanes,
            o = e.pingedLanes,
            l = 268435455 & n;
          if (0 !== l) {
            var i = l & ~a;
            0 !== i ? (r = dt(i)) : 0 !== (o &= l) && (r = dt(o));
          } else 0 !== (l = n & ~a) ? (r = dt(l)) : 0 !== o && (r = dt(o));
          if (0 === r) return 0;
          if (
            0 !== t &&
            t !== r &&
            0 === (t & a) &&
            ((a = r & -r) >= (o = t & -t) || (16 === a && 0 !== (4194240 & o)))
          )
            return t;
          if ((0 !== (4 & r) && (r |= 16 & n), 0 !== (t = e.entangledLanes)))
            for (e = e.entanglements, t &= r; 0 < t; )
              ((a = 1 << (n = 31 - lt(t))), (r |= e[n]), (t &= ~a));
          return r;
        }
        function pt(e, t) {
          switch (e) {
            case 1:
            case 2:
            case 4:
              return t + 250;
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
              return t + 5e3;
            default:
              return -1;
          }
        }
        function mt(e) {
          return 0 !== (e = -1073741825 & e.pendingLanes)
            ? e
            : 1073741824 & e
              ? 1073741824
              : 0;
        }
        function ht() {
          var e = ut;
          return (0 === (4194240 & (ut <<= 1)) && (ut = 64), e);
        }
        function gt(e) {
          for (var t = [], n = 0; 31 > n; n++) t.push(e);
          return t;
        }
        function vt(e, t, n) {
          ((e.pendingLanes |= t),
            536870912 !== t && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
            ((e = e.eventTimes)[(t = 31 - lt(t))] = n));
        }
        function yt(e, t) {
          var n = (e.entangledLanes |= t);
          for (e = e.entanglements; n; ) {
            var r = 31 - lt(n),
              a = 1 << r;
            ((a & t) | (e[r] & t) && (e[r] |= t), (n &= ~a));
          }
        }
        var bt = 0;
        function wt(e) {
          return 1 < (e &= -e)
            ? 4 < e
              ? 0 !== (268435455 & e)
                ? 16
                : 536870912
              : 4
            : 1;
        }
        var kt,
          xt,
          St,
          _t,
          Et,
          Ct = !1,
          Nt = [],
          Tt = null,
          Pt = null,
          Mt = null,
          Ot = new Map(),
          Lt = new Map(),
          Ft = [],
          It =
            "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
              " ",
            );
        function Dt(e, t) {
          switch (e) {
            case "focusin":
            case "focusout":
              Tt = null;
              break;
            case "dragenter":
            case "dragleave":
              Pt = null;
              break;
            case "mouseover":
            case "mouseout":
              Mt = null;
              break;
            case "pointerover":
            case "pointerout":
              Ot.delete(t.pointerId);
              break;
            case "gotpointercapture":
            case "lostpointercapture":
              Lt.delete(t.pointerId);
          }
        }
        function At(e, t, n, r, a, o) {
          return null === e || e.nativeEvent !== o
            ? ((e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: r,
                nativeEvent: o,
                targetContainers: [a],
              }),
              null !== t && null !== (t = ba(t)) && xt(t),
              e)
            : ((e.eventSystemFlags |= r),
              (t = e.targetContainers),
              null !== a && -1 === t.indexOf(a) && t.push(a),
              e);
        }
        function zt(e) {
          var t = ya(e.target);
          if (null !== t) {
            var n = Ve(t);
            if (null !== n)
              if (13 === (t = n.tag)) {
                if (null !== (t = He(n)))
                  return (
                    (e.blockedOn = t),
                    void Et(e.priority, function () {
                      St(n);
                    })
                  );
              } else if (
                3 === t &&
                n.stateNode.current.memoizedState.isDehydrated
              )
                return void (e.blockedOn =
                  3 === n.tag ? n.stateNode.containerInfo : null);
          }
          e.blockedOn = null;
        }
        function Rt(e) {
          if (null !== e.blockedOn) return !1;
          for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Xt(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (null !== n)
              return (null !== (t = ba(n)) && xt(t), (e.blockedOn = n), !1);
            var r = new (n = e.nativeEvent).constructor(n.type, n);
            ((we = r), n.target.dispatchEvent(r), (we = null), t.shift());
          }
          return !0;
        }
        function jt(e, t, n) {
          Rt(e) && n.delete(t);
        }
        function Ut() {
          ((Ct = !1),
            null !== Tt && Rt(Tt) && (Tt = null),
            null !== Pt && Rt(Pt) && (Pt = null),
            null !== Mt && Rt(Mt) && (Mt = null),
            Ot.forEach(jt),
            Lt.forEach(jt));
        }
        function Bt(e, t) {
          e.blockedOn === t &&
            ((e.blockedOn = null),
            Ct ||
              ((Ct = !0),
              a.unstable_scheduleCallback(a.unstable_NormalPriority, Ut)));
        }
        function Vt(e) {
          function t(t) {
            return Bt(t, e);
          }
          if (0 < Nt.length) {
            Bt(Nt[0], e);
            for (var n = 1; n < Nt.length; n++) {
              var r = Nt[n];
              r.blockedOn === e && (r.blockedOn = null);
            }
          }
          for (
            null !== Tt && Bt(Tt, e),
              null !== Pt && Bt(Pt, e),
              null !== Mt && Bt(Mt, e),
              Ot.forEach(t),
              Lt.forEach(t),
              n = 0;
            n < Ft.length;
            n++
          )
            (r = Ft[n]).blockedOn === e && (r.blockedOn = null);
          for (; 0 < Ft.length && null === (n = Ft[0]).blockedOn; )
            (zt(n), null === n.blockedOn && Ft.shift());
        }
        var Ht = w.ReactCurrentBatchConfig,
          Wt = !0;
        function $t(e, t, n, r) {
          var a = bt,
            o = Ht.transition;
          Ht.transition = null;
          try {
            ((bt = 1), Qt(e, t, n, r));
          } finally {
            ((bt = a), (Ht.transition = o));
          }
        }
        function qt(e, t, n, r) {
          var a = bt,
            o = Ht.transition;
          Ht.transition = null;
          try {
            ((bt = 4), Qt(e, t, n, r));
          } finally {
            ((bt = a), (Ht.transition = o));
          }
        }
        function Qt(e, t, n, r) {
          if (Wt) {
            var a = Xt(e, t, n, r);
            if (null === a) (Wr(e, t, r, Yt, n), Dt(e, r));
            else if (
              (function (e, t, n, r, a) {
                switch (t) {
                  case "focusin":
                    return ((Tt = At(Tt, e, t, n, r, a)), !0);
                  case "dragenter":
                    return ((Pt = At(Pt, e, t, n, r, a)), !0);
                  case "mouseover":
                    return ((Mt = At(Mt, e, t, n, r, a)), !0);
                  case "pointerover":
                    var o = a.pointerId;
                    return (
                      Ot.set(o, At(Ot.get(o) || null, e, t, n, r, a)),
                      !0
                    );
                  case "gotpointercapture":
                    return (
                      (o = a.pointerId),
                      Lt.set(o, At(Lt.get(o) || null, e, t, n, r, a)),
                      !0
                    );
                }
                return !1;
              })(a, e, t, n, r)
            )
              r.stopPropagation();
            else if ((Dt(e, r), 4 & t && -1 < It.indexOf(e))) {
              for (; null !== a; ) {
                var o = ba(a);
                if (
                  (null !== o && kt(o),
                  null === (o = Xt(e, t, n, r)) && Wr(e, t, r, Yt, n),
                  o === a)
                )
                  break;
                a = o;
              }
              null !== a && r.stopPropagation();
            } else Wr(e, t, r, null, n);
          }
        }
        var Yt = null;
        function Xt(e, t, n, r) {
          if (((Yt = null), null !== (e = ya((e = ke(r))))))
            if (null === (t = Ve(e))) e = null;
            else if (13 === (n = t.tag)) {
              if (null !== (e = He(t))) return e;
              e = null;
            } else if (3 === n) {
              if (t.stateNode.current.memoizedState.isDehydrated)
                return 3 === t.tag ? t.stateNode.containerInfo : null;
              e = null;
            } else t !== e && (e = null);
          return ((Yt = e), null);
        }
        function Kt(e) {
          switch (e) {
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
              switch (Ze()) {
                case Je:
                  return 1;
                case et:
                  return 4;
                case tt:
                case nt:
                  return 16;
                case rt:
                  return 536870912;
                default:
                  return 16;
              }
            default:
              return 16;
          }
        }
        var Gt = null,
          Zt = null,
          Jt = null;
        function en() {
          if (Jt) return Jt;
          var e,
            t,
            n = Zt,
            r = n.length,
            a = "value" in Gt ? Gt.value : Gt.textContent,
            o = a.length;
          for (e = 0; e < r && n[e] === a[e]; e++);
          var l = r - e;
          for (t = 1; t <= l && n[r - t] === a[o - t]; t++);
          return (Jt = a.slice(e, 1 < t ? 1 - t : void 0));
        }
        function tn(e) {
          var t = e.keyCode;
          return (
            "charCode" in e
              ? 0 === (e = e.charCode) && 13 === t && (e = 13)
              : (e = t),
            10 === e && (e = 13),
            32 <= e || 13 === e ? e : 0
          );
        }
        function nn() {
          return !0;
        }
        function rn() {
          return !1;
        }
        function an(e) {
          function t(t, n, r, a, o) {
            for (var l in ((this._reactName = t),
            (this._targetInst = r),
            (this.type = n),
            (this.nativeEvent = a),
            (this.target = o),
            (this.currentTarget = null),
            e))
              e.hasOwnProperty(l) && ((t = e[l]), (this[l] = t ? t(a) : a[l]));
            return (
              (this.isDefaultPrevented = (
                null != a.defaultPrevented
                  ? a.defaultPrevented
                  : !1 === a.returnValue
              )
                ? nn
                : rn),
              (this.isPropagationStopped = rn),
              this
            );
          }
          return (
            z(t.prototype, {
              preventDefault: function () {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e &&
                  (e.preventDefault
                    ? e.preventDefault()
                    : "unknown" !== typeof e.returnValue &&
                      (e.returnValue = !1),
                  (this.isDefaultPrevented = nn));
              },
              stopPropagation: function () {
                var e = this.nativeEvent;
                e &&
                  (e.stopPropagation
                    ? e.stopPropagation()
                    : "unknown" !== typeof e.cancelBubble &&
                      (e.cancelBubble = !0),
                  (this.isPropagationStopped = nn));
              },
              persist: function () {},
              isPersistent: nn,
            }),
            t
          );
        }
        var on,
          ln,
          sn,
          un = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function (e) {
              return e.timeStamp || Date.now();
            },
            defaultPrevented: 0,
            isTrusted: 0,
          },
          cn = an(un),
          dn = z({}, un, { view: 0, detail: 0 }),
          fn = an(dn),
          pn = z({}, dn, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: En,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
              return void 0 === e.relatedTarget
                ? e.fromElement === e.srcElement
                  ? e.toElement
                  : e.fromElement
                : e.relatedTarget;
            },
            movementX: function (e) {
              return "movementX" in e
                ? e.movementX
                : (e !== sn &&
                    (sn && "mousemove" === e.type
                      ? ((on = e.screenX - sn.screenX),
                        (ln = e.screenY - sn.screenY))
                      : (ln = on = 0),
                    (sn = e)),
                  on);
            },
            movementY: function (e) {
              return "movementY" in e ? e.movementY : ln;
            },
          }),
          mn = an(pn),
          hn = an(z({}, pn, { dataTransfer: 0 })),
          gn = an(z({}, dn, { relatedTarget: 0 })),
          vn = an(
            z({}, un, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
          ),
          yn = z({}, un, {
            clipboardData: function (e) {
              return "clipboardData" in e
                ? e.clipboardData
                : window.clipboardData;
            },
          }),
          bn = an(yn),
          wn = an(z({}, un, { data: 0 })),
          kn = {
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
            MozPrintableKey: "Unidentified",
          },
          xn = {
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
            224: "Meta",
          },
          Sn = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey",
          };
        function _n(e) {
          var t = this.nativeEvent;
          return t.getModifierState
            ? t.getModifierState(e)
            : !!(e = Sn[e]) && !!t[e];
        }
        function En() {
          return _n;
        }
        var Cn = z({}, dn, {
            key: function (e) {
              if (e.key) {
                var t = kn[e.key] || e.key;
                if ("Unidentified" !== t) return t;
              }
              return "keypress" === e.type
                ? 13 === (e = tn(e))
                  ? "Enter"
                  : String.fromCharCode(e)
                : "keydown" === e.type || "keyup" === e.type
                  ? xn[e.keyCode] || "Unidentified"
                  : "";
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: En,
            charCode: function (e) {
              return "keypress" === e.type ? tn(e) : 0;
            },
            keyCode: function (e) {
              return "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0;
            },
            which: function (e) {
              return "keypress" === e.type
                ? tn(e)
                : "keydown" === e.type || "keyup" === e.type
                  ? e.keyCode
                  : 0;
            },
          }),
          Nn = an(Cn),
          Tn = an(
            z({}, pn, {
              pointerId: 0,
              width: 0,
              height: 0,
              pressure: 0,
              tangentialPressure: 0,
              tiltX: 0,
              tiltY: 0,
              twist: 0,
              pointerType: 0,
              isPrimary: 0,
            }),
          ),
          Pn = an(
            z({}, dn, {
              touches: 0,
              targetTouches: 0,
              changedTouches: 0,
              altKey: 0,
              metaKey: 0,
              ctrlKey: 0,
              shiftKey: 0,
              getModifierState: En,
            }),
          ),
          Mn = an(
            z({}, un, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
          ),
          On = z({}, pn, {
            deltaX: function (e) {
              return "deltaX" in e
                ? e.deltaX
                : "wheelDeltaX" in e
                  ? -e.wheelDeltaX
                  : 0;
            },
            deltaY: function (e) {
              return "deltaY" in e
                ? e.deltaY
                : "wheelDeltaY" in e
                  ? -e.wheelDeltaY
                  : "wheelDelta" in e
                    ? -e.wheelDelta
                    : 0;
            },
            deltaZ: 0,
            deltaMode: 0,
          }),
          Ln = an(On),
          Fn = [9, 13, 27, 32],
          In = c && "CompositionEvent" in window,
          Dn = null;
        c && "documentMode" in document && (Dn = document.documentMode);
        var An = c && "TextEvent" in window && !Dn,
          zn = c && (!In || (Dn && 8 < Dn && 11 >= Dn)),
          Rn = String.fromCharCode(32),
          jn = !1;
        function Un(e, t) {
          switch (e) {
            case "keyup":
              return -1 !== Fn.indexOf(t.keyCode);
            case "keydown":
              return 229 !== t.keyCode;
            case "keypress":
            case "mousedown":
            case "focusout":
              return !0;
            default:
              return !1;
          }
        }
        function Bn(e) {
          return "object" === typeof (e = e.detail) && "data" in e
            ? e.data
            : null;
        }
        var Vn = !1;
        var Hn = {
          color: !0,
          date: !0,
          datetime: !0,
          "datetime-local": !0,
          email: !0,
          month: !0,
          number: !0,
          password: !0,
          range: !0,
          search: !0,
          tel: !0,
          text: !0,
          time: !0,
          url: !0,
          week: !0,
        };
        function Wn(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return "input" === t ? !!Hn[e.type] : "textarea" === t;
        }
        function $n(e, t, n, r) {
          (Ce(r),
            0 < (t = qr(t, "onChange")).length &&
              ((n = new cn("onChange", "change", null, n, r)),
              e.push({ event: n, listeners: t })));
        }
        var qn = null,
          Qn = null;
        function Yn(e) {
          Rr(e, 0);
        }
        function Xn(e) {
          if (Q(wa(e))) return e;
        }
        function Kn(e, t) {
          if ("change" === e) return t;
        }
        var Gn = !1;
        if (c) {
          var Zn;
          if (c) {
            var Jn = "oninput" in document;
            if (!Jn) {
              var er = document.createElement("div");
              (er.setAttribute("oninput", "return;"),
                (Jn = "function" === typeof er.oninput));
            }
            Zn = Jn;
          } else Zn = !1;
          Gn = Zn && (!document.documentMode || 9 < document.documentMode);
        }
        function tr() {
          qn && (qn.detachEvent("onpropertychange", nr), (Qn = qn = null));
        }
        function nr(e) {
          if ("value" === e.propertyName && Xn(Qn)) {
            var t = [];
            ($n(t, Qn, e, ke(e)), Oe(Yn, t));
          }
        }
        function rr(e, t, n) {
          "focusin" === e
            ? (tr(), (Qn = n), (qn = t).attachEvent("onpropertychange", nr))
            : "focusout" === e && tr();
        }
        function ar(e) {
          if ("selectionchange" === e || "keyup" === e || "keydown" === e)
            return Xn(Qn);
        }
        function or(e, t) {
          if ("click" === e) return Xn(t);
        }
        function lr(e, t) {
          if ("input" === e || "change" === e) return Xn(t);
        }
        var ir =
          "function" === typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e === 1 / t)) ||
                  (e !== e && t !== t)
                );
              };
        function sr(e, t) {
          if (ir(e, t)) return !0;
          if (
            "object" !== typeof e ||
            null === e ||
            "object" !== typeof t ||
            null === t
          )
            return !1;
          var n = Object.keys(e),
            r = Object.keys(t);
          if (n.length !== r.length) return !1;
          for (r = 0; r < n.length; r++) {
            var a = n[r];
            if (!d.call(t, a) || !ir(e[a], t[a])) return !1;
          }
          return !0;
        }
        function ur(e) {
          for (; e && e.firstChild; ) e = e.firstChild;
          return e;
        }
        function cr(e, t) {
          var n,
            r = ur(e);
          for (e = 0; r; ) {
            if (3 === r.nodeType) {
              if (((n = e + r.textContent.length), e <= t && n >= t))
                return { node: r, offset: t - e };
              e = n;
            }
            e: {
              for (; r; ) {
                if (r.nextSibling) {
                  r = r.nextSibling;
                  break e;
                }
                r = r.parentNode;
              }
              r = void 0;
            }
            r = ur(r);
          }
        }
        function dr(e, t) {
          return (
            !(!e || !t) &&
            (e === t ||
              ((!e || 3 !== e.nodeType) &&
                (t && 3 === t.nodeType
                  ? dr(e, t.parentNode)
                  : "contains" in e
                    ? e.contains(t)
                    : !!e.compareDocumentPosition &&
                      !!(16 & e.compareDocumentPosition(t)))))
          );
        }
        function fr() {
          for (var e = window, t = Y(); t instanceof e.HTMLIFrameElement; ) {
            try {
              var n = "string" === typeof t.contentWindow.location.href;
            } catch (r) {
              n = !1;
            }
            if (!n) break;
            t = Y((e = t.contentWindow).document);
          }
          return t;
        }
        function pr(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return (
            t &&
            (("input" === t &&
              ("text" === e.type ||
                "search" === e.type ||
                "tel" === e.type ||
                "url" === e.type ||
                "password" === e.type)) ||
              "textarea" === t ||
              "true" === e.contentEditable)
          );
        }
        function mr(e) {
          var t = fr(),
            n = e.focusedElem,
            r = e.selectionRange;
          if (
            t !== n &&
            n &&
            n.ownerDocument &&
            dr(n.ownerDocument.documentElement, n)
          ) {
            if (null !== r && pr(n))
              if (
                ((t = r.start),
                void 0 === (e = r.end) && (e = t),
                "selectionStart" in n)
              )
                ((n.selectionStart = t),
                  (n.selectionEnd = Math.min(e, n.value.length)));
              else if (
                (e =
                  ((t = n.ownerDocument || document) && t.defaultView) ||
                  window).getSelection
              ) {
                e = e.getSelection();
                var a = n.textContent.length,
                  o = Math.min(r.start, a);
                ((r = void 0 === r.end ? o : Math.min(r.end, a)),
                  !e.extend && o > r && ((a = r), (r = o), (o = a)),
                  (a = cr(n, o)));
                var l = cr(n, r);
                a &&
                  l &&
                  (1 !== e.rangeCount ||
                    e.anchorNode !== a.node ||
                    e.anchorOffset !== a.offset ||
                    e.focusNode !== l.node ||
                    e.focusOffset !== l.offset) &&
                  ((t = t.createRange()).setStart(a.node, a.offset),
                  e.removeAllRanges(),
                  o > r
                    ? (e.addRange(t), e.extend(l.node, l.offset))
                    : (t.setEnd(l.node, l.offset), e.addRange(t)));
              }
            for (t = [], e = n; (e = e.parentNode); )
              1 === e.nodeType &&
                t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
            for (
              "function" === typeof n.focus && n.focus(), n = 0;
              n < t.length;
              n++
            )
              (((e = t[n]).element.scrollLeft = e.left),
                (e.element.scrollTop = e.top));
          }
        }
        var hr = c && "documentMode" in document && 11 >= document.documentMode,
          gr = null,
          vr = null,
          yr = null,
          br = !1;
        function wr(e, t, n) {
          var r =
            n.window === n
              ? n.document
              : 9 === n.nodeType
                ? n
                : n.ownerDocument;
          br ||
            null == gr ||
            gr !== Y(r) ||
            ("selectionStart" in (r = gr) && pr(r)
              ? (r = { start: r.selectionStart, end: r.selectionEnd })
              : (r = {
                  anchorNode: (r = (
                    (r.ownerDocument && r.ownerDocument.defaultView) ||
                    window
                  ).getSelection()).anchorNode,
                  anchorOffset: r.anchorOffset,
                  focusNode: r.focusNode,
                  focusOffset: r.focusOffset,
                }),
            (yr && sr(yr, r)) ||
              ((yr = r),
              0 < (r = qr(vr, "onSelect")).length &&
                ((t = new cn("onSelect", "select", null, t, n)),
                e.push({ event: t, listeners: r }),
                (t.target = gr))));
        }
        function kr(e, t) {
          var n = {};
          return (
            (n[e.toLowerCase()] = t.toLowerCase()),
            (n["Webkit" + e] = "webkit" + t),
            (n["Moz" + e] = "moz" + t),
            n
          );
        }
        var xr = {
            animationend: kr("Animation", "AnimationEnd"),
            animationiteration: kr("Animation", "AnimationIteration"),
            animationstart: kr("Animation", "AnimationStart"),
            transitionend: kr("Transition", "TransitionEnd"),
          },
          Sr = {},
          _r = {};
        function Er(e) {
          if (Sr[e]) return Sr[e];
          if (!xr[e]) return e;
          var t,
            n = xr[e];
          for (t in n)
            if (n.hasOwnProperty(t) && t in _r) return (Sr[e] = n[t]);
          return e;
        }
        c &&
          ((_r = document.createElement("div").style),
          "AnimationEvent" in window ||
            (delete xr.animationend.animation,
            delete xr.animationiteration.animation,
            delete xr.animationstart.animation),
          "TransitionEvent" in window || delete xr.transitionend.transition);
        var Cr = Er("animationend"),
          Nr = Er("animationiteration"),
          Tr = Er("animationstart"),
          Pr = Er("transitionend"),
          Mr = new Map(),
          Or =
            "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
              " ",
            );
        function Lr(e, t) {
          (Mr.set(e, t), s(t, [e]));
        }
        for (var Fr = 0; Fr < Or.length; Fr++) {
          var Ir = Or[Fr];
          Lr(Ir.toLowerCase(), "on" + (Ir[0].toUpperCase() + Ir.slice(1)));
        }
        (Lr(Cr, "onAnimationEnd"),
          Lr(Nr, "onAnimationIteration"),
          Lr(Tr, "onAnimationStart"),
          Lr("dblclick", "onDoubleClick"),
          Lr("focusin", "onFocus"),
          Lr("focusout", "onBlur"),
          Lr(Pr, "onTransitionEnd"),
          u("onMouseEnter", ["mouseout", "mouseover"]),
          u("onMouseLeave", ["mouseout", "mouseover"]),
          u("onPointerEnter", ["pointerout", "pointerover"]),
          u("onPointerLeave", ["pointerout", "pointerover"]),
          s(
            "onChange",
            "change click focusin focusout input keydown keyup selectionchange".split(
              " ",
            ),
          ),
          s(
            "onSelect",
            "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
              " ",
            ),
          ),
          s("onBeforeInput", [
            "compositionend",
            "keypress",
            "textInput",
            "paste",
          ]),
          s(
            "onCompositionEnd",
            "compositionend focusout keydown keypress keyup mousedown".split(
              " ",
            ),
          ),
          s(
            "onCompositionStart",
            "compositionstart focusout keydown keypress keyup mousedown".split(
              " ",
            ),
          ),
          s(
            "onCompositionUpdate",
            "compositionupdate focusout keydown keypress keyup mousedown".split(
              " ",
            ),
          ));
        var Dr =
            "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
              " ",
            ),
          Ar = new Set(
            "cancel close invalid load scroll toggle".split(" ").concat(Dr),
          );
        function zr(e, t, n) {
          var r = e.type || "unknown-event";
          ((e.currentTarget = n),
            (function (e, t, n, r, a, l, i, s, u) {
              if ((Be.apply(this, arguments), Ae)) {
                if (!Ae) throw Error(o(198));
                var c = ze;
                ((Ae = !1), (ze = null), Re || ((Re = !0), (je = c)));
              }
            })(r, t, void 0, e),
            (e.currentTarget = null));
        }
        function Rr(e, t) {
          t = 0 !== (4 & t);
          for (var n = 0; n < e.length; n++) {
            var r = e[n],
              a = r.event;
            r = r.listeners;
            e: {
              var o = void 0;
              if (t)
                for (var l = r.length - 1; 0 <= l; l--) {
                  var i = r[l],
                    s = i.instance,
                    u = i.currentTarget;
                  if (((i = i.listener), s !== o && a.isPropagationStopped()))
                    break e;
                  (zr(a, i, u), (o = s));
                }
              else
                for (l = 0; l < r.length; l++) {
                  if (
                    ((s = (i = r[l]).instance),
                    (u = i.currentTarget),
                    (i = i.listener),
                    s !== o && a.isPropagationStopped())
                  )
                    break e;
                  (zr(a, i, u), (o = s));
                }
            }
          }
          if (Re) throw ((e = je), (Re = !1), (je = null), e);
        }
        function jr(e, t) {
          var n = t[ha];
          void 0 === n && (n = t[ha] = new Set());
          var r = e + "__bubble";
          n.has(r) || (Hr(t, e, 2, !1), n.add(r));
        }
        function Ur(e, t, n) {
          var r = 0;
          (t && (r |= 4), Hr(n, e, r, t));
        }
        var Br = "_reactListening" + Math.random().toString(36).slice(2);
        function Vr(e) {
          if (!e[Br]) {
            ((e[Br] = !0),
              l.forEach(function (t) {
                "selectionchange" !== t &&
                  (Ar.has(t) || Ur(t, !1, e), Ur(t, !0, e));
              }));
            var t = 9 === e.nodeType ? e : e.ownerDocument;
            null === t || t[Br] || ((t[Br] = !0), Ur("selectionchange", !1, t));
          }
        }
        function Hr(e, t, n, r) {
          switch (Kt(t)) {
            case 1:
              var a = $t;
              break;
            case 4:
              a = qt;
              break;
            default:
              a = Qt;
          }
          ((n = a.bind(null, t, n, e)),
            (a = void 0),
            !Fe ||
              ("touchstart" !== t && "touchmove" !== t && "wheel" !== t) ||
              (a = !0),
            r
              ? void 0 !== a
                ? e.addEventListener(t, n, { capture: !0, passive: a })
                : e.addEventListener(t, n, !0)
              : void 0 !== a
                ? e.addEventListener(t, n, { passive: a })
                : e.addEventListener(t, n, !1));
        }
        function Wr(e, t, n, r, a) {
          var o = r;
          if (0 === (1 & t) && 0 === (2 & t) && null !== r)
            e: for (;;) {
              if (null === r) return;
              var l = r.tag;
              if (3 === l || 4 === l) {
                var i = r.stateNode.containerInfo;
                if (i === a || (8 === i.nodeType && i.parentNode === a)) break;
                if (4 === l)
                  for (l = r.return; null !== l; ) {
                    var s = l.tag;
                    if (
                      (3 === s || 4 === s) &&
                      ((s = l.stateNode.containerInfo) === a ||
                        (8 === s.nodeType && s.parentNode === a))
                    )
                      return;
                    l = l.return;
                  }
                for (; null !== i; ) {
                  if (null === (l = ya(i))) return;
                  if (5 === (s = l.tag) || 6 === s) {
                    r = o = l;
                    continue e;
                  }
                  i = i.parentNode;
                }
              }
              r = r.return;
            }
          Oe(function () {
            var r = o,
              a = ke(n),
              l = [];
            e: {
              var i = Mr.get(e);
              if (void 0 !== i) {
                var s = cn,
                  u = e;
                switch (e) {
                  case "keypress":
                    if (0 === tn(n)) break e;
                  case "keydown":
                  case "keyup":
                    s = Nn;
                    break;
                  case "focusin":
                    ((u = "focus"), (s = gn));
                    break;
                  case "focusout":
                    ((u = "blur"), (s = gn));
                    break;
                  case "beforeblur":
                  case "afterblur":
                    s = gn;
                    break;
                  case "click":
                    if (2 === n.button) break e;
                  case "auxclick":
                  case "dblclick":
                  case "mousedown":
                  case "mousemove":
                  case "mouseup":
                  case "mouseout":
                  case "mouseover":
                  case "contextmenu":
                    s = mn;
                    break;
                  case "drag":
                  case "dragend":
                  case "dragenter":
                  case "dragexit":
                  case "dragleave":
                  case "dragover":
                  case "dragstart":
                  case "drop":
                    s = hn;
                    break;
                  case "touchcancel":
                  case "touchend":
                  case "touchmove":
                  case "touchstart":
                    s = Pn;
                    break;
                  case Cr:
                  case Nr:
                  case Tr:
                    s = vn;
                    break;
                  case Pr:
                    s = Mn;
                    break;
                  case "scroll":
                    s = fn;
                    break;
                  case "wheel":
                    s = Ln;
                    break;
                  case "copy":
                  case "cut":
                  case "paste":
                    s = bn;
                    break;
                  case "gotpointercapture":
                  case "lostpointercapture":
                  case "pointercancel":
                  case "pointerdown":
                  case "pointermove":
                  case "pointerout":
                  case "pointerover":
                  case "pointerup":
                    s = Tn;
                }
                var c = 0 !== (4 & t),
                  d = !c && "scroll" === e,
                  f = c ? (null !== i ? i + "Capture" : null) : i;
                c = [];
                for (var p, m = r; null !== m; ) {
                  var h = (p = m).stateNode;
                  if (
                    (5 === p.tag &&
                      null !== h &&
                      ((p = h),
                      null !== f &&
                        null != (h = Le(m, f)) &&
                        c.push($r(m, h, p))),
                    d)
                  )
                    break;
                  m = m.return;
                }
                0 < c.length &&
                  ((i = new s(i, u, null, n, a)),
                  l.push({ event: i, listeners: c }));
              }
            }
            if (0 === (7 & t)) {
              if (
                ((s = "mouseout" === e || "pointerout" === e),
                (!(i = "mouseover" === e || "pointerover" === e) ||
                  n === we ||
                  !(u = n.relatedTarget || n.fromElement) ||
                  (!ya(u) && !u[ma])) &&
                  (s || i) &&
                  ((i =
                    a.window === a
                      ? a
                      : (i = a.ownerDocument)
                        ? i.defaultView || i.parentWindow
                        : window),
                  s
                    ? ((s = r),
                      null !==
                        (u = (u = n.relatedTarget || n.toElement)
                          ? ya(u)
                          : null) &&
                        (u !== (d = Ve(u)) || (5 !== u.tag && 6 !== u.tag)) &&
                        (u = null))
                    : ((s = null), (u = r)),
                  s !== u))
              ) {
                if (
                  ((c = mn),
                  (h = "onMouseLeave"),
                  (f = "onMouseEnter"),
                  (m = "mouse"),
                  ("pointerout" !== e && "pointerover" !== e) ||
                    ((c = Tn),
                    (h = "onPointerLeave"),
                    (f = "onPointerEnter"),
                    (m = "pointer")),
                  (d = null == s ? i : wa(s)),
                  (p = null == u ? i : wa(u)),
                  ((i = new c(h, m + "leave", s, n, a)).target = d),
                  (i.relatedTarget = p),
                  (h = null),
                  ya(a) === r &&
                    (((c = new c(f, m + "enter", u, n, a)).target = p),
                    (c.relatedTarget = d),
                    (h = c)),
                  (d = h),
                  s && u)
                )
                  e: {
                    for (f = u, m = 0, p = c = s; p; p = Qr(p)) m++;
                    for (p = 0, h = f; h; h = Qr(h)) p++;
                    for (; 0 < m - p; ) ((c = Qr(c)), m--);
                    for (; 0 < p - m; ) ((f = Qr(f)), p--);
                    for (; m--; ) {
                      if (c === f || (null !== f && c === f.alternate)) break e;
                      ((c = Qr(c)), (f = Qr(f)));
                    }
                    c = null;
                  }
                else c = null;
                (null !== s && Yr(l, i, s, c, !1),
                  null !== u && null !== d && Yr(l, d, u, c, !0));
              }
              if (
                "select" ===
                  (s =
                    (i = r ? wa(r) : window).nodeName &&
                    i.nodeName.toLowerCase()) ||
                ("input" === s && "file" === i.type)
              )
                var g = Kn;
              else if (Wn(i))
                if (Gn) g = lr;
                else {
                  g = ar;
                  var v = rr;
                }
              else
                (s = i.nodeName) &&
                  "input" === s.toLowerCase() &&
                  ("checkbox" === i.type || "radio" === i.type) &&
                  (g = or);
              switch (
                (g && (g = g(e, r))
                  ? $n(l, g, n, a)
                  : (v && v(e, i, r),
                    "focusout" === e &&
                      (v = i._wrapperState) &&
                      v.controlled &&
                      "number" === i.type &&
                      ee(i, "number", i.value)),
                (v = r ? wa(r) : window),
                e)
              ) {
                case "focusin":
                  (Wn(v) || "true" === v.contentEditable) &&
                    ((gr = v), (vr = r), (yr = null));
                  break;
                case "focusout":
                  yr = vr = gr = null;
                  break;
                case "mousedown":
                  br = !0;
                  break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                  ((br = !1), wr(l, n, a));
                  break;
                case "selectionchange":
                  if (hr) break;
                case "keydown":
                case "keyup":
                  wr(l, n, a);
              }
              var y;
              if (In)
                e: {
                  switch (e) {
                    case "compositionstart":
                      var b = "onCompositionStart";
                      break e;
                    case "compositionend":
                      b = "onCompositionEnd";
                      break e;
                    case "compositionupdate":
                      b = "onCompositionUpdate";
                      break e;
                  }
                  b = void 0;
                }
              else
                Vn
                  ? Un(e, n) && (b = "onCompositionEnd")
                  : "keydown" === e &&
                    229 === n.keyCode &&
                    (b = "onCompositionStart");
              (b &&
                (zn &&
                  "ko" !== n.locale &&
                  (Vn || "onCompositionStart" !== b
                    ? "onCompositionEnd" === b && Vn && (y = en())
                    : ((Zt = "value" in (Gt = a) ? Gt.value : Gt.textContent),
                      (Vn = !0))),
                0 < (v = qr(r, b)).length &&
                  ((b = new wn(b, e, null, n, a)),
                  l.push({ event: b, listeners: v }),
                  y ? (b.data = y) : null !== (y = Bn(n)) && (b.data = y))),
                (y = An
                  ? (function (e, t) {
                      switch (e) {
                        case "compositionend":
                          return Bn(t);
                        case "keypress":
                          return 32 !== t.which ? null : ((jn = !0), Rn);
                        case "textInput":
                          return (e = t.data) === Rn && jn ? null : e;
                        default:
                          return null;
                      }
                    })(e, n)
                  : (function (e, t) {
                      if (Vn)
                        return "compositionend" === e || (!In && Un(e, t))
                          ? ((e = en()), (Jt = Zt = Gt = null), (Vn = !1), e)
                          : null;
                      switch (e) {
                        case "paste":
                        default:
                          return null;
                        case "keypress":
                          if (
                            !(t.ctrlKey || t.altKey || t.metaKey) ||
                            (t.ctrlKey && t.altKey)
                          ) {
                            if (t.char && 1 < t.char.length) return t.char;
                            if (t.which) return String.fromCharCode(t.which);
                          }
                          return null;
                        case "compositionend":
                          return zn && "ko" !== t.locale ? null : t.data;
                      }
                    })(e, n)) &&
                  0 < (r = qr(r, "onBeforeInput")).length &&
                  ((a = new wn("onBeforeInput", "beforeinput", null, n, a)),
                  l.push({ event: a, listeners: r }),
                  (a.data = y)));
            }
            Rr(l, t);
          });
        }
        function $r(e, t, n) {
          return { instance: e, listener: t, currentTarget: n };
        }
        function qr(e, t) {
          for (var n = t + "Capture", r = []; null !== e; ) {
            var a = e,
              o = a.stateNode;
            (5 === a.tag &&
              null !== o &&
              ((a = o),
              null != (o = Le(e, n)) && r.unshift($r(e, o, a)),
              null != (o = Le(e, t)) && r.push($r(e, o, a))),
              (e = e.return));
          }
          return r;
        }
        function Qr(e) {
          if (null === e) return null;
          do {
            e = e.return;
          } while (e && 5 !== e.tag);
          return e || null;
        }
        function Yr(e, t, n, r, a) {
          for (var o = t._reactName, l = []; null !== n && n !== r; ) {
            var i = n,
              s = i.alternate,
              u = i.stateNode;
            if (null !== s && s === r) break;
            (5 === i.tag &&
              null !== u &&
              ((i = u),
              a
                ? null != (s = Le(n, o)) && l.unshift($r(n, s, i))
                : a || (null != (s = Le(n, o)) && l.push($r(n, s, i)))),
              (n = n.return));
          }
          0 !== l.length && e.push({ event: t, listeners: l });
        }
        var Xr = /\r\n?/g,
          Kr = /\u0000|\uFFFD/g;
        function Gr(e) {
          return ("string" === typeof e ? e : "" + e)
            .replace(Xr, "\n")
            .replace(Kr, "");
        }
        function Zr(e, t, n) {
          if (((t = Gr(t)), Gr(e) !== t && n)) throw Error(o(425));
        }
        function Jr() {}
        var ea = null,
          ta = null;
        function na(e, t) {
          return (
            "textarea" === e ||
            "noscript" === e ||
            "string" === typeof t.children ||
            "number" === typeof t.children ||
            ("object" === typeof t.dangerouslySetInnerHTML &&
              null !== t.dangerouslySetInnerHTML &&
              null != t.dangerouslySetInnerHTML.__html)
          );
        }
        var ra = "function" === typeof setTimeout ? setTimeout : void 0,
          aa = "function" === typeof clearTimeout ? clearTimeout : void 0,
          oa = "function" === typeof Promise ? Promise : void 0,
          la =
            "function" === typeof queueMicrotask
              ? queueMicrotask
              : "undefined" !== typeof oa
                ? function (e) {
                    return oa.resolve(null).then(e).catch(ia);
                  }
                : ra;
        function ia(e) {
          setTimeout(function () {
            throw e;
          });
        }
        function sa(e, t) {
          var n = t,
            r = 0;
          do {
            var a = n.nextSibling;
            if ((e.removeChild(n), a && 8 === a.nodeType))
              if ("/$" === (n = a.data)) {
                if (0 === r) return (e.removeChild(a), void Vt(t));
                r--;
              } else ("$" !== n && "$?" !== n && "$!" !== n) || r++;
            n = a;
          } while (n);
          Vt(t);
        }
        function ua(e) {
          for (; null != e; e = e.nextSibling) {
            var t = e.nodeType;
            if (1 === t || 3 === t) break;
            if (8 === t) {
              if ("$" === (t = e.data) || "$!" === t || "$?" === t) break;
              if ("/$" === t) return null;
            }
          }
          return e;
        }
        function ca(e) {
          e = e.previousSibling;
          for (var t = 0; e; ) {
            if (8 === e.nodeType) {
              var n = e.data;
              if ("$" === n || "$!" === n || "$?" === n) {
                if (0 === t) return e;
                t--;
              } else "/$" === n && t++;
            }
            e = e.previousSibling;
          }
          return null;
        }
        var da = Math.random().toString(36).slice(2),
          fa = "__reactFiber$" + da,
          pa = "__reactProps$" + da,
          ma = "__reactContainer$" + da,
          ha = "__reactEvents$" + da,
          ga = "__reactListeners$" + da,
          va = "__reactHandles$" + da;
        function ya(e) {
          var t = e[fa];
          if (t) return t;
          for (var n = e.parentNode; n; ) {
            if ((t = n[ma] || n[fa])) {
              if (
                ((n = t.alternate),
                null !== t.child || (null !== n && null !== n.child))
              )
                for (e = ca(e); null !== e; ) {
                  if ((n = e[fa])) return n;
                  e = ca(e);
                }
              return t;
            }
            n = (e = n).parentNode;
          }
          return null;
        }
        function ba(e) {
          return !(e = e[fa] || e[ma]) ||
            (5 !== e.tag && 6 !== e.tag && 13 !== e.tag && 3 !== e.tag)
            ? null
            : e;
        }
        function wa(e) {
          if (5 === e.tag || 6 === e.tag) return e.stateNode;
          throw Error(o(33));
        }
        function ka(e) {
          return e[pa] || null;
        }
        var xa = [],
          Sa = -1;
        function _a(e) {
          return { current: e };
        }
        function Ea(e) {
          0 > Sa || ((e.current = xa[Sa]), (xa[Sa] = null), Sa--);
        }
        function Ca(e, t) {
          (Sa++, (xa[Sa] = e.current), (e.current = t));
        }
        var Na = {},
          Ta = _a(Na),
          Pa = _a(!1),
          Ma = Na;
        function Oa(e, t) {
          var n = e.type.contextTypes;
          if (!n) return Na;
          var r = e.stateNode;
          if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
            return r.__reactInternalMemoizedMaskedChildContext;
          var a,
            o = {};
          for (a in n) o[a] = t[a];
          return (
            r &&
              (((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext =
                t),
              (e.__reactInternalMemoizedMaskedChildContext = o)),
            o
          );
        }
        function La(e) {
          return null !== (e = e.childContextTypes) && void 0 !== e;
        }
        function Fa() {
          (Ea(Pa), Ea(Ta));
        }
        function Ia(e, t, n) {
          if (Ta.current !== Na) throw Error(o(168));
          (Ca(Ta, t), Ca(Pa, n));
        }
        function Da(e, t, n) {
          var r = e.stateNode;
          if (
            ((t = t.childContextTypes), "function" !== typeof r.getChildContext)
          )
            return n;
          for (var a in (r = r.getChildContext()))
            if (!(a in t)) throw Error(o(108, H(e) || "Unknown", a));
          return z({}, n, r);
        }
        function Aa(e) {
          return (
            (e =
              ((e = e.stateNode) &&
                e.__reactInternalMemoizedMergedChildContext) ||
              Na),
            (Ma = Ta.current),
            Ca(Ta, e),
            Ca(Pa, Pa.current),
            !0
          );
        }
        function za(e, t, n) {
          var r = e.stateNode;
          if (!r) throw Error(o(169));
          (n
            ? ((e = Da(e, t, Ma)),
              (r.__reactInternalMemoizedMergedChildContext = e),
              Ea(Pa),
              Ea(Ta),
              Ca(Ta, e))
            : Ea(Pa),
            Ca(Pa, n));
        }
        var Ra = null,
          ja = !1,
          Ua = !1;
        function Ba(e) {
          null === Ra ? (Ra = [e]) : Ra.push(e);
        }
        function Va() {
          if (!Ua && null !== Ra) {
            Ua = !0;
            var e = 0,
              t = bt;
            try {
              var n = Ra;
              for (bt = 1; e < n.length; e++) {
                var r = n[e];
                do {
                  r = r(!0);
                } while (null !== r);
              }
              ((Ra = null), (ja = !1));
            } catch (a) {
              throw (null !== Ra && (Ra = Ra.slice(e + 1)), Qe(Je, Va), a);
            } finally {
              ((bt = t), (Ua = !1));
            }
          }
          return null;
        }
        var Ha = [],
          Wa = 0,
          $a = null,
          qa = 0,
          Qa = [],
          Ya = 0,
          Xa = null,
          Ka = 1,
          Ga = "";
        function Za(e, t) {
          ((Ha[Wa++] = qa), (Ha[Wa++] = $a), ($a = e), (qa = t));
        }
        function Ja(e, t, n) {
          ((Qa[Ya++] = Ka), (Qa[Ya++] = Ga), (Qa[Ya++] = Xa), (Xa = e));
          var r = Ka;
          e = Ga;
          var a = 32 - lt(r) - 1;
          ((r &= ~(1 << a)), (n += 1));
          var o = 32 - lt(t) + a;
          if (30 < o) {
            var l = a - (a % 5);
            ((o = (r & ((1 << l) - 1)).toString(32)),
              (r >>= l),
              (a -= l),
              (Ka = (1 << (32 - lt(t) + a)) | (n << a) | r),
              (Ga = o + e));
          } else ((Ka = (1 << o) | (n << a) | r), (Ga = e));
        }
        function eo(e) {
          null !== e.return && (Za(e, 1), Ja(e, 1, 0));
        }
        function to(e) {
          for (; e === $a; )
            (($a = Ha[--Wa]),
              (Ha[Wa] = null),
              (qa = Ha[--Wa]),
              (Ha[Wa] = null));
          for (; e === Xa; )
            ((Xa = Qa[--Ya]),
              (Qa[Ya] = null),
              (Ga = Qa[--Ya]),
              (Qa[Ya] = null),
              (Ka = Qa[--Ya]),
              (Qa[Ya] = null));
        }
        var no = null,
          ro = null,
          ao = !1,
          oo = null;
        function lo(e, t) {
          var n = Lu(5, null, null, 0);
          ((n.elementType = "DELETED"),
            (n.stateNode = t),
            (n.return = e),
            null === (t = e.deletions)
              ? ((e.deletions = [n]), (e.flags |= 16))
              : t.push(n));
        }
        function io(e, t) {
          switch (e.tag) {
            case 5:
              var n = e.type;
              return (
                null !==
                  (t =
                    1 !== t.nodeType ||
                    n.toLowerCase() !== t.nodeName.toLowerCase()
                      ? null
                      : t) &&
                ((e.stateNode = t), (no = e), (ro = ua(t.firstChild)), !0)
              );
            case 6:
              return (
                null !==
                  (t = "" === e.pendingProps || 3 !== t.nodeType ? null : t) &&
                ((e.stateNode = t), (no = e), (ro = null), !0)
              );
            case 13:
              return (
                null !== (t = 8 !== t.nodeType ? null : t) &&
                ((n = null !== Xa ? { id: Ka, overflow: Ga } : null),
                (e.memoizedState = {
                  dehydrated: t,
                  treeContext: n,
                  retryLane: 1073741824,
                }),
                ((n = Lu(18, null, null, 0)).stateNode = t),
                (n.return = e),
                (e.child = n),
                (no = e),
                (ro = null),
                !0)
              );
            default:
              return !1;
          }
        }
        function so(e) {
          return 0 !== (1 & e.mode) && 0 === (128 & e.flags);
        }
        function uo(e) {
          if (ao) {
            var t = ro;
            if (t) {
              var n = t;
              if (!io(e, t)) {
                if (so(e)) throw Error(o(418));
                t = ua(n.nextSibling);
                var r = no;
                t && io(e, t)
                  ? lo(r, n)
                  : ((e.flags = (-4097 & e.flags) | 2), (ao = !1), (no = e));
              }
            } else {
              if (so(e)) throw Error(o(418));
              ((e.flags = (-4097 & e.flags) | 2), (ao = !1), (no = e));
            }
          }
        }
        function co(e) {
          for (
            e = e.return;
            null !== e && 5 !== e.tag && 3 !== e.tag && 13 !== e.tag;
          )
            e = e.return;
          no = e;
        }
        function fo(e) {
          if (e !== no) return !1;
          if (!ao) return (co(e), (ao = !0), !1);
          var t;
          if (
            ((t = 3 !== e.tag) &&
              !(t = 5 !== e.tag) &&
              (t =
                "head" !== (t = e.type) &&
                "body" !== t &&
                !na(e.type, e.memoizedProps)),
            t && (t = ro))
          ) {
            if (so(e)) throw (po(), Error(o(418)));
            for (; t; ) (lo(e, t), (t = ua(t.nextSibling)));
          }
          if ((co(e), 13 === e.tag)) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
              throw Error(o(317));
            e: {
              for (e = e.nextSibling, t = 0; e; ) {
                if (8 === e.nodeType) {
                  var n = e.data;
                  if ("/$" === n) {
                    if (0 === t) {
                      ro = ua(e.nextSibling);
                      break e;
                    }
                    t--;
                  } else ("$" !== n && "$!" !== n && "$?" !== n) || t++;
                }
                e = e.nextSibling;
              }
              ro = null;
            }
          } else ro = no ? ua(e.stateNode.nextSibling) : null;
          return !0;
        }
        function po() {
          for (var e = ro; e; ) e = ua(e.nextSibling);
        }
        function mo() {
          ((ro = no = null), (ao = !1));
        }
        function ho(e) {
          null === oo ? (oo = [e]) : oo.push(e);
        }
        var go = w.ReactCurrentBatchConfig;
        function vo(e, t) {
          if (e && e.defaultProps) {
            for (var n in ((t = z({}, t)), (e = e.defaultProps)))
              void 0 === t[n] && (t[n] = e[n]);
            return t;
          }
          return t;
        }
        var yo = _a(null),
          bo = null,
          wo = null,
          ko = null;
        function xo() {
          ko = wo = bo = null;
        }
        function So(e) {
          var t = yo.current;
          (Ea(yo), (e._currentValue = t));
        }
        function _o(e, t, n) {
          for (; null !== e; ) {
            var r = e.alternate;
            if (
              ((e.childLanes & t) !== t
                ? ((e.childLanes |= t), null !== r && (r.childLanes |= t))
                : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t),
              e === n)
            )
              break;
            e = e.return;
          }
        }
        function Eo(e, t) {
          ((bo = e),
            (ko = wo = null),
            null !== (e = e.dependencies) &&
              null !== e.firstContext &&
              (0 !== (e.lanes & t) && (wi = !0), (e.firstContext = null)));
        }
        function Co(e) {
          var t = e._currentValue;
          if (ko !== e)
            if (
              ((e = { context: e, memoizedValue: t, next: null }), null === wo)
            ) {
              if (null === bo) throw Error(o(308));
              ((wo = e), (bo.dependencies = { lanes: 0, firstContext: e }));
            } else wo = wo.next = e;
          return t;
        }
        var No = null;
        function To(e) {
          null === No ? (No = [e]) : No.push(e);
        }
        function Po(e, t, n, r) {
          var a = t.interleaved;
          return (
            null === a
              ? ((n.next = n), To(t))
              : ((n.next = a.next), (a.next = n)),
            (t.interleaved = n),
            Mo(e, r)
          );
        }
        function Mo(e, t) {
          e.lanes |= t;
          var n = e.alternate;
          for (null !== n && (n.lanes |= t), n = e, e = e.return; null !== e; )
            ((e.childLanes |= t),
              null !== (n = e.alternate) && (n.childLanes |= t),
              (n = e),
              (e = e.return));
          return 3 === n.tag ? n.stateNode : null;
        }
        var Oo = !1;
        function Lo(e) {
          e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: { pending: null, interleaved: null, lanes: 0 },
            effects: null,
          };
        }
        function Fo(e, t) {
          ((e = e.updateQueue),
            t.updateQueue === e &&
              (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                effects: e.effects,
              }));
        }
        function Io(e, t) {
          return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null,
          };
        }
        function Do(e, t, n) {
          var r = e.updateQueue;
          if (null === r) return null;
          if (((r = r.shared), 0 !== (2 & Ps))) {
            var a = r.pending;
            return (
              null === a ? (t.next = t) : ((t.next = a.next), (a.next = t)),
              (r.pending = t),
              Mo(e, n)
            );
          }
          return (
            null === (a = r.interleaved)
              ? ((t.next = t), To(r))
              : ((t.next = a.next), (a.next = t)),
            (r.interleaved = t),
            Mo(e, n)
          );
        }
        function Ao(e, t, n) {
          if (
            null !== (t = t.updateQueue) &&
            ((t = t.shared), 0 !== (4194240 & n))
          ) {
            var r = t.lanes;
            ((n |= r &= e.pendingLanes), (t.lanes = n), yt(e, n));
          }
        }
        function zo(e, t) {
          var n = e.updateQueue,
            r = e.alternate;
          if (null !== r && n === (r = r.updateQueue)) {
            var a = null,
              o = null;
            if (null !== (n = n.firstBaseUpdate)) {
              do {
                var l = {
                  eventTime: n.eventTime,
                  lane: n.lane,
                  tag: n.tag,
                  payload: n.payload,
                  callback: n.callback,
                  next: null,
                };
                (null === o ? (a = o = l) : (o = o.next = l), (n = n.next));
              } while (null !== n);
              null === o ? (a = o = t) : (o = o.next = t);
            } else a = o = t;
            return (
              (n = {
                baseState: r.baseState,
                firstBaseUpdate: a,
                lastBaseUpdate: o,
                shared: r.shared,
                effects: r.effects,
              }),
              void (e.updateQueue = n)
            );
          }
          (null === (e = n.lastBaseUpdate)
            ? (n.firstBaseUpdate = t)
            : (e.next = t),
            (n.lastBaseUpdate = t));
        }
        function Ro(e, t, n, r) {
          var a = e.updateQueue;
          Oo = !1;
          var o = a.firstBaseUpdate,
            l = a.lastBaseUpdate,
            i = a.shared.pending;
          if (null !== i) {
            a.shared.pending = null;
            var s = i,
              u = s.next;
            ((s.next = null), null === l ? (o = u) : (l.next = u), (l = s));
            var c = e.alternate;
            null !== c &&
              (i = (c = c.updateQueue).lastBaseUpdate) !== l &&
              (null === i ? (c.firstBaseUpdate = u) : (i.next = u),
              (c.lastBaseUpdate = s));
          }
          if (null !== o) {
            var d = a.baseState;
            for (l = 0, c = u = s = null, i = o; ; ) {
              var f = i.lane,
                p = i.eventTime;
              if ((r & f) === f) {
                null !== c &&
                  (c = c.next =
                    {
                      eventTime: p,
                      lane: 0,
                      tag: i.tag,
                      payload: i.payload,
                      callback: i.callback,
                      next: null,
                    });
                e: {
                  var m = e,
                    h = i;
                  switch (((f = t), (p = n), h.tag)) {
                    case 1:
                      if ("function" === typeof (m = h.payload)) {
                        d = m.call(p, d, f);
                        break e;
                      }
                      d = m;
                      break e;
                    case 3:
                      m.flags = (-65537 & m.flags) | 128;
                    case 0:
                      if (
                        null ===
                          (f =
                            "function" === typeof (m = h.payload)
                              ? m.call(p, d, f)
                              : m) ||
                        void 0 === f
                      )
                        break e;
                      d = z({}, d, f);
                      break e;
                    case 2:
                      Oo = !0;
                  }
                }
                null !== i.callback &&
                  0 !== i.lane &&
                  ((e.flags |= 64),
                  null === (f = a.effects) ? (a.effects = [i]) : f.push(i));
              } else
                ((p = {
                  eventTime: p,
                  lane: f,
                  tag: i.tag,
                  payload: i.payload,
                  callback: i.callback,
                  next: null,
                }),
                  null === c ? ((u = c = p), (s = d)) : (c = c.next = p),
                  (l |= f));
              if (null === (i = i.next)) {
                if (null === (i = a.shared.pending)) break;
                ((i = (f = i).next),
                  (f.next = null),
                  (a.lastBaseUpdate = f),
                  (a.shared.pending = null));
              }
            }
            if (
              (null === c && (s = d),
              (a.baseState = s),
              (a.firstBaseUpdate = u),
              (a.lastBaseUpdate = c),
              null !== (t = a.shared.interleaved))
            ) {
              a = t;
              do {
                ((l |= a.lane), (a = a.next));
              } while (a !== t);
            } else null === o && (a.shared.lanes = 0);
            ((zs |= l), (e.lanes = l), (e.memoizedState = d));
          }
        }
        function jo(e, t, n) {
          if (((e = t.effects), (t.effects = null), null !== e))
            for (t = 0; t < e.length; t++) {
              var r = e[t],
                a = r.callback;
              if (null !== a) {
                if (((r.callback = null), (r = n), "function" !== typeof a))
                  throw Error(o(191, a));
                a.call(r);
              }
            }
        }
        var Uo = new r.Component().refs;
        function Bo(e, t, n, r) {
          ((n =
            null === (n = n(r, (t = e.memoizedState))) || void 0 === n
              ? t
              : z({}, t, n)),
            (e.memoizedState = n),
            0 === e.lanes && (e.updateQueue.baseState = n));
        }
        var Vo = {
          isMounted: function (e) {
            return !!(e = e._reactInternals) && Ve(e) === e;
          },
          enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = tu(),
              a = nu(e),
              o = Io(r, a);
            ((o.payload = t),
              void 0 !== n && null !== n && (o.callback = n),
              null !== (t = Do(e, o, a)) && (ru(t, e, a, r), Ao(t, e, a)));
          },
          enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = tu(),
              a = nu(e),
              o = Io(r, a);
            ((o.tag = 1),
              (o.payload = t),
              void 0 !== n && null !== n && (o.callback = n),
              null !== (t = Do(e, o, a)) && (ru(t, e, a, r), Ao(t, e, a)));
          },
          enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = tu(),
              r = nu(e),
              a = Io(n, r);
            ((a.tag = 2),
              void 0 !== t && null !== t && (a.callback = t),
              null !== (t = Do(e, a, r)) && (ru(t, e, r, n), Ao(t, e, r)));
          },
        };
        function Ho(e, t, n, r, a, o, l) {
          return "function" === typeof (e = e.stateNode).shouldComponentUpdate
            ? e.shouldComponentUpdate(r, o, l)
            : !t.prototype ||
                !t.prototype.isPureReactComponent ||
                !sr(n, r) ||
                !sr(a, o);
        }
        function Wo(e, t, n) {
          var r = !1,
            a = Na,
            o = t.contextType;
          return (
            "object" === typeof o && null !== o
              ? (o = Co(o))
              : ((a = La(t) ? Ma : Ta.current),
                (o = (r = null !== (r = t.contextTypes) && void 0 !== r)
                  ? Oa(e, a)
                  : Na)),
            (t = new t(n, o)),
            (e.memoizedState =
              null !== t.state && void 0 !== t.state ? t.state : null),
            (t.updater = Vo),
            (e.stateNode = t),
            (t._reactInternals = e),
            r &&
              (((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext =
                a),
              (e.__reactInternalMemoizedMaskedChildContext = o)),
            t
          );
        }
        function $o(e, t, n, r) {
          ((e = t.state),
            "function" === typeof t.componentWillReceiveProps &&
              t.componentWillReceiveProps(n, r),
            "function" === typeof t.UNSAFE_componentWillReceiveProps &&
              t.UNSAFE_componentWillReceiveProps(n, r),
            t.state !== e && Vo.enqueueReplaceState(t, t.state, null));
        }
        function qo(e, t, n, r) {
          var a = e.stateNode;
          ((a.props = n), (a.state = e.memoizedState), (a.refs = Uo), Lo(e));
          var o = t.contextType;
          ("object" === typeof o && null !== o
            ? (a.context = Co(o))
            : ((o = La(t) ? Ma : Ta.current), (a.context = Oa(e, o))),
            (a.state = e.memoizedState),
            "function" === typeof (o = t.getDerivedStateFromProps) &&
              (Bo(e, t, o, n), (a.state = e.memoizedState)),
            "function" === typeof t.getDerivedStateFromProps ||
              "function" === typeof a.getSnapshotBeforeUpdate ||
              ("function" !== typeof a.UNSAFE_componentWillMount &&
                "function" !== typeof a.componentWillMount) ||
              ((t = a.state),
              "function" === typeof a.componentWillMount &&
                a.componentWillMount(),
              "function" === typeof a.UNSAFE_componentWillMount &&
                a.UNSAFE_componentWillMount(),
              t !== a.state && Vo.enqueueReplaceState(a, a.state, null),
              Ro(e, n, a, r),
              (a.state = e.memoizedState)),
            "function" === typeof a.componentDidMount && (e.flags |= 4194308));
        }
        function Qo(e, t, n) {
          if (
            null !== (e = n.ref) &&
            "function" !== typeof e &&
            "object" !== typeof e
          ) {
            if (n._owner) {
              if ((n = n._owner)) {
                if (1 !== n.tag) throw Error(o(309));
                var r = n.stateNode;
              }
              if (!r) throw Error(o(147, e));
              var a = r,
                l = "" + e;
              return null !== t &&
                null !== t.ref &&
                "function" === typeof t.ref &&
                t.ref._stringRef === l
                ? t.ref
                : ((t = function (e) {
                    var t = a.refs;
                    (t === Uo && (t = a.refs = {}),
                      null === e ? delete t[l] : (t[l] = e));
                  }),
                  (t._stringRef = l),
                  t);
            }
            if ("string" !== typeof e) throw Error(o(284));
            if (!n._owner) throw Error(o(290, e));
          }
          return e;
        }
        function Yo(e, t) {
          throw (
            (e = Object.prototype.toString.call(t)),
            Error(
              o(
                31,
                "[object Object]" === e
                  ? "object with keys {" + Object.keys(t).join(", ") + "}"
                  : e,
              ),
            )
          );
        }
        function Xo(e) {
          return (0, e._init)(e._payload);
        }
        function Ko(e) {
          function t(t, n) {
            if (e) {
              var r = t.deletions;
              null === r ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
            }
          }
          function n(n, r) {
            if (!e) return null;
            for (; null !== r; ) (t(n, r), (r = r.sibling));
            return null;
          }
          function r(e, t) {
            for (e = new Map(); null !== t; )
              (null !== t.key ? e.set(t.key, t) : e.set(t.index, t),
                (t = t.sibling));
            return e;
          }
          function a(e, t) {
            return (((e = Iu(e, t)).index = 0), (e.sibling = null), e);
          }
          function l(t, n, r) {
            return (
              (t.index = r),
              e
                ? null !== (r = t.alternate)
                  ? (r = r.index) < n
                    ? ((t.flags |= 2), n)
                    : r
                  : ((t.flags |= 2), n)
                : ((t.flags |= 1048576), n)
            );
          }
          function i(t) {
            return (e && null === t.alternate && (t.flags |= 2), t);
          }
          function s(e, t, n, r) {
            return null === t || 6 !== t.tag
              ? (((t = Ru(n, e.mode, r)).return = e), t)
              : (((t = a(t, n)).return = e), t);
          }
          function u(e, t, n, r) {
            var o = n.type;
            return o === S
              ? d(e, t, n.props.children, r, n.key)
              : null !== t &&
                  (t.elementType === o ||
                    ("object" === typeof o &&
                      null !== o &&
                      o.$$typeof === L &&
                      Xo(o) === t.type))
                ? (((r = a(t, n.props)).ref = Qo(e, t, n)), (r.return = e), r)
                : (((r = Du(n.type, n.key, n.props, null, e.mode, r)).ref = Qo(
                    e,
                    t,
                    n,
                  )),
                  (r.return = e),
                  r);
          }
          function c(e, t, n, r) {
            return null === t ||
              4 !== t.tag ||
              t.stateNode.containerInfo !== n.containerInfo ||
              t.stateNode.implementation !== n.implementation
              ? (((t = ju(n, e.mode, r)).return = e), t)
              : (((t = a(t, n.children || [])).return = e), t);
          }
          function d(e, t, n, r, o) {
            return null === t || 7 !== t.tag
              ? (((t = Au(n, e.mode, r, o)).return = e), t)
              : (((t = a(t, n)).return = e), t);
          }
          function f(e, t, n) {
            if (("string" === typeof t && "" !== t) || "number" === typeof t)
              return (((t = Ru("" + t, e.mode, n)).return = e), t);
            if ("object" === typeof t && null !== t) {
              switch (t.$$typeof) {
                case k:
                  return (
                    ((n = Du(t.type, t.key, t.props, null, e.mode, n)).ref = Qo(
                      e,
                      null,
                      t,
                    )),
                    (n.return = e),
                    n
                  );
                case x:
                  return (((t = ju(t, e.mode, n)).return = e), t);
                case L:
                  return f(e, (0, t._init)(t._payload), n);
              }
              if (te(t) || D(t))
                return (((t = Au(t, e.mode, n, null)).return = e), t);
              Yo(e, t);
            }
            return null;
          }
          function p(e, t, n, r) {
            var a = null !== t ? t.key : null;
            if (("string" === typeof n && "" !== n) || "number" === typeof n)
              return null !== a ? null : s(e, t, "" + n, r);
            if ("object" === typeof n && null !== n) {
              switch (n.$$typeof) {
                case k:
                  return n.key === a ? u(e, t, n, r) : null;
                case x:
                  return n.key === a ? c(e, t, n, r) : null;
                case L:
                  return p(e, t, (a = n._init)(n._payload), r);
              }
              if (te(n) || D(n)) return null !== a ? null : d(e, t, n, r, null);
              Yo(e, n);
            }
            return null;
          }
          function m(e, t, n, r, a) {
            if (("string" === typeof r && "" !== r) || "number" === typeof r)
              return s(t, (e = e.get(n) || null), "" + r, a);
            if ("object" === typeof r && null !== r) {
              switch (r.$$typeof) {
                case k:
                  return u(
                    t,
                    (e = e.get(null === r.key ? n : r.key) || null),
                    r,
                    a,
                  );
                case x:
                  return c(
                    t,
                    (e = e.get(null === r.key ? n : r.key) || null),
                    r,
                    a,
                  );
                case L:
                  return m(e, t, n, (0, r._init)(r._payload), a);
              }
              if (te(r) || D(r))
                return d(t, (e = e.get(n) || null), r, a, null);
              Yo(t, r);
            }
            return null;
          }
          function h(a, o, i, s) {
            for (
              var u = null, c = null, d = o, h = (o = 0), g = null;
              null !== d && h < i.length;
              h++
            ) {
              d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
              var v = p(a, d, i[h], s);
              if (null === v) {
                null === d && (d = g);
                break;
              }
              (e && d && null === v.alternate && t(a, d),
                (o = l(v, o, h)),
                null === c ? (u = v) : (c.sibling = v),
                (c = v),
                (d = g));
            }
            if (h === i.length) return (n(a, d), ao && Za(a, h), u);
            if (null === d) {
              for (; h < i.length; h++)
                null !== (d = f(a, i[h], s)) &&
                  ((o = l(d, o, h)),
                  null === c ? (u = d) : (c.sibling = d),
                  (c = d));
              return (ao && Za(a, h), u);
            }
            for (d = r(a, d); h < i.length; h++)
              null !== (g = m(d, a, h, i[h], s)) &&
                (e &&
                  null !== g.alternate &&
                  d.delete(null === g.key ? h : g.key),
                (o = l(g, o, h)),
                null === c ? (u = g) : (c.sibling = g),
                (c = g));
            return (
              e &&
                d.forEach(function (e) {
                  return t(a, e);
                }),
              ao && Za(a, h),
              u
            );
          }
          function g(a, i, s, u) {
            var c = D(s);
            if ("function" !== typeof c) throw Error(o(150));
            if (null == (s = c.call(s))) throw Error(o(151));
            for (
              var d = (c = null), h = i, g = (i = 0), v = null, y = s.next();
              null !== h && !y.done;
              g++, y = s.next()
            ) {
              h.index > g ? ((v = h), (h = null)) : (v = h.sibling);
              var b = p(a, h, y.value, u);
              if (null === b) {
                null === h && (h = v);
                break;
              }
              (e && h && null === b.alternate && t(a, h),
                (i = l(b, i, g)),
                null === d ? (c = b) : (d.sibling = b),
                (d = b),
                (h = v));
            }
            if (y.done) return (n(a, h), ao && Za(a, g), c);
            if (null === h) {
              for (; !y.done; g++, y = s.next())
                null !== (y = f(a, y.value, u)) &&
                  ((i = l(y, i, g)),
                  null === d ? (c = y) : (d.sibling = y),
                  (d = y));
              return (ao && Za(a, g), c);
            }
            for (h = r(a, h); !y.done; g++, y = s.next())
              null !== (y = m(h, a, g, y.value, u)) &&
                (e &&
                  null !== y.alternate &&
                  h.delete(null === y.key ? g : y.key),
                (i = l(y, i, g)),
                null === d ? (c = y) : (d.sibling = y),
                (d = y));
            return (
              e &&
                h.forEach(function (e) {
                  return t(a, e);
                }),
              ao && Za(a, g),
              c
            );
          }
          return function e(r, o, l, s) {
            if (
              ("object" === typeof l &&
                null !== l &&
                l.type === S &&
                null === l.key &&
                (l = l.props.children),
              "object" === typeof l && null !== l)
            ) {
              switch (l.$$typeof) {
                case k:
                  e: {
                    for (var u = l.key, c = o; null !== c; ) {
                      if (c.key === u) {
                        if ((u = l.type) === S) {
                          if (7 === c.tag) {
                            (n(r, c.sibling),
                              ((o = a(c, l.props.children)).return = r),
                              (r = o));
                            break e;
                          }
                        } else if (
                          c.elementType === u ||
                          ("object" === typeof u &&
                            null !== u &&
                            u.$$typeof === L &&
                            Xo(u) === c.type)
                        ) {
                          (n(r, c.sibling),
                            ((o = a(c, l.props)).ref = Qo(r, c, l)),
                            (o.return = r),
                            (r = o));
                          break e;
                        }
                        n(r, c);
                        break;
                      }
                      (t(r, c), (c = c.sibling));
                    }
                    l.type === S
                      ? (((o = Au(l.props.children, r.mode, s, l.key)).return =
                          r),
                        (r = o))
                      : (((s = Du(
                          l.type,
                          l.key,
                          l.props,
                          null,
                          r.mode,
                          s,
                        )).ref = Qo(r, o, l)),
                        (s.return = r),
                        (r = s));
                  }
                  return i(r);
                case x:
                  e: {
                    for (c = l.key; null !== o; ) {
                      if (o.key === c) {
                        if (
                          4 === o.tag &&
                          o.stateNode.containerInfo === l.containerInfo &&
                          o.stateNode.implementation === l.implementation
                        ) {
                          (n(r, o.sibling),
                            ((o = a(o, l.children || [])).return = r),
                            (r = o));
                          break e;
                        }
                        n(r, o);
                        break;
                      }
                      (t(r, o), (o = o.sibling));
                    }
                    (((o = ju(l, r.mode, s)).return = r), (r = o));
                  }
                  return i(r);
                case L:
                  return e(r, o, (c = l._init)(l._payload), s);
              }
              if (te(l)) return h(r, o, l, s);
              if (D(l)) return g(r, o, l, s);
              Yo(r, l);
            }
            return ("string" === typeof l && "" !== l) || "number" === typeof l
              ? ((l = "" + l),
                null !== o && 6 === o.tag
                  ? (n(r, o.sibling), ((o = a(o, l)).return = r), (r = o))
                  : (n(r, o), ((o = Ru(l, r.mode, s)).return = r), (r = o)),
                i(r))
              : n(r, o);
          };
        }
        var Go = Ko(!0),
          Zo = Ko(!1),
          Jo = {},
          el = _a(Jo),
          tl = _a(Jo),
          nl = _a(Jo);
        function rl(e) {
          if (e === Jo) throw Error(o(174));
          return e;
        }
        function al(e, t) {
          switch ((Ca(nl, t), Ca(tl, e), Ca(el, Jo), (e = t.nodeType))) {
            case 9:
            case 11:
              t = (t = t.documentElement) ? t.namespaceURI : se(null, "");
              break;
            default:
              t = se(
                (t = (e = 8 === e ? t.parentNode : t).namespaceURI || null),
                (e = e.tagName),
              );
          }
          (Ea(el), Ca(el, t));
        }
        function ol() {
          (Ea(el), Ea(tl), Ea(nl));
        }
        function ll(e) {
          rl(nl.current);
          var t = rl(el.current),
            n = se(t, e.type);
          t !== n && (Ca(tl, e), Ca(el, n));
        }
        function il(e) {
          tl.current === e && (Ea(el), Ea(tl));
        }
        var sl = _a(0);
        function ul(e) {
          for (var t = e; null !== t; ) {
            if (13 === t.tag) {
              var n = t.memoizedState;
              if (
                null !== n &&
                (null === (n = n.dehydrated) ||
                  "$?" === n.data ||
                  "$!" === n.data)
              )
                return t;
            } else if (19 === t.tag && void 0 !== t.memoizedProps.revealOrder) {
              if (0 !== (128 & t.flags)) return t;
            } else if (null !== t.child) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break;
            for (; null === t.sibling; ) {
              if (null === t.return || t.return === e) return null;
              t = t.return;
            }
            ((t.sibling.return = t.return), (t = t.sibling));
          }
          return null;
        }
        var cl = [];
        function dl() {
          for (var e = 0; e < cl.length; e++)
            cl[e]._workInProgressVersionPrimary = null;
          cl.length = 0;
        }
        var fl = w.ReactCurrentDispatcher,
          pl = w.ReactCurrentBatchConfig,
          ml = 0,
          hl = null,
          gl = null,
          vl = null,
          yl = !1,
          bl = !1,
          wl = 0,
          kl = 0;
        function xl() {
          throw Error(o(321));
        }
        function Sl(e, t) {
          if (null === t) return !1;
          for (var n = 0; n < t.length && n < e.length; n++)
            if (!ir(e[n], t[n])) return !1;
          return !0;
        }
        function _l(e, t, n, r, a, l) {
          if (
            ((ml = l),
            (hl = t),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.lanes = 0),
            (fl.current = null === e || null === e.memoizedState ? ii : si),
            (e = n(r, a)),
            bl)
          ) {
            l = 0;
            do {
              if (((bl = !1), (wl = 0), 25 <= l)) throw Error(o(301));
              ((l += 1),
                (vl = gl = null),
                (t.updateQueue = null),
                (fl.current = ui),
                (e = n(r, a)));
            } while (bl);
          }
          if (
            ((fl.current = li),
            (t = null !== gl && null !== gl.next),
            (ml = 0),
            (vl = gl = hl = null),
            (yl = !1),
            t)
          )
            throw Error(o(300));
          return e;
        }
        function El() {
          var e = 0 !== wl;
          return ((wl = 0), e);
        }
        function Cl() {
          var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null,
          };
          return (
            null === vl ? (hl.memoizedState = vl = e) : (vl = vl.next = e),
            vl
          );
        }
        function Nl() {
          if (null === gl) {
            var e = hl.alternate;
            e = null !== e ? e.memoizedState : null;
          } else e = gl.next;
          var t = null === vl ? hl.memoizedState : vl.next;
          if (null !== t) ((vl = t), (gl = e));
          else {
            if (null === e) throw Error(o(310));
            ((e = {
              memoizedState: (gl = e).memoizedState,
              baseState: gl.baseState,
              baseQueue: gl.baseQueue,
              queue: gl.queue,
              next: null,
            }),
              null === vl ? (hl.memoizedState = vl = e) : (vl = vl.next = e));
          }
          return vl;
        }
        function Tl(e, t) {
          return "function" === typeof t ? t(e) : t;
        }
        function Pl(e) {
          var t = Nl(),
            n = t.queue;
          if (null === n) throw Error(o(311));
          n.lastRenderedReducer = e;
          var r = gl,
            a = r.baseQueue,
            l = n.pending;
          if (null !== l) {
            if (null !== a) {
              var i = a.next;
              ((a.next = l.next), (l.next = i));
            }
            ((r.baseQueue = a = l), (n.pending = null));
          }
          if (null !== a) {
            ((l = a.next), (r = r.baseState));
            var s = (i = null),
              u = null,
              c = l;
            do {
              var d = c.lane;
              if ((ml & d) === d)
                (null !== u &&
                  (u = u.next =
                    {
                      lane: 0,
                      action: c.action,
                      hasEagerState: c.hasEagerState,
                      eagerState: c.eagerState,
                      next: null,
                    }),
                  (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
              else {
                var f = {
                  lane: d,
                  action: c.action,
                  hasEagerState: c.hasEagerState,
                  eagerState: c.eagerState,
                  next: null,
                };
                (null === u ? ((s = u = f), (i = r)) : (u = u.next = f),
                  (hl.lanes |= d),
                  (zs |= d));
              }
              c = c.next;
            } while (null !== c && c !== l);
            (null === u ? (i = r) : (u.next = s),
              ir(r, t.memoizedState) || (wi = !0),
              (t.memoizedState = r),
              (t.baseState = i),
              (t.baseQueue = u),
              (n.lastRenderedState = r));
          }
          if (null !== (e = n.interleaved)) {
            a = e;
            do {
              ((l = a.lane), (hl.lanes |= l), (zs |= l), (a = a.next));
            } while (a !== e);
          } else null === a && (n.lanes = 0);
          return [t.memoizedState, n.dispatch];
        }
        function Ml(e) {
          var t = Nl(),
            n = t.queue;
          if (null === n) throw Error(o(311));
          n.lastRenderedReducer = e;
          var r = n.dispatch,
            a = n.pending,
            l = t.memoizedState;
          if (null !== a) {
            n.pending = null;
            var i = (a = a.next);
            do {
              ((l = e(l, i.action)), (i = i.next));
            } while (i !== a);
            (ir(l, t.memoizedState) || (wi = !0),
              (t.memoizedState = l),
              null === t.baseQueue && (t.baseState = l),
              (n.lastRenderedState = l));
          }
          return [l, r];
        }
        function Ol() {}
        function Ll(e, t) {
          var n = hl,
            r = Nl(),
            a = t(),
            l = !ir(r.memoizedState, a);
          if (
            (l && ((r.memoizedState = a), (wi = !0)),
            (r = r.queue),
            Wl(Dl.bind(null, n, r, e), [e]),
            r.getSnapshot !== t ||
              l ||
              (null !== vl && 1 & vl.memoizedState.tag))
          ) {
            if (
              ((n.flags |= 2048),
              jl(9, Il.bind(null, n, r, a, t), void 0, null),
              null === Ms)
            )
              throw Error(o(349));
            0 !== (30 & ml) || Fl(n, t, a);
          }
          return a;
        }
        function Fl(e, t, n) {
          ((e.flags |= 16384),
            (e = { getSnapshot: t, value: n }),
            null === (t = hl.updateQueue)
              ? ((t = { lastEffect: null, stores: null }),
                (hl.updateQueue = t),
                (t.stores = [e]))
              : null === (n = t.stores)
                ? (t.stores = [e])
                : n.push(e));
        }
        function Il(e, t, n, r) {
          ((t.value = n), (t.getSnapshot = r), Al(t) && zl(e));
        }
        function Dl(e, t, n) {
          return n(function () {
            Al(t) && zl(e);
          });
        }
        function Al(e) {
          var t = e.getSnapshot;
          e = e.value;
          try {
            var n = t();
            return !ir(e, n);
          } catch (r) {
            return !0;
          }
        }
        function zl(e) {
          var t = Mo(e, 1);
          null !== t && ru(t, e, 1, -1);
        }
        function Rl(e) {
          var t = Cl();
          return (
            "function" === typeof e && (e = e()),
            (t.memoizedState = t.baseState = e),
            (e = {
              pending: null,
              interleaved: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: Tl,
              lastRenderedState: e,
            }),
            (t.queue = e),
            (e = e.dispatch = ni.bind(null, hl, e)),
            [t.memoizedState, e]
          );
        }
        function jl(e, t, n, r) {
          return (
            (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
            null === (t = hl.updateQueue)
              ? ((t = { lastEffect: null, stores: null }),
                (hl.updateQueue = t),
                (t.lastEffect = e.next = e))
              : null === (n = t.lastEffect)
                ? (t.lastEffect = e.next = e)
                : ((r = n.next),
                  (n.next = e),
                  (e.next = r),
                  (t.lastEffect = e)),
            e
          );
        }
        function Ul() {
          return Nl().memoizedState;
        }
        function Bl(e, t, n, r) {
          var a = Cl();
          ((hl.flags |= e),
            (a.memoizedState = jl(1 | t, n, void 0, void 0 === r ? null : r)));
        }
        function Vl(e, t, n, r) {
          var a = Nl();
          r = void 0 === r ? null : r;
          var o = void 0;
          if (null !== gl) {
            var l = gl.memoizedState;
            if (((o = l.destroy), null !== r && Sl(r, l.deps)))
              return void (a.memoizedState = jl(t, n, o, r));
          }
          ((hl.flags |= e), (a.memoizedState = jl(1 | t, n, o, r)));
        }
        function Hl(e, t) {
          return Bl(8390656, 8, e, t);
        }
        function Wl(e, t) {
          return Vl(2048, 8, e, t);
        }
        function $l(e, t) {
          return Vl(4, 2, e, t);
        }
        function ql(e, t) {
          return Vl(4, 4, e, t);
        }
        function Ql(e, t) {
          return "function" === typeof t
            ? ((e = e()),
              t(e),
              function () {
                t(null);
              })
            : null !== t && void 0 !== t
              ? ((e = e()),
                (t.current = e),
                function () {
                  t.current = null;
                })
              : void 0;
        }
        function Yl(e, t, n) {
          return (
            (n = null !== n && void 0 !== n ? n.concat([e]) : null),
            Vl(4, 4, Ql.bind(null, t, e), n)
          );
        }
        function Xl() {}
        function Kl(e, t) {
          var n = Nl();
          t = void 0 === t ? null : t;
          var r = n.memoizedState;
          return null !== r && null !== t && Sl(t, r[1])
            ? r[0]
            : ((n.memoizedState = [e, t]), e);
        }
        function Gl(e, t) {
          var n = Nl();
          t = void 0 === t ? null : t;
          var r = n.memoizedState;
          return null !== r && null !== t && Sl(t, r[1])
            ? r[0]
            : ((e = e()), (n.memoizedState = [e, t]), e);
        }
        function Zl(e, t, n) {
          return 0 === (21 & ml)
            ? (e.baseState && ((e.baseState = !1), (wi = !0)),
              (e.memoizedState = n))
            : (ir(n, t) ||
                ((n = ht()), (hl.lanes |= n), (zs |= n), (e.baseState = !0)),
              t);
        }
        function Jl(e, t) {
          var n = bt;
          ((bt = 0 !== n && 4 > n ? n : 4), e(!0));
          var r = pl.transition;
          pl.transition = {};
          try {
            (e(!1), t());
          } finally {
            ((bt = n), (pl.transition = r));
          }
        }
        function ei() {
          return Nl().memoizedState;
        }
        function ti(e, t, n) {
          var r = nu(e);
          if (
            ((n = {
              lane: r,
              action: n,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            }),
            ri(e))
          )
            ai(t, n);
          else if (null !== (n = Po(e, t, n, r))) {
            (ru(n, e, r, tu()), oi(n, t, r));
          }
        }
        function ni(e, t, n) {
          var r = nu(e),
            a = {
              lane: r,
              action: n,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            };
          if (ri(e)) ai(t, a);
          else {
            var o = e.alternate;
            if (
              0 === e.lanes &&
              (null === o || 0 === o.lanes) &&
              null !== (o = t.lastRenderedReducer)
            )
              try {
                var l = t.lastRenderedState,
                  i = o(l, n);
                if (((a.hasEagerState = !0), (a.eagerState = i), ir(i, l))) {
                  var s = t.interleaved;
                  return (
                    null === s
                      ? ((a.next = a), To(t))
                      : ((a.next = s.next), (s.next = a)),
                    void (t.interleaved = a)
                  );
                }
              } catch (u) {}
            null !== (n = Po(e, t, a, r)) &&
              (ru(n, e, r, (a = tu())), oi(n, t, r));
          }
        }
        function ri(e) {
          var t = e.alternate;
          return e === hl || (null !== t && t === hl);
        }
        function ai(e, t) {
          bl = yl = !0;
          var n = e.pending;
          (null === n ? (t.next = t) : ((t.next = n.next), (n.next = t)),
            (e.pending = t));
        }
        function oi(e, t, n) {
          if (0 !== (4194240 & n)) {
            var r = t.lanes;
            ((n |= r &= e.pendingLanes), (t.lanes = n), yt(e, n));
          }
        }
        var li = {
            readContext: Co,
            useCallback: xl,
            useContext: xl,
            useEffect: xl,
            useImperativeHandle: xl,
            useInsertionEffect: xl,
            useLayoutEffect: xl,
            useMemo: xl,
            useReducer: xl,
            useRef: xl,
            useState: xl,
            useDebugValue: xl,
            useDeferredValue: xl,
            useTransition: xl,
            useMutableSource: xl,
            useSyncExternalStore: xl,
            useId: xl,
            unstable_isNewReconciler: !1,
          },
          ii = {
            readContext: Co,
            useCallback: function (e, t) {
              return ((Cl().memoizedState = [e, void 0 === t ? null : t]), e);
            },
            useContext: Co,
            useEffect: Hl,
            useImperativeHandle: function (e, t, n) {
              return (
                (n = null !== n && void 0 !== n ? n.concat([e]) : null),
                Bl(4194308, 4, Ql.bind(null, t, e), n)
              );
            },
            useLayoutEffect: function (e, t) {
              return Bl(4194308, 4, e, t);
            },
            useInsertionEffect: function (e, t) {
              return Bl(4, 2, e, t);
            },
            useMemo: function (e, t) {
              var n = Cl();
              return (
                (t = void 0 === t ? null : t),
                (e = e()),
                (n.memoizedState = [e, t]),
                e
              );
            },
            useReducer: function (e, t, n) {
              var r = Cl();
              return (
                (t = void 0 !== n ? n(t) : t),
                (r.memoizedState = r.baseState = t),
                (e = {
                  pending: null,
                  interleaved: null,
                  lanes: 0,
                  dispatch: null,
                  lastRenderedReducer: e,
                  lastRenderedState: t,
                }),
                (r.queue = e),
                (e = e.dispatch = ti.bind(null, hl, e)),
                [r.memoizedState, e]
              );
            },
            useRef: function (e) {
              return ((e = { current: e }), (Cl().memoizedState = e));
            },
            useState: Rl,
            useDebugValue: Xl,
            useDeferredValue: function (e) {
              return (Cl().memoizedState = e);
            },
            useTransition: function () {
              var e = Rl(!1),
                t = e[0];
              return (
                (e = Jl.bind(null, e[1])),
                (Cl().memoizedState = e),
                [t, e]
              );
            },
            useMutableSource: function () {},
            useSyncExternalStore: function (e, t, n) {
              var r = hl,
                a = Cl();
              if (ao) {
                if (void 0 === n) throw Error(o(407));
                n = n();
              } else {
                if (((n = t()), null === Ms)) throw Error(o(349));
                0 !== (30 & ml) || Fl(r, t, n);
              }
              a.memoizedState = n;
              var l = { value: n, getSnapshot: t };
              return (
                (a.queue = l),
                Hl(Dl.bind(null, r, l, e), [e]),
                (r.flags |= 2048),
                jl(9, Il.bind(null, r, l, n, t), void 0, null),
                n
              );
            },
            useId: function () {
              var e = Cl(),
                t = Ms.identifierPrefix;
              if (ao) {
                var n = Ga;
                ((t =
                  ":" +
                  t +
                  "R" +
                  (n = (Ka & ~(1 << (32 - lt(Ka) - 1))).toString(32) + n)),
                  0 < (n = wl++) && (t += "H" + n.toString(32)),
                  (t += ":"));
              } else t = ":" + t + "r" + (n = kl++).toString(32) + ":";
              return (e.memoizedState = t);
            },
            unstable_isNewReconciler: !1,
          },
          si = {
            readContext: Co,
            useCallback: Kl,
            useContext: Co,
            useEffect: Wl,
            useImperativeHandle: Yl,
            useInsertionEffect: $l,
            useLayoutEffect: ql,
            useMemo: Gl,
            useReducer: Pl,
            useRef: Ul,
            useState: function () {
              return Pl(Tl);
            },
            useDebugValue: Xl,
            useDeferredValue: function (e) {
              return Zl(Nl(), gl.memoizedState, e);
            },
            useTransition: function () {
              return [Pl(Tl)[0], Nl().memoizedState];
            },
            useMutableSource: Ol,
            useSyncExternalStore: Ll,
            useId: ei,
            unstable_isNewReconciler: !1,
          },
          ui = {
            readContext: Co,
            useCallback: Kl,
            useContext: Co,
            useEffect: Wl,
            useImperativeHandle: Yl,
            useInsertionEffect: $l,
            useLayoutEffect: ql,
            useMemo: Gl,
            useReducer: Ml,
            useRef: Ul,
            useState: function () {
              return Ml(Tl);
            },
            useDebugValue: Xl,
            useDeferredValue: function (e) {
              var t = Nl();
              return null === gl
                ? (t.memoizedState = e)
                : Zl(t, gl.memoizedState, e);
            },
            useTransition: function () {
              return [Ml(Tl)[0], Nl().memoizedState];
            },
            useMutableSource: Ol,
            useSyncExternalStore: Ll,
            useId: ei,
            unstable_isNewReconciler: !1,
          };
        function ci(e, t) {
          try {
            var n = "",
              r = t;
            do {
              ((n += B(r)), (r = r.return));
            } while (r);
            var a = n;
          } catch (o) {
            a = "\nError generating stack: " + o.message + "\n" + o.stack;
          }
          return { value: e, source: t, stack: a, digest: null };
        }
        function di(e, t, n) {
          return {
            value: e,
            source: null,
            stack: null != n ? n : null,
            digest: null != t ? t : null,
          };
        }
        function fi(e, t) {
          try {
            console.error(t.value);
          } catch (n) {
            setTimeout(function () {
              throw n;
            });
          }
        }
        var pi = "function" === typeof WeakMap ? WeakMap : Map;
        function mi(e, t, n) {
          (((n = Io(-1, n)).tag = 3), (n.payload = { element: null }));
          var r = t.value;
          return (
            (n.callback = function () {
              ($s || (($s = !0), (qs = r)), fi(0, t));
            }),
            n
          );
        }
        function hi(e, t, n) {
          (n = Io(-1, n)).tag = 3;
          var r = e.type.getDerivedStateFromError;
          if ("function" === typeof r) {
            var a = t.value;
            ((n.payload = function () {
              return r(a);
            }),
              (n.callback = function () {
                fi(0, t);
              }));
          }
          var o = e.stateNode;
          return (
            null !== o &&
              "function" === typeof o.componentDidCatch &&
              (n.callback = function () {
                (fi(0, t),
                  "function" !== typeof r &&
                    (null === Qs ? (Qs = new Set([this])) : Qs.add(this)));
                var e = t.stack;
                this.componentDidCatch(t.value, {
                  componentStack: null !== e ? e : "",
                });
              }),
            n
          );
        }
        function gi(e, t, n) {
          var r = e.pingCache;
          if (null === r) {
            r = e.pingCache = new pi();
            var a = new Set();
            r.set(t, a);
          } else void 0 === (a = r.get(t)) && ((a = new Set()), r.set(t, a));
          a.has(n) || (a.add(n), (e = Cu.bind(null, e, t, n)), t.then(e, e));
        }
        function vi(e) {
          do {
            var t;
            if (
              ((t = 13 === e.tag) &&
                (t = null === (t = e.memoizedState) || null !== t.dehydrated),
              t)
            )
              return e;
            e = e.return;
          } while (null !== e);
          return null;
        }
        function yi(e, t, n, r, a) {
          return 0 === (1 & e.mode)
            ? (e === t
                ? (e.flags |= 65536)
                : ((e.flags |= 128),
                  (n.flags |= 131072),
                  (n.flags &= -52805),
                  1 === n.tag &&
                    (null === n.alternate
                      ? (n.tag = 17)
                      : (((t = Io(-1, 1)).tag = 2), Do(n, t, 1))),
                  (n.lanes |= 1)),
              e)
            : ((e.flags |= 65536), (e.lanes = a), e);
        }
        var bi = w.ReactCurrentOwner,
          wi = !1;
        function ki(e, t, n, r) {
          t.child = null === e ? Zo(t, null, n, r) : Go(t, e.child, n, r);
        }
        function xi(e, t, n, r, a) {
          n = n.render;
          var o = t.ref;
          return (
            Eo(t, a),
            (r = _l(e, t, n, r, o, a)),
            (n = El()),
            null === e || wi
              ? (ao && n && eo(t), (t.flags |= 1), ki(e, t, r, a), t.child)
              : ((t.updateQueue = e.updateQueue),
                (t.flags &= -2053),
                (e.lanes &= ~a),
                $i(e, t, a))
          );
        }
        function Si(e, t, n, r, a) {
          if (null === e) {
            var o = n.type;
            return "function" !== typeof o ||
              Fu(o) ||
              void 0 !== o.defaultProps ||
              null !== n.compare ||
              void 0 !== n.defaultProps
              ? (((e = Du(n.type, null, r, t, t.mode, a)).ref = t.ref),
                (e.return = t),
                (t.child = e))
              : ((t.tag = 15), (t.type = o), _i(e, t, o, r, a));
          }
          if (((o = e.child), 0 === (e.lanes & a))) {
            var l = o.memoizedProps;
            if (
              (n = null !== (n = n.compare) ? n : sr)(l, r) &&
              e.ref === t.ref
            )
              return $i(e, t, a);
          }
          return (
            (t.flags |= 1),
            ((e = Iu(o, r)).ref = t.ref),
            (e.return = t),
            (t.child = e)
          );
        }
        function _i(e, t, n, r, a) {
          if (null !== e) {
            var o = e.memoizedProps;
            if (sr(o, r) && e.ref === t.ref) {
              if (((wi = !1), (t.pendingProps = r = o), 0 === (e.lanes & a)))
                return ((t.lanes = e.lanes), $i(e, t, a));
              0 !== (131072 & e.flags) && (wi = !0);
            }
          }
          return Ni(e, t, n, r, a);
        }
        function Ei(e, t, n) {
          var r = t.pendingProps,
            a = r.children,
            o = null !== e ? e.memoizedState : null;
          if ("hidden" === r.mode)
            if (0 === (1 & t.mode))
              ((t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null,
              }),
                Ca(Is, Fs),
                (Fs |= n));
            else {
              if (0 === (1073741824 & n))
                return (
                  (e = null !== o ? o.baseLanes | n : n),
                  (t.lanes = t.childLanes = 1073741824),
                  (t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null,
                  }),
                  (t.updateQueue = null),
                  Ca(Is, Fs),
                  (Fs |= e),
                  null
                );
              ((t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null,
              }),
                (r = null !== o ? o.baseLanes : n),
                Ca(Is, Fs),
                (Fs |= r));
            }
          else
            (null !== o
              ? ((r = o.baseLanes | n), (t.memoizedState = null))
              : (r = n),
              Ca(Is, Fs),
              (Fs |= r));
          return (ki(e, t, a, n), t.child);
        }
        function Ci(e, t) {
          var n = t.ref;
          ((null === e && null !== n) || (null !== e && e.ref !== n)) &&
            ((t.flags |= 512), (t.flags |= 2097152));
        }
        function Ni(e, t, n, r, a) {
          var o = La(n) ? Ma : Ta.current;
          return (
            (o = Oa(t, o)),
            Eo(t, a),
            (n = _l(e, t, n, r, o, a)),
            (r = El()),
            null === e || wi
              ? (ao && r && eo(t), (t.flags |= 1), ki(e, t, n, a), t.child)
              : ((t.updateQueue = e.updateQueue),
                (t.flags &= -2053),
                (e.lanes &= ~a),
                $i(e, t, a))
          );
        }
        function Ti(e, t, n, r, a) {
          if (La(n)) {
            var o = !0;
            Aa(t);
          } else o = !1;
          if ((Eo(t, a), null === t.stateNode))
            (Wi(e, t), Wo(t, n, r), qo(t, n, r, a), (r = !0));
          else if (null === e) {
            var l = t.stateNode,
              i = t.memoizedProps;
            l.props = i;
            var s = l.context,
              u = n.contextType;
            "object" === typeof u && null !== u
              ? (u = Co(u))
              : (u = Oa(t, (u = La(n) ? Ma : Ta.current)));
            var c = n.getDerivedStateFromProps,
              d =
                "function" === typeof c ||
                "function" === typeof l.getSnapshotBeforeUpdate;
            (d ||
              ("function" !== typeof l.UNSAFE_componentWillReceiveProps &&
                "function" !== typeof l.componentWillReceiveProps) ||
              ((i !== r || s !== u) && $o(t, l, r, u)),
              (Oo = !1));
            var f = t.memoizedState;
            ((l.state = f),
              Ro(t, r, l, a),
              (s = t.memoizedState),
              i !== r || f !== s || Pa.current || Oo
                ? ("function" === typeof c &&
                    (Bo(t, n, c, r), (s = t.memoizedState)),
                  (i = Oo || Ho(t, n, i, r, f, s, u))
                    ? (d ||
                        ("function" !== typeof l.UNSAFE_componentWillMount &&
                          "function" !== typeof l.componentWillMount) ||
                        ("function" === typeof l.componentWillMount &&
                          l.componentWillMount(),
                        "function" === typeof l.UNSAFE_componentWillMount &&
                          l.UNSAFE_componentWillMount()),
                      "function" === typeof l.componentDidMount &&
                        (t.flags |= 4194308))
                    : ("function" === typeof l.componentDidMount &&
                        (t.flags |= 4194308),
                      (t.memoizedProps = r),
                      (t.memoizedState = s)),
                  (l.props = r),
                  (l.state = s),
                  (l.context = u),
                  (r = i))
                : ("function" === typeof l.componentDidMount &&
                    (t.flags |= 4194308),
                  (r = !1)));
          } else {
            ((l = t.stateNode),
              Fo(e, t),
              (i = t.memoizedProps),
              (u = t.type === t.elementType ? i : vo(t.type, i)),
              (l.props = u),
              (d = t.pendingProps),
              (f = l.context),
              "object" === typeof (s = n.contextType) && null !== s
                ? (s = Co(s))
                : (s = Oa(t, (s = La(n) ? Ma : Ta.current))));
            var p = n.getDerivedStateFromProps;
            ((c =
              "function" === typeof p ||
              "function" === typeof l.getSnapshotBeforeUpdate) ||
              ("function" !== typeof l.UNSAFE_componentWillReceiveProps &&
                "function" !== typeof l.componentWillReceiveProps) ||
              ((i !== d || f !== s) && $o(t, l, r, s)),
              (Oo = !1),
              (f = t.memoizedState),
              (l.state = f),
              Ro(t, r, l, a));
            var m = t.memoizedState;
            i !== d || f !== m || Pa.current || Oo
              ? ("function" === typeof p &&
                  (Bo(t, n, p, r), (m = t.memoizedState)),
                (u = Oo || Ho(t, n, u, r, f, m, s) || !1)
                  ? (c ||
                      ("function" !== typeof l.UNSAFE_componentWillUpdate &&
                        "function" !== typeof l.componentWillUpdate) ||
                      ("function" === typeof l.componentWillUpdate &&
                        l.componentWillUpdate(r, m, s),
                      "function" === typeof l.UNSAFE_componentWillUpdate &&
                        l.UNSAFE_componentWillUpdate(r, m, s)),
                    "function" === typeof l.componentDidUpdate &&
                      (t.flags |= 4),
                    "function" === typeof l.getSnapshotBeforeUpdate &&
                      (t.flags |= 1024))
                  : ("function" !== typeof l.componentDidUpdate ||
                      (i === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 4),
                    "function" !== typeof l.getSnapshotBeforeUpdate ||
                      (i === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 1024),
                    (t.memoizedProps = r),
                    (t.memoizedState = m)),
                (l.props = r),
                (l.state = m),
                (l.context = s),
                (r = u))
              : ("function" !== typeof l.componentDidUpdate ||
                  (i === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                "function" !== typeof l.getSnapshotBeforeUpdate ||
                  (i === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (r = !1));
          }
          return Pi(e, t, n, r, o, a);
        }
        function Pi(e, t, n, r, a, o) {
          Ci(e, t);
          var l = 0 !== (128 & t.flags);
          if (!r && !l) return (a && za(t, n, !1), $i(e, t, o));
          ((r = t.stateNode), (bi.current = t));
          var i =
            l && "function" !== typeof n.getDerivedStateFromError
              ? null
              : r.render();
          return (
            (t.flags |= 1),
            null !== e && l
              ? ((t.child = Go(t, e.child, null, o)),
                (t.child = Go(t, null, i, o)))
              : ki(e, t, i, o),
            (t.memoizedState = r.state),
            a && za(t, n, !0),
            t.child
          );
        }
        function Mi(e) {
          var t = e.stateNode;
          (t.pendingContext
            ? Ia(0, t.pendingContext, t.pendingContext !== t.context)
            : t.context && Ia(0, t.context, !1),
            al(e, t.containerInfo));
        }
        function Oi(e, t, n, r, a) {
          return (mo(), ho(a), (t.flags |= 256), ki(e, t, n, r), t.child);
        }
        var Li,
          Fi,
          Ii,
          Di,
          Ai = { dehydrated: null, treeContext: null, retryLane: 0 };
        function zi(e) {
          return { baseLanes: e, cachePool: null, transitions: null };
        }
        function Ri(e, t, n) {
          var r,
            a = t.pendingProps,
            l = sl.current,
            i = !1,
            s = 0 !== (128 & t.flags);
          if (
            ((r = s) ||
              (r = (null === e || null !== e.memoizedState) && 0 !== (2 & l)),
            r
              ? ((i = !0), (t.flags &= -129))
              : (null !== e && null === e.memoizedState) || (l |= 1),
            Ca(sl, 1 & l),
            null === e)
          )
            return (
              uo(t),
              null !== (e = t.memoizedState) && null !== (e = e.dehydrated)
                ? (0 === (1 & t.mode)
                    ? (t.lanes = 1)
                    : "$!" === e.data
                      ? (t.lanes = 8)
                      : (t.lanes = 1073741824),
                  null)
                : ((s = a.children),
                  (e = a.fallback),
                  i
                    ? ((a = t.mode),
                      (i = t.child),
                      (s = { mode: "hidden", children: s }),
                      0 === (1 & a) && null !== i
                        ? ((i.childLanes = 0), (i.pendingProps = s))
                        : (i = zu(s, a, 0, null)),
                      (e = Au(e, a, n, null)),
                      (i.return = t),
                      (e.return = t),
                      (i.sibling = e),
                      (t.child = i),
                      (t.child.memoizedState = zi(n)),
                      (t.memoizedState = Ai),
                      e)
                    : ji(t, s))
            );
          if (null !== (l = e.memoizedState) && null !== (r = l.dehydrated))
            return (function (e, t, n, r, a, l, i) {
              if (n)
                return 256 & t.flags
                  ? ((t.flags &= -257), Ui(e, t, i, (r = di(Error(o(422))))))
                  : null !== t.memoizedState
                    ? ((t.child = e.child), (t.flags |= 128), null)
                    : ((l = r.fallback),
                      (a = t.mode),
                      (r = zu(
                        { mode: "visible", children: r.children },
                        a,
                        0,
                        null,
                      )),
                      ((l = Au(l, a, i, null)).flags |= 2),
                      (r.return = t),
                      (l.return = t),
                      (r.sibling = l),
                      (t.child = r),
                      0 !== (1 & t.mode) && Go(t, e.child, null, i),
                      (t.child.memoizedState = zi(i)),
                      (t.memoizedState = Ai),
                      l);
              if (0 === (1 & t.mode)) return Ui(e, t, i, null);
              if ("$!" === a.data) {
                if ((r = a.nextSibling && a.nextSibling.dataset))
                  var s = r.dgst;
                return (
                  (r = s),
                  Ui(e, t, i, (r = di((l = Error(o(419))), r, void 0)))
                );
              }
              if (((s = 0 !== (i & e.childLanes)), wi || s)) {
                if (null !== (r = Ms)) {
                  switch (i & -i) {
                    case 4:
                      a = 2;
                      break;
                    case 16:
                      a = 8;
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
                      a = 32;
                      break;
                    case 536870912:
                      a = 268435456;
                      break;
                    default:
                      a = 0;
                  }
                  0 !== (a = 0 !== (a & (r.suspendedLanes | i)) ? 0 : a) &&
                    a !== l.retryLane &&
                    ((l.retryLane = a), Mo(e, a), ru(r, e, a, -1));
                }
                return (gu(), Ui(e, t, i, (r = di(Error(o(421))))));
              }
              return "$?" === a.data
                ? ((t.flags |= 128),
                  (t.child = e.child),
                  (t = Tu.bind(null, e)),
                  (a._reactRetry = t),
                  null)
                : ((e = l.treeContext),
                  (ro = ua(a.nextSibling)),
                  (no = t),
                  (ao = !0),
                  (oo = null),
                  null !== e &&
                    ((Qa[Ya++] = Ka),
                    (Qa[Ya++] = Ga),
                    (Qa[Ya++] = Xa),
                    (Ka = e.id),
                    (Ga = e.overflow),
                    (Xa = t)),
                  (t = ji(t, r.children)),
                  (t.flags |= 4096),
                  t);
            })(e, t, s, a, r, l, n);
          if (i) {
            ((i = a.fallback), (s = t.mode), (r = (l = e.child).sibling));
            var u = { mode: "hidden", children: a.children };
            return (
              0 === (1 & s) && t.child !== l
                ? (((a = t.child).childLanes = 0),
                  (a.pendingProps = u),
                  (t.deletions = null))
                : ((a = Iu(l, u)).subtreeFlags = 14680064 & l.subtreeFlags),
              null !== r
                ? (i = Iu(r, i))
                : ((i = Au(i, s, n, null)).flags |= 2),
              (i.return = t),
              (a.return = t),
              (a.sibling = i),
              (t.child = a),
              (a = i),
              (i = t.child),
              (s =
                null === (s = e.child.memoizedState)
                  ? zi(n)
                  : {
                      baseLanes: s.baseLanes | n,
                      cachePool: null,
                      transitions: s.transitions,
                    }),
              (i.memoizedState = s),
              (i.childLanes = e.childLanes & ~n),
              (t.memoizedState = Ai),
              a
            );
          }
          return (
            (e = (i = e.child).sibling),
            (a = Iu(i, { mode: "visible", children: a.children })),
            0 === (1 & t.mode) && (a.lanes = n),
            (a.return = t),
            (a.sibling = null),
            null !== e &&
              (null === (n = t.deletions)
                ? ((t.deletions = [e]), (t.flags |= 16))
                : n.push(e)),
            (t.child = a),
            (t.memoizedState = null),
            a
          );
        }
        function ji(e, t) {
          return (
            ((t = zu(
              { mode: "visible", children: t },
              e.mode,
              0,
              null,
            )).return = e),
            (e.child = t)
          );
        }
        function Ui(e, t, n, r) {
          return (
            null !== r && ho(r),
            Go(t, e.child, null, n),
            ((e = ji(t, t.pendingProps.children)).flags |= 2),
            (t.memoizedState = null),
            e
          );
        }
        function Bi(e, t, n) {
          e.lanes |= t;
          var r = e.alternate;
          (null !== r && (r.lanes |= t), _o(e.return, t, n));
        }
        function Vi(e, t, n, r, a) {
          var o = e.memoizedState;
          null === o
            ? (e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: r,
                tail: n,
                tailMode: a,
              })
            : ((o.isBackwards = t),
              (o.rendering = null),
              (o.renderingStartTime = 0),
              (o.last = r),
              (o.tail = n),
              (o.tailMode = a));
        }
        function Hi(e, t, n) {
          var r = t.pendingProps,
            a = r.revealOrder,
            o = r.tail;
          if ((ki(e, t, r.children, n), 0 !== (2 & (r = sl.current))))
            ((r = (1 & r) | 2), (t.flags |= 128));
          else {
            if (null !== e && 0 !== (128 & e.flags))
              e: for (e = t.child; null !== e; ) {
                if (13 === e.tag) null !== e.memoizedState && Bi(e, n, t);
                else if (19 === e.tag) Bi(e, n, t);
                else if (null !== e.child) {
                  ((e.child.return = e), (e = e.child));
                  continue;
                }
                if (e === t) break e;
                for (; null === e.sibling; ) {
                  if (null === e.return || e.return === t) break e;
                  e = e.return;
                }
                ((e.sibling.return = e.return), (e = e.sibling));
              }
            r &= 1;
          }
          if ((Ca(sl, r), 0 === (1 & t.mode))) t.memoizedState = null;
          else
            switch (a) {
              case "forwards":
                for (n = t.child, a = null; null !== n; )
                  (null !== (e = n.alternate) && null === ul(e) && (a = n),
                    (n = n.sibling));
                (null === (n = a)
                  ? ((a = t.child), (t.child = null))
                  : ((a = n.sibling), (n.sibling = null)),
                  Vi(t, !1, a, n, o));
                break;
              case "backwards":
                for (n = null, a = t.child, t.child = null; null !== a; ) {
                  if (null !== (e = a.alternate) && null === ul(e)) {
                    t.child = a;
                    break;
                  }
                  ((e = a.sibling), (a.sibling = n), (n = a), (a = e));
                }
                Vi(t, !0, n, null, o);
                break;
              case "together":
                Vi(t, !1, null, null, void 0);
                break;
              default:
                t.memoizedState = null;
            }
          return t.child;
        }
        function Wi(e, t) {
          0 === (1 & t.mode) &&
            null !== e &&
            ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
        }
        function $i(e, t, n) {
          if (
            (null !== e && (t.dependencies = e.dependencies),
            (zs |= t.lanes),
            0 === (n & t.childLanes))
          )
            return null;
          if (null !== e && t.child !== e.child) throw Error(o(153));
          if (null !== t.child) {
            for (
              n = Iu((e = t.child), e.pendingProps), t.child = n, n.return = t;
              null !== e.sibling;
            )
              ((e = e.sibling),
                ((n = n.sibling = Iu(e, e.pendingProps)).return = t));
            n.sibling = null;
          }
          return t.child;
        }
        function qi(e, t) {
          if (!ao)
            switch (e.tailMode) {
              case "hidden":
                t = e.tail;
                for (var n = null; null !== t; )
                  (null !== t.alternate && (n = t), (t = t.sibling));
                null === n ? (e.tail = null) : (n.sibling = null);
                break;
              case "collapsed":
                n = e.tail;
                for (var r = null; null !== n; )
                  (null !== n.alternate && (r = n), (n = n.sibling));
                null === r
                  ? t || null === e.tail
                    ? (e.tail = null)
                    : (e.tail.sibling = null)
                  : (r.sibling = null);
            }
        }
        function Qi(e) {
          var t = null !== e.alternate && e.alternate.child === e.child,
            n = 0,
            r = 0;
          if (t)
            for (var a = e.child; null !== a; )
              ((n |= a.lanes | a.childLanes),
                (r |= 14680064 & a.subtreeFlags),
                (r |= 14680064 & a.flags),
                (a.return = e),
                (a = a.sibling));
          else
            for (a = e.child; null !== a; )
              ((n |= a.lanes | a.childLanes),
                (r |= a.subtreeFlags),
                (r |= a.flags),
                (a.return = e),
                (a = a.sibling));
          return ((e.subtreeFlags |= r), (e.childLanes = n), t);
        }
        function Yi(e, t, n) {
          var r = t.pendingProps;
          switch ((to(t), t.tag)) {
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
              return (Qi(t), null);
            case 1:
            case 17:
              return (La(t.type) && Fa(), Qi(t), null);
            case 3:
              return (
                (r = t.stateNode),
                ol(),
                Ea(Pa),
                Ea(Ta),
                dl(),
                r.pendingContext &&
                  ((r.context = r.pendingContext), (r.pendingContext = null)),
                (null !== e && null !== e.child) ||
                  (fo(t)
                    ? (t.flags |= 4)
                    : null === e ||
                      (e.memoizedState.isDehydrated && 0 === (256 & t.flags)) ||
                      ((t.flags |= 1024),
                      null !== oo && (iu(oo), (oo = null)))),
                Fi(e, t),
                Qi(t),
                null
              );
            case 5:
              il(t);
              var a = rl(nl.current);
              if (((n = t.type), null !== e && null != t.stateNode))
                (Ii(e, t, n, r, a),
                  e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
              else {
                if (!r) {
                  if (null === t.stateNode) throw Error(o(166));
                  return (Qi(t), null);
                }
                if (((e = rl(el.current)), fo(t))) {
                  ((r = t.stateNode), (n = t.type));
                  var l = t.memoizedProps;
                  switch (
                    ((r[fa] = t), (r[pa] = l), (e = 0 !== (1 & t.mode)), n)
                  ) {
                    case "dialog":
                      (jr("cancel", r), jr("close", r));
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      jr("load", r);
                      break;
                    case "video":
                    case "audio":
                      for (a = 0; a < Dr.length; a++) jr(Dr[a], r);
                      break;
                    case "source":
                      jr("error", r);
                      break;
                    case "img":
                    case "image":
                    case "link":
                      (jr("error", r), jr("load", r));
                      break;
                    case "details":
                      jr("toggle", r);
                      break;
                    case "input":
                      (K(r, l), jr("invalid", r));
                      break;
                    case "select":
                      ((r._wrapperState = { wasMultiple: !!l.multiple }),
                        jr("invalid", r));
                      break;
                    case "textarea":
                      (ae(r, l), jr("invalid", r));
                  }
                  for (var s in (ye(n, l), (a = null), l))
                    if (l.hasOwnProperty(s)) {
                      var u = l[s];
                      "children" === s
                        ? "string" === typeof u
                          ? r.textContent !== u &&
                            (!0 !== l.suppressHydrationWarning &&
                              Zr(r.textContent, u, e),
                            (a = ["children", u]))
                          : "number" === typeof u &&
                            r.textContent !== "" + u &&
                            (!0 !== l.suppressHydrationWarning &&
                              Zr(r.textContent, u, e),
                            (a = ["children", "" + u]))
                        : i.hasOwnProperty(s) &&
                          null != u &&
                          "onScroll" === s &&
                          jr("scroll", r);
                    }
                  switch (n) {
                    case "input":
                      (q(r), J(r, l, !0));
                      break;
                    case "textarea":
                      (q(r), le(r));
                      break;
                    case "select":
                    case "option":
                      break;
                    default:
                      "function" === typeof l.onClick && (r.onclick = Jr);
                  }
                  ((r = a), (t.updateQueue = r), null !== r && (t.flags |= 4));
                } else {
                  ((s = 9 === a.nodeType ? a : a.ownerDocument),
                    "http://www.w3.org/1999/xhtml" === e && (e = ie(n)),
                    "http://www.w3.org/1999/xhtml" === e
                      ? "script" === n
                        ? (((e = s.createElement("div")).innerHTML =
                            "<script><\/script>"),
                          (e = e.removeChild(e.firstChild)))
                        : "string" === typeof r.is
                          ? (e = s.createElement(n, { is: r.is }))
                          : ((e = s.createElement(n)),
                            "select" === n &&
                              ((s = e),
                              r.multiple
                                ? (s.multiple = !0)
                                : r.size && (s.size = r.size)))
                      : (e = s.createElementNS(e, n)),
                    (e[fa] = t),
                    (e[pa] = r),
                    Li(e, t, !1, !1),
                    (t.stateNode = e));
                  e: {
                    switch (((s = be(n, r)), n)) {
                      case "dialog":
                        (jr("cancel", e), jr("close", e), (a = r));
                        break;
                      case "iframe":
                      case "object":
                      case "embed":
                        (jr("load", e), (a = r));
                        break;
                      case "video":
                      case "audio":
                        for (a = 0; a < Dr.length; a++) jr(Dr[a], e);
                        a = r;
                        break;
                      case "source":
                        (jr("error", e), (a = r));
                        break;
                      case "img":
                      case "image":
                      case "link":
                        (jr("error", e), jr("load", e), (a = r));
                        break;
                      case "details":
                        (jr("toggle", e), (a = r));
                        break;
                      case "input":
                        (K(e, r), (a = X(e, r)), jr("invalid", e));
                        break;
                      case "option":
                      default:
                        a = r;
                        break;
                      case "select":
                        ((e._wrapperState = { wasMultiple: !!r.multiple }),
                          (a = z({}, r, { value: void 0 })),
                          jr("invalid", e));
                        break;
                      case "textarea":
                        (ae(e, r), (a = re(e, r)), jr("invalid", e));
                    }
                    for (l in (ye(n, a), (u = a)))
                      if (u.hasOwnProperty(l)) {
                        var c = u[l];
                        "style" === l
                          ? ge(e, c)
                          : "dangerouslySetInnerHTML" === l
                            ? null != (c = c ? c.__html : void 0) && de(e, c)
                            : "children" === l
                              ? "string" === typeof c
                                ? ("textarea" !== n || "" !== c) && fe(e, c)
                                : "number" === typeof c && fe(e, "" + c)
                              : "suppressContentEditableWarning" !== l &&
                                "suppressHydrationWarning" !== l &&
                                "autoFocus" !== l &&
                                (i.hasOwnProperty(l)
                                  ? null != c &&
                                    "onScroll" === l &&
                                    jr("scroll", e)
                                  : null != c && b(e, l, c, s));
                      }
                    switch (n) {
                      case "input":
                        (q(e), J(e, r, !1));
                        break;
                      case "textarea":
                        (q(e), le(e));
                        break;
                      case "option":
                        null != r.value &&
                          e.setAttribute("value", "" + W(r.value));
                        break;
                      case "select":
                        ((e.multiple = !!r.multiple),
                          null != (l = r.value)
                            ? ne(e, !!r.multiple, l, !1)
                            : null != r.defaultValue &&
                              ne(e, !!r.multiple, r.defaultValue, !0));
                        break;
                      default:
                        "function" === typeof a.onClick && (e.onclick = Jr);
                    }
                    switch (n) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        r = !!r.autoFocus;
                        break e;
                      case "img":
                        r = !0;
                        break e;
                      default:
                        r = !1;
                    }
                  }
                  r && (t.flags |= 4);
                }
                null !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
              }
              return (Qi(t), null);
            case 6:
              if (e && null != t.stateNode) Di(e, t, e.memoizedProps, r);
              else {
                if ("string" !== typeof r && null === t.stateNode)
                  throw Error(o(166));
                if (((n = rl(nl.current)), rl(el.current), fo(t))) {
                  if (
                    ((r = t.stateNode),
                    (n = t.memoizedProps),
                    (r[fa] = t),
                    (l = r.nodeValue !== n) && null !== (e = no))
                  )
                    switch (e.tag) {
                      case 3:
                        Zr(r.nodeValue, n, 0 !== (1 & e.mode));
                        break;
                      case 5:
                        !0 !== e.memoizedProps.suppressHydrationWarning &&
                          Zr(r.nodeValue, n, 0 !== (1 & e.mode));
                    }
                  l && (t.flags |= 4);
                } else
                  (((r = (
                    9 === n.nodeType ? n : n.ownerDocument
                  ).createTextNode(r))[fa] = t),
                    (t.stateNode = r));
              }
              return (Qi(t), null);
            case 13:
              if (
                (Ea(sl),
                (r = t.memoizedState),
                null === e ||
                  (null !== e.memoizedState &&
                    null !== e.memoizedState.dehydrated))
              ) {
                if (
                  ao &&
                  null !== ro &&
                  0 !== (1 & t.mode) &&
                  0 === (128 & t.flags)
                )
                  (po(), mo(), (t.flags |= 98560), (l = !1));
                else if (((l = fo(t)), null !== r && null !== r.dehydrated)) {
                  if (null === e) {
                    if (!l) throw Error(o(318));
                    if (
                      !(l =
                        null !== (l = t.memoizedState) ? l.dehydrated : null)
                    )
                      throw Error(o(317));
                    l[fa] = t;
                  } else
                    (mo(),
                      0 === (128 & t.flags) && (t.memoizedState = null),
                      (t.flags |= 4));
                  (Qi(t), (l = !1));
                } else (null !== oo && (iu(oo), (oo = null)), (l = !0));
                if (!l) return 65536 & t.flags ? t : null;
              }
              return 0 !== (128 & t.flags)
                ? ((t.lanes = n), t)
                : ((r = null !== r) !==
                    (null !== e && null !== e.memoizedState) &&
                    r &&
                    ((t.child.flags |= 8192),
                    0 !== (1 & t.mode) &&
                      (null === e || 0 !== (1 & sl.current)
                        ? 0 === Ds && (Ds = 3)
                        : gu())),
                  null !== t.updateQueue && (t.flags |= 4),
                  Qi(t),
                  null);
            case 4:
              return (
                ol(),
                Fi(e, t),
                null === e && Vr(t.stateNode.containerInfo),
                Qi(t),
                null
              );
            case 10:
              return (So(t.type._context), Qi(t), null);
            case 19:
              if ((Ea(sl), null === (l = t.memoizedState)))
                return (Qi(t), null);
              if (((r = 0 !== (128 & t.flags)), null === (s = l.rendering)))
                if (r) qi(l, !1);
                else {
                  if (0 !== Ds || (null !== e && 0 !== (128 & e.flags)))
                    for (e = t.child; null !== e; ) {
                      if (null !== (s = ul(e))) {
                        for (
                          t.flags |= 128,
                            qi(l, !1),
                            null !== (r = s.updateQueue) &&
                              ((t.updateQueue = r), (t.flags |= 4)),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child;
                          null !== n;
                        )
                          ((e = r),
                            ((l = n).flags &= 14680066),
                            null === (s = l.alternate)
                              ? ((l.childLanes = 0),
                                (l.lanes = e),
                                (l.child = null),
                                (l.subtreeFlags = 0),
                                (l.memoizedProps = null),
                                (l.memoizedState = null),
                                (l.updateQueue = null),
                                (l.dependencies = null),
                                (l.stateNode = null))
                              : ((l.childLanes = s.childLanes),
                                (l.lanes = s.lanes),
                                (l.child = s.child),
                                (l.subtreeFlags = 0),
                                (l.deletions = null),
                                (l.memoizedProps = s.memoizedProps),
                                (l.memoizedState = s.memoizedState),
                                (l.updateQueue = s.updateQueue),
                                (l.type = s.type),
                                (e = s.dependencies),
                                (l.dependencies =
                                  null === e
                                    ? null
                                    : {
                                        lanes: e.lanes,
                                        firstContext: e.firstContext,
                                      })),
                            (n = n.sibling));
                        return (Ca(sl, (1 & sl.current) | 2), t.child);
                      }
                      e = e.sibling;
                    }
                  null !== l.tail &&
                    Ge() > Hs &&
                    ((t.flags |= 128),
                    (r = !0),
                    qi(l, !1),
                    (t.lanes = 4194304));
                }
              else {
                if (!r)
                  if (null !== (e = ul(s))) {
                    if (
                      ((t.flags |= 128),
                      (r = !0),
                      null !== (n = e.updateQueue) &&
                        ((t.updateQueue = n), (t.flags |= 4)),
                      qi(l, !0),
                      null === l.tail &&
                        "hidden" === l.tailMode &&
                        !s.alternate &&
                        !ao)
                    )
                      return (Qi(t), null);
                  } else
                    2 * Ge() - l.renderingStartTime > Hs &&
                      1073741824 !== n &&
                      ((t.flags |= 128),
                      (r = !0),
                      qi(l, !1),
                      (t.lanes = 4194304));
                l.isBackwards
                  ? ((s.sibling = t.child), (t.child = s))
                  : (null !== (n = l.last) ? (n.sibling = s) : (t.child = s),
                    (l.last = s));
              }
              return null !== l.tail
                ? ((t = l.tail),
                  (l.rendering = t),
                  (l.tail = t.sibling),
                  (l.renderingStartTime = Ge()),
                  (t.sibling = null),
                  (n = sl.current),
                  Ca(sl, r ? (1 & n) | 2 : 1 & n),
                  t)
                : (Qi(t), null);
            case 22:
            case 23:
              return (
                fu(),
                (r = null !== t.memoizedState),
                null !== e &&
                  (null !== e.memoizedState) !== r &&
                  (t.flags |= 8192),
                r && 0 !== (1 & t.mode)
                  ? 0 !== (1073741824 & Fs) &&
                    (Qi(t), 6 & t.subtreeFlags && (t.flags |= 8192))
                  : Qi(t),
                null
              );
            case 24:
            case 25:
              return null;
          }
          throw Error(o(156, t.tag));
        }
        function Xi(e, t) {
          switch ((to(t), t.tag)) {
            case 1:
              return (
                La(t.type) && Fa(),
                65536 & (e = t.flags)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 3:
              return (
                ol(),
                Ea(Pa),
                Ea(Ta),
                dl(),
                0 !== (65536 & (e = t.flags)) && 0 === (128 & e)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 5:
              return (il(t), null);
            case 13:
              if (
                (Ea(sl),
                null !== (e = t.memoizedState) && null !== e.dehydrated)
              ) {
                if (null === t.alternate) throw Error(o(340));
                mo();
              }
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 19:
              return (Ea(sl), null);
            case 4:
              return (ol(), null);
            case 10:
              return (So(t.type._context), null);
            case 22:
            case 23:
              return (fu(), null);
            default:
              return null;
          }
        }
        ((Li = function (e, t) {
          for (var n = t.child; null !== n; ) {
            if (5 === n.tag || 6 === n.tag) e.appendChild(n.stateNode);
            else if (4 !== n.tag && null !== n.child) {
              ((n.child.return = n), (n = n.child));
              continue;
            }
            if (n === t) break;
            for (; null === n.sibling; ) {
              if (null === n.return || n.return === t) return;
              n = n.return;
            }
            ((n.sibling.return = n.return), (n = n.sibling));
          }
        }),
          (Fi = function () {}),
          (Ii = function (e, t, n, r) {
            var a = e.memoizedProps;
            if (a !== r) {
              ((e = t.stateNode), rl(el.current));
              var o,
                l = null;
              switch (n) {
                case "input":
                  ((a = X(e, a)), (r = X(e, r)), (l = []));
                  break;
                case "select":
                  ((a = z({}, a, { value: void 0 })),
                    (r = z({}, r, { value: void 0 })),
                    (l = []));
                  break;
                case "textarea":
                  ((a = re(e, a)), (r = re(e, r)), (l = []));
                  break;
                default:
                  "function" !== typeof a.onClick &&
                    "function" === typeof r.onClick &&
                    (e.onclick = Jr);
              }
              for (c in (ye(n, r), (n = null), a))
                if (!r.hasOwnProperty(c) && a.hasOwnProperty(c) && null != a[c])
                  if ("style" === c) {
                    var s = a[c];
                    for (o in s)
                      s.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
                  } else
                    "dangerouslySetInnerHTML" !== c &&
                      "children" !== c &&
                      "suppressContentEditableWarning" !== c &&
                      "suppressHydrationWarning" !== c &&
                      "autoFocus" !== c &&
                      (i.hasOwnProperty(c)
                        ? l || (l = [])
                        : (l = l || []).push(c, null));
              for (c in r) {
                var u = r[c];
                if (
                  ((s = null != a ? a[c] : void 0),
                  r.hasOwnProperty(c) && u !== s && (null != u || null != s))
                )
                  if ("style" === c)
                    if (s) {
                      for (o in s)
                        !s.hasOwnProperty(o) ||
                          (u && u.hasOwnProperty(o)) ||
                          (n || (n = {}), (n[o] = ""));
                      for (o in u)
                        u.hasOwnProperty(o) &&
                          s[o] !== u[o] &&
                          (n || (n = {}), (n[o] = u[o]));
                    } else (n || (l || (l = []), l.push(c, n)), (n = u));
                  else
                    "dangerouslySetInnerHTML" === c
                      ? ((u = u ? u.__html : void 0),
                        (s = s ? s.__html : void 0),
                        null != u && s !== u && (l = l || []).push(c, u))
                      : "children" === c
                        ? ("string" !== typeof u && "number" !== typeof u) ||
                          (l = l || []).push(c, "" + u)
                        : "suppressContentEditableWarning" !== c &&
                          "suppressHydrationWarning" !== c &&
                          (i.hasOwnProperty(c)
                            ? (null != u && "onScroll" === c && jr("scroll", e),
                              l || s === u || (l = []))
                            : (l = l || []).push(c, u));
              }
              n && (l = l || []).push("style", n);
              var c = l;
              (t.updateQueue = c) && (t.flags |= 4);
            }
          }),
          (Di = function (e, t, n, r) {
            n !== r && (t.flags |= 4);
          }));
        var Ki = !1,
          Gi = !1,
          Zi = "function" === typeof WeakSet ? WeakSet : Set,
          Ji = null;
        function es(e, t) {
          var n = e.ref;
          if (null !== n)
            if ("function" === typeof n)
              try {
                n(null);
              } catch (r) {
                Eu(e, t, r);
              }
            else n.current = null;
        }
        function ts(e, t, n) {
          try {
            n();
          } catch (r) {
            Eu(e, t, r);
          }
        }
        var ns = !1;
        function rs(e, t, n) {
          var r = t.updateQueue;
          if (null !== (r = null !== r ? r.lastEffect : null)) {
            var a = (r = r.next);
            do {
              if ((a.tag & e) === e) {
                var o = a.destroy;
                ((a.destroy = void 0), void 0 !== o && ts(t, n, o));
              }
              a = a.next;
            } while (a !== r);
          }
        }
        function as(e, t) {
          if (
            null !== (t = null !== (t = t.updateQueue) ? t.lastEffect : null)
          ) {
            var n = (t = t.next);
            do {
              if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r();
              }
              n = n.next;
            } while (n !== t);
          }
        }
        function os(e) {
          var t = e.ref;
          if (null !== t) {
            var n = e.stateNode;
            (e.tag, (e = n), "function" === typeof t ? t(e) : (t.current = e));
          }
        }
        function ls(e) {
          var t = e.alternate;
          (null !== t && ((e.alternate = null), ls(t)),
            (e.child = null),
            (e.deletions = null),
            (e.sibling = null),
            5 === e.tag &&
              null !== (t = e.stateNode) &&
              (delete t[fa],
              delete t[pa],
              delete t[ha],
              delete t[ga],
              delete t[va]),
            (e.stateNode = null),
            (e.return = null),
            (e.dependencies = null),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.pendingProps = null),
            (e.stateNode = null),
            (e.updateQueue = null));
        }
        function is(e) {
          return 5 === e.tag || 3 === e.tag || 4 === e.tag;
        }
        function ss(e) {
          e: for (;;) {
            for (; null === e.sibling; ) {
              if (null === e.return || is(e.return)) return null;
              e = e.return;
            }
            for (
              e.sibling.return = e.return, e = e.sibling;
              5 !== e.tag && 6 !== e.tag && 18 !== e.tag;
            ) {
              if (2 & e.flags) continue e;
              if (null === e.child || 4 === e.tag) continue e;
              ((e.child.return = e), (e = e.child));
            }
            if (!(2 & e.flags)) return e.stateNode;
          }
        }
        function us(e, t, n) {
          var r = e.tag;
          if (5 === r || 6 === r)
            ((e = e.stateNode),
              t
                ? 8 === n.nodeType
                  ? n.parentNode.insertBefore(e, t)
                  : n.insertBefore(e, t)
                : (8 === n.nodeType
                    ? (t = n.parentNode).insertBefore(e, n)
                    : (t = n).appendChild(e),
                  (null !== (n = n._reactRootContainer) && void 0 !== n) ||
                    null !== t.onclick ||
                    (t.onclick = Jr)));
          else if (4 !== r && null !== (e = e.child))
            for (us(e, t, n), e = e.sibling; null !== e; )
              (us(e, t, n), (e = e.sibling));
        }
        function cs(e, t, n) {
          var r = e.tag;
          if (5 === r || 6 === r)
            ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
          else if (4 !== r && null !== (e = e.child))
            for (cs(e, t, n), e = e.sibling; null !== e; )
              (cs(e, t, n), (e = e.sibling));
        }
        var ds = null,
          fs = !1;
        function ps(e, t, n) {
          for (n = n.child; null !== n; ) (ms(e, t, n), (n = n.sibling));
        }
        function ms(e, t, n) {
          if (ot && "function" === typeof ot.onCommitFiberUnmount)
            try {
              ot.onCommitFiberUnmount(at, n);
            } catch (i) {}
          switch (n.tag) {
            case 5:
              Gi || es(n, t);
            case 6:
              var r = ds,
                a = fs;
              ((ds = null),
                ps(e, t, n),
                (fs = a),
                null !== (ds = r) &&
                  (fs
                    ? ((e = ds),
                      (n = n.stateNode),
                      8 === e.nodeType
                        ? e.parentNode.removeChild(n)
                        : e.removeChild(n))
                    : ds.removeChild(n.stateNode)));
              break;
            case 18:
              null !== ds &&
                (fs
                  ? ((e = ds),
                    (n = n.stateNode),
                    8 === e.nodeType
                      ? sa(e.parentNode, n)
                      : 1 === e.nodeType && sa(e, n),
                    Vt(e))
                  : sa(ds, n.stateNode));
              break;
            case 4:
              ((r = ds),
                (a = fs),
                (ds = n.stateNode.containerInfo),
                (fs = !0),
                ps(e, t, n),
                (ds = r),
                (fs = a));
              break;
            case 0:
            case 11:
            case 14:
            case 15:
              if (
                !Gi &&
                null !== (r = n.updateQueue) &&
                null !== (r = r.lastEffect)
              ) {
                a = r = r.next;
                do {
                  var o = a,
                    l = o.destroy;
                  ((o = o.tag),
                    void 0 !== l &&
                      (0 !== (2 & o) || 0 !== (4 & o)) &&
                      ts(n, t, l),
                    (a = a.next));
                } while (a !== r);
              }
              ps(e, t, n);
              break;
            case 1:
              if (
                !Gi &&
                (es(n, t),
                "function" === typeof (r = n.stateNode).componentWillUnmount)
              )
                try {
                  ((r.props = n.memoizedProps),
                    (r.state = n.memoizedState),
                    r.componentWillUnmount());
                } catch (i) {
                  Eu(n, t, i);
                }
              ps(e, t, n);
              break;
            case 21:
              ps(e, t, n);
              break;
            case 22:
              1 & n.mode
                ? ((Gi = (r = Gi) || null !== n.memoizedState),
                  ps(e, t, n),
                  (Gi = r))
                : ps(e, t, n);
              break;
            default:
              ps(e, t, n);
          }
        }
        function hs(e) {
          var t = e.updateQueue;
          if (null !== t) {
            e.updateQueue = null;
            var n = e.stateNode;
            (null === n && (n = e.stateNode = new Zi()),
              t.forEach(function (t) {
                var r = Pu.bind(null, e, t);
                n.has(t) || (n.add(t), t.then(r, r));
              }));
          }
        }
        function gs(e, t) {
          var n = t.deletions;
          if (null !== n)
            for (var r = 0; r < n.length; r++) {
              var a = n[r];
              try {
                var l = e,
                  i = t,
                  s = i;
                e: for (; null !== s; ) {
                  switch (s.tag) {
                    case 5:
                      ((ds = s.stateNode), (fs = !1));
                      break e;
                    case 3:
                    case 4:
                      ((ds = s.stateNode.containerInfo), (fs = !0));
                      break e;
                  }
                  s = s.return;
                }
                if (null === ds) throw Error(o(160));
                (ms(l, i, a), (ds = null), (fs = !1));
                var u = a.alternate;
                (null !== u && (u.return = null), (a.return = null));
              } catch (c) {
                Eu(a, t, c);
              }
            }
          if (12854 & t.subtreeFlags)
            for (t = t.child; null !== t; ) (vs(t, e), (t = t.sibling));
        }
        function vs(e, t) {
          var n = e.alternate,
            r = e.flags;
          switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              if ((gs(t, e), ys(e), 4 & r)) {
                try {
                  (rs(3, e, e.return), as(3, e));
                } catch (g) {
                  Eu(e, e.return, g);
                }
                try {
                  rs(5, e, e.return);
                } catch (g) {
                  Eu(e, e.return, g);
                }
              }
              break;
            case 1:
              (gs(t, e), ys(e), 512 & r && null !== n && es(n, n.return));
              break;
            case 5:
              if (
                (gs(t, e),
                ys(e),
                512 & r && null !== n && es(n, n.return),
                32 & e.flags)
              ) {
                var a = e.stateNode;
                try {
                  fe(a, "");
                } catch (g) {
                  Eu(e, e.return, g);
                }
              }
              if (4 & r && null != (a = e.stateNode)) {
                var l = e.memoizedProps,
                  i = null !== n ? n.memoizedProps : l,
                  s = e.type,
                  u = e.updateQueue;
                if (((e.updateQueue = null), null !== u))
                  try {
                    ("input" === s &&
                      "radio" === l.type &&
                      null != l.name &&
                      G(a, l),
                      be(s, i));
                    var c = be(s, l);
                    for (i = 0; i < u.length; i += 2) {
                      var d = u[i],
                        f = u[i + 1];
                      "style" === d
                        ? ge(a, f)
                        : "dangerouslySetInnerHTML" === d
                          ? de(a, f)
                          : "children" === d
                            ? fe(a, f)
                            : b(a, d, f, c);
                    }
                    switch (s) {
                      case "input":
                        Z(a, l);
                        break;
                      case "textarea":
                        oe(a, l);
                        break;
                      case "select":
                        var p = a._wrapperState.wasMultiple;
                        a._wrapperState.wasMultiple = !!l.multiple;
                        var m = l.value;
                        null != m
                          ? ne(a, !!l.multiple, m, !1)
                          : p !== !!l.multiple &&
                            (null != l.defaultValue
                              ? ne(a, !!l.multiple, l.defaultValue, !0)
                              : ne(a, !!l.multiple, l.multiple ? [] : "", !1));
                    }
                    a[pa] = l;
                  } catch (g) {
                    Eu(e, e.return, g);
                  }
              }
              break;
            case 6:
              if ((gs(t, e), ys(e), 4 & r)) {
                if (null === e.stateNode) throw Error(o(162));
                ((a = e.stateNode), (l = e.memoizedProps));
                try {
                  a.nodeValue = l;
                } catch (g) {
                  Eu(e, e.return, g);
                }
              }
              break;
            case 3:
              if (
                (gs(t, e),
                ys(e),
                4 & r && null !== n && n.memoizedState.isDehydrated)
              )
                try {
                  Vt(t.containerInfo);
                } catch (g) {
                  Eu(e, e.return, g);
                }
              break;
            case 4:
            default:
              (gs(t, e), ys(e));
              break;
            case 13:
              (gs(t, e),
                ys(e),
                8192 & (a = e.child).flags &&
                  ((l = null !== a.memoizedState),
                  (a.stateNode.isHidden = l),
                  !l ||
                    (null !== a.alternate &&
                      null !== a.alternate.memoizedState) ||
                    (Vs = Ge())),
                4 & r && hs(e));
              break;
            case 22:
              if (
                ((d = null !== n && null !== n.memoizedState),
                1 & e.mode
                  ? ((Gi = (c = Gi) || d), gs(t, e), (Gi = c))
                  : gs(t, e),
                ys(e),
                8192 & r)
              ) {
                if (
                  ((c = null !== e.memoizedState),
                  (e.stateNode.isHidden = c) && !d && 0 !== (1 & e.mode))
                )
                  for (Ji = e, d = e.child; null !== d; ) {
                    for (f = Ji = d; null !== Ji; ) {
                      switch (((m = (p = Ji).child), p.tag)) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                          rs(4, p, p.return);
                          break;
                        case 1:
                          es(p, p.return);
                          var h = p.stateNode;
                          if ("function" === typeof h.componentWillUnmount) {
                            ((r = p), (n = p.return));
                            try {
                              ((t = r),
                                (h.props = t.memoizedProps),
                                (h.state = t.memoizedState),
                                h.componentWillUnmount());
                            } catch (g) {
                              Eu(r, n, g);
                            }
                          }
                          break;
                        case 5:
                          es(p, p.return);
                          break;
                        case 22:
                          if (null !== p.memoizedState) {
                            xs(f);
                            continue;
                          }
                      }
                      null !== m ? ((m.return = p), (Ji = m)) : xs(f);
                    }
                    d = d.sibling;
                  }
                e: for (d = null, f = e; ; ) {
                  if (5 === f.tag) {
                    if (null === d) {
                      d = f;
                      try {
                        ((a = f.stateNode),
                          c
                            ? "function" === typeof (l = a.style).setProperty
                              ? l.setProperty("display", "none", "important")
                              : (l.display = "none")
                            : ((s = f.stateNode),
                              (i =
                                void 0 !== (u = f.memoizedProps.style) &&
                                null !== u &&
                                u.hasOwnProperty("display")
                                  ? u.display
                                  : null),
                              (s.style.display = he("display", i))));
                      } catch (g) {
                        Eu(e, e.return, g);
                      }
                    }
                  } else if (6 === f.tag) {
                    if (null === d)
                      try {
                        f.stateNode.nodeValue = c ? "" : f.memoizedProps;
                      } catch (g) {
                        Eu(e, e.return, g);
                      }
                  } else if (
                    ((22 !== f.tag && 23 !== f.tag) ||
                      null === f.memoizedState ||
                      f === e) &&
                    null !== f.child
                  ) {
                    ((f.child.return = f), (f = f.child));
                    continue;
                  }
                  if (f === e) break e;
                  for (; null === f.sibling; ) {
                    if (null === f.return || f.return === e) break e;
                    (d === f && (d = null), (f = f.return));
                  }
                  (d === f && (d = null),
                    (f.sibling.return = f.return),
                    (f = f.sibling));
                }
              }
              break;
            case 19:
              (gs(t, e), ys(e), 4 & r && hs(e));
            case 21:
          }
        }
        function ys(e) {
          var t = e.flags;
          if (2 & t) {
            try {
              e: {
                for (var n = e.return; null !== n; ) {
                  if (is(n)) {
                    var r = n;
                    break e;
                  }
                  n = n.return;
                }
                throw Error(o(160));
              }
              switch (r.tag) {
                case 5:
                  var a = r.stateNode;
                  (32 & r.flags && (fe(a, ""), (r.flags &= -33)),
                    cs(e, ss(e), a));
                  break;
                case 3:
                case 4:
                  var l = r.stateNode.containerInfo;
                  us(e, ss(e), l);
                  break;
                default:
                  throw Error(o(161));
              }
            } catch (i) {
              Eu(e, e.return, i);
            }
            e.flags &= -3;
          }
          4096 & t && (e.flags &= -4097);
        }
        function bs(e, t, n) {
          ((Ji = e), ws(e, t, n));
        }
        function ws(e, t, n) {
          for (var r = 0 !== (1 & e.mode); null !== Ji; ) {
            var a = Ji,
              o = a.child;
            if (22 === a.tag && r) {
              var l = null !== a.memoizedState || Ki;
              if (!l) {
                var i = a.alternate,
                  s = (null !== i && null !== i.memoizedState) || Gi;
                i = Ki;
                var u = Gi;
                if (((Ki = l), (Gi = s) && !u))
                  for (Ji = a; null !== Ji; )
                    ((s = (l = Ji).child),
                      22 === l.tag && null !== l.memoizedState
                        ? Ss(a)
                        : null !== s
                          ? ((s.return = l), (Ji = s))
                          : Ss(a));
                for (; null !== o; ) ((Ji = o), ws(o, t, n), (o = o.sibling));
                ((Ji = a), (Ki = i), (Gi = u));
              }
              ks(e);
            } else
              0 !== (8772 & a.subtreeFlags) && null !== o
                ? ((o.return = a), (Ji = o))
                : ks(e);
          }
        }
        function ks(e) {
          for (; null !== Ji; ) {
            var t = Ji;
            if (0 !== (8772 & t.flags)) {
              var n = t.alternate;
              try {
                if (0 !== (8772 & t.flags))
                  switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Gi || as(5, t);
                      break;
                    case 1:
                      var r = t.stateNode;
                      if (4 & t.flags && !Gi)
                        if (null === n) r.componentDidMount();
                        else {
                          var a =
                            t.elementType === t.type
                              ? n.memoizedProps
                              : vo(t.type, n.memoizedProps);
                          r.componentDidUpdate(
                            a,
                            n.memoizedState,
                            r.__reactInternalSnapshotBeforeUpdate,
                          );
                        }
                      var l = t.updateQueue;
                      null !== l && jo(t, l, r);
                      break;
                    case 3:
                      var i = t.updateQueue;
                      if (null !== i) {
                        if (((n = null), null !== t.child))
                          switch (t.child.tag) {
                            case 5:
                            case 1:
                              n = t.child.stateNode;
                          }
                        jo(t, i, n);
                      }
                      break;
                    case 5:
                      var s = t.stateNode;
                      if (null === n && 4 & t.flags) {
                        n = s;
                        var u = t.memoizedProps;
                        switch (t.type) {
                          case "button":
                          case "input":
                          case "select":
                          case "textarea":
                            u.autoFocus && n.focus();
                            break;
                          case "img":
                            u.src && (n.src = u.src);
                        }
                      }
                      break;
                    case 6:
                    case 4:
                    case 12:
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                      break;
                    case 13:
                      if (null === t.memoizedState) {
                        var c = t.alternate;
                        if (null !== c) {
                          var d = c.memoizedState;
                          if (null !== d) {
                            var f = d.dehydrated;
                            null !== f && Vt(f);
                          }
                        }
                      }
                      break;
                    default:
                      throw Error(o(163));
                  }
                Gi || (512 & t.flags && os(t));
              } catch (p) {
                Eu(t, t.return, p);
              }
            }
            if (t === e) {
              Ji = null;
              break;
            }
            if (null !== (n = t.sibling)) {
              ((n.return = t.return), (Ji = n));
              break;
            }
            Ji = t.return;
          }
        }
        function xs(e) {
          for (; null !== Ji; ) {
            var t = Ji;
            if (t === e) {
              Ji = null;
              break;
            }
            var n = t.sibling;
            if (null !== n) {
              ((n.return = t.return), (Ji = n));
              break;
            }
            Ji = t.return;
          }
        }
        function Ss(e) {
          for (; null !== Ji; ) {
            var t = Ji;
            try {
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  var n = t.return;
                  try {
                    as(4, t);
                  } catch (s) {
                    Eu(t, n, s);
                  }
                  break;
                case 1:
                  var r = t.stateNode;
                  if ("function" === typeof r.componentDidMount) {
                    var a = t.return;
                    try {
                      r.componentDidMount();
                    } catch (s) {
                      Eu(t, a, s);
                    }
                  }
                  var o = t.return;
                  try {
                    os(t);
                  } catch (s) {
                    Eu(t, o, s);
                  }
                  break;
                case 5:
                  var l = t.return;
                  try {
                    os(t);
                  } catch (s) {
                    Eu(t, l, s);
                  }
              }
            } catch (s) {
              Eu(t, t.return, s);
            }
            if (t === e) {
              Ji = null;
              break;
            }
            var i = t.sibling;
            if (null !== i) {
              ((i.return = t.return), (Ji = i));
              break;
            }
            Ji = t.return;
          }
        }
        var _s,
          Es = Math.ceil,
          Cs = w.ReactCurrentDispatcher,
          Ns = w.ReactCurrentOwner,
          Ts = w.ReactCurrentBatchConfig,
          Ps = 0,
          Ms = null,
          Os = null,
          Ls = 0,
          Fs = 0,
          Is = _a(0),
          Ds = 0,
          As = null,
          zs = 0,
          Rs = 0,
          js = 0,
          Us = null,
          Bs = null,
          Vs = 0,
          Hs = 1 / 0,
          Ws = null,
          $s = !1,
          qs = null,
          Qs = null,
          Ys = !1,
          Xs = null,
          Ks = 0,
          Gs = 0,
          Zs = null,
          Js = -1,
          eu = 0;
        function tu() {
          return 0 !== (6 & Ps) ? Ge() : -1 !== Js ? Js : (Js = Ge());
        }
        function nu(e) {
          return 0 === (1 & e.mode)
            ? 1
            : 0 !== (2 & Ps) && 0 !== Ls
              ? Ls & -Ls
              : null !== go.transition
                ? (0 === eu && (eu = ht()), eu)
                : 0 !== (e = bt)
                  ? e
                  : (e = void 0 === (e = window.event) ? 16 : Kt(e.type));
        }
        function ru(e, t, n, r) {
          if (50 < Gs) throw ((Gs = 0), (Zs = null), Error(o(185)));
          (vt(e, n, r),
            (0 !== (2 & Ps) && e === Ms) ||
              (e === Ms && (0 === (2 & Ps) && (Rs |= n), 4 === Ds && su(e, Ls)),
              au(e, r),
              1 === n &&
                0 === Ps &&
                0 === (1 & t.mode) &&
                ((Hs = Ge() + 500), ja && Va())));
        }
        function au(e, t) {
          var n = e.callbackNode;
          !(function (e, t) {
            for (
              var n = e.suspendedLanes,
                r = e.pingedLanes,
                a = e.expirationTimes,
                o = e.pendingLanes;
              0 < o;
            ) {
              var l = 31 - lt(o),
                i = 1 << l,
                s = a[l];
              (-1 === s
                ? (0 !== (i & n) && 0 === (i & r)) || (a[l] = pt(i, t))
                : s <= t && (e.expiredLanes |= i),
                (o &= ~i));
            }
          })(e, t);
          var r = ft(e, e === Ms ? Ls : 0);
          if (0 === r)
            (null !== n && Ye(n),
              (e.callbackNode = null),
              (e.callbackPriority = 0));
          else if (((t = r & -r), e.callbackPriority !== t)) {
            if ((null != n && Ye(n), 1 === t))
              (0 === e.tag
                ? (function (e) {
                    ((ja = !0), Ba(e));
                  })(uu.bind(null, e))
                : Ba(uu.bind(null, e)),
                la(function () {
                  0 === (6 & Ps) && Va();
                }),
                (n = null));
            else {
              switch (wt(r)) {
                case 1:
                  n = Je;
                  break;
                case 4:
                  n = et;
                  break;
                case 16:
                default:
                  n = tt;
                  break;
                case 536870912:
                  n = rt;
              }
              n = Mu(n, ou.bind(null, e));
            }
            ((e.callbackPriority = t), (e.callbackNode = n));
          }
        }
        function ou(e, t) {
          if (((Js = -1), (eu = 0), 0 !== (6 & Ps))) throw Error(o(327));
          var n = e.callbackNode;
          if (Su() && e.callbackNode !== n) return null;
          var r = ft(e, e === Ms ? Ls : 0);
          if (0 === r) return null;
          if (0 !== (30 & r) || 0 !== (r & e.expiredLanes) || t) t = vu(e, r);
          else {
            t = r;
            var a = Ps;
            Ps |= 2;
            var l = hu();
            for (
              (Ms === e && Ls === t) ||
              ((Ws = null), (Hs = Ge() + 500), pu(e, t));
              ;
            )
              try {
                bu();
                break;
              } catch (s) {
                mu(e, s);
              }
            (xo(),
              (Cs.current = l),
              (Ps = a),
              null !== Os ? (t = 0) : ((Ms = null), (Ls = 0), (t = Ds)));
          }
          if (0 !== t) {
            if (
              (2 === t && 0 !== (a = mt(e)) && ((r = a), (t = lu(e, a))),
              1 === t)
            )
              throw ((n = As), pu(e, 0), su(e, r), au(e, Ge()), n);
            if (6 === t) su(e, r);
            else {
              if (
                ((a = e.current.alternate),
                0 === (30 & r) &&
                  !(function (e) {
                    for (var t = e; ; ) {
                      if (16384 & t.flags) {
                        var n = t.updateQueue;
                        if (null !== n && null !== (n = n.stores))
                          for (var r = 0; r < n.length; r++) {
                            var a = n[r],
                              o = a.getSnapshot;
                            a = a.value;
                            try {
                              if (!ir(o(), a)) return !1;
                            } catch (i) {
                              return !1;
                            }
                          }
                      }
                      if (((n = t.child), 16384 & t.subtreeFlags && null !== n))
                        ((n.return = t), (t = n));
                      else {
                        if (t === e) break;
                        for (; null === t.sibling; ) {
                          if (null === t.return || t.return === e) return !0;
                          t = t.return;
                        }
                        ((t.sibling.return = t.return), (t = t.sibling));
                      }
                    }
                    return !0;
                  })(a) &&
                  (2 === (t = vu(e, r)) &&
                    0 !== (l = mt(e)) &&
                    ((r = l), (t = lu(e, l))),
                  1 === t))
              )
                throw ((n = As), pu(e, 0), su(e, r), au(e, Ge()), n);
              switch (((e.finishedWork = a), (e.finishedLanes = r), t)) {
                case 0:
                case 1:
                  throw Error(o(345));
                case 2:
                case 5:
                  xu(e, Bs, Ws);
                  break;
                case 3:
                  if (
                    (su(e, r),
                    (130023424 & r) === r && 10 < (t = Vs + 500 - Ge()))
                  ) {
                    if (0 !== ft(e, 0)) break;
                    if (((a = e.suspendedLanes) & r) !== r) {
                      (tu(), (e.pingedLanes |= e.suspendedLanes & a));
                      break;
                    }
                    e.timeoutHandle = ra(xu.bind(null, e, Bs, Ws), t);
                    break;
                  }
                  xu(e, Bs, Ws);
                  break;
                case 4:
                  if ((su(e, r), (4194240 & r) === r)) break;
                  for (t = e.eventTimes, a = -1; 0 < r; ) {
                    var i = 31 - lt(r);
                    ((l = 1 << i), (i = t[i]) > a && (a = i), (r &= ~l));
                  }
                  if (
                    ((r = a),
                    10 <
                      (r =
                        (120 > (r = Ge() - r)
                          ? 120
                          : 480 > r
                            ? 480
                            : 1080 > r
                              ? 1080
                              : 1920 > r
                                ? 1920
                                : 3e3 > r
                                  ? 3e3
                                  : 4320 > r
                                    ? 4320
                                    : 1960 * Es(r / 1960)) - r))
                  ) {
                    e.timeoutHandle = ra(xu.bind(null, e, Bs, Ws), r);
                    break;
                  }
                  xu(e, Bs, Ws);
                  break;
                default:
                  throw Error(o(329));
              }
            }
          }
          return (au(e, Ge()), e.callbackNode === n ? ou.bind(null, e) : null);
        }
        function lu(e, t) {
          var n = Us;
          return (
            e.current.memoizedState.isDehydrated && (pu(e, t).flags |= 256),
            2 !== (e = vu(e, t)) && ((t = Bs), (Bs = n), null !== t && iu(t)),
            e
          );
        }
        function iu(e) {
          null === Bs ? (Bs = e) : Bs.push.apply(Bs, e);
        }
        function su(e, t) {
          for (
            t &= ~js,
              t &= ~Rs,
              e.suspendedLanes |= t,
              e.pingedLanes &= ~t,
              e = e.expirationTimes;
            0 < t;
          ) {
            var n = 31 - lt(t),
              r = 1 << n;
            ((e[n] = -1), (t &= ~r));
          }
        }
        function uu(e) {
          if (0 !== (6 & Ps)) throw Error(o(327));
          Su();
          var t = ft(e, 0);
          if (0 === (1 & t)) return (au(e, Ge()), null);
          var n = vu(e, t);
          if (0 !== e.tag && 2 === n) {
            var r = mt(e);
            0 !== r && ((t = r), (n = lu(e, r)));
          }
          if (1 === n) throw ((n = As), pu(e, 0), su(e, t), au(e, Ge()), n);
          if (6 === n) throw Error(o(345));
          return (
            (e.finishedWork = e.current.alternate),
            (e.finishedLanes = t),
            xu(e, Bs, Ws),
            au(e, Ge()),
            null
          );
        }
        function cu(e, t) {
          var n = Ps;
          Ps |= 1;
          try {
            return e(t);
          } finally {
            0 === (Ps = n) && ((Hs = Ge() + 500), ja && Va());
          }
        }
        function du(e) {
          null !== Xs && 0 === Xs.tag && 0 === (6 & Ps) && Su();
          var t = Ps;
          Ps |= 1;
          var n = Ts.transition,
            r = bt;
          try {
            if (((Ts.transition = null), (bt = 1), e)) return e();
          } finally {
            ((bt = r), (Ts.transition = n), 0 === (6 & (Ps = t)) && Va());
          }
        }
        function fu() {
          ((Fs = Is.current), Ea(Is));
        }
        function pu(e, t) {
          ((e.finishedWork = null), (e.finishedLanes = 0));
          var n = e.timeoutHandle;
          if ((-1 !== n && ((e.timeoutHandle = -1), aa(n)), null !== Os))
            for (n = Os.return; null !== n; ) {
              var r = n;
              switch ((to(r), r.tag)) {
                case 1:
                  null !== (r = r.type.childContextTypes) &&
                    void 0 !== r &&
                    Fa();
                  break;
                case 3:
                  (ol(), Ea(Pa), Ea(Ta), dl());
                  break;
                case 5:
                  il(r);
                  break;
                case 4:
                  ol();
                  break;
                case 13:
                case 19:
                  Ea(sl);
                  break;
                case 10:
                  So(r.type._context);
                  break;
                case 22:
                case 23:
                  fu();
              }
              n = n.return;
            }
          if (
            ((Ms = e),
            (Os = e = Iu(e.current, null)),
            (Ls = Fs = t),
            (Ds = 0),
            (As = null),
            (js = Rs = zs = 0),
            (Bs = Us = null),
            null !== No)
          ) {
            for (t = 0; t < No.length; t++)
              if (null !== (r = (n = No[t]).interleaved)) {
                n.interleaved = null;
                var a = r.next,
                  o = n.pending;
                if (null !== o) {
                  var l = o.next;
                  ((o.next = a), (r.next = l));
                }
                n.pending = r;
              }
            No = null;
          }
          return e;
        }
        function mu(e, t) {
          for (;;) {
            var n = Os;
            try {
              if ((xo(), (fl.current = li), yl)) {
                for (var r = hl.memoizedState; null !== r; ) {
                  var a = r.queue;
                  (null !== a && (a.pending = null), (r = r.next));
                }
                yl = !1;
              }
              if (
                ((ml = 0),
                (vl = gl = hl = null),
                (bl = !1),
                (wl = 0),
                (Ns.current = null),
                null === n || null === n.return)
              ) {
                ((Ds = 1), (As = t), (Os = null));
                break;
              }
              e: {
                var l = e,
                  i = n.return,
                  s = n,
                  u = t;
                if (
                  ((t = Ls),
                  (s.flags |= 32768),
                  null !== u &&
                    "object" === typeof u &&
                    "function" === typeof u.then)
                ) {
                  var c = u,
                    d = s,
                    f = d.tag;
                  if (0 === (1 & d.mode) && (0 === f || 11 === f || 15 === f)) {
                    var p = d.alternate;
                    p
                      ? ((d.updateQueue = p.updateQueue),
                        (d.memoizedState = p.memoizedState),
                        (d.lanes = p.lanes))
                      : ((d.updateQueue = null), (d.memoizedState = null));
                  }
                  var m = vi(i);
                  if (null !== m) {
                    ((m.flags &= -257),
                      yi(m, i, s, 0, t),
                      1 & m.mode && gi(l, c, t),
                      (u = c));
                    var h = (t = m).updateQueue;
                    if (null === h) {
                      var g = new Set();
                      (g.add(u), (t.updateQueue = g));
                    } else h.add(u);
                    break e;
                  }
                  if (0 === (1 & t)) {
                    (gi(l, c, t), gu());
                    break e;
                  }
                  u = Error(o(426));
                } else if (ao && 1 & s.mode) {
                  var v = vi(i);
                  if (null !== v) {
                    (0 === (65536 & v.flags) && (v.flags |= 256),
                      yi(v, i, s, 0, t),
                      ho(ci(u, s)));
                    break e;
                  }
                }
                ((l = u = ci(u, s)),
                  4 !== Ds && (Ds = 2),
                  null === Us ? (Us = [l]) : Us.push(l),
                  (l = i));
                do {
                  switch (l.tag) {
                    case 3:
                      ((l.flags |= 65536),
                        (t &= -t),
                        (l.lanes |= t),
                        zo(l, mi(0, u, t)));
                      break e;
                    case 1:
                      s = u;
                      var y = l.type,
                        b = l.stateNode;
                      if (
                        0 === (128 & l.flags) &&
                        ("function" === typeof y.getDerivedStateFromError ||
                          (null !== b &&
                            "function" === typeof b.componentDidCatch &&
                            (null === Qs || !Qs.has(b))))
                      ) {
                        ((l.flags |= 65536),
                          (t &= -t),
                          (l.lanes |= t),
                          zo(l, hi(l, s, t)));
                        break e;
                      }
                  }
                  l = l.return;
                } while (null !== l);
              }
              ku(n);
            } catch (w) {
              ((t = w), Os === n && null !== n && (Os = n = n.return));
              continue;
            }
            break;
          }
        }
        function hu() {
          var e = Cs.current;
          return ((Cs.current = li), null === e ? li : e);
        }
        function gu() {
          ((0 !== Ds && 3 !== Ds && 2 !== Ds) || (Ds = 4),
            null === Ms ||
              (0 === (268435455 & zs) && 0 === (268435455 & Rs)) ||
              su(Ms, Ls));
        }
        function vu(e, t) {
          var n = Ps;
          Ps |= 2;
          var r = hu();
          for ((Ms === e && Ls === t) || ((Ws = null), pu(e, t)); ; )
            try {
              yu();
              break;
            } catch (a) {
              mu(e, a);
            }
          if ((xo(), (Ps = n), (Cs.current = r), null !== Os))
            throw Error(o(261));
          return ((Ms = null), (Ls = 0), Ds);
        }
        function yu() {
          for (; null !== Os; ) wu(Os);
        }
        function bu() {
          for (; null !== Os && !Xe(); ) wu(Os);
        }
        function wu(e) {
          var t = _s(e.alternate, e, Fs);
          ((e.memoizedProps = e.pendingProps),
            null === t ? ku(e) : (Os = t),
            (Ns.current = null));
        }
        function ku(e) {
          var t = e;
          do {
            var n = t.alternate;
            if (((e = t.return), 0 === (32768 & t.flags))) {
              if (null !== (n = Yi(n, t, Fs))) return void (Os = n);
            } else {
              if (null !== (n = Xi(n, t)))
                return ((n.flags &= 32767), void (Os = n));
              if (null === e) return ((Ds = 6), void (Os = null));
              ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
            }
            if (null !== (t = t.sibling)) return void (Os = t);
            Os = t = e;
          } while (null !== t);
          0 === Ds && (Ds = 5);
        }
        function xu(e, t, n) {
          var r = bt,
            a = Ts.transition;
          try {
            ((Ts.transition = null),
              (bt = 1),
              (function (e, t, n, r) {
                do {
                  Su();
                } while (null !== Xs);
                if (0 !== (6 & Ps)) throw Error(o(327));
                n = e.finishedWork;
                var a = e.finishedLanes;
                if (null === n) return null;
                if (
                  ((e.finishedWork = null),
                  (e.finishedLanes = 0),
                  n === e.current)
                )
                  throw Error(o(177));
                ((e.callbackNode = null), (e.callbackPriority = 0));
                var l = n.lanes | n.childLanes;
                if (
                  ((function (e, t) {
                    var n = e.pendingLanes & ~t;
                    ((e.pendingLanes = t),
                      (e.suspendedLanes = 0),
                      (e.pingedLanes = 0),
                      (e.expiredLanes &= t),
                      (e.mutableReadLanes &= t),
                      (e.entangledLanes &= t),
                      (t = e.entanglements));
                    var r = e.eventTimes;
                    for (e = e.expirationTimes; 0 < n; ) {
                      var a = 31 - lt(n),
                        o = 1 << a;
                      ((t[a] = 0), (r[a] = -1), (e[a] = -1), (n &= ~o));
                    }
                  })(e, l),
                  e === Ms && ((Os = Ms = null), (Ls = 0)),
                  (0 === (2064 & n.subtreeFlags) && 0 === (2064 & n.flags)) ||
                    Ys ||
                    ((Ys = !0),
                    Mu(tt, function () {
                      return (Su(), null);
                    })),
                  (l = 0 !== (15990 & n.flags)),
                  0 !== (15990 & n.subtreeFlags) || l)
                ) {
                  ((l = Ts.transition), (Ts.transition = null));
                  var i = bt;
                  bt = 1;
                  var s = Ps;
                  ((Ps |= 4),
                    (Ns.current = null),
                    (function (e, t) {
                      if (((ea = Wt), pr((e = fr())))) {
                        if ("selectionStart" in e)
                          var n = {
                            start: e.selectionStart,
                            end: e.selectionEnd,
                          };
                        else
                          e: {
                            var r =
                              (n =
                                ((n = e.ownerDocument) && n.defaultView) ||
                                window).getSelection && n.getSelection();
                            if (r && 0 !== r.rangeCount) {
                              n = r.anchorNode;
                              var a = r.anchorOffset,
                                l = r.focusNode;
                              r = r.focusOffset;
                              try {
                                (n.nodeType, l.nodeType);
                              } catch (k) {
                                n = null;
                                break e;
                              }
                              var i = 0,
                                s = -1,
                                u = -1,
                                c = 0,
                                d = 0,
                                f = e,
                                p = null;
                              t: for (;;) {
                                for (
                                  var m;
                                  f !== n ||
                                    (0 !== a && 3 !== f.nodeType) ||
                                    (s = i + a),
                                    f !== l ||
                                      (0 !== r && 3 !== f.nodeType) ||
                                      (u = i + r),
                                    3 === f.nodeType &&
                                      (i += f.nodeValue.length),
                                    null !== (m = f.firstChild);
                                )
                                  ((p = f), (f = m));
                                for (;;) {
                                  if (f === e) break t;
                                  if (
                                    (p === n && ++c === a && (s = i),
                                    p === l && ++d === r && (u = i),
                                    null !== (m = f.nextSibling))
                                  )
                                    break;
                                  p = (f = p).parentNode;
                                }
                                f = m;
                              }
                              n =
                                -1 === s || -1 === u
                                  ? null
                                  : { start: s, end: u };
                            } else n = null;
                          }
                        n = n || { start: 0, end: 0 };
                      } else n = null;
                      for (
                        ta = { focusedElem: e, selectionRange: n },
                          Wt = !1,
                          Ji = t;
                        null !== Ji;
                      )
                        if (
                          ((e = (t = Ji).child),
                          0 !== (1028 & t.subtreeFlags) && null !== e)
                        )
                          ((e.return = t), (Ji = e));
                        else
                          for (; null !== Ji; ) {
                            t = Ji;
                            try {
                              var h = t.alternate;
                              if (0 !== (1024 & t.flags))
                                switch (t.tag) {
                                  case 0:
                                  case 11:
                                  case 15:
                                  case 5:
                                  case 6:
                                  case 4:
                                  case 17:
                                    break;
                                  case 1:
                                    if (null !== h) {
                                      var g = h.memoizedProps,
                                        v = h.memoizedState,
                                        y = t.stateNode,
                                        b = y.getSnapshotBeforeUpdate(
                                          t.elementType === t.type
                                            ? g
                                            : vo(t.type, g),
                                          v,
                                        );
                                      y.__reactInternalSnapshotBeforeUpdate = b;
                                    }
                                    break;
                                  case 3:
                                    var w = t.stateNode.containerInfo;
                                    1 === w.nodeType
                                      ? (w.textContent = "")
                                      : 9 === w.nodeType &&
                                        w.documentElement &&
                                        w.removeChild(w.documentElement);
                                    break;
                                  default:
                                    throw Error(o(163));
                                }
                            } catch (k) {
                              Eu(t, t.return, k);
                            }
                            if (null !== (e = t.sibling)) {
                              ((e.return = t.return), (Ji = e));
                              break;
                            }
                            Ji = t.return;
                          }
                      ((h = ns), (ns = !1));
                    })(e, n),
                    vs(n, e),
                    mr(ta),
                    (Wt = !!ea),
                    (ta = ea = null),
                    (e.current = n),
                    bs(n, e, a),
                    Ke(),
                    (Ps = s),
                    (bt = i),
                    (Ts.transition = l));
                } else e.current = n;
                if (
                  (Ys && ((Ys = !1), (Xs = e), (Ks = a)),
                  (l = e.pendingLanes),
                  0 === l && (Qs = null),
                  (function (e) {
                    if (ot && "function" === typeof ot.onCommitFiberRoot)
                      try {
                        ot.onCommitFiberRoot(
                          at,
                          e,
                          void 0,
                          128 === (128 & e.current.flags),
                        );
                      } catch (t) {}
                  })(n.stateNode),
                  au(e, Ge()),
                  null !== t)
                )
                  for (r = e.onRecoverableError, n = 0; n < t.length; n++)
                    ((a = t[n]),
                      r(a.value, {
                        componentStack: a.stack,
                        digest: a.digest,
                      }));
                if ($s) throw (($s = !1), (e = qs), (qs = null), e);
                (0 !== (1 & Ks) && 0 !== e.tag && Su(),
                  (l = e.pendingLanes),
                  0 !== (1 & l)
                    ? e === Zs
                      ? Gs++
                      : ((Gs = 0), (Zs = e))
                    : (Gs = 0),
                  Va());
              })(e, t, n, r));
          } finally {
            ((Ts.transition = a), (bt = r));
          }
          return null;
        }
        function Su() {
          if (null !== Xs) {
            var e = wt(Ks),
              t = Ts.transition,
              n = bt;
            try {
              if (((Ts.transition = null), (bt = 16 > e ? 16 : e), null === Xs))
                var r = !1;
              else {
                if (((e = Xs), (Xs = null), (Ks = 0), 0 !== (6 & Ps)))
                  throw Error(o(331));
                var a = Ps;
                for (Ps |= 4, Ji = e.current; null !== Ji; ) {
                  var l = Ji,
                    i = l.child;
                  if (0 !== (16 & Ji.flags)) {
                    var s = l.deletions;
                    if (null !== s) {
                      for (var u = 0; u < s.length; u++) {
                        var c = s[u];
                        for (Ji = c; null !== Ji; ) {
                          var d = Ji;
                          switch (d.tag) {
                            case 0:
                            case 11:
                            case 15:
                              rs(8, d, l);
                          }
                          var f = d.child;
                          if (null !== f) ((f.return = d), (Ji = f));
                          else
                            for (; null !== Ji; ) {
                              var p = (d = Ji).sibling,
                                m = d.return;
                              if ((ls(d), d === c)) {
                                Ji = null;
                                break;
                              }
                              if (null !== p) {
                                ((p.return = m), (Ji = p));
                                break;
                              }
                              Ji = m;
                            }
                        }
                      }
                      var h = l.alternate;
                      if (null !== h) {
                        var g = h.child;
                        if (null !== g) {
                          h.child = null;
                          do {
                            var v = g.sibling;
                            ((g.sibling = null), (g = v));
                          } while (null !== g);
                        }
                      }
                      Ji = l;
                    }
                  }
                  if (0 !== (2064 & l.subtreeFlags) && null !== i)
                    ((i.return = l), (Ji = i));
                  else
                    e: for (; null !== Ji; ) {
                      if (0 !== (2048 & (l = Ji).flags))
                        switch (l.tag) {
                          case 0:
                          case 11:
                          case 15:
                            rs(9, l, l.return);
                        }
                      var y = l.sibling;
                      if (null !== y) {
                        ((y.return = l.return), (Ji = y));
                        break e;
                      }
                      Ji = l.return;
                    }
                }
                var b = e.current;
                for (Ji = b; null !== Ji; ) {
                  var w = (i = Ji).child;
                  if (0 !== (2064 & i.subtreeFlags) && null !== w)
                    ((w.return = i), (Ji = w));
                  else
                    e: for (i = b; null !== Ji; ) {
                      if (0 !== (2048 & (s = Ji).flags))
                        try {
                          switch (s.tag) {
                            case 0:
                            case 11:
                            case 15:
                              as(9, s);
                          }
                        } catch (x) {
                          Eu(s, s.return, x);
                        }
                      if (s === i) {
                        Ji = null;
                        break e;
                      }
                      var k = s.sibling;
                      if (null !== k) {
                        ((k.return = s.return), (Ji = k));
                        break e;
                      }
                      Ji = s.return;
                    }
                }
                if (
                  ((Ps = a),
                  Va(),
                  ot && "function" === typeof ot.onPostCommitFiberRoot)
                )
                  try {
                    ot.onPostCommitFiberRoot(at, e);
                  } catch (x) {}
                r = !0;
              }
              return r;
            } finally {
              ((bt = n), (Ts.transition = t));
            }
          }
          return !1;
        }
        function _u(e, t, n) {
          ((e = Do(e, (t = mi(0, (t = ci(n, t)), 1)), 1)),
            (t = tu()),
            null !== e && (vt(e, 1, t), au(e, t)));
        }
        function Eu(e, t, n) {
          if (3 === e.tag) _u(e, e, n);
          else
            for (; null !== t; ) {
              if (3 === t.tag) {
                _u(t, e, n);
                break;
              }
              if (1 === t.tag) {
                var r = t.stateNode;
                if (
                  "function" === typeof t.type.getDerivedStateFromError ||
                  ("function" === typeof r.componentDidCatch &&
                    (null === Qs || !Qs.has(r)))
                ) {
                  ((t = Do(t, (e = hi(t, (e = ci(n, e)), 1)), 1)),
                    (e = tu()),
                    null !== t && (vt(t, 1, e), au(t, e)));
                  break;
                }
              }
              t = t.return;
            }
        }
        function Cu(e, t, n) {
          var r = e.pingCache;
          (null !== r && r.delete(t),
            (t = tu()),
            (e.pingedLanes |= e.suspendedLanes & n),
            Ms === e &&
              (Ls & n) === n &&
              (4 === Ds ||
              (3 === Ds && (130023424 & Ls) === Ls && 500 > Ge() - Vs)
                ? pu(e, 0)
                : (js |= n)),
            au(e, t));
        }
        function Nu(e, t) {
          0 === t &&
            (0 === (1 & e.mode)
              ? (t = 1)
              : ((t = ct), 0 === (130023424 & (ct <<= 1)) && (ct = 4194304)));
          var n = tu();
          null !== (e = Mo(e, t)) && (vt(e, t, n), au(e, n));
        }
        function Tu(e) {
          var t = e.memoizedState,
            n = 0;
          (null !== t && (n = t.retryLane), Nu(e, n));
        }
        function Pu(e, t) {
          var n = 0;
          switch (e.tag) {
            case 13:
              var r = e.stateNode,
                a = e.memoizedState;
              null !== a && (n = a.retryLane);
              break;
            case 19:
              r = e.stateNode;
              break;
            default:
              throw Error(o(314));
          }
          (null !== r && r.delete(t), Nu(e, n));
        }
        function Mu(e, t) {
          return Qe(e, t);
        }
        function Ou(e, t, n, r) {
          ((this.tag = e),
            (this.key = n),
            (this.sibling =
              this.child =
              this.return =
              this.stateNode =
              this.type =
              this.elementType =
                null),
            (this.index = 0),
            (this.ref = null),
            (this.pendingProps = t),
            (this.dependencies =
              this.memoizedState =
              this.updateQueue =
              this.memoizedProps =
                null),
            (this.mode = r),
            (this.subtreeFlags = this.flags = 0),
            (this.deletions = null),
            (this.childLanes = this.lanes = 0),
            (this.alternate = null));
        }
        function Lu(e, t, n, r) {
          return new Ou(e, t, n, r);
        }
        function Fu(e) {
          return !(!(e = e.prototype) || !e.isReactComponent);
        }
        function Iu(e, t) {
          var n = e.alternate;
          return (
            null === n
              ? (((n = Lu(e.tag, t, e.key, e.mode)).elementType =
                  e.elementType),
                (n.type = e.type),
                (n.stateNode = e.stateNode),
                (n.alternate = e),
                (e.alternate = n))
              : ((n.pendingProps = t),
                (n.type = e.type),
                (n.flags = 0),
                (n.subtreeFlags = 0),
                (n.deletions = null)),
            (n.flags = 14680064 & e.flags),
            (n.childLanes = e.childLanes),
            (n.lanes = e.lanes),
            (n.child = e.child),
            (n.memoizedProps = e.memoizedProps),
            (n.memoizedState = e.memoizedState),
            (n.updateQueue = e.updateQueue),
            (t = e.dependencies),
            (n.dependencies =
              null === t
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext }),
            (n.sibling = e.sibling),
            (n.index = e.index),
            (n.ref = e.ref),
            n
          );
        }
        function Du(e, t, n, r, a, l) {
          var i = 2;
          if (((r = e), "function" === typeof e)) Fu(e) && (i = 1);
          else if ("string" === typeof e) i = 5;
          else
            e: switch (e) {
              case S:
                return Au(n.children, a, l, t);
              case _:
                ((i = 8), (a |= 8));
                break;
              case E:
                return (
                  ((e = Lu(12, n, t, 2 | a)).elementType = E),
                  (e.lanes = l),
                  e
                );
              case P:
                return (
                  ((e = Lu(13, n, t, a)).elementType = P),
                  (e.lanes = l),
                  e
                );
              case M:
                return (
                  ((e = Lu(19, n, t, a)).elementType = M),
                  (e.lanes = l),
                  e
                );
              case F:
                return zu(n, a, l, t);
              default:
                if ("object" === typeof e && null !== e)
                  switch (e.$$typeof) {
                    case C:
                      i = 10;
                      break e;
                    case N:
                      i = 9;
                      break e;
                    case T:
                      i = 11;
                      break e;
                    case O:
                      i = 14;
                      break e;
                    case L:
                      ((i = 16), (r = null));
                      break e;
                  }
                throw Error(o(130, null == e ? e : typeof e, ""));
            }
          return (
            ((t = Lu(i, n, t, a)).elementType = e),
            (t.type = r),
            (t.lanes = l),
            t
          );
        }
        function Au(e, t, n, r) {
          return (((e = Lu(7, e, r, t)).lanes = n), e);
        }
        function zu(e, t, n, r) {
          return (
            ((e = Lu(22, e, r, t)).elementType = F),
            (e.lanes = n),
            (e.stateNode = { isHidden: !1 }),
            e
          );
        }
        function Ru(e, t, n) {
          return (((e = Lu(6, e, null, t)).lanes = n), e);
        }
        function ju(e, t, n) {
          return (
            ((t = Lu(
              4,
              null !== e.children ? e.children : [],
              e.key,
              t,
            )).lanes = n),
            (t.stateNode = {
              containerInfo: e.containerInfo,
              pendingChildren: null,
              implementation: e.implementation,
            }),
            t
          );
        }
        function Uu(e, t, n, r, a) {
          ((this.tag = t),
            (this.containerInfo = e),
            (this.finishedWork =
              this.pingCache =
              this.current =
              this.pendingChildren =
                null),
            (this.timeoutHandle = -1),
            (this.callbackNode = this.pendingContext = this.context = null),
            (this.callbackPriority = 0),
            (this.eventTimes = gt(0)),
            (this.expirationTimes = gt(-1)),
            (this.entangledLanes =
              this.finishedLanes =
              this.mutableReadLanes =
              this.expiredLanes =
              this.pingedLanes =
              this.suspendedLanes =
              this.pendingLanes =
                0),
            (this.entanglements = gt(0)),
            (this.identifierPrefix = r),
            (this.onRecoverableError = a),
            (this.mutableSourceEagerHydrationData = null));
        }
        function Bu(e, t, n, r, a, o, l, i, s) {
          return (
            (e = new Uu(e, t, n, i, s)),
            1 === t ? ((t = 1), !0 === o && (t |= 8)) : (t = 0),
            (o = Lu(3, null, null, t)),
            (e.current = o),
            (o.stateNode = e),
            (o.memoizedState = {
              element: r,
              isDehydrated: n,
              cache: null,
              transitions: null,
              pendingSuspenseBoundaries: null,
            }),
            Lo(o),
            e
          );
        }
        function Vu(e) {
          if (!e) return Na;
          e: {
            if (Ve((e = e._reactInternals)) !== e || 1 !== e.tag)
              throw Error(o(170));
            var t = e;
            do {
              switch (t.tag) {
                case 3:
                  t = t.stateNode.context;
                  break e;
                case 1:
                  if (La(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e;
                  }
              }
              t = t.return;
            } while (null !== t);
            throw Error(o(171));
          }
          if (1 === e.tag) {
            var n = e.type;
            if (La(n)) return Da(e, n, t);
          }
          return t;
        }
        function Hu(e, t, n, r, a, o, l, i, s) {
          return (
            ((e = Bu(n, r, !0, e, 0, o, 0, i, s)).context = Vu(null)),
            (n = e.current),
            ((o = Io((r = tu()), (a = nu(n)))).callback =
              void 0 !== t && null !== t ? t : null),
            Do(n, o, a),
            (e.current.lanes = a),
            vt(e, a, r),
            au(e, r),
            e
          );
        }
        function Wu(e, t, n, r) {
          var a = t.current,
            o = tu(),
            l = nu(a);
          return (
            (n = Vu(n)),
            null === t.context ? (t.context = n) : (t.pendingContext = n),
            ((t = Io(o, l)).payload = { element: e }),
            null !== (r = void 0 === r ? null : r) && (t.callback = r),
            null !== (e = Do(a, t, l)) && (ru(e, a, l, o), Ao(e, a, l)),
            l
          );
        }
        function $u(e) {
          return (e = e.current).child
            ? (e.child.tag, e.child.stateNode)
            : null;
        }
        function qu(e, t) {
          if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
            var n = e.retryLane;
            e.retryLane = 0 !== n && n < t ? n : t;
          }
        }
        function Qu(e, t) {
          (qu(e, t), (e = e.alternate) && qu(e, t));
        }
        _s = function (e, t, n) {
          if (null !== e)
            if (e.memoizedProps !== t.pendingProps || Pa.current) wi = !0;
            else {
              if (0 === (e.lanes & n) && 0 === (128 & t.flags))
                return (
                  (wi = !1),
                  (function (e, t, n) {
                    switch (t.tag) {
                      case 3:
                        (Mi(t), mo());
                        break;
                      case 5:
                        ll(t);
                        break;
                      case 1:
                        La(t.type) && Aa(t);
                        break;
                      case 4:
                        al(t, t.stateNode.containerInfo);
                        break;
                      case 10:
                        var r = t.type._context,
                          a = t.memoizedProps.value;
                        (Ca(yo, r._currentValue), (r._currentValue = a));
                        break;
                      case 13:
                        if (null !== (r = t.memoizedState))
                          return null !== r.dehydrated
                            ? (Ca(sl, 1 & sl.current), (t.flags |= 128), null)
                            : 0 !== (n & t.child.childLanes)
                              ? Ri(e, t, n)
                              : (Ca(sl, 1 & sl.current),
                                null !== (e = $i(e, t, n)) ? e.sibling : null);
                        Ca(sl, 1 & sl.current);
                        break;
                      case 19:
                        if (
                          ((r = 0 !== (n & t.childLanes)),
                          0 !== (128 & e.flags))
                        ) {
                          if (r) return Hi(e, t, n);
                          t.flags |= 128;
                        }
                        if (
                          (null !== (a = t.memoizedState) &&
                            ((a.rendering = null),
                            (a.tail = null),
                            (a.lastEffect = null)),
                          Ca(sl, sl.current),
                          r)
                        )
                          break;
                        return null;
                      case 22:
                      case 23:
                        return ((t.lanes = 0), Ei(e, t, n));
                    }
                    return $i(e, t, n);
                  })(e, t, n)
                );
              wi = 0 !== (131072 & e.flags);
            }
          else
            ((wi = !1), ao && 0 !== (1048576 & t.flags) && Ja(t, qa, t.index));
          switch (((t.lanes = 0), t.tag)) {
            case 2:
              var r = t.type;
              (Wi(e, t), (e = t.pendingProps));
              var a = Oa(t, Ta.current);
              (Eo(t, n), (a = _l(null, t, r, e, a, n)));
              var l = El();
              return (
                (t.flags |= 1),
                "object" === typeof a &&
                null !== a &&
                "function" === typeof a.render &&
                void 0 === a.$$typeof
                  ? ((t.tag = 1),
                    (t.memoizedState = null),
                    (t.updateQueue = null),
                    La(r) ? ((l = !0), Aa(t)) : (l = !1),
                    (t.memoizedState =
                      null !== a.state && void 0 !== a.state ? a.state : null),
                    Lo(t),
                    (a.updater = Vo),
                    (t.stateNode = a),
                    (a._reactInternals = t),
                    qo(t, r, e, n),
                    (t = Pi(null, t, r, !0, l, n)))
                  : ((t.tag = 0),
                    ao && l && eo(t),
                    ki(null, t, a, n),
                    (t = t.child)),
                t
              );
            case 16:
              r = t.elementType;
              e: {
                switch (
                  (Wi(e, t),
                  (e = t.pendingProps),
                  (r = (a = r._init)(r._payload)),
                  (t.type = r),
                  (a = t.tag =
                    (function (e) {
                      if ("function" === typeof e) return Fu(e) ? 1 : 0;
                      if (void 0 !== e && null !== e) {
                        if ((e = e.$$typeof) === T) return 11;
                        if (e === O) return 14;
                      }
                      return 2;
                    })(r)),
                  (e = vo(r, e)),
                  a)
                ) {
                  case 0:
                    t = Ni(null, t, r, e, n);
                    break e;
                  case 1:
                    t = Ti(null, t, r, e, n);
                    break e;
                  case 11:
                    t = xi(null, t, r, e, n);
                    break e;
                  case 14:
                    t = Si(null, t, r, vo(r.type, e), n);
                    break e;
                }
                throw Error(o(306, r, ""));
              }
              return t;
            case 0:
              return (
                (r = t.type),
                (a = t.pendingProps),
                Ni(e, t, r, (a = t.elementType === r ? a : vo(r, a)), n)
              );
            case 1:
              return (
                (r = t.type),
                (a = t.pendingProps),
                Ti(e, t, r, (a = t.elementType === r ? a : vo(r, a)), n)
              );
            case 3:
              e: {
                if ((Mi(t), null === e)) throw Error(o(387));
                ((r = t.pendingProps),
                  (a = (l = t.memoizedState).element),
                  Fo(e, t),
                  Ro(t, r, null, n));
                var i = t.memoizedState;
                if (((r = i.element), l.isDehydrated)) {
                  if (
                    ((l = {
                      element: r,
                      isDehydrated: !1,
                      cache: i.cache,
                      pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                      transitions: i.transitions,
                    }),
                    (t.updateQueue.baseState = l),
                    (t.memoizedState = l),
                    256 & t.flags)
                  ) {
                    t = Oi(e, t, r, n, (a = ci(Error(o(423)), t)));
                    break e;
                  }
                  if (r !== a) {
                    t = Oi(e, t, r, n, (a = ci(Error(o(424)), t)));
                    break e;
                  }
                  for (
                    ro = ua(t.stateNode.containerInfo.firstChild),
                      no = t,
                      ao = !0,
                      oo = null,
                      n = Zo(t, null, r, n),
                      t.child = n;
                    n;
                  )
                    ((n.flags = (-3 & n.flags) | 4096), (n = n.sibling));
                } else {
                  if ((mo(), r === a)) {
                    t = $i(e, t, n);
                    break e;
                  }
                  ki(e, t, r, n);
                }
                t = t.child;
              }
              return t;
            case 5:
              return (
                ll(t),
                null === e && uo(t),
                (r = t.type),
                (a = t.pendingProps),
                (l = null !== e ? e.memoizedProps : null),
                (i = a.children),
                na(r, a)
                  ? (i = null)
                  : null !== l && na(r, l) && (t.flags |= 32),
                Ci(e, t),
                ki(e, t, i, n),
                t.child
              );
            case 6:
              return (null === e && uo(t), null);
            case 13:
              return Ri(e, t, n);
            case 4:
              return (
                al(t, t.stateNode.containerInfo),
                (r = t.pendingProps),
                null === e ? (t.child = Go(t, null, r, n)) : ki(e, t, r, n),
                t.child
              );
            case 11:
              return (
                (r = t.type),
                (a = t.pendingProps),
                xi(e, t, r, (a = t.elementType === r ? a : vo(r, a)), n)
              );
            case 7:
              return (ki(e, t, t.pendingProps, n), t.child);
            case 8:
            case 12:
              return (ki(e, t, t.pendingProps.children, n), t.child);
            case 10:
              e: {
                if (
                  ((r = t.type._context),
                  (a = t.pendingProps),
                  (l = t.memoizedProps),
                  (i = a.value),
                  Ca(yo, r._currentValue),
                  (r._currentValue = i),
                  null !== l)
                )
                  if (ir(l.value, i)) {
                    if (l.children === a.children && !Pa.current) {
                      t = $i(e, t, n);
                      break e;
                    }
                  } else
                    for (
                      null !== (l = t.child) && (l.return = t);
                      null !== l;
                    ) {
                      var s = l.dependencies;
                      if (null !== s) {
                        i = l.child;
                        for (var u = s.firstContext; null !== u; ) {
                          if (u.context === r) {
                            if (1 === l.tag) {
                              (u = Io(-1, n & -n)).tag = 2;
                              var c = l.updateQueue;
                              if (null !== c) {
                                var d = (c = c.shared).pending;
                                (null === d
                                  ? (u.next = u)
                                  : ((u.next = d.next), (d.next = u)),
                                  (c.pending = u));
                              }
                            }
                            ((l.lanes |= n),
                              null !== (u = l.alternate) && (u.lanes |= n),
                              _o(l.return, n, t),
                              (s.lanes |= n));
                            break;
                          }
                          u = u.next;
                        }
                      } else if (10 === l.tag)
                        i = l.type === t.type ? null : l.child;
                      else if (18 === l.tag) {
                        if (null === (i = l.return)) throw Error(o(341));
                        ((i.lanes |= n),
                          null !== (s = i.alternate) && (s.lanes |= n),
                          _o(i, n, t),
                          (i = l.sibling));
                      } else i = l.child;
                      if (null !== i) i.return = l;
                      else
                        for (i = l; null !== i; ) {
                          if (i === t) {
                            i = null;
                            break;
                          }
                          if (null !== (l = i.sibling)) {
                            ((l.return = i.return), (i = l));
                            break;
                          }
                          i = i.return;
                        }
                      l = i;
                    }
                (ki(e, t, a.children, n), (t = t.child));
              }
              return t;
            case 9:
              return (
                (a = t.type),
                (r = t.pendingProps.children),
                Eo(t, n),
                (r = r((a = Co(a)))),
                (t.flags |= 1),
                ki(e, t, r, n),
                t.child
              );
            case 14:
              return (
                (a = vo((r = t.type), t.pendingProps)),
                Si(e, t, r, (a = vo(r.type, a)), n)
              );
            case 15:
              return _i(e, t, t.type, t.pendingProps, n);
            case 17:
              return (
                (r = t.type),
                (a = t.pendingProps),
                (a = t.elementType === r ? a : vo(r, a)),
                Wi(e, t),
                (t.tag = 1),
                La(r) ? ((e = !0), Aa(t)) : (e = !1),
                Eo(t, n),
                Wo(t, r, a),
                qo(t, r, a, n),
                Pi(null, t, r, !0, e, n)
              );
            case 19:
              return Hi(e, t, n);
            case 22:
              return Ei(e, t, n);
          }
          throw Error(o(156, t.tag));
        };
        var Yu =
          "function" === typeof reportError
            ? reportError
            : function (e) {
                console.error(e);
              };
        function Xu(e) {
          this._internalRoot = e;
        }
        function Ku(e) {
          this._internalRoot = e;
        }
        function Gu(e) {
          return !(
            !e ||
            (1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
          );
        }
        function Zu(e) {
          return !(
            !e ||
            (1 !== e.nodeType &&
              9 !== e.nodeType &&
              11 !== e.nodeType &&
              (8 !== e.nodeType ||
                " react-mount-point-unstable " !== e.nodeValue))
          );
        }
        function Ju() {}
        function ec(e, t, n, r, a) {
          var o = n._reactRootContainer;
          if (o) {
            var l = o;
            if ("function" === typeof a) {
              var i = a;
              a = function () {
                var e = $u(l);
                i.call(e);
              };
            }
            Wu(t, l, e, a);
          } else
            l = (function (e, t, n, r, a) {
              if (a) {
                if ("function" === typeof r) {
                  var o = r;
                  r = function () {
                    var e = $u(l);
                    o.call(e);
                  };
                }
                var l = Hu(t, r, e, 0, null, !1, 0, "", Ju);
                return (
                  (e._reactRootContainer = l),
                  (e[ma] = l.current),
                  Vr(8 === e.nodeType ? e.parentNode : e),
                  du(),
                  l
                );
              }
              for (; (a = e.lastChild); ) e.removeChild(a);
              if ("function" === typeof r) {
                var i = r;
                r = function () {
                  var e = $u(s);
                  i.call(e);
                };
              }
              var s = Bu(e, 0, !1, null, 0, !1, 0, "", Ju);
              return (
                (e._reactRootContainer = s),
                (e[ma] = s.current),
                Vr(8 === e.nodeType ? e.parentNode : e),
                du(function () {
                  Wu(t, s, n, r);
                }),
                s
              );
            })(n, t, e, a, r);
          return $u(l);
        }
        ((Ku.prototype.render = Xu.prototype.render =
          function (e) {
            var t = this._internalRoot;
            if (null === t) throw Error(o(409));
            Wu(e, t, null, null);
          }),
          (Ku.prototype.unmount = Xu.prototype.unmount =
            function () {
              var e = this._internalRoot;
              if (null !== e) {
                this._internalRoot = null;
                var t = e.containerInfo;
                (du(function () {
                  Wu(null, e, null, null);
                }),
                  (t[ma] = null));
              }
            }),
          (Ku.prototype.unstable_scheduleHydration = function (e) {
            if (e) {
              var t = _t();
              e = { blockedOn: null, target: e, priority: t };
              for (
                var n = 0;
                n < Ft.length && 0 !== t && t < Ft[n].priority;
                n++
              );
              (Ft.splice(n, 0, e), 0 === n && zt(e));
            }
          }),
          (kt = function (e) {
            switch (e.tag) {
              case 3:
                var t = e.stateNode;
                if (t.current.memoizedState.isDehydrated) {
                  var n = dt(t.pendingLanes);
                  0 !== n &&
                    (yt(t, 1 | n),
                    au(t, Ge()),
                    0 === (6 & Ps) && ((Hs = Ge() + 500), Va()));
                }
                break;
              case 13:
                (du(function () {
                  var t = Mo(e, 1);
                  if (null !== t) {
                    var n = tu();
                    ru(t, e, 1, n);
                  }
                }),
                  Qu(e, 1));
            }
          }),
          (xt = function (e) {
            if (13 === e.tag) {
              var t = Mo(e, 134217728);
              if (null !== t) ru(t, e, 134217728, tu());
              Qu(e, 134217728);
            }
          }),
          (St = function (e) {
            if (13 === e.tag) {
              var t = nu(e),
                n = Mo(e, t);
              if (null !== n) ru(n, e, t, tu());
              Qu(e, t);
            }
          }),
          (_t = function () {
            return bt;
          }),
          (Et = function (e, t) {
            var n = bt;
            try {
              return ((bt = e), t());
            } finally {
              bt = n;
            }
          }),
          (xe = function (e, t, n) {
            switch (t) {
              case "input":
                if ((Z(e, n), (t = n.name), "radio" === n.type && null != t)) {
                  for (n = e; n.parentNode; ) n = n.parentNode;
                  for (
                    n = n.querySelectorAll(
                      "input[name=" +
                        JSON.stringify("" + t) +
                        '][type="radio"]',
                    ),
                      t = 0;
                    t < n.length;
                    t++
                  ) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                      var a = ka(r);
                      if (!a) throw Error(o(90));
                      (Q(r), Z(r, a));
                    }
                  }
                }
                break;
              case "textarea":
                oe(e, n);
                break;
              case "select":
                null != (t = n.value) && ne(e, !!n.multiple, t, !1);
            }
          }),
          (Te = cu),
          (Pe = du));
        var tc = {
            usingClientEntryPoint: !1,
            Events: [ba, wa, ka, Ce, Ne, cu],
          },
          nc = {
            findFiberByHostInstance: ya,
            bundleType: 0,
            version: "18.2.0",
            rendererPackageName: "react-dom",
          },
          rc = {
            bundleType: nc.bundleType,
            version: nc.version,
            rendererPackageName: nc.rendererPackageName,
            rendererConfig: nc.rendererConfig,
            overrideHookState: null,
            overrideHookStateDeletePath: null,
            overrideHookStateRenamePath: null,
            overrideProps: null,
            overridePropsDeletePath: null,
            overridePropsRenamePath: null,
            setErrorHandler: null,
            setSuspenseHandler: null,
            scheduleUpdate: null,
            currentDispatcherRef: w.ReactCurrentDispatcher,
            findHostInstanceByFiber: function (e) {
              return null === (e = $e(e)) ? null : e.stateNode;
            },
            findFiberByHostInstance:
              nc.findFiberByHostInstance ||
              function () {
                return null;
              },
            findHostInstancesForRefresh: null,
            scheduleRefresh: null,
            scheduleRoot: null,
            setRefreshHandler: null,
            getCurrentFiber: null,
            reconcilerVersion: "18.2.0-next-9e3b772b8-20220608",
          };
        if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
          var ac = __REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (!ac.isDisabled && ac.supportsFiber)
            try {
              ((at = ac.inject(rc)), (ot = ac));
            } catch (ce) {}
        }
        ((t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tc),
          (t.createPortal = function (e, t) {
            var n =
              2 < arguments.length && void 0 !== arguments[2]
                ? arguments[2]
                : null;
            if (!Gu(t)) throw Error(o(200));
            return (function (e, t, n) {
              var r =
                3 < arguments.length && void 0 !== arguments[3]
                  ? arguments[3]
                  : null;
              return {
                $$typeof: x,
                key: null == r ? null : "" + r,
                children: e,
                containerInfo: t,
                implementation: n,
              };
            })(e, t, null, n);
          }),
          (t.createRoot = function (e, t) {
            if (!Gu(e)) throw Error(o(299));
            var n = !1,
              r = "",
              a = Yu;
            return (
              null !== t &&
                void 0 !== t &&
                (!0 === t.unstable_strictMode && (n = !0),
                void 0 !== t.identifierPrefix && (r = t.identifierPrefix),
                void 0 !== t.onRecoverableError && (a = t.onRecoverableError)),
              (t = Bu(e, 1, !1, null, 0, n, 0, r, a)),
              (e[ma] = t.current),
              Vr(8 === e.nodeType ? e.parentNode : e),
              new Xu(t)
            );
          }),
          (t.findDOMNode = function (e) {
            if (null == e) return null;
            if (1 === e.nodeType) return e;
            var t = e._reactInternals;
            if (void 0 === t) {
              if ("function" === typeof e.render) throw Error(o(188));
              throw ((e = Object.keys(e).join(",")), Error(o(268, e)));
            }
            return (e = null === (e = $e(t)) ? null : e.stateNode);
          }),
          (t.flushSync = function (e) {
            return du(e);
          }),
          (t.hydrate = function (e, t, n) {
            if (!Zu(t)) throw Error(o(200));
            return ec(null, e, t, !0, n);
          }),
          (t.hydrateRoot = function (e, t, n) {
            if (!Gu(e)) throw Error(o(405));
            var r = (null != n && n.hydratedSources) || null,
              a = !1,
              l = "",
              i = Yu;
            if (
              (null !== n &&
                void 0 !== n &&
                (!0 === n.unstable_strictMode && (a = !0),
                void 0 !== n.identifierPrefix && (l = n.identifierPrefix),
                void 0 !== n.onRecoverableError && (i = n.onRecoverableError)),
              (t = Hu(t, null, e, 1, null != n ? n : null, a, 0, l, i)),
              (e[ma] = t.current),
              Vr(e),
              r)
            )
              for (e = 0; e < r.length; e++)
                ((a = (a = (n = r[e])._getVersion)(n._source)),
                  null == t.mutableSourceEagerHydrationData
                    ? (t.mutableSourceEagerHydrationData = [n, a])
                    : t.mutableSourceEagerHydrationData.push(n, a));
            return new Ku(t);
          }),
          (t.render = function (e, t, n) {
            if (!Zu(t)) throw Error(o(200));
            return ec(null, e, t, !1, n);
          }),
          (t.unmountComponentAtNode = function (e) {
            if (!Zu(e)) throw Error(o(40));
            return (
              !!e._reactRootContainer &&
              (du(function () {
                ec(null, null, e, !1, function () {
                  ((e._reactRootContainer = null), (e[ma] = null));
                });
              }),
              !0)
            );
          }),
          (t.unstable_batchedUpdates = cu),
          (t.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
            if (!Zu(n)) throw Error(o(200));
            if (null == e || void 0 === e._reactInternals) throw Error(o(38));
            return ec(e, t, n, !1, r);
          }),
          (t.version = "18.2.0-next-9e3b772b8-20220608"));
      },
      352: (e, t, n) => {
        "use strict";
        var r = n(119);
        ((t.createRoot = r.createRoot), (t.hydrateRoot = r.hydrateRoot));
      },
      119: (e, t, n) => {
        "use strict";
        (!(function e() {
          if (
            "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
            "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
          )
            try {
              __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
            } catch (t) {
              console.error(t);
            }
        })(),
          (e.exports = n(345)));
      },
      676: (e, t, n) => {
        "use strict";
        function r(e, t, n, r, a, o, l) {
          ((this.acceptsBooleans = 2 === t || 3 === t || 4 === t),
            (this.attributeName = r),
            (this.attributeNamespace = a),
            (this.mustUseProperty = n),
            (this.propertyName = e),
            (this.type = t),
            (this.sanitizeURL = o),
            (this.removeEmptyString = l));
        }
        const a = {};
        ([
          "children",
          "dangerouslySetInnerHTML",
          "defaultValue",
          "defaultChecked",
          "innerHTML",
          "suppressContentEditableWarning",
          "suppressHydrationWarning",
          "style",
        ].forEach((e) => {
          a[e] = new r(e, 0, !1, e, null, !1, !1);
        }),
          [
            ["acceptCharset", "accept-charset"],
            ["className", "class"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
          ].forEach((e) => {
            let [t, n] = e;
            a[t] = new r(t, 1, !1, n, null, !1, !1);
          }),
          ["contentEditable", "draggable", "spellCheck", "value"].forEach(
            (e) => {
              a[e] = new r(e, 2, !1, e.toLowerCase(), null, !1, !1);
            },
          ),
          [
            "autoReverse",
            "externalResourcesRequired",
            "focusable",
            "preserveAlpha",
          ].forEach((e) => {
            a[e] = new r(e, 2, !1, e, null, !1, !1);
          }),
          [
            "allowFullScreen",
            "async",
            "autoFocus",
            "autoPlay",
            "controls",
            "default",
            "defer",
            "disabled",
            "disablePictureInPicture",
            "disableRemotePlayback",
            "formNoValidate",
            "hidden",
            "loop",
            "noModule",
            "noValidate",
            "open",
            "playsInline",
            "readOnly",
            "required",
            "reversed",
            "scoped",
            "seamless",
            "itemScope",
          ].forEach((e) => {
            a[e] = new r(e, 3, !1, e.toLowerCase(), null, !1, !1);
          }),
          ["checked", "multiple", "muted", "selected"].forEach((e) => {
            a[e] = new r(e, 3, !0, e, null, !1, !1);
          }),
          ["capture", "download"].forEach((e) => {
            a[e] = new r(e, 4, !1, e, null, !1, !1);
          }),
          ["cols", "rows", "size", "span"].forEach((e) => {
            a[e] = new r(e, 6, !1, e, null, !1, !1);
          }),
          ["rowSpan", "start"].forEach((e) => {
            a[e] = new r(e, 5, !1, e.toLowerCase(), null, !1, !1);
          }));
        const o = /[\-\:]([a-z])/g,
          l = (e) => e[1].toUpperCase();
        ([
          "accent-height",
          "alignment-baseline",
          "arabic-form",
          "baseline-shift",
          "cap-height",
          "clip-path",
          "clip-rule",
          "color-interpolation",
          "color-interpolation-filters",
          "color-profile",
          "color-rendering",
          "dominant-baseline",
          "enable-background",
          "fill-opacity",
          "fill-rule",
          "flood-color",
          "flood-opacity",
          "font-family",
          "font-size",
          "font-size-adjust",
          "font-stretch",
          "font-style",
          "font-variant",
          "font-weight",
          "glyph-name",
          "glyph-orientation-horizontal",
          "glyph-orientation-vertical",
          "horiz-adv-x",
          "horiz-origin-x",
          "image-rendering",
          "letter-spacing",
          "lighting-color",
          "marker-end",
          "marker-mid",
          "marker-start",
          "overline-position",
          "overline-thickness",
          "paint-order",
          "panose-1",
          "pointer-events",
          "rendering-intent",
          "shape-rendering",
          "stop-color",
          "stop-opacity",
          "strikethrough-position",
          "strikethrough-thickness",
          "stroke-dasharray",
          "stroke-dashoffset",
          "stroke-linecap",
          "stroke-linejoin",
          "stroke-miterlimit",
          "stroke-opacity",
          "stroke-width",
          "text-anchor",
          "text-decoration",
          "text-rendering",
          "underline-position",
          "underline-thickness",
          "unicode-bidi",
          "unicode-range",
          "units-per-em",
          "v-alphabetic",
          "v-hanging",
          "v-ideographic",
          "v-mathematical",
          "vector-effect",
          "vert-adv-y",
          "vert-origin-x",
          "vert-origin-y",
          "word-spacing",
          "writing-mode",
          "xmlns:xlink",
          "x-height",
        ].forEach((e) => {
          const t = e.replace(o, l);
          a[t] = new r(t, 1, !1, e, null, !1, !1);
        }),
          [
            "xlink:actuate",
            "xlink:arcrole",
            "xlink:role",
            "xlink:show",
            "xlink:title",
            "xlink:type",
          ].forEach((e) => {
            const t = e.replace(o, l);
            a[t] = new r(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
          }),
          ["xml:base", "xml:lang", "xml:space"].forEach((e) => {
            const t = e.replace(o, l);
            a[t] = new r(
              t,
              1,
              !1,
              e,
              "http://www.w3.org/XML/1998/namespace",
              !1,
              !1,
            );
          }),
          ["tabIndex", "crossOrigin"].forEach((e) => {
            a[e] = new r(e, 1, !1, e.toLowerCase(), null, !1, !1);
          }));
        ((a.xlinkHref = new r(
          "xlinkHref",
          1,
          !1,
          "xlink:href",
          "http://www.w3.org/1999/xlink",
          !0,
          !1,
        )),
          ["src", "href", "action", "formAction"].forEach((e) => {
            a[e] = new r(e, 1, !1, e.toLowerCase(), null, !0, !0);
          }));
        const { CAMELCASE: i, SAME: s, possibleStandardNames: u } = n(569),
          c = RegExp.prototype.test.bind(
            new RegExp(
              "^(data|aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
            ),
          ),
          d = Object.keys(u).reduce((e, t) => {
            const n = u[t];
            return (
              n === s
                ? (e[t] = t)
                : n === i
                  ? (e[t.toLowerCase()] = t)
                  : (e[t] = n),
              e
            );
          }, {});
        ((t.BOOLEAN = 3),
          (t.BOOLEANISH_STRING = 2),
          (t.NUMERIC = 5),
          (t.OVERLOADED_BOOLEAN = 4),
          (t.POSITIVE_NUMERIC = 6),
          (t.RESERVED = 0),
          (t.STRING = 1),
          (t.getPropertyInfo = function (e) {
            return a.hasOwnProperty(e) ? a[e] : null;
          }),
          (t.isCustomAttribute = c),
          (t.possibleStandardNames = d));
      },
      569: (e, t) => {
        t.SAME = 0;
        ((t.CAMELCASE = 1),
          (t.possibleStandardNames = {
            accept: 0,
            acceptCharset: 1,
            "accept-charset": "acceptCharset",
            accessKey: 1,
            action: 0,
            allowFullScreen: 1,
            alt: 0,
            as: 0,
            async: 0,
            autoCapitalize: 1,
            autoComplete: 1,
            autoCorrect: 1,
            autoFocus: 1,
            autoPlay: 1,
            autoSave: 1,
            capture: 0,
            cellPadding: 1,
            cellSpacing: 1,
            challenge: 0,
            charSet: 1,
            checked: 0,
            children: 0,
            cite: 0,
            class: "className",
            classID: 1,
            className: 1,
            cols: 0,
            colSpan: 1,
            content: 0,
            contentEditable: 1,
            contextMenu: 1,
            controls: 0,
            controlsList: 1,
            coords: 0,
            crossOrigin: 1,
            dangerouslySetInnerHTML: 1,
            data: 0,
            dateTime: 1,
            default: 0,
            defaultChecked: 1,
            defaultValue: 1,
            defer: 0,
            dir: 0,
            disabled: 0,
            disablePictureInPicture: 1,
            disableRemotePlayback: 1,
            download: 0,
            draggable: 0,
            encType: 1,
            enterKeyHint: 1,
            for: "htmlFor",
            form: 0,
            formMethod: 1,
            formAction: 1,
            formEncType: 1,
            formNoValidate: 1,
            formTarget: 1,
            frameBorder: 1,
            headers: 0,
            height: 0,
            hidden: 0,
            high: 0,
            href: 0,
            hrefLang: 1,
            htmlFor: 1,
            httpEquiv: 1,
            "http-equiv": "httpEquiv",
            icon: 0,
            id: 0,
            innerHTML: 1,
            inputMode: 1,
            integrity: 0,
            is: 0,
            itemID: 1,
            itemProp: 1,
            itemRef: 1,
            itemScope: 1,
            itemType: 1,
            keyParams: 1,
            keyType: 1,
            kind: 0,
            label: 0,
            lang: 0,
            list: 0,
            loop: 0,
            low: 0,
            manifest: 0,
            marginWidth: 1,
            marginHeight: 1,
            max: 0,
            maxLength: 1,
            media: 0,
            mediaGroup: 1,
            method: 0,
            min: 0,
            minLength: 1,
            multiple: 0,
            muted: 0,
            name: 0,
            noModule: 1,
            nonce: 0,
            noValidate: 1,
            open: 0,
            optimum: 0,
            pattern: 0,
            placeholder: 0,
            playsInline: 1,
            poster: 0,
            preload: 0,
            profile: 0,
            radioGroup: 1,
            readOnly: 1,
            referrerPolicy: 1,
            rel: 0,
            required: 0,
            reversed: 0,
            role: 0,
            rows: 0,
            rowSpan: 1,
            sandbox: 0,
            scope: 0,
            scoped: 0,
            scrolling: 0,
            seamless: 0,
            selected: 0,
            shape: 0,
            size: 0,
            sizes: 0,
            span: 0,
            spellCheck: 1,
            src: 0,
            srcDoc: 1,
            srcLang: 1,
            srcSet: 1,
            start: 0,
            step: 0,
            style: 0,
            summary: 0,
            tabIndex: 1,
            target: 0,
            title: 0,
            type: 0,
            useMap: 1,
            value: 0,
            width: 0,
            wmode: 0,
            wrap: 0,
            about: 0,
            accentHeight: 1,
            "accent-height": "accentHeight",
            accumulate: 0,
            additive: 0,
            alignmentBaseline: 1,
            "alignment-baseline": "alignmentBaseline",
            allowReorder: 1,
            alphabetic: 0,
            amplitude: 0,
            arabicForm: 1,
            "arabic-form": "arabicForm",
            ascent: 0,
            attributeName: 1,
            attributeType: 1,
            autoReverse: 1,
            azimuth: 0,
            baseFrequency: 1,
            baselineShift: 1,
            "baseline-shift": "baselineShift",
            baseProfile: 1,
            bbox: 0,
            begin: 0,
            bias: 0,
            by: 0,
            calcMode: 1,
            capHeight: 1,
            "cap-height": "capHeight",
            clip: 0,
            clipPath: 1,
            "clip-path": "clipPath",
            clipPathUnits: 1,
            clipRule: 1,
            "clip-rule": "clipRule",
            color: 0,
            colorInterpolation: 1,
            "color-interpolation": "colorInterpolation",
            colorInterpolationFilters: 1,
            "color-interpolation-filters": "colorInterpolationFilters",
            colorProfile: 1,
            "color-profile": "colorProfile",
            colorRendering: 1,
            "color-rendering": "colorRendering",
            contentScriptType: 1,
            contentStyleType: 1,
            cursor: 0,
            cx: 0,
            cy: 0,
            d: 0,
            datatype: 0,
            decelerate: 0,
            descent: 0,
            diffuseConstant: 1,
            direction: 0,
            display: 0,
            divisor: 0,
            dominantBaseline: 1,
            "dominant-baseline": "dominantBaseline",
            dur: 0,
            dx: 0,
            dy: 0,
            edgeMode: 1,
            elevation: 0,
            enableBackground: 1,
            "enable-background": "enableBackground",
            end: 0,
            exponent: 0,
            externalResourcesRequired: 1,
            fill: 0,
            fillOpacity: 1,
            "fill-opacity": "fillOpacity",
            fillRule: 1,
            "fill-rule": "fillRule",
            filter: 0,
            filterRes: 1,
            filterUnits: 1,
            floodOpacity: 1,
            "flood-opacity": "floodOpacity",
            floodColor: 1,
            "flood-color": "floodColor",
            focusable: 0,
            fontFamily: 1,
            "font-family": "fontFamily",
            fontSize: 1,
            "font-size": "fontSize",
            fontSizeAdjust: 1,
            "font-size-adjust": "fontSizeAdjust",
            fontStretch: 1,
            "font-stretch": "fontStretch",
            fontStyle: 1,
            "font-style": "fontStyle",
            fontVariant: 1,
            "font-variant": "fontVariant",
            fontWeight: 1,
            "font-weight": "fontWeight",
            format: 0,
            from: 0,
            fx: 0,
            fy: 0,
            g1: 0,
            g2: 0,
            glyphName: 1,
            "glyph-name": "glyphName",
            glyphOrientationHorizontal: 1,
            "glyph-orientation-horizontal": "glyphOrientationHorizontal",
            glyphOrientationVertical: 1,
            "glyph-orientation-vertical": "glyphOrientationVertical",
            glyphRef: 1,
            gradientTransform: 1,
            gradientUnits: 1,
            hanging: 0,
            horizAdvX: 1,
            "horiz-adv-x": "horizAdvX",
            horizOriginX: 1,
            "horiz-origin-x": "horizOriginX",
            ideographic: 0,
            imageRendering: 1,
            "image-rendering": "imageRendering",
            in2: 0,
            in: 0,
            inlist: 0,
            intercept: 0,
            k1: 0,
            k2: 0,
            k3: 0,
            k4: 0,
            k: 0,
            kernelMatrix: 1,
            kernelUnitLength: 1,
            kerning: 0,
            keyPoints: 1,
            keySplines: 1,
            keyTimes: 1,
            lengthAdjust: 1,
            letterSpacing: 1,
            "letter-spacing": "letterSpacing",
            lightingColor: 1,
            "lighting-color": "lightingColor",
            limitingConeAngle: 1,
            local: 0,
            markerEnd: 1,
            "marker-end": "markerEnd",
            markerHeight: 1,
            markerMid: 1,
            "marker-mid": "markerMid",
            markerStart: 1,
            "marker-start": "markerStart",
            markerUnits: 1,
            markerWidth: 1,
            mask: 0,
            maskContentUnits: 1,
            maskUnits: 1,
            mathematical: 0,
            mode: 0,
            numOctaves: 1,
            offset: 0,
            opacity: 0,
            operator: 0,
            order: 0,
            orient: 0,
            orientation: 0,
            origin: 0,
            overflow: 0,
            overlinePosition: 1,
            "overline-position": "overlinePosition",
            overlineThickness: 1,
            "overline-thickness": "overlineThickness",
            paintOrder: 1,
            "paint-order": "paintOrder",
            panose1: 0,
            "panose-1": "panose1",
            pathLength: 1,
            patternContentUnits: 1,
            patternTransform: 1,
            patternUnits: 1,
            pointerEvents: 1,
            "pointer-events": "pointerEvents",
            points: 0,
            pointsAtX: 1,
            pointsAtY: 1,
            pointsAtZ: 1,
            prefix: 0,
            preserveAlpha: 1,
            preserveAspectRatio: 1,
            primitiveUnits: 1,
            property: 0,
            r: 0,
            radius: 0,
            refX: 1,
            refY: 1,
            renderingIntent: 1,
            "rendering-intent": "renderingIntent",
            repeatCount: 1,
            repeatDur: 1,
            requiredExtensions: 1,
            requiredFeatures: 1,
            resource: 0,
            restart: 0,
            result: 0,
            results: 0,
            rotate: 0,
            rx: 0,
            ry: 0,
            scale: 0,
            security: 0,
            seed: 0,
            shapeRendering: 1,
            "shape-rendering": "shapeRendering",
            slope: 0,
            spacing: 0,
            specularConstant: 1,
            specularExponent: 1,
            speed: 0,
            spreadMethod: 1,
            startOffset: 1,
            stdDeviation: 1,
            stemh: 0,
            stemv: 0,
            stitchTiles: 1,
            stopColor: 1,
            "stop-color": "stopColor",
            stopOpacity: 1,
            "stop-opacity": "stopOpacity",
            strikethroughPosition: 1,
            "strikethrough-position": "strikethroughPosition",
            strikethroughThickness: 1,
            "strikethrough-thickness": "strikethroughThickness",
            string: 0,
            stroke: 0,
            strokeDasharray: 1,
            "stroke-dasharray": "strokeDasharray",
            strokeDashoffset: 1,
            "stroke-dashoffset": "strokeDashoffset",
            strokeLinecap: 1,
            "stroke-linecap": "strokeLinecap",
            strokeLinejoin: 1,
            "stroke-linejoin": "strokeLinejoin",
            strokeMiterlimit: 1,
            "stroke-miterlimit": "strokeMiterlimit",
            strokeWidth: 1,
            "stroke-width": "strokeWidth",
            strokeOpacity: 1,
            "stroke-opacity": "strokeOpacity",
            suppressContentEditableWarning: 1,
            suppressHydrationWarning: 1,
            surfaceScale: 1,
            systemLanguage: 1,
            tableValues: 1,
            targetX: 1,
            targetY: 1,
            textAnchor: 1,
            "text-anchor": "textAnchor",
            textDecoration: 1,
            "text-decoration": "textDecoration",
            textLength: 1,
            textRendering: 1,
            "text-rendering": "textRendering",
            to: 0,
            transform: 0,
            typeof: 0,
            u1: 0,
            u2: 0,
            underlinePosition: 1,
            "underline-position": "underlinePosition",
            underlineThickness: 1,
            "underline-thickness": "underlineThickness",
            unicode: 0,
            unicodeBidi: 1,
            "unicode-bidi": "unicodeBidi",
            unicodeRange: 1,
            "unicode-range": "unicodeRange",
            unitsPerEm: 1,
            "units-per-em": "unitsPerEm",
            unselectable: 0,
            vAlphabetic: 1,
            "v-alphabetic": "vAlphabetic",
            values: 0,
            vectorEffect: 1,
            "vector-effect": "vectorEffect",
            version: 0,
            vertAdvY: 1,
            "vert-adv-y": "vertAdvY",
            vertOriginX: 1,
            "vert-origin-x": "vertOriginX",
            vertOriginY: 1,
            "vert-origin-y": "vertOriginY",
            vHanging: 1,
            "v-hanging": "vHanging",
            vIdeographic: 1,
            "v-ideographic": "vIdeographic",
            viewBox: 1,
            viewTarget: 1,
            visibility: 0,
            vMathematical: 1,
            "v-mathematical": "vMathematical",
            vocab: 0,
            widths: 0,
            wordSpacing: 1,
            "word-spacing": "wordSpacing",
            writingMode: 1,
            "writing-mode": "writingMode",
            x1: 0,
            x2: 0,
            x: 0,
            xChannelSelector: 1,
            xHeight: 1,
            "x-height": "xHeight",
            xlinkActuate: 1,
            "xlink:actuate": "xlinkActuate",
            xlinkArcrole: 1,
            "xlink:arcrole": "xlinkArcrole",
            xlinkHref: 1,
            "xlink:href": "xlinkHref",
            xlinkRole: 1,
            "xlink:role": "xlinkRole",
            xlinkShow: 1,
            "xlink:show": "xlinkShow",
            xlinkTitle: 1,
            "xlink:title": "xlinkTitle",
            xlinkType: 1,
            "xlink:type": "xlinkType",
            xmlBase: 1,
            "xml:base": "xmlBase",
            xmlLang: 1,
            "xml:lang": "xmlLang",
            xmlns: 0,
            "xml:space": "xmlSpace",
            xmlnsXlink: 1,
            "xmlns:xlink": "xmlnsXlink",
            xmlSpace: 1,
            y1: 0,
            y2: 0,
            y: 0,
            yChannelSelector: 1,
            z: 0,
            zoomAndPan: 1,
          }));
      },
      654: (e, t, n) => {
        "use strict";
        var r = n(950),
          a = Symbol.for("react.element"),
          o = Symbol.for("react.fragment"),
          l = Object.prototype.hasOwnProperty,
          i =
            r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
              .ReactCurrentOwner,
          s = { key: !0, ref: !0, __self: !0, __source: !0 };
        function u(e, t, n) {
          var r,
            o = {},
            u = null,
            c = null;
          for (r in (void 0 !== n && (u = "" + n),
          void 0 !== t.key && (u = "" + t.key),
          void 0 !== t.ref && (c = t.ref),
          t))
            l.call(t, r) && !s.hasOwnProperty(r) && (o[r] = t[r]);
          if (e && e.defaultProps)
            for (r in (t = e.defaultProps)) void 0 === o[r] && (o[r] = t[r]);
          return {
            $$typeof: a,
            type: e,
            key: u,
            ref: c,
            props: o,
            _owner: i.current,
          };
        }
        ((t.Fragment = o), (t.jsx = u), (t.jsxs = u));
      },
      49: (e, t) => {
        "use strict";
        var n = Symbol.for("react.element"),
          r = Symbol.for("react.portal"),
          a = Symbol.for("react.fragment"),
          o = Symbol.for("react.strict_mode"),
          l = Symbol.for("react.profiler"),
          i = Symbol.for("react.provider"),
          s = Symbol.for("react.context"),
          u = Symbol.for("react.forward_ref"),
          c = Symbol.for("react.suspense"),
          d = Symbol.for("react.memo"),
          f = Symbol.for("react.lazy"),
          p = Symbol.iterator;
        var m = {
            isMounted: function () {
              return !1;
            },
            enqueueForceUpdate: function () {},
            enqueueReplaceState: function () {},
            enqueueSetState: function () {},
          },
          h = Object.assign,
          g = {};
        function v(e, t, n) {
          ((this.props = e),
            (this.context = t),
            (this.refs = g),
            (this.updater = n || m));
        }
        function y() {}
        function b(e, t, n) {
          ((this.props = e),
            (this.context = t),
            (this.refs = g),
            (this.updater = n || m));
        }
        ((v.prototype.isReactComponent = {}),
          (v.prototype.setState = function (e, t) {
            if ("object" !== typeof e && "function" !== typeof e && null != e)
              throw Error(
                "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
              );
            this.updater.enqueueSetState(this, e, t, "setState");
          }),
          (v.prototype.forceUpdate = function (e) {
            this.updater.enqueueForceUpdate(this, e, "forceUpdate");
          }),
          (y.prototype = v.prototype));
        var w = (b.prototype = new y());
        ((w.constructor = b), h(w, v.prototype), (w.isPureReactComponent = !0));
        var k = Array.isArray,
          x = Object.prototype.hasOwnProperty,
          S = { current: null },
          _ = { key: !0, ref: !0, __self: !0, __source: !0 };
        function E(e, t, r) {
          var a,
            o = {},
            l = null,
            i = null;
          if (null != t)
            for (a in (void 0 !== t.ref && (i = t.ref),
            void 0 !== t.key && (l = "" + t.key),
            t))
              x.call(t, a) && !_.hasOwnProperty(a) && (o[a] = t[a]);
          var s = arguments.length - 2;
          if (1 === s) o.children = r;
          else if (1 < s) {
            for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
            o.children = u;
          }
          if (e && e.defaultProps)
            for (a in (s = e.defaultProps)) void 0 === o[a] && (o[a] = s[a]);
          return {
            $$typeof: n,
            type: e,
            key: l,
            ref: i,
            props: o,
            _owner: S.current,
          };
        }
        function C(e) {
          return "object" === typeof e && null !== e && e.$$typeof === n;
        }
        var N = /\/+/g;
        function T(e, t) {
          return "object" === typeof e && null !== e && null != e.key
            ? (function (e) {
                var t = { "=": "=0", ":": "=2" };
                return (
                  "$" +
                  e.replace(/[=:]/g, function (e) {
                    return t[e];
                  })
                );
              })("" + e.key)
            : t.toString(36);
        }
        function P(e, t, a, o, l) {
          var i = typeof e;
          ("undefined" !== i && "boolean" !== i) || (e = null);
          var s = !1;
          if (null === e) s = !0;
          else
            switch (i) {
              case "string":
              case "number":
                s = !0;
                break;
              case "object":
                switch (e.$$typeof) {
                  case n:
                  case r:
                    s = !0;
                }
            }
          if (s)
            return (
              (l = l((s = e))),
              (e = "" === o ? "." + T(s, 0) : o),
              k(l)
                ? ((a = ""),
                  null != e && (a = e.replace(N, "$&/") + "/"),
                  P(l, t, a, "", function (e) {
                    return e;
                  }))
                : null != l &&
                  (C(l) &&
                    (l = (function (e, t) {
                      return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner,
                      };
                    })(
                      l,
                      a +
                        (!l.key || (s && s.key === l.key)
                          ? ""
                          : ("" + l.key).replace(N, "$&/") + "/") +
                        e,
                    )),
                  t.push(l)),
              1
            );
          if (((s = 0), (o = "" === o ? "." : o + ":"), k(e)))
            for (var u = 0; u < e.length; u++) {
              var c = o + T((i = e[u]), u);
              s += P(i, t, a, c, l);
            }
          else if (
            ((c = (function (e) {
              return null === e || "object" !== typeof e
                ? null
                : "function" === typeof (e = (p && e[p]) || e["@@iterator"])
                  ? e
                  : null;
            })(e)),
            "function" === typeof c)
          )
            for (e = c.call(e), u = 0; !(i = e.next()).done; )
              s += P((i = i.value), t, a, (c = o + T(i, u++)), l);
          else if ("object" === i)
            throw (
              (t = String(e)),
              Error(
                "Objects are not valid as a React child (found: " +
                  ("[object Object]" === t
                    ? "object with keys {" + Object.keys(e).join(", ") + "}"
                    : t) +
                  "). If you meant to render a collection of children, use an array instead.",
              )
            );
          return s;
        }
        function M(e, t, n) {
          if (null == e) return e;
          var r = [],
            a = 0;
          return (
            P(e, r, "", "", function (e) {
              return t.call(n, e, a++);
            }),
            r
          );
        }
        function O(e) {
          if (-1 === e._status) {
            var t = e._result;
            ((t = t()).then(
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 1), (e._result = t));
              },
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 2), (e._result = t));
              },
            ),
              -1 === e._status && ((e._status = 0), (e._result = t)));
          }
          if (1 === e._status) return e._result.default;
          throw e._result;
        }
        var L = { current: null },
          F = { transition: null },
          I = {
            ReactCurrentDispatcher: L,
            ReactCurrentBatchConfig: F,
            ReactCurrentOwner: S,
          };
        ((t.Children = {
          map: M,
          forEach: function (e, t, n) {
            M(
              e,
              function () {
                t.apply(this, arguments);
              },
              n,
            );
          },
          count: function (e) {
            var t = 0;
            return (
              M(e, function () {
                t++;
              }),
              t
            );
          },
          toArray: function (e) {
            return (
              M(e, function (e) {
                return e;
              }) || []
            );
          },
          only: function (e) {
            if (!C(e))
              throw Error(
                "React.Children.only expected to receive a single React element child.",
              );
            return e;
          },
        }),
          (t.Component = v),
          (t.Fragment = a),
          (t.Profiler = l),
          (t.PureComponent = b),
          (t.StrictMode = o),
          (t.Suspense = c),
          (t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = I),
          (t.cloneElement = function (e, t, r) {
            if (null === e || void 0 === e)
              throw Error(
                "React.cloneElement(...): The argument must be a React element, but you passed " +
                  e +
                  ".",
              );
            var a = h({}, e.props),
              o = e.key,
              l = e.ref,
              i = e._owner;
            if (null != t) {
              if (
                (void 0 !== t.ref && ((l = t.ref), (i = S.current)),
                void 0 !== t.key && (o = "" + t.key),
                e.type && e.type.defaultProps)
              )
                var s = e.type.defaultProps;
              for (u in t)
                x.call(t, u) &&
                  !_.hasOwnProperty(u) &&
                  (a[u] = void 0 === t[u] && void 0 !== s ? s[u] : t[u]);
            }
            var u = arguments.length - 2;
            if (1 === u) a.children = r;
            else if (1 < u) {
              s = Array(u);
              for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
              a.children = s;
            }
            return {
              $$typeof: n,
              type: e.type,
              key: o,
              ref: l,
              props: a,
              _owner: i,
            };
          }),
          (t.createContext = function (e) {
            return (
              ((e = {
                $$typeof: s,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null,
                _defaultValue: null,
                _globalName: null,
              }).Provider = { $$typeof: i, _context: e }),
              (e.Consumer = e)
            );
          }),
          (t.createElement = E),
          (t.createFactory = function (e) {
            var t = E.bind(null, e);
            return ((t.type = e), t);
          }),
          (t.createRef = function () {
            return { current: null };
          }),
          (t.forwardRef = function (e) {
            return { $$typeof: u, render: e };
          }),
          (t.isValidElement = C),
          (t.lazy = function (e) {
            return {
              $$typeof: f,
              _payload: { _status: -1, _result: e },
              _init: O,
            };
          }),
          (t.memo = function (e, t) {
            return { $$typeof: d, type: e, compare: void 0 === t ? null : t };
          }),
          (t.startTransition = function (e) {
            var t = F.transition;
            F.transition = {};
            try {
              e();
            } finally {
              F.transition = t;
            }
          }),
          (t.unstable_act = function () {
            throw Error(
              "act(...) is not supported in production builds of React.",
            );
          }),
          (t.useCallback = function (e, t) {
            return L.current.useCallback(e, t);
          }),
          (t.useContext = function (e) {
            return L.current.useContext(e);
          }),
          (t.useDebugValue = function () {}),
          (t.useDeferredValue = function (e) {
            return L.current.useDeferredValue(e);
          }),
          (t.useEffect = function (e, t) {
            return L.current.useEffect(e, t);
          }),
          (t.useId = function () {
            return L.current.useId();
          }),
          (t.useImperativeHandle = function (e, t, n) {
            return L.current.useImperativeHandle(e, t, n);
          }),
          (t.useInsertionEffect = function (e, t) {
            return L.current.useInsertionEffect(e, t);
          }),
          (t.useLayoutEffect = function (e, t) {
            return L.current.useLayoutEffect(e, t);
          }),
          (t.useMemo = function (e, t) {
            return L.current.useMemo(e, t);
          }),
          (t.useReducer = function (e, t, n) {
            return L.current.useReducer(e, t, n);
          }),
          (t.useRef = function (e) {
            return L.current.useRef(e);
          }),
          (t.useState = function (e) {
            return L.current.useState(e);
          }),
          (t.useSyncExternalStore = function (e, t, n) {
            return L.current.useSyncExternalStore(e, t, n);
          }),
          (t.useTransition = function () {
            return L.current.useTransition();
          }),
          (t.version = "18.2.0"));
      },
      950: (e, t, n) => {
        "use strict";
        e.exports = n(49);
      },
      414: (e, t, n) => {
        "use strict";
        e.exports = n(654);
      },
      761: (e, t) => {
        "use strict";
        function n(e, t) {
          var n = e.length;
          e.push(t);
          e: for (; 0 < n; ) {
            var r = (n - 1) >>> 1,
              a = e[r];
            if (!(0 < o(a, t))) break e;
            ((e[r] = t), (e[n] = a), (n = r));
          }
        }
        function r(e) {
          return 0 === e.length ? null : e[0];
        }
        function a(e) {
          if (0 === e.length) return null;
          var t = e[0],
            n = e.pop();
          if (n !== t) {
            e[0] = n;
            e: for (var r = 0, a = e.length, l = a >>> 1; r < l; ) {
              var i = 2 * (r + 1) - 1,
                s = e[i],
                u = i + 1,
                c = e[u];
              if (0 > o(s, n))
                u < a && 0 > o(c, s)
                  ? ((e[r] = c), (e[u] = n), (r = u))
                  : ((e[r] = s), (e[i] = n), (r = i));
              else {
                if (!(u < a && 0 > o(c, n))) break e;
                ((e[r] = c), (e[u] = n), (r = u));
              }
            }
          }
          return t;
        }
        function o(e, t) {
          var n = e.sortIndex - t.sortIndex;
          return 0 !== n ? n : e.id - t.id;
        }
        if (
          "object" === typeof performance &&
          "function" === typeof performance.now
        ) {
          var l = performance;
          t.unstable_now = function () {
            return l.now();
          };
        } else {
          var i = Date,
            s = i.now();
          t.unstable_now = function () {
            return i.now() - s;
          };
        }
        var u = [],
          c = [],
          d = 1,
          f = null,
          p = 3,
          m = !1,
          h = !1,
          g = !1,
          v = "function" === typeof setTimeout ? setTimeout : null,
          y = "function" === typeof clearTimeout ? clearTimeout : null,
          b = "undefined" !== typeof setImmediate ? setImmediate : null;
        function w(e) {
          for (var t = r(c); null !== t; ) {
            if (null === t.callback) a(c);
            else {
              if (!(t.startTime <= e)) break;
              (a(c), (t.sortIndex = t.expirationTime), n(u, t));
            }
            t = r(c);
          }
        }
        function k(e) {
          if (((g = !1), w(e), !h))
            if (null !== r(u)) ((h = !0), F(x));
            else {
              var t = r(c);
              null !== t && I(k, t.startTime - e);
            }
        }
        function x(e, n) {
          ((h = !1), g && ((g = !1), y(C), (C = -1)), (m = !0));
          var o = p;
          try {
            for (
              w(n), f = r(u);
              null !== f && (!(f.expirationTime > n) || (e && !P()));
            ) {
              var l = f.callback;
              if ("function" === typeof l) {
                ((f.callback = null), (p = f.priorityLevel));
                var i = l(f.expirationTime <= n);
                ((n = t.unstable_now()),
                  "function" === typeof i
                    ? (f.callback = i)
                    : f === r(u) && a(u),
                  w(n));
              } else a(u);
              f = r(u);
            }
            if (null !== f) var s = !0;
            else {
              var d = r(c);
              (null !== d && I(k, d.startTime - n), (s = !1));
            }
            return s;
          } finally {
            ((f = null), (p = o), (m = !1));
          }
        }
        "undefined" !== typeof navigator &&
          void 0 !== navigator.scheduling &&
          void 0 !== navigator.scheduling.isInputPending &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        var S,
          _ = !1,
          E = null,
          C = -1,
          N = 5,
          T = -1;
        function P() {
          return !(t.unstable_now() - T < N);
        }
        function M() {
          if (null !== E) {
            var e = t.unstable_now();
            T = e;
            var n = !0;
            try {
              n = E(!0, e);
            } finally {
              n ? S() : ((_ = !1), (E = null));
            }
          } else _ = !1;
        }
        if ("function" === typeof b)
          S = function () {
            b(M);
          };
        else if ("undefined" !== typeof MessageChannel) {
          var O = new MessageChannel(),
            L = O.port2;
          ((O.port1.onmessage = M),
            (S = function () {
              L.postMessage(null);
            }));
        } else
          S = function () {
            v(M, 0);
          };
        function F(e) {
          ((E = e), _ || ((_ = !0), S()));
        }
        function I(e, n) {
          C = v(function () {
            e(t.unstable_now());
          }, n);
        }
        ((t.unstable_IdlePriority = 5),
          (t.unstable_ImmediatePriority = 1),
          (t.unstable_LowPriority = 4),
          (t.unstable_NormalPriority = 3),
          (t.unstable_Profiling = null),
          (t.unstable_UserBlockingPriority = 2),
          (t.unstable_cancelCallback = function (e) {
            e.callback = null;
          }),
          (t.unstable_continueExecution = function () {
            h || m || ((h = !0), F(x));
          }),
          (t.unstable_forceFrameRate = function (e) {
            0 > e || 125 < e
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (N = 0 < e ? Math.floor(1e3 / e) : 5);
          }),
          (t.unstable_getCurrentPriorityLevel = function () {
            return p;
          }),
          (t.unstable_getFirstCallbackNode = function () {
            return r(u);
          }),
          (t.unstable_next = function (e) {
            switch (p) {
              case 1:
              case 2:
              case 3:
                var t = 3;
                break;
              default:
                t = p;
            }
            var n = p;
            p = t;
            try {
              return e();
            } finally {
              p = n;
            }
          }),
          (t.unstable_pauseExecution = function () {}),
          (t.unstable_requestPaint = function () {}),
          (t.unstable_runWithPriority = function (e, t) {
            switch (e) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                e = 3;
            }
            var n = p;
            p = e;
            try {
              return t();
            } finally {
              p = n;
            }
          }),
          (t.unstable_scheduleCallback = function (e, a, o) {
            var l = t.unstable_now();
            switch (
              ("object" === typeof o && null !== o
                ? (o = "number" === typeof (o = o.delay) && 0 < o ? l + o : l)
                : (o = l),
              e)
            ) {
              case 1:
                var i = -1;
                break;
              case 2:
                i = 250;
                break;
              case 5:
                i = 1073741823;
                break;
              case 4:
                i = 1e4;
                break;
              default:
                i = 5e3;
            }
            return (
              (e = {
                id: d++,
                callback: a,
                priorityLevel: e,
                startTime: o,
                expirationTime: (i = o + i),
                sortIndex: -1,
              }),
              o > l
                ? ((e.sortIndex = o),
                  n(c, e),
                  null === r(u) &&
                    e === r(c) &&
                    (g ? (y(C), (C = -1)) : (g = !0), I(k, o - l)))
                : ((e.sortIndex = i), n(u, e), h || m || ((h = !0), F(x))),
              e
            );
          }),
          (t.unstable_shouldYield = P),
          (t.unstable_wrapCallback = function (e) {
            var t = p;
            return function () {
              var n = p;
              p = t;
              try {
                return e.apply(this, arguments);
              } finally {
                p = n;
              }
            };
          }));
      },
      340: (e, t, n) => {
        "use strict";
        e.exports = n(761);
      },
      967: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        var a = r(n(999)),
          o = n(935);
        t.default = function (e, t) {
          var n = {};
          return e && "string" === typeof e
            ? ((0, a.default)(e, function (e, r) {
                e && r && (n[(0, o.camelCase)(e, t)] = r);
              }),
              n)
            : n;
        };
      },
      935: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.camelCase = void 0));
        var n = /^--[a-zA-Z0-9-]+$/,
          r = /-([a-z])/g,
          a = /^[^-]+$/,
          o = /^-(webkit|moz|ms|o|khtml)-/,
          l = /^-(ms)-/,
          i = function (e, t) {
            return t.toUpperCase();
          },
          s = function (e, t) {
            return "".concat(t, "-");
          };
        t.camelCase = function (e, t) {
          return (
            void 0 === t && (t = {}),
            (function (e) {
              return !e || a.test(e) || n.test(e);
            })(e)
              ? e
              : ((e = e.toLowerCase()),
                (e = t.reactCompat ? e.replace(l, s) : e.replace(o, s)).replace(
                  r,
                  i,
                ))
          );
        };
      },
      999: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        var a = r(n(814));
        t.default = function (e, t) {
          var n = null;
          if (!e || "string" !== typeof e) return n;
          var r = (0, a.default)(e),
            o = "function" === typeof t;
          return (
            r.forEach(function (e) {
              if ("declaration" === e.type) {
                var r = e.property,
                  a = e.value;
                o ? t(r, a, e) : a && ((n = n || {})[r] = a);
              }
            }),
            n
          );
        };
      },
    },
    t = {};
  function n(r) {
    var a = t[r];
    if (void 0 !== a) return a.exports;
    var o = (t[r] = { exports: {} });
    return (e[r].call(o.exports, o, o.exports, n), o.exports);
  }
  ((n.m = e),
    (n.d = (e, t) => {
      for (var r in t)
        n.o(t, r) &&
          !n.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (n.f = {}),
    (n.e = (e) =>
      Promise.all(Object.keys(n.f).reduce((t, r) => (n.f[r](e, t), t), []))),
    (n.u = (e) => "static/js/" + e + ".f02588aa.chunk.js"),
    (n.miniCssF = (e) => {}),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = {},
        t = "terminal-portfolio:";
      n.l = (r, a, o, l) => {
        if (e[r]) e[r].push(a);
        else {
          var i, s;
          if (void 0 !== o)
            for (
              var u = document.getElementsByTagName("script"), c = 0;
              c < u.length;
              c++
            ) {
              var d = u[c];
              if (
                d.getAttribute("src") == r ||
                d.getAttribute("data-webpack") == t + o
              ) {
                i = d;
                break;
              }
            }
          (i ||
            ((s = !0),
            ((i = document.createElement("script")).charset = "utf-8"),
            (i.timeout = 120),
            n.nc && i.setAttribute("nonce", n.nc),
            i.setAttribute("data-webpack", t + o),
            (i.src = r)),
            (e[r] = [a]));
          var f = (t, n) => {
              ((i.onerror = i.onload = null), clearTimeout(p));
              var a = e[r];
              if (
                (delete e[r],
                i.parentNode && i.parentNode.removeChild(i),
                a && a.forEach((e) => e(n)),
                t)
              )
                return t(n);
            },
            p = setTimeout(
              f.bind(null, void 0, { type: "timeout", target: i }),
              12e4,
            );
          ((i.onerror = f.bind(null, i.onerror)),
            (i.onload = f.bind(null, i.onload)),
            s && document.head.appendChild(i));
        }
      };
    })(),
    (n.r = (e) => {
      ("undefined" !== typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (n.p = "/v1/"),
    (() => {
      var e = { 792: 0 };
      n.f.j = (t, r) => {
        var a = n.o(e, t) ? e[t] : void 0;
        if (0 !== a)
          if (a) r.push(a[2]);
          else {
            var o = new Promise((n, r) => (a = e[t] = [n, r]));
            r.push((a[2] = o));
            var l = n.p + n.u(t),
              i = new Error();
            n.l(
              l,
              (r) => {
                if (n.o(e, t) && (0 !== (a = e[t]) && (e[t] = void 0), a)) {
                  var o = r && ("load" === r.type ? "missing" : r.type),
                    l = r && r.target && r.target.src;
                  ((i.message =
                    "Loading chunk " + t + " failed.\n(" + o + ": " + l + ")"),
                    (i.name = "ChunkLoadError"),
                    (i.type = o),
                    (i.request = l),
                    a[1](i));
                }
              },
              "chunk-" + t,
              t,
            );
          }
      };
      var t = (t, r) => {
          var a,
            o,
            l = r[0],
            i = r[1],
            s = r[2],
            u = 0;
          if (l.some((t) => 0 !== e[t])) {
            for (a in i) n.o(i, a) && (n.m[a] = i[a]);
            if (s) s(n);
          }
          for (t && t(r); u < l.length; u++)
            ((o = l[u]), n.o(e, o) && e[o] && e[o][0](), (e[o] = 0));
        },
        r = (self.webpackChunkterminal_portfolio =
          self.webpackChunkterminal_portfolio || []);
      (r.forEach(t.bind(null, 0)), (r.push = t.bind(null, r.push.bind(r))));
    })(),
    (() => {
      "use strict";
      var e = n(950),
        t = n(352),
        r = {};
      !(function e(t, n, r, a) {
        var o = !!(
            t.Worker &&
            t.Blob &&
            t.Promise &&
            t.OffscreenCanvas &&
            t.OffscreenCanvasRenderingContext2D &&
            t.HTMLCanvasElement &&
            t.HTMLCanvasElement.prototype.transferControlToOffscreen &&
            t.URL &&
            t.URL.createObjectURL
          ),
          l = "function" === typeof Path2D && "function" === typeof DOMMatrix,
          i = (function () {
            if (!t.OffscreenCanvas) return !1;
            try {
              var e = new OffscreenCanvas(1, 1),
                n = e.getContext("2d");
              n.fillRect(0, 0, 1, 1);
              var r = e.transferToImageBitmap();
              n.createPattern(r, "no-repeat");
            } catch (a) {
              return !1;
            }
            return !0;
          })();
        function s() {}
        function u(e) {
          var r = n.exports.Promise,
            a = void 0 !== r ? r : t.Promise;
          return "function" === typeof a ? new a(e) : (e(s, s), null);
        }
        var c,
          d,
          f,
          p =
            ((c = i),
            (d = new Map()),
            {
              transform: function (e) {
                if (c) return e;
                if (d.has(e)) return d.get(e);
                var t = new OffscreenCanvas(e.width, e.height);
                return (t.getContext("2d").drawImage(e, 0, 0), d.set(e, t), t);
              },
              clear: function () {
                d.clear();
              },
            }),
          m = (function () {
            var e,
              t,
              n = Math.floor(1e3 / 60),
              r = {},
              a = 0;
            return (
              "function" === typeof requestAnimationFrame &&
              "function" === typeof cancelAnimationFrame
                ? ((e = function (e) {
                    var t = Math.random();
                    return (
                      (r[t] = requestAnimationFrame(function o(l) {
                        a === l || a + n - 1 < l
                          ? ((a = l), delete r[t], e())
                          : (r[t] = requestAnimationFrame(o));
                      })),
                      t
                    );
                  }),
                  (t = function (e) {
                    r[e] && cancelAnimationFrame(r[e]);
                  }))
                : ((e = function (e) {
                    return setTimeout(e, n);
                  }),
                  (t = function (e) {
                    return clearTimeout(e);
                  })),
              { frame: e, cancel: t }
            );
          })(),
          h = (function () {
            var t,
              n,
              a = {};
            return function () {
              if (t) return t;
              if (!r && o) {
                var l = [
                  "var CONFETTI, SIZE = {}, module = {};",
                  "(" + e.toString() + ")(this, module, true, SIZE);",
                  "onmessage = function(msg) {",
                  "  if (msg.data.options) {",
                  "    CONFETTI(msg.data.options).then(function () {",
                  "      if (msg.data.callback) {",
                  "        postMessage({ callback: msg.data.callback });",
                  "      }",
                  "    });",
                  "  } else if (msg.data.reset) {",
                  "    CONFETTI && CONFETTI.reset();",
                  "  } else if (msg.data.resize) {",
                  "    SIZE.width = msg.data.resize.width;",
                  "    SIZE.height = msg.data.resize.height;",
                  "  } else if (msg.data.canvas) {",
                  "    SIZE.width = msg.data.canvas.width;",
                  "    SIZE.height = msg.data.canvas.height;",
                  "    CONFETTI = module.exports.create(msg.data.canvas);",
                  "  }",
                  "}",
                ].join("\n");
                try {
                  t = new Worker(URL.createObjectURL(new Blob([l])));
                } catch (i) {
                  return (
                    "undefined" !== typeof console &&
                      "function" === typeof console.warn &&
                      console.warn("\ud83c\udf8a Could not load worker", i),
                    null
                  );
                }
                !(function (e) {
                  function t(t, n) {
                    e.postMessage({ options: t || {}, callback: n });
                  }
                  ((e.init = function (t) {
                    var n = t.transferControlToOffscreen();
                    e.postMessage({ canvas: n }, [n]);
                  }),
                    (e.fire = function (r, o, l) {
                      if (n) return (t(r, null), n);
                      var i = Math.random().toString(36).slice(2);
                      return (n = u(function (o) {
                        function s(t) {
                          t.data.callback === i &&
                            (delete a[i],
                            e.removeEventListener("message", s),
                            (n = null),
                            p.clear(),
                            l(),
                            o());
                        }
                        (e.addEventListener("message", s),
                          t(r, i),
                          (a[i] = s.bind(null, { data: { callback: i } })));
                      }));
                    }),
                    (e.reset = function () {
                      for (var t in (e.postMessage({ reset: !0 }), a))
                        (a[t](), delete a[t]);
                    }));
                })(t);
              }
              return t;
            };
          })(),
          g = {
            particleCount: 50,
            angle: 90,
            spread: 45,
            startVelocity: 45,
            decay: 0.9,
            gravity: 1,
            drift: 0,
            ticks: 200,
            x: 0.5,
            y: 0.5,
            shapes: ["square", "circle"],
            zIndex: 100,
            colors: [
              "#26ccff",
              "#a25afd",
              "#ff5e7e",
              "#88ff5a",
              "#fcff42",
              "#ffa62d",
              "#ff36ff",
            ],
            disableForReducedMotion: !1,
            scalar: 1,
          };
        function v(e, t, n) {
          return (function (e, t) {
            return t ? t(e) : e;
          })(e && null !== (r = e[t]) && void 0 !== r ? e[t] : g[t], n);
          var r;
        }
        function y(e) {
          return e < 0 ? 0 : Math.floor(e);
        }
        function b(e) {
          return parseInt(e, 16);
        }
        function w(e) {
          return e.map(k);
        }
        function k(e) {
          var t = String(e).replace(/[^0-9a-f]/gi, "");
          return (
            t.length < 6 && (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]),
            {
              r: b(t.substring(0, 2)),
              g: b(t.substring(2, 4)),
              b: b(t.substring(4, 6)),
            }
          );
        }
        function x(e) {
          ((e.width = document.documentElement.clientWidth),
            (e.height = document.documentElement.clientHeight));
        }
        function S(e) {
          var t = e.getBoundingClientRect();
          ((e.width = t.width), (e.height = t.height));
        }
        function _(e) {
          var t = e.angle * (Math.PI / 180),
            n = e.spread * (Math.PI / 180);
          return {
            x: e.x,
            y: e.y,
            wobble: 10 * Math.random(),
            wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
            velocity: 0.5 * e.startVelocity + Math.random() * e.startVelocity,
            angle2D: -t + (0.5 * n - Math.random() * n),
            tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
            color: e.color,
            shape: e.shape,
            tick: 0,
            totalTicks: e.ticks,
            decay: e.decay,
            drift: e.drift,
            random: Math.random() + 2,
            tiltSin: 0,
            tiltCos: 0,
            wobbleX: 0,
            wobbleY: 0,
            gravity: 3 * e.gravity,
            ovalScalar: 0.6,
            scalar: e.scalar,
            flat: e.flat,
          };
        }
        function E(e, t) {
          ((t.x += Math.cos(t.angle2D) * t.velocity + t.drift),
            (t.y += Math.sin(t.angle2D) * t.velocity + t.gravity),
            (t.velocity *= t.decay),
            t.flat
              ? ((t.wobble = 0),
                (t.wobbleX = t.x + 10 * t.scalar),
                (t.wobbleY = t.y + 10 * t.scalar),
                (t.tiltSin = 0),
                (t.tiltCos = 0),
                (t.random = 1))
              : ((t.wobble += t.wobbleSpeed),
                (t.wobbleX = t.x + 10 * t.scalar * Math.cos(t.wobble)),
                (t.wobbleY = t.y + 10 * t.scalar * Math.sin(t.wobble)),
                (t.tiltAngle += 0.1),
                (t.tiltSin = Math.sin(t.tiltAngle)),
                (t.tiltCos = Math.cos(t.tiltAngle)),
                (t.random = Math.random() + 2)));
          var n = t.tick++ / t.totalTicks,
            r = t.x + t.random * t.tiltCos,
            a = t.y + t.random * t.tiltSin,
            o = t.wobbleX + t.random * t.tiltCos,
            i = t.wobbleY + t.random * t.tiltSin;
          if (
            ((e.fillStyle =
              "rgba(" +
              t.color.r +
              ", " +
              t.color.g +
              ", " +
              t.color.b +
              ", " +
              (1 - n) +
              ")"),
            e.beginPath(),
            l &&
              "path" === t.shape.type &&
              "string" === typeof t.shape.path &&
              Array.isArray(t.shape.matrix))
          )
            e.fill(
              (function (e, t, n, r, a, o, l) {
                var i = new Path2D(e),
                  s = new Path2D();
                s.addPath(i, new DOMMatrix(t));
                var u = new Path2D();
                return (
                  u.addPath(
                    s,
                    new DOMMatrix([
                      Math.cos(l) * a,
                      Math.sin(l) * a,
                      -Math.sin(l) * o,
                      Math.cos(l) * o,
                      n,
                      r,
                    ]),
                  ),
                  u
                );
              })(
                t.shape.path,
                t.shape.matrix,
                t.x,
                t.y,
                0.1 * Math.abs(o - r),
                0.1 * Math.abs(i - a),
                (Math.PI / 10) * t.wobble,
              ),
            );
          else if ("bitmap" === t.shape.type) {
            var s = (Math.PI / 10) * t.wobble,
              u = 0.1 * Math.abs(o - r),
              c = 0.1 * Math.abs(i - a),
              d = t.shape.bitmap.width * t.scalar,
              f = t.shape.bitmap.height * t.scalar,
              m = new DOMMatrix([
                Math.cos(s) * u,
                Math.sin(s) * u,
                -Math.sin(s) * c,
                Math.cos(s) * c,
                t.x,
                t.y,
              ]);
            m.multiplySelf(new DOMMatrix(t.shape.matrix));
            var h = e.createPattern(p.transform(t.shape.bitmap), "no-repeat");
            (h.setTransform(m),
              (e.globalAlpha = 1 - n),
              (e.fillStyle = h),
              e.fillRect(t.x - d / 2, t.y - f / 2, d, f),
              (e.globalAlpha = 1));
          } else if ("circle" === t.shape)
            e.ellipse
              ? e.ellipse(
                  t.x,
                  t.y,
                  Math.abs(o - r) * t.ovalScalar,
                  Math.abs(i - a) * t.ovalScalar,
                  (Math.PI / 10) * t.wobble,
                  0,
                  2 * Math.PI,
                )
              : (function (e, t, n, r, a, o, l, i, s) {
                  (e.save(),
                    e.translate(t, n),
                    e.rotate(o),
                    e.scale(r, a),
                    e.arc(0, 0, 1, l, i, s),
                    e.restore());
                })(
                  e,
                  t.x,
                  t.y,
                  Math.abs(o - r) * t.ovalScalar,
                  Math.abs(i - a) * t.ovalScalar,
                  (Math.PI / 10) * t.wobble,
                  0,
                  2 * Math.PI,
                );
          else if ("star" === t.shape)
            for (
              var g = (Math.PI / 2) * 3,
                v = 4 * t.scalar,
                y = 8 * t.scalar,
                b = t.x,
                w = t.y,
                k = 5,
                x = Math.PI / k;
              k--;
            )
              ((b = t.x + Math.cos(g) * y),
                (w = t.y + Math.sin(g) * y),
                e.lineTo(b, w),
                (g += x),
                (b = t.x + Math.cos(g) * v),
                (w = t.y + Math.sin(g) * v),
                e.lineTo(b, w),
                (g += x));
          else
            (e.moveTo(Math.floor(t.x), Math.floor(t.y)),
              e.lineTo(Math.floor(t.wobbleX), Math.floor(a)),
              e.lineTo(Math.floor(o), Math.floor(i)),
              e.lineTo(Math.floor(r), Math.floor(t.wobbleY)));
          return (e.closePath(), e.fill(), t.tick < t.totalTicks);
        }
        function C(e, n) {
          var l,
            i = !e,
            s = !!v(n || {}, "resize"),
            c = !1,
            d = v(n, "disableForReducedMotion", Boolean),
            f = o && !!v(n || {}, "useWorker") ? h() : null,
            g = i ? x : S,
            b = !(!e || !f) && !!e.__confetti_initialized,
            k =
              "function" === typeof matchMedia &&
              matchMedia("(prefers-reduced-motion)").matches;
          function C(t, n, o) {
            for (
              var i,
                s,
                c = v(t, "particleCount", y),
                d = v(t, "angle", Number),
                f = v(t, "spread", Number),
                h = v(t, "startVelocity", Number),
                b = v(t, "decay", Number),
                k = v(t, "gravity", Number),
                x = v(t, "drift", Number),
                S = v(t, "colors", w),
                C = v(t, "ticks", Number),
                N = v(t, "shapes"),
                T = v(t, "scalar"),
                P = !!v(t, "flat"),
                M = (function (e) {
                  var t = v(e, "origin", Object);
                  return (
                    (t.x = v(t, "x", Number)),
                    (t.y = v(t, "y", Number)),
                    t
                  );
                })(t),
                O = c,
                L = [],
                F = e.width * M.x,
                I = e.height * M.y;
              O--;
            )
              L.push(
                _({
                  x: F,
                  y: I,
                  angle: d,
                  spread: f,
                  startVelocity: h,
                  color: S[O % S.length],
                  shape:
                    N[
                      ((i = 0),
                      (s = N.length),
                      Math.floor(Math.random() * (s - i)) + i)
                    ],
                  ticks: C,
                  decay: b,
                  gravity: k,
                  drift: x,
                  scalar: T,
                  flat: P,
                }),
              );
            return l
              ? l.addFettis(L)
              : ((l = (function (e, t, n, o, l) {
                  var i,
                    s,
                    c = t.slice(),
                    d = e.getContext("2d"),
                    f = u(function (t) {
                      function u() {
                        ((i = s = null),
                          d.clearRect(0, 0, o.width, o.height),
                          p.clear(),
                          l(),
                          t());
                      }
                      ((i = m.frame(function t() {
                        (!r ||
                          (o.width === a.width && o.height === a.height) ||
                          ((o.width = e.width = a.width),
                          (o.height = e.height = a.height)),
                          o.width ||
                            o.height ||
                            (n(e), (o.width = e.width), (o.height = e.height)),
                          d.clearRect(0, 0, o.width, o.height),
                          (c = c.filter(function (e) {
                            return E(d, e);
                          })).length
                            ? (i = m.frame(t))
                            : u());
                      })),
                        (s = u));
                    });
                  return {
                    addFettis: function (e) {
                      return ((c = c.concat(e)), f);
                    },
                    canvas: e,
                    promise: f,
                    reset: function () {
                      (i && m.cancel(i), s && s());
                    },
                  };
                })(e, L, g, n, o)),
                l.promise);
          }
          function N(n) {
            var r = d || v(n, "disableForReducedMotion", Boolean),
              a = v(n, "zIndex", Number);
            if (r && k)
              return u(function (e) {
                e();
              });
            (i && l
              ? (e = l.canvas)
              : i &&
                !e &&
                ((e = (function (e) {
                  var t = document.createElement("canvas");
                  return (
                    (t.style.position = "fixed"),
                    (t.style.top = "0px"),
                    (t.style.left = "0px"),
                    (t.style.pointerEvents = "none"),
                    (t.style.zIndex = e),
                    t
                  );
                })(a)),
                document.body.appendChild(e)),
              s && !b && g(e));
            var o = { width: e.width, height: e.height };
            function p() {
              if (f) {
                var t = {
                  getBoundingClientRect: function () {
                    if (!i) return e.getBoundingClientRect();
                  },
                };
                return (
                  g(t),
                  void f.postMessage({
                    resize: { width: t.width, height: t.height },
                  })
                );
              }
              o.width = o.height = null;
            }
            function m() {
              ((l = null),
                s && ((c = !1), t.removeEventListener("resize", p)),
                i &&
                  e &&
                  (document.body.contains(e) && document.body.removeChild(e),
                  (e = null),
                  (b = !1)));
            }
            return (
              f && !b && f.init(e),
              (b = !0),
              f && (e.__confetti_initialized = !0),
              s && !c && ((c = !0), t.addEventListener("resize", p, !1)),
              f ? f.fire(n, o, m) : C(n, o, m)
            );
          }
          return (
            (N.reset = function () {
              (f && f.reset(), l && l.reset());
            }),
            N
          );
        }
        function N() {
          return (f || (f = C(null, { useWorker: !0, resize: !0 })), f);
        }
        ((n.exports = function () {
          return N().apply(this, arguments);
        }),
          (n.exports.reset = function () {
            N().reset();
          }),
          (n.exports.create = C),
          (n.exports.shapeFromPath = function (e) {
            if (!l)
              throw new Error(
                "path confetti are not supported in this browser",
              );
            var t, n;
            "string" === typeof e ? (t = e) : ((t = e.path), (n = e.matrix));
            var r = new Path2D(t),
              a = document.createElement("canvas").getContext("2d");
            if (!n) {
              for (
                var o, i, s = 1e3, u = s, c = s, d = 0, f = 0, p = 0;
                p < s;
                p += 2
              )
                for (var m = 0; m < s; m += 2)
                  a.isPointInPath(r, p, m, "nonzero") &&
                    ((u = Math.min(u, p)),
                    (c = Math.min(c, m)),
                    (d = Math.max(d, p)),
                    (f = Math.max(f, m)));
              ((o = d - u), (i = f - c));
              var h = Math.min(10 / o, 10 / i);
              n = [
                h,
                0,
                0,
                h,
                -Math.round(o / 2 + u) * h,
                -Math.round(i / 2 + c) * h,
              ];
            }
            return { type: "path", path: t, matrix: n };
          }),
          (n.exports.shapeFromText = function (e) {
            var t,
              n = 1,
              r = "#000000",
              a =
                '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
            "string" === typeof e
              ? (t = e)
              : ((t = e.text),
                (n = "scalar" in e ? e.scalar : n),
                (a = "fontFamily" in e ? e.fontFamily : a),
                (r = "color" in e ? e.color : r));
            var o = 10 * n,
              l = o + "px " + a,
              i = new OffscreenCanvas(o, o),
              s = i.getContext("2d");
            s.font = l;
            var u = s.measureText(t),
              c = Math.ceil(u.actualBoundingBoxRight + u.actualBoundingBoxLeft),
              d = Math.ceil(
                u.actualBoundingBoxAscent + u.actualBoundingBoxDescent,
              ),
              f = u.actualBoundingBoxLeft + 2,
              p = u.actualBoundingBoxAscent + 2;
            ((c += 4),
              (d += 4),
              ((s = (i = new OffscreenCanvas(c, d)).getContext("2d")).font = l),
              (s.fillStyle = r),
              s.fillText(t, f, p));
            var m = 1 / n;
            return {
              type: "bitmap",
              bitmap: i.transferToImageBitmap(),
              matrix: [m, 0, 0, m, (-c * m) / 2, (-d * m) / 2],
            };
          }));
      })(
        (function () {
          return "undefined" !== typeof window
            ? window
            : "undefined" !== typeof self
              ? self
              : this || {};
        })(),
        r,
        !1,
      );
      const a = r.exports;
      r.exports.create;
      const o = new Date().getFullYear(),
        l = "https://youtu.be/h6fcK_fRYaI";
      var i = "https://github.com/ioav-livneh";
      const s = [
          "help",
          "about",
          "projects",
          "timeline",
          "skills",
          "social",
          "theme",
          "sound",
          "history",
          "clear",
        ],
        u = [
          "theme dark",
          "theme light",
          "theme forest",
          "theme beach",
          "theme space",
        ],
        c = (e) =>
          e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
        d =
          "<p className='color2'>\n  <span className='command' data-command='about'>about.txt</span>   <span className='command' data-command='projects'>projects/</span>   <span className='command' data-command='skills'>skills.txt</span><br>\n  <span className='command' data-command='social'>social.txt</span>  <span className='command' data-command='timeline'>timeline.log</span>\n  </p>",
        f = {
          name: "Ioav Livneh",
          tagline: "web developer & former Solutions Architect at MongoDB.",
          status: "Open to developer and bootcamp roles.",
          location: "Based in Barcelona, Spain \ud83d\udccd",
        },
        p = [
          "<p className='color2 summary'>\n  <span className='label'>"
            .concat(f.name, "</span>, ")
            .concat(f.tagline.replace("&", "&amp;"), "<br>\n  ")
            .concat(f.status, "<br>\n  ")
            .concat(f.location, "\n  </p><br>"),
        ];
      function m(e) {
        const [t, ...n] = e.trim().split(/\s+/),
          r = c(n.join(" ")),
          a = (e) => ["<p className='color2'>".concat(e, "</p>")];
        switch (t) {
          case "ls":
            return [d];
          case "dir":
            return [
              "<p className='color2'>This isn't Windows, but I'll allow it.</p>",
              d,
            ];
          case "cd":
            return a(
              r && "~" !== r && "/" !== r
                ? ".." === r
                  ? "Nice try. There's nothing above home."
                  : "cd: ".concat(
                      r,
                      ": Not a directory. Type <span className='command'>ls</span> to look around.",
                    )
                : "You're already home. There's only one room in this house.",
            );
          case "pwd":
            return a("/home/visitor");
          case "whoami":
            return a("visitor, obviously. Who did you think you were?");
          case "sudo":
            return a(
              "visitor is not in the sudoers file. This incident will be reported. \ud83d\udea8",
            );
          case "su":
            return a("su: Authentication failure. Good try, though.");
          case "rm":
            return a(
              "rm: Permission denied. This portfolio is not going anywhere.",
            );
          case "mkdir":
          case "touch":
          case "mv":
          case "cp":
            return a(
              "".concat(
                t,
                ": Read-only file system. Look, don't touch. \ud83d\udc40",
              ),
            );
          case "cat":
            return a(
              "\ud83d\udc31 meow. Looking for a file? Type <span className='command'>ls</span>.",
            );
          case "echo":
            return a(r || "&nbsp;");
          case "date":
            return a(new Date().toString());
          case "uname":
            return a(
              "ioavOS 1.0 (React) \u2014 built with \u2615 and curiosity",
            );
          case "man":
            return a(
              "No manual entry. Type <span className='command'>help</span> instead.",
            );
          case "vim":
          case "vi":
          case "nano":
          case "emacs":
            return a(
              ""
                .concat(
                  t,
                  ": Opening... just kidding. No one has ever escaped ",
                )
                .concat(t, " anyway."),
            );
          case "exit":
          case "logout":
            return a(
              "There is no escape. Try <span className='command'>clear</span> instead.",
            );
          case "ping":
            return a("pong \ud83c\udfd3");
          case "hello":
          case "hi":
          case "hey":
            return a(
              "Hey there! \ud83d\udc4b Type <span className='command'>about</span> to learn more about me.",
            );
          default:
            return null;
        }
      }
      const h = [
          "<p className='color2'>\n  <span className='command'>about</span>       <span className='desc'>  - about Ioav Livneh </span><br>\n  <span className='command'>projects</span>    <span className='desc'>  - view projects that I've coded </span><br>\n  <span className='command'>timeline</span>    <span className='desc'>  - work history, education, and fun facts </span><br>\n  <span className='command'>skills</span>      <span className='desc'>  - technologies and frameworks </span><br>\n  <span className='command'>social</span>      <span className='desc'>  - check out my github, linkedin, or email </span><br>\n  <span className='command'>theme</span>       <span className='desc'>  - check available themes </span><br>\n<span className='not-mobile'>  <span className='command'>sound</span>       <span className='desc'>  - turn sound effects on or off </span><br></span>\n  <span className='command'>history</span>     <span className='desc'>  - view history of commands </span><br>\n  <span className='command'>clear</span>       <span className='desc'>  - clear terminal </span>\n<span className='key-container color2'><br>\n  CLICK          => run any highlighted command<br>\n  TAB            => autocompletes the command<br>\n  \u25b2 / \u25bc          => navigate past commands<br>\n  Konami Code    => ???\n</span><span className='touch-hint'><br>\n  TAP            => run any highlighted command\n</span></p>",
        ],
        g = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n  Hi, I'm Ioav Livneh! \ud83d\udc4b <br><br>\n  I am interested in how technology changes the way we think, <br>\n  our attention, and our sense of being human, especially now <br>\n  that the internet is no longer only made by humans. <br><br>\n  I also love quirky websites, digital gardens, now pages, and <br>\n  anything that makes the web feel more handmade and a little weird. <br><br>\n  This site is my attempt at making a digital home for myself.\n  </p>",
          ),
        ],
        v = [
          "<p className='color2' key={"
            .concat(
              crypto.randomUUID(),
              "}>\n  A few things I've built. Click a title to visit it.<br><br>\n\n  <a href=",
            )
            .concat(
              "https://www.livceramic.com",
              " target=\"_blank\">1. Liv Ceramic</a>  <span className='label'>2026</span>\n<span className='indent'>An e-commerce site for my family's ceramics business in Costa Rica.<br>\n<span>stack:</span>  Next.js \xb7 Supabase \xb7 Tailwind \xb7 Resend<br>\n<span>code:</span>   <a href=",
            )
            .concat(
              i,
              '/liv-ceramic target="_blank">github \u2197</a></span><br>\n\n  <a href=',
            )
            .concat(
              "https://www.1010.ioav.dev",
              " target=\"_blank\">2. 1010!</a>  <span className='label'>2019 \u2013 present</span>\n<span className='indent'>A recreation of the Tetris-like mobile game, now available in web format.<br>\n<span>stack:</span>  JavaScript \xb7 HTML \xb7 CSS<br>\n<span>code:</span>   <a href=",
            )
            .concat(
              i,
              '/1010-game target="_blank">github \u2197</a></span><br>\n\n  <a href=',
            )
            .concat(
              "https://www.cards.ioav.dev",
              " target=\"_blank\">3. Syntopicon</a>  <span className='label'>2024 \u2013 2025</span>\n<span className='indent'>A personal commonplace book where I keep the best quotes and takeaways from my favorite books.<br>\n<span>stack:</span>  React \xb7 MongoDB \xb7 CSS \xb7 Framer Motion<br>\n<span>code:</span>   <a href=",
            )
            .concat(
              i,
              '/ioav-cards target="_blank">github \u2197</a></span>\n  </p>',
            ),
        ],
        y = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n<span className='entry'>2026: Freelance Web Developer</span>\n<span className='entry'>2024: Solution Architect at MongoDB</span>\n<span className='entry'>2022: Software Engineer at Itlize </span>\n<span className='entry'>2021: Graduated from NYIT with a B.S. in Computer Science</span>\n<span className='entry'>2018: Academic Tutor at New York Institute of Technology</span><br>\n  Do you want to continue? [<span className='choice'>Y</span>/<span className='choice'>n</span>]\n  </p>",
          ),
        ],
        b = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n<span className='entry'>2017: Graduated high school in Costa Rica</span>\n<span className='entry'>2015: First steps in C++ </span>\n<span className='entry'>2013: First steps in Java</span>\n<span className='entry'>2003: Moved to Costa Rica</span>\n<span className='entry'>1999: Born in Israel</span><br>\n  Do you want to continue? [<span className='choice'>Y</span>/<span className='choice'>n</span>]\n  </p>",
          ),
        ],
        w = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n<span className='entry'>1995: Brendan Eich invents JavaScript</span>\n<span className='entry'>1983: Internet is born</span>\n<span className='entry'>1945: Von Neumann designs computer architecture</span>\n<span className='entry'>1936: Alan Turing invents the turing machine</span>\n<span className='entry'>1843: Ada Lovelace invents the first algorithm</span><br>\n  Do you want to continue? [<span className='choice'>Y</span>/<span className='choice'>n</span>]\n  </p>",
          ),
        ],
        k = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n<span className='entry'>1760 AD - 1840 AD:  Industrial Revolution</span>\n<span className='entry'>1543 AD - 1687 AD:  Scientific Revolution</span>\n<span className='entry'>2000 BC - 620 AD:   Major world religions founded</span>\n<span className='entry'>12,000 years ago:   Agricultural Revolution </span>\n<span className='entry'>70,000 years ago:   Cognitive Revolution </span><br>\n  Do you want to continue? [<span className='choice'>Y</span>/<span className='choice'>n</span>]\n  </p>",
          ),
        ],
        x = [
          "<p className='color2' key={".concat(
            crypto.randomUUID(),
            "}>\n<span className='entry'>7 million years ago:    Humans diverged from chimps, our closest living biological ancestor</span>\n<span className='entry'>85 million years ago:   Primates diverged from mammals</span>\n<span className='entry'>325 million years ago:  Mammals diverged from reptiles</span>\n<span className='entry'>1.5 billion years ago:  Animals diverged from plants and fungi</span>\n  3.9 billion years ago:  The first life. Everything alive today <br>\n                        \u2014 every person, animal, and blade of grass \u2014 <br>\n                        descends from a single common ancestor.<br><br>\n  Do you want to know what came before that? [<span className='choice'>Y</span>/<span className='choice'>n</span>]\n  </p>",
          ),
        ],
        S = [
          "<p className='color2'>\n  <span className='label'>languages</span>\n<span className='entry'>JavaScript, TypeScript, HTML, CSS, Python, C#, Java</span><br>\n\n  <span className='label'>frameworks</span>\n<span className='entry'>React, Next.js, Node.js, Express, ASP.NET, Tailwind&nbsp;CSS, Framer&nbsp;Motion</span><br>\n\n  <span className='label'>data</span>\n<span className='entry'>MongoDB, PostgreSQL, Supabase, SQL&nbsp;Server, MySQL, Firebase</span><br>\n\n  <span className='label'>tools</span>\n<span className='entry'>Git, Docker, Postman, Jira, Jenkins</span><br>\n\n  <span className='label'>ai</span>\n<span className='entry'>Atlas&nbsp;Vector&nbsp;Search, LangChain, RAG&nbsp;pipelines</span>\n  </p>",
        ],
        _ = [
          "<p className='color2'> \n  Here are my social links<br><br>\n  <a href="
            .concat(
              i,
              " target=\"_blank\">1. GitHub</a>       <span className='desc'>  - github.com/ioav-livneh</span><br>\n  <a href=",
            )
            .concat(
              "https://www.linkedin.com/in/ioav/",
              " target=\"_blank\">2. LinkedIn</a>     <span className='desc'>  - linkedin.com/in/ioav</span><br>\n  <a href=",
            )
            .concat(
              "mailto:ioavlivneh@gmail.com",
              " target=\"_blank\">3. Email</a>        <span className='desc'>  - ioavlivneh@gmail.com</span> </p>",
            ),
        ],
        E = "theme party",
        C = "   <span className='command' data-command='".concat(
          E,
          "'><span className='swatch' style='background: linear-gradient(120deg, #5a1a6e, #1a3a8f, #0e6b6b, #2f7a1f, #8a6a0e, #8f2a1a); border-color: #84FFFF'></span>'party' \u2605</span>",
        ),
        N = (e) => [
          "<p className='color2'>\n  <span className='command' data-command='theme dark'><span className='swatch' style='background: #0F111A; border-color: #84FFFF'></span>'dark'</span>   <span className='command' data-command='theme light'><span className='swatch' style='background: #F4F4F4; border-color: #2979ff'></span>'light'</span>   <span className='command' data-command='theme forest'><span className='swatch' style='background: #002626; border-color: #FFCC80'></span>'forest'</span>   <span className='command' data-command='theme beach'><span className='swatch' style='background: #FFF8ED; border-color: #53c7f0'></span>'beach'</span>   <span className='command' data-command='theme space'><span className='swatch' style='background: #1B2240; border-color: #ad9bf6'></span>'space'</span>".concat(
            e ? C : "",
            "<br><br>\n\n  Apply any theme by using the syntax 'theme [theme-name]'<br>\n  eg: theme forest\n  </p>",
          ),
        ],
        T = [
          "<p className='color2'>\n  cheat code accepted. \u2728<br>\n  secret theme unlocked: <span className='command' data-command='".concat(
            E,
            "'>theme party</span><br>\n  switch back anytime with <span className='command' data-command='theme dark'>theme dark</span>\n  </p>",
          ),
        ],
        P = [
          "                              _                        __                  ",
          "          /\\                 (_)___  ____ __   __ ____/ /__ _   __         ",
          "         /**\\               / / __ \\/ __ `/ | / // __  / _ \\ | / /         ",
          "        /****\\   /\\        / / /_/ / /_/ /| |/ // /_/ /  __/ |/ /          ",
          "       /      \\ /**\\      /_/\\____/\\__,_/ |___(_)__,_/\\___/|___/           ",
          "      /  /\\    /    \\                                      \xa9 ".concat(
            o,
            "          ",
          ),
          "     /  /  \\  /      \\      /\\    /\\  /\\      /\\            /\\/\\/\\  /\\     ",
          "    /  /    \\/ /\\     \\    /  \\/\\/  \\/  \\  /\\/  \\/\\  /\\  /\\/ / /  \\/  \\    ",
          "   /  /      \\/  \\/\\   \\  /    \\ \\  /    \\/ /   /  \\/  \\/  \\  /    \\   \\   ",
          "__/__/_______/___/__\\___\\__________________________________________________",
        ],
        M = [
          "    _                  ",
          "   (_)___  ____ __   __",
          "  / / __ \\/ __ `/ | / /",
          " / / /_/ / /_/ /| |/ / ",
          "/_/\\____/\\__,_/ |___/  ",
          "    ____/ /__ _   __   ",
          "   / __  / _ \\ | / /   ",
          " _/ /_/ /  __/ |/ /    ",
          "(_)__,_/\\___/|___/     ",
          "   __________\xa9 ".concat(o, "    "),
        ];
      var O = n(672);
      const L = O.default || O;
      var F = n(414);
      const I = 0.25,
        D = 800,
        A = 40,
        z = "!#$%&*+-=?@^_~[]{}|/\\\xa7\xb1\u2022x",
        R = (e) => e.replace(/\S/g, () => z[Math.floor(25 * Math.random())]);
      function j(e, t) {
        let {
          maxDuration: n = D,
          speed: r = null,
          followOutput: a = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const o = [];
        let l = 0;
        for (const m of e) {
          const e = document.createTreeWalker(
            m,
            NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
          );
          let t;
          for (; (t = e.nextNode()); )
            t.nodeType === Node.TEXT_NODE
              ? t.data.length > 0 &&
                t.parentElement.getClientRects().length > 0 &&
                (o.push({ node: t, text: t.data, start: l }),
                (l += t.data.length),
                (t.data = ""))
              : ("BR" === t.tagName || t.classList.contains("swatch")) &&
                (o.push({ node: t, start: l }),
                (l += 1),
                (t.style.display = "none"));
        }
        const i = null !== r && void 0 !== r ? r : Math.max(I, (l + A) / n);
        let s = 0,
          u = null,
          c = !1;
        const d = function () {
            let e =
              !(arguments.length > 0 && void 0 !== arguments[0]) ||
              arguments[0];
            if (!c) {
              ((c = !0), cancelAnimationFrame(u));
              for (const e of o)
                e.text ? (e.node.data = e.text) : (e.node.style.display = "");
              e && (null === t || void 0 === t || t(!1));
            }
          },
          f = performance.now(),
          p = (e) => {
            const t = Math.floor((e - f) * i);
            t >= l
              ? d()
              : (((e) => {
                  const t = e + A;
                  for (let n = s; n < o.length; n++) {
                    const r = o[n];
                    if (r.start >= t) break;
                    if (r.text) {
                      const a = r.text.length,
                        o = Math.min(Math.max(e - r.start, 0), a),
                        l = Math.min(t - r.start, a);
                      ((r.node.data =
                        r.text.slice(0, o) + R(r.text.slice(o, l))),
                        o === a && n === s && s++);
                    } else
                      ((r.node.style.display = ""),
                        r.start < e && n === s && s++);
                  }
                })(t),
                a && window.scrollTo(0, document.body.offsetHeight),
                (u = requestAnimationFrame(p)));
          };
        return (
          null === t || void 0 === t || t(!0),
          (u = requestAnimationFrame(p)),
          d
        );
      }
      const U = function (t) {
          let {
            lines: n,
            type: r = "",
            typeOutNewLines: a = !1,
            onTypingChange: o,
          } = t;
          const l = e.useRef(),
            i = e.useRef(0),
            s = e.useRef(null);
          return (
            e.useLayoutEffect(() => {
              var e;
              if (!a) return;
              (null === (e = s.current) || void 0 === e || e.call(s),
                (s.current = null));
              const t = [...l.current.children];
              t.length < i.current && (i.current = 0);
              const n = t
                .slice(i.current)
                .filter((e) => !e.querySelector(".echo"));
              i.current = t.length;
              const r = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              n.length > 0 && !r && (s.current = j(n, o));
            }, [n, a, o]),
            e.useEffect(
              () => () => {
                var e;
                return null === (e = s.current) || void 0 === e
                  ? void 0
                  : e.call(s);
              },
              [],
            ),
            (0, F.jsx)("div", {
              className: "NewLines",
              ref: l,
              children: n.map((e, t) => {
                if (e.startsWith("<")) {
                  const r = e.replace(/\s+<\/p>/g, "</p>");
                  var n = "";
                  for (let e = 0; e < r.length; e++)
                    " " === r.charAt(e) && " " === r.charAt(e + 1)
                      ? ((n += "&nbsp;&nbsp;"), e++)
                      : (n += r.charAt(e));
                  return (0, F.jsx)(
                    "div",
                    { className: "line", children: L(n) },
                    t,
                  );
                }
                return (0, F.jsx)(
                  "div",
                  {
                    className: "line",
                    children: (0, F.jsx)("p", {
                      className: "".concat(r, " color2"),
                      children: e,
                    }),
                  },
                  t,
                );
              }),
            })
          );
        },
        B = "soundEnabled";
      let V = null,
        H = (function () {
          try {
            return "false" !== window.localStorage.getItem(B);
          } catch {
            return !0;
          }
        })();
      function W() {
        if (!V) {
          const e = window.AudioContext || window.webkitAudioContext;
          if (!e) return;
          V = new e();
        }
        "suspended" === V.state && V.resume();
      }
      function $(e) {
        let { frequency: t, endFrequency: n, duration: r, volume: a } = e;
        if (!H || !V || "running" !== V.state) return;
        const o = V.currentTime,
          l = V.createOscillator(),
          i = V.createGain();
        ((l.type = "square"),
          l.frequency.setValueAtTime(t, o),
          n && l.frequency.exponentialRampToValueAtTime(n, o + r),
          i.gain.setValueAtTime(a, o),
          i.gain.exponentialRampToValueAtTime(1e-4, o + r),
          l.connect(i).connect(V.destination),
          l.start(o),
          l.stop(o + r));
      }
      const q = () =>
          $({
            frequency: 900,
            endFrequency: 450,
            duration: 0.08,
            volume: 0.04,
          }),
        Q = {
          dark: {
            "--main-bg": "#0F111A",
            "--main-bg-inverse": "#F0EEE550",
            "--secondary-bg-inverse": "#F0EEE515",
            "--link-hover-bg": "#717CB480",
            "--link-hover-text": "#FFFFFF",
            "--command": "#84FFFF",
            "--main-text": "#EEFFFF",
            "--link-text": "#82AAFF",
            "--color2-text": "#C3E88D",
            "--scanline-opacity": "1",
          },
          light: {
            "--main-bg": "#F4F4F4",
            "--main-bg-inverse": "#0b0b0b50",
            "--secondary-bg-inverse": "#0b0b0b15",
            "--link-hover-bg": "#FFFFFF",
            "--link-hover-text": "#232324",
            "--command": "#2979ff",
            "--main-text": "#986801",
            "--link-text": "#4078F2",
            "--color2-text": "#50A14E",
            "--scanline-opacity": "0.5",
          },
          forest: {
            "--main-bg": "#002626",
            "--main-bg-inverse": "#ffd9d950",
            "--secondary-bg-inverse": "#ffd9d915",
            "--link-hover-bg": "#1E611E",
            "--link-hover-text": "#FFFFFF",
            "--command": "#FFCC80",
            "--main-text": "#eeffff",
            "--link-text": "#82aaff",
            "--color2-text": "#c3e88d",
            "--scanline-opacity": "1",
          },
          beach: {
            "--main-bg": "#FFF8ED",
            "--main-bg-inverse": "#00071250",
            "--secondary-bg-inverse": "#00071215",
            "--link-hover-bg": "#e7c496",
            "--link-hover-text": "#FFFFFF",
            "--command": "#53c7f0",
            "--main-text": "#272727",
            "--link-text": "#7C4DFF",
            "--color2-text": "#91B859",
            "--scanline-opacity": "0.5",
          },
          space: {
            "--main-bg": "#1B2240",
            "--main-bg-inverse": "#e4ddbf50",
            "--secondary-bg-inverse": "#e4ddbf15",
            "--link-hover-bg": "#383f56",
            "--link-hover-text": "#FFFFFF",
            "--command": "#ad9bf6",
            "--main-text": "#eeffff",
            "--link-text": "#82aaff",
            "--color2-text": "#c3e88d",
            "--scanline-opacity": "1",
          },
        };
      function Y(e) {
        const t = Q["party" === e ? "dark" : e];
        (Object.entries(t).forEach((e) => {
          let [t, n] = e;
          return document.documentElement.style.setProperty(t, n);
        }),
          document.body.classList.toggle("konami", "party" === e));
      }
      const X = () => window.matchMedia("(pointer: coarse)").matches,
        K = [
          "about",
          "projects",
          "timeline",
          "skills",
          "social",
          "theme",
          "help",
        ],
        G = (e) =>
          "<br><p className='echo'>"
            .concat(
              "<span className='prompt-user'>visitor@ioav.dev</span>: <span className='prompt-path'>~</span> <span className='prompt-symbol'>$</span>",
              " <span>",
            )
            .concat(e, "</span></p><br>"),
        Z = [
          G("whoami"),
          ...p,
          '<p>  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="terminal-button">[resume]</a>&nbsp;&nbsp;<a href="mailto:ioavlivneh@gmail.com" className="terminal-button">[contact]</a></p>',
        ],
        J = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function ee() {
        return (0, F.jsxs)(F.Fragment, {
          children: [
            (0, F.jsx)("span", {
              className: "prompt-user",
              children: "visitor@ioav.dev",
            }),
            ":",
            " ",
            (0, F.jsx)("span", { className: "prompt-path", children: "~" }),
            " ",
            (0, F.jsx)("span", { className: "prompt-symbol", children: "$" }),
            " ",
          ],
        });
      }
      const te = function () {
          const [t, n] = e.useState(""),
            [r, a] = e.useState([]),
            [o, i] = e.useState([]),
            [c, d] = e.useState(0),
            [f, p] = e.useState(0),
            [C, O] = e.useState(!1),
            L = C ? [...u, E] : u,
            [I, D] = e.useState([]),
            [A, z] = e.useState(0),
            [R, V] = e.useState(!1),
            [W, $] = e.useState(!1),
            [q, Q] = e.useState(J),
            te = e.useRef(),
            ne = e.useRef(null);
          function re() {
            var e;
            return (null === (e = ne.current) || void 0 === e || e.call(ne), r);
          }
          e.useLayoutEffect(() => {
            if (J()) return;
            const e = j(
              [te.current],
              (e) => {
                e || Q(!0);
              },
              { speed: 0.6, followOutput: !1 },
            );
            return ((ne.current = e), () => e(!1));
          }, []);
          const ae = e.useRef();
          (e.useEffect(() => {
            X() || ae.current.focus();
          }, []),
            e.useEffect(() => {
              (0 === r.length && "" === t && 0 === I.length) ||
                window.scrollTo(0, document.body.offsetHeight);
            }, [r, t, I]));
          const oe = e.useRef(),
            le = e.useRef();
          function ie() {
            var e;
            let r =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : t;
            const s = re();
            D([]);
            const u = "" === r.trim(),
              c = f > 0 && ("y" === r || "n" === r),
              d = u || c ? o : [...o, r];
            (i(d), c || p("timeline" === r ? 1 : 0));
            let T = G(r),
              P = "<p className='color2'>\n    ".concat(
                d.join("<br>\n    "),
                "</p>",
              );
            switch (r) {
              case "help":
                a([...s, T, ...h]);
                break;
              case "clear":
                a([]);
                break;
              case "history":
                a([...s, T, P]);
                break;
              case "about":
                a([...s, T, ...g]);
                break;
              case "projects":
                a([...s, T, ...v]);
                break;
              case "skills":
                a([...s, T, ...S]);
                break;
              case "theme":
                a([...s, T, ...N(C)]);
                break;
              case "theme dark":
              case "theme light":
              case "theme forest":
              case "theme beach":
              case "theme space": {
                const e = r.slice(6);
                (a([
                  ...s,
                  T,
                  ""
                    .concat(e[0].toUpperCase())
                    .concat(e.slice(1), " theme applied"),
                ]),
                  Y(e));
                break;
              }
              case E:
                if (!C) {
                  a([
                    ...s,
                    T,
                    "<p className='color2'>Command not found: ".concat(
                      r,
                      ". For a list of commands, type <span class=\"command\">'help'</span>.</p>",
                    ),
                  ]);
                  break;
                }
                (a([...s, T, "Party theme applied \u2728"]), Y("party"));
                break;
              case "social":
                a([...s, T, ..._]);
                break;
              case "sound": {
                const e = !H;
                (!(function (e) {
                  H = e;
                  try {
                    window.localStorage.setItem(B, String(e));
                  } catch {}
                })(e),
                  a([
                    ...s,
                    T,
                    "<p className='color2'>Sound effects "
                      .concat(
                        e ? "on \ud83d\udd0a" : "off \ud83d\udd07",
                        ". Type <span className='command'>sound</span> to turn them ",
                      )
                      .concat(e ? "off" : "back on", ".</p>"),
                  ]));
                break;
              }
              case "timeline":
                a([...s, T, ...y]);
                break;
              case "n":
                if (c) {
                  p(0);
                  let e = "<p className='color2'>  You're no fun :( </p>";
                  a([...s, T, e]);
                } else
                  a([
                    ...s,
                    T,
                    "<p className='color2'>Command not found: ".concat(
                      r,
                      ". For a list of commands, type <span class=\"command\">'help'</span>.</p>",
                    ),
                  ]);
                break;
              case "y":
                switch (c ? f : 0) {
                  case 1:
                    (a([...s, T, ...b]), p(2));
                    break;
                  case 2:
                    (a([...s, T, ...w]), p(3));
                    break;
                  case 3:
                    (a([...s, T, ...k]), p(4));
                    break;
                  case 4:
                    (a([...s, T, ...x]), p(5));
                    break;
                  case 5:
                    let e = "<a href='".concat(
                      l,
                      "'>  There was an egg...</a>",
                    );
                    (a([...s, T, e]),
                      p(0),
                      setTimeout(function () {
                        window.open(l, "_blank");
                      }, 1e3));
                    break;
                  default:
                    a([
                      ...s,
                      T,
                      "<p className='color2'>Command not found: ".concat(
                        r,
                        ". For a list of commands, type <span class=\"command\">'help'</span>.</p>",
                      ),
                    ]);
                }
                break;
              default:
                if (u) {
                  a([...s, T]);
                  break;
                }
                a([
                  ...s,
                  T,
                  ...(null !== (e = m(r)) && void 0 !== e
                    ? e
                    : [
                        "<p className='color2'>Command not found: ".concat(
                          r,
                          ". For a list of commands, type <span class=\"command\">'help'</span>.</p>",
                        ),
                      ]),
                ]);
            }
            (n(""), z(0));
          }
          function se() {
            const e = re();
            (n(""),
              z(0),
              d(0),
              D([]),
              p(0),
              O(!0),
              Y("party"),
              a([
                ...e,
                G(
                  "\u2191 \u2191 \u2193 \u2193 \u2190 \u2192 \u2190 \u2192 b a",
                ),
                ...T,
              ]));
          }
          e.useEffect(() => {
            le.current
              .querySelectorAll(".command:not(.heading), .choice")
              .forEach((e) => {
                ((e.tabIndex = 0), e.setAttribute("role", "button"));
              });
          });
          const ue = e.useRef(se);
          function ce(e) {
            var t, n;
            null === (t = ne.current) || void 0 === t || t.call(ne);
            const r = e.target.closest(".command, .choice");
            if (!r) return;
            const a = (
                null !== (n = r.dataset.command) && void 0 !== n
                  ? n
                  : r.textContent
              )
                .replace(/'/g, "")
                .trim()
                .toLowerCase(),
              o = "y" === a || "n" === a,
              l = s.includes(a) || L.includes(a) || null !== m(a);
            (o || l) && (ie(a), X() || ae.current.focus());
          }
          return (
            (ue.current = se),
            e.useEffect(() => {
              const e = () => ue.current();
              return (
                window.addEventListener("konami", e),
                () => window.removeEventListener("konami", e)
              );
            }, []),
            (0, F.jsxs)("div", {
              className: "terminal-wrapper",
              children: [
                (0, F.jsx)("div", { className: "screen-overlay" }),
                (0, F.jsxs)("div", {
                  className: "terminal-wrapper-content",
                  ref: le,
                  onClick: ce,
                  onKeyDown: (e) => {
                    !e.target.matches(".command, .choice") ||
                      ("Enter" !== e.key && " " !== e.key) ||
                      (e.preventDefault(), ce(e));
                  },
                  children: [
                    (0, F.jsxs)("div", {
                      className: "welcome",
                      ref: te,
                      children: [
                        (0, F.jsxs)("div", {
                          className: "bannerWrapper",
                          children: [
                            (0, F.jsx)(U, { lines: P, type: "banner" }),
                            (0, F.jsx)(U, { lines: M, type: "mobile-banner" }),
                          ],
                        }),
                        (0, F.jsx)("br", {}),
                        (0, F.jsx)("p", {
                          className: "color2",
                          children: "Welcome to my terminal portfolio! (v1)",
                        }),
                        (0, F.jsx)("br", {}),
                        (0, F.jsx)("p", {
                          className: "color2",
                          children: "Type a command, or ".concat(
                            X() ? "tap" : "click",
                            " one to get started:",
                          ),
                        }),
                        (0, F.jsx)("p", {
                          className: "quick-menu",
                          children: K.map((e) =>
                            (0, F.jsx)(
                              "span",
                              { className: "command", children: e },
                              e,
                            ),
                          ),
                        }),
                        (0, F.jsx)(U, { lines: Z }),
                      ],
                    }),
                    (0, F.jsx)(U, {
                      lines: r,
                      typeOutNewLines: !0,
                      onTypingChange: $,
                    }),
                    (0, F.jsx)("form", {
                      onSubmit: (e) => {
                        (e.preventDefault(), ie());
                      },
                      children: (0, F.jsx)("input", {
                        ref: ae,
                        id: "command-field",
                        value: t,
                        autoComplete: "off",
                        onFocus: () => V(!0),
                        onBlur: () => V(!1),
                        onKeyDown: (e) => {
                          !(function (e) {
                            let r = e.key;
                            if ("ArrowUp" === r && o.length > c) {
                              const e = c + 1;
                              (d(e), n(o[o.length - e]), z(0));
                            }
                            if ("ArrowDown" === r && c > 0) {
                              const e = c - 1;
                              (d(e),
                                n(o[o.length - e]),
                                0 === e && (n(""), z(0)));
                            }
                            if (
                              ("ArrowLeft" === r && A < t.length && z(A + 1),
                              "ArrowRight" === r && A > 0 && z(A - 1),
                              "Tab" === r && !e.shiftKey)
                            ) {
                              e.preventDefault();
                              let r = [];
                              (s.forEach(function (e) {
                                e.startsWith(t) && (r = [...r, e]);
                              }),
                                t.startsWith("theme") &&
                                  L.forEach(function (e) {
                                    e.startsWith(t) && (r = [...r, e]);
                                  }),
                                r.length > 1
                                  ? D(r)
                                  : r.length > 0 && (n(r[0]), D([])));
                            }
                            const a = document.getElementById("command-field"),
                              l = a.value.length;
                            (a.focus(), a.setSelectionRange(l, l));
                          })(e);
                        },
                        onChange: (e) => {
                          let t = e.target.value.toLowerCase();
                          ("<" === t && (t = ""), n(t));
                        },
                      }),
                    }),
                    (0, F.jsxs)("div", {
                      ref: oe,
                      id: "command-line",
                      className: W || !q ? "typing" : "",
                      onClick: () => {
                        ae.current.focus();
                      },
                      children: [
                        (0, F.jsx)("br", {}),
                        (0, F.jsxs)("p", {
                          children: [
                            (0, F.jsx)(ee, {}),
                            (0, F.jsx)("span", { children: t }),
                            (0, F.jsx)("b", {
                              className: R ? "cursor" : "cursor unfocused",
                              id: "cursor",
                              style: { left: "".concat(-A, "ch") },
                              children: "\u2588",
                            }),
                          ],
                        }),
                        (0, F.jsx)("p", {
                          children: I.map((t) =>
                            (0, F.jsxs)(
                              e.Fragment,
                              { children: [t, " \xa0\xa0"] },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          );
        },
        ne = ".command:not(.heading), .choice, a",
        re = [
          "ArrowUp",
          "ArrowUp",
          "ArrowDown",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "ArrowLeft",
          "ArrowRight",
          "b",
          "a",
        ];
      function ae() {
        const t = (0, e.useRef)();
        return (
          (0, e.useEffect)(() => {
            const e = t.current;
            let n = null;
            const r = (t) => {
                (cancelAnimationFrame(n),
                  (n = requestAnimationFrame(() => {
                    ((e.style.transform = "translate3d("
                      .concat(t.clientX, "px, ")
                      .concat(t.clientY, "px, 0)")),
                      (e.style.opacity = 1));
                  })));
              },
              a = () => {
                e.style.opacity = 0;
              };
            return (
              window.addEventListener("mousemove", r),
              document.documentElement.addEventListener("mouseleave", a),
              () => {
                (cancelAnimationFrame(n),
                  window.removeEventListener("mousemove", r),
                  document.documentElement.removeEventListener(
                    "mouseleave",
                    a,
                  ));
              }
            );
          }, []),
          (0, F.jsx)("div", {
            className: "cursor-glow",
            ref: t,
            "aria-hidden": "true",
          })
        );
      }
      const oe = function () {
          return (
            (0, e.useEffect)(() => {
              const e = window.matchMedia("(hover: hover)").matches,
                t = (e) => {
                  const t = e.target.closest(ne);
                  t &&
                    !t.contains(e.relatedTarget) &&
                    $({ frequency: 1800, duration: 0.03, volume: 0.015 });
                },
                n = (e) => {
                  e.target.closest(ne) && q();
                },
                r = (e) => {
                  var t, n;
                  ("Enter" !== e.key && " " !== e.key) ||
                    null === (t = (n = e.target).matches) ||
                    void 0 === t ||
                    !t.call(n, ne) ||
                    q();
                };
              return (
                window.addEventListener("pointerdown", W),
                window.addEventListener("keydown", W),
                e && document.addEventListener("mouseover", t),
                document.addEventListener("click", n),
                document.addEventListener("keydown", r),
                () => {
                  (window.removeEventListener("pointerdown", W),
                    window.removeEventListener("keydown", W),
                    document.removeEventListener("mouseover", t),
                    document.removeEventListener("click", n),
                    document.removeEventListener("keydown", r));
                }
              );
            }, []),
            (0, e.useEffect)(() => {
              let e = [];
              const t = (t) => {
                const n = 1 === t.key.length ? t.key.toLowerCase() : t.key;
                ((e = [...e, n].slice(-re.length)),
                  e.join() === re.join() &&
                    ((e = []),
                    t.preventDefault(),
                    (() => {
                      const e = {
                        particleCount: 120,
                        spread: 70,
                        startVelocity: 65,
                        disableForReducedMotion: !0,
                      };
                      (a({ ...e, angle: 60, origin: { x: 0, y: 1 } }),
                        a({ ...e, angle: 120, origin: { x: 1, y: 1 } }));
                    })(),
                    window.dispatchEvent(new Event("konami"))));
              };
              return (
                window.addEventListener("keydown", t),
                () => window.removeEventListener("keydown", t)
              );
            }, []),
            (0, F.jsxs)("div", {
              className: "App",
              children: [(0, F.jsx)(ae, {}), (0, F.jsx)(te, {})],
            })
          );
        },
        le = (e) => {
          e &&
            e instanceof Function &&
            n
              .e(206)
              .then(n.bind(n, 206))
              .then((t) => {
                let {
                  getCLS: n,
                  getFID: r,
                  getFCP: a,
                  getLCP: o,
                  getTTFB: l,
                } = t;
                (n(e), r(e), a(e), o(e), l(e));
              });
        };
      var ie = "@vercel/analytics",
        se = "1.2.2",
        ue = () => {
          window.va ||
            (window.va = function () {
              for (
                var e = arguments.length, t = new Array(e), n = 0;
                n < e;
                n++
              )
                t[n] = arguments[n];
              (window.vaq = window.vaq || []).push(t);
            });
        };
      function ce() {
        return "undefined" !== typeof window;
      }
      function de() {
        try {
          const e = "production";
          if ("development" === e || "test" === e) return "development";
        } catch (e) {}
        return "production";
      }
      function fe() {
        return (ce() ? window.vam : de()) || "production";
      }
      function pe() {
        return "development" === fe();
      }
      var me = "https://va.vercel-scripts.com/v1/script.debug.js",
        he = "/_vercel/insights/script.js";
      function ge() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : { debug: !0 };
        var t;
        if (!ce()) return;
        (!(function () {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "auto";
          window.vam = "auto" !== e ? e : de();
        })(e.mode),
          ue(),
          e.beforeSend &&
            (null == (t = window.va) ||
              t.call(window, "beforeSend", e.beforeSend)));
        const n = e.scriptSrc || (pe() ? me : he);
        if (document.head.querySelector('script[src*="'.concat(n, '"]')))
          return;
        const r = document.createElement("script");
        ((r.src = n),
          (r.defer = !0),
          (r.dataset.sdkn = ie + (e.framework ? "/".concat(e.framework) : "")),
          (r.dataset.sdkv = se),
          e.disableAutoTrack && (r.dataset.disableAutoTrack = "1"),
          e.endpoint && (r.dataset.endpoint = e.endpoint),
          e.dsn && (r.dataset.dsn = e.dsn),
          (r.onerror = () => {
            const e = pe()
              ? "Please check if any ad blockers are enabled and try again."
              : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
            console.log(
              "[Vercel Web Analytics] Failed to load script from "
                .concat(n, ". ")
                .concat(e),
            );
          }),
          pe() && !1 === e.debug && (r.dataset.debug = "false"),
          document.head.appendChild(r));
      }
      function ve(t) {
        return (
          (0, e.useEffect)(() => {
            ge({
              framework: t.framework || "react",
              ...(void 0 !== t.route && { disableAutoTrack: !0 }),
              ...t,
            });
          }, []),
          (0, e.useEffect)(() => {
            t.route &&
              t.path &&
              (function (e) {
                let { route: t, path: n } = e;
                var r;
                null == (r = window.va) ||
                  r.call(window, "pageview", { route: t, path: n });
              })({ route: t.route, path: t.path });
          }, [t.route, t.path]),
          null
        );
      }
      (t
        .createRoot(document.getElementById("root"))
        .render(
          (0, F.jsxs)(e.StrictMode, {
            children: [(0, F.jsx)(oe, {}), (0, F.jsx)(ve, {})],
          }),
        ),
        le());
    })());
})();
