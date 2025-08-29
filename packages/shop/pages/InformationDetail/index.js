!(function () {
  var t = function () {
    return (() => {
      var t,
        e,
        n = {
          4457: (t) => {
            t.exports = function (t, e, n) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              e.default = {
                protected: {informationItem: null},
                private: {informationItemValue: {}},
                onInit() {
                  this.informationItemValue = JSON.parse(this.informationItem)
                },
                onShow() {
                  this.stackTimer = setTimeout(() => {
                    this.handleFullScreen()
                  })
                },
                onHide() {
                  this.$page.exitFullscreen()
                },
                handleFullScreen() {
                  this.$app.$def.hasMenubarRiskControl ||
                    setTimeout(() => {
                      this.$element("stack-home-wrap").requestFullscreen({
                        screenOrientation: "portrait"
                      }),
                        (this.isFullScreen = !0)
                    })
                }
              }
              const i = e.default || t.exports,
                a = ["public", "protected", "private"]
              if (
                i.data &&
                a.some(function (t) {
                  return i[t]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    a.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              i.data ||
                ((i.data = {}),
                (i._descriptor = {}),
                a.forEach(function (t) {
                  const e = typeof i[t]
                  if ("object" === e) {
                    i.data = Object.assign(i.data, i[t])
                    for (const e in i[t]) i._descriptor[e] = {access: t}
                  }
                }))
            }
          },
          907: (t) => {
            t.exports = {
              ".container": {
                fontSize: "34px",
                color: "#333333",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                paddingTop: "20px",
                paddingRight: "30px",
                paddingBottom: "20px",
                paddingLeft: "30px"
              },
              ".container .title": {
                fontWeight: "500",
                fontSize: "44px",
                color: "#262626",
                lineHeight: "60px",
                marginTop: "0px",
                marginRight: "auto",
                marginBottom: "44px",
                marginLeft: "auto",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "container"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "title"}
                  ]
                }
              },
              ".container .article": {
                textAlign: "left",
                textIndent: "60px",
                lineHeight: "60px",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "container"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "article"}
                  ]
                }
              }
            }
          },
          5196: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              children: [
                {
                  type: "stack",
                  attr: {id: "stack-home-wrap"},
                  id: "stack-home-wrap",
                  children: [
                    {
                      type: "div",
                      attr: {},
                      classList: ["container"],
                      children: [
                        {
                          type: "text",
                          attr: {
                            value: function () {
                              return this.informationItemValue.title
                            }
                          },
                          classList: ["title"]
                        },
                        {
                          type: "text",
                          attr: {
                            value: function () {
                              return this.informationItemValue.article
                            }
                          },
                          classList: ["article"]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          }
        },
        i = {}
      function a(t) {
        var e = i[t]
        if (void 0 !== e) return e.exports
        var r = (i[t] = {exports: {}})
        return n[t](r, r.exports, a), r.exports
      }
      ;(t = a(907)),
        (e = a(4457)),
        $app_define$("@app-component/index", [], function (n, i, r) {
          e(r, i, n),
            i.__esModule && i.default && (r.exports = i.default),
            (r.exports.template = a(5196)),
            (r.exports.style = t)
        }),
        $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
