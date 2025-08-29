!(function () {
  var t = function () {
    return (() => {
      var t = {
          2166: (t) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var n,
                s =
                  (n = i("@app-module/system.router")) && n.__esModule
                    ? n
                    : {default: n}
              e.default = {
                data: {
                  timer: null,
                  websrc: "",
                  backShow: !1,
                  hasAdRiskControl: !0,
                  isClickBaiduAdProbability: !1,
                  baiduBurialPoint: {},
                  fullscreenTimer: null,
                  initTime: new Date().getTime()
                },
                onInit() {
                  this.websrc = this.url
                  const t = this.$app.$def.mobilePhoneBrand,
                    e =
                      (this.$app.$def.configData || {})[
                        `${t}_baiduJump_probability`
                      ] || 0
                  this.$app.$def.hasAdRiskControl ||
                    (this.isClickBaiduAdProbability =
                      this.openAdProbability(e)),
                    this.resetHandleBack()
                },
                onReady() {
                  ;["vivo", "xiaomi"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.handleFullScreen()
                },
                onShow() {
                  ;["oppo", "huawei"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.handleFullScreen()
                },
                onHide() {
                  ;("oppo" !== this.$app.$def.mobilePhoneBrand &&
                    "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                    this.$page.exitFullscreen()
                },
                handleFullScreen() {
                  this.$app.$def.hasMenubarRiskControl ||
                    (this.fullscreenTimer && clearTimeout(this.fullscreenTimer),
                    (this.fullscreenTimer = setTimeout(() => {
                      "huawei" !== this.$app.$def.mobilePhoneBrand &&
                        this.$element("stack-bd-landing-wrap") &&
                        this.$element(
                          "stack-bd-landing-wrap"
                        ).requestFullscreen({screenOrientation: "portrait"}),
                        ("vivo" !== this.$app.$def.mobilePhoneBrand &&
                          "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                          (this.$element("page-bd-landing-full") &&
                            this.$element(
                              "page-bd-landing-full"
                            ).requestFullscreen({
                              screenOrientation: "portrait|landscape"
                            }))
                    }, 100)))
                },
                openAdProbability(t = 10) {
                  try {
                    return Math.floor(100 * Math.random()) <= t
                  } catch (t) {
                    return !0
                  }
                },
                resetHandleBack() {
                  const t = this
                  clearTimeout(this.timer),
                    (this.timer = setTimeout(() => {
                      const e = this.$child("adWeb") || {}
                      e.adEvent &&
                        (e.adEvent.onHandleBack = function () {
                          t.hasAdRiskControl ? this.backFn() : t.handleBackFn()
                        })
                    }, 300))
                },
                onBackPress() {
                  return (
                    !this.$app.$def.hasAdRiskControl &&
                    (this.handleBackFn(), !0)
                  )
                },
                async handleBackFn() {
                  ;(await this.canBackFn())
                    ? this.backFn()
                    : (this.backShow = !0)
                },
                async pagestartFn(t) {
                  this.backShow = !1
                  ;(await this.canBackFn()) && this.baidu2AdClickFn()
                },
                canBackFn() {
                  const t = (this.$child("adWeb") || {}).$element("web") || {}
                  return new Promise((e, i) => {
                    try {
                      t.canBack({
                        callback: function (t) {
                          e(t)
                        }
                      })
                    } catch (t) {
                      i(t)
                    }
                  })
                },
                baidu2AdClickFn() {
                  const {
                    AdId: t,
                    Union: e,
                    CodeBit: i,
                    Price: n
                  } = this.baiduBurialPoint
                  this.$app.sensorsTrack("Baidu2AdClick", {
                    ad_position: t,
                    ad_agency: e,
                    ad_positionid: i,
                    ad_price: n
                  })
                },
                backFn() {
                  s.default.back()
                },
                closeFn() {
                  this.backShow = !1
                }
              }
              const a = e.default || t.exports,
                o = ["public", "protected", "private"]
              if (
                a.data &&
                o.some(function (t) {
                  return a[t]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    o.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              a.data ||
                ((a.data = {}),
                (a._descriptor = {}),
                o.forEach(function (t) {
                  const e = typeof a[t]
                  if ("object" === e) {
                    a.data = Object.assign(a.data, a[t])
                    for (const e in a[t]) a._descriptor[e] = {access: t}
                  }
                }))
            }
          },
          9953: (t, e, i) => {
            t.exports = function (t, e, n) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var s = i(3644)
              e.default = {
                props: ["url", "vurl", "w_picurl", "backpress"],
                data: () => ({
                  videosrc: "",
                  poster: "",
                  websrc: "",
                  allow: !1,
                  isLoading: !0,
                  style: {},
                  title: "",
                  backPng: "",
                  isFullScreen: !1
                }),
                onInit() {
                  this.$watch("backpress", "onBackpress"),
                    s.defineAdComponent.call(this, "web")
                },
                onTitleReceive(t) {
                  s.dispatchAdEvent.call(this, "onTitleReceive", t)
                },
                onVideoFinish(t) {
                  s.dispatchAdEvent.call(this, "onVideoFinish", t)
                },
                onHandleBack(t) {
                  s.dispatchAdEvent.call(this, "onHandleBack", t)
                },
                onBackpress() {
                  s.dispatchAdEvent.call(this, "onBackpress")
                }
              }
            }
          },
          1378: (t) => {
            t.exports = {
              ".mask": {
                width: "100%",
                height: "100%",
                position: "absolute",
                top: "0px",
                left: "0px",
                backgroundColor: "rgba(0,0,0,0.4)"
              },
              ".mask-body": {
                width: "570px",
                height: "500px",
                position: "absolute",
                top: "500px",
                left: "90px",
                backgroundColor: "#ffffff",
                flexDirection: "column",
                alignItems: "center"
              },
              ".mask-body_left": {
                width: "20px",
                height: "500px",
                position: "absolute",
                top: "500px",
                left: "70px",
                borderTopLeftRadius: "20px",
                borderBottomLeftRadius: "20px",
                backgroundColor: "#ffffff"
              },
              ".mask-body_right": {
                width: "20px",
                height: "500px",
                position: "absolute",
                top: "500px",
                right: "70px",
                borderTopRightRadius: "20px",
                borderBottomRightRadius: "20px",
                backgroundColor: "#ffffff"
              },
              ".title": {
                position: "absolute",
                top: "540px",
                left: "339px",
                fontSize: "36px",
                fontWeight: "600"
              },
              ".des": {position: "absolute", top: "650px", left: "225px"},
              ".mask_yes": {
                width: "480px",
                height: "90px",
                position: "absolute",
                top: "780px",
                left: "135px",
                backgroundColor: "#e62222"
              },
              ".mask_yes_left": {
                width: "45px",
                height: "90px",
                position: "absolute",
                top: "780px",
                left: "90px",
                backgroundColor: "#e62222",
                borderTopLeftRadius: "45px",
                borderBottomLeftRadius: "45px"
              },
              ".mask_yes_right": {
                width: "45px",
                height: "90px",
                position: "absolute",
                top: "780px",
                right: "90px",
                backgroundColor: "#e62222",
                borderTopRightRadius: "45px",
                borderBottomRightRadius: "45px"
              },
              ".mask_yes_text": {
                position: "absolute",
                top: "810px",
                left: "360px",
                color: "#ffffff",
                fontSize: "24px"
              },
              ".mask_close": {
                width: "480px",
                height: "90px",
                position: "absolute",
                top: "880px",
                left: "125px",
                backgroundColor: "#ffffff",
                borderRadius: "25px"
              },
              ".mask_close_text": {
                position: "absolute",
                top: "912px",
                left: "360px",
                fontSize: "20px"
              },
              "#page-bd-landing-full": {
                position: "absolute",
                opacity: 0,
                display: "none"
              },
              ".page-bd-landing-full-hw": {backgroundColor: "#ffffff"}
            }
          },
          3780: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              style: function () {
                return this.style.landingContainer
              },
              children: [
                {
                  type: "div",
                  attr: {},
                  style: function () {
                    return this.style.landingBar
                  },
                  shown: function () {
                    return this.isFullScreen
                  },
                  children: [
                    {
                      type: "image",
                      attr: {
                        src: function () {
                          return this.backPng
                        }
                      },
                      events: {click: "onHandleBack"},
                      style: function () {
                        return this.style.landingBtn
                      }
                    },
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return this.title
                        }
                      },
                      style: function () {
                        return this.style.landingTitle
                      }
                    }
                  ]
                },
                {
                  type: "video",
                  attr: {
                    muted: function () {
                      return this.muted
                    },
                    autoplay: function () {
                      return this.autoplay
                    },
                    src: function () {
                      return this.videosrc
                    },
                    poster: function () {
                      return this.poster
                    },
                    id: "lp-video"
                  },
                  shown: function () {
                    return this.videosrc
                  },
                  style: function () {
                    return this.style.videoContainer
                  },
                  id: "lp-video",
                  events: {finish: "onVideoFinish"}
                },
                {
                  type: "web",
                  attr: {
                    src: function () {
                      return this.websrc
                    },
                    allowthirdpartycookies: function () {
                      return this.allow
                    },
                    id: "web"
                  },
                  style: function () {
                    return this.style.landingWeb
                  },
                  events: {titlereceive: "onTitleReceive"},
                  id: "web"
                },
                {
                  type: "div",
                  attr: {},
                  style: function () {
                    return this.style.loadingContainer
                  },
                  shown: function () {
                    return this.isLoading
                  },
                  children: [
                    {
                      type: "text",
                      attr: {value: "加载中..."},
                      style: function () {
                        return this.style.loadingText
                      }
                    }
                  ]
                }
              ]
            }
          },
          428: (t) => {
            t.exports = {
              type: "stack",
              attr: {
                id: "stack-bd-landing-wrap",
                enablevideofullscreencontainer: function () {
                  return this.$app.$def.enablevideofullscreencontainer
                }
              },
              id: "stack-bd-landing-wrap",
              classList: ["ad-landing"],
              events: {click: "closeFn"},
              children: [
                {
                  type: "video",
                  attr: {
                    src: "/UnionAd/AdLanding/xxx.mp4",
                    id: "page-bd-landing-full",
                    autoplay: "false",
                    orientation: "landscape"
                  },
                  id: "page-bd-landing-full"
                },
                {
                  type: "ad-web",
                  attr: {
                    url: function () {
                      return this.websrc
                    },
                    id: "adWeb"
                  },
                  events: {pagestart: "pagestartFn"},
                  id: "adWeb"
                },
                {
                  type: "block",
                  attr: {},
                  children: [
                    {
                      type: "block",
                      attr: {},
                      shown: function () {
                        return this.isClickBaiduAdProbability
                      },
                      children: [
                        {
                          type: "web",
                          attr: {src: ""},
                          classList: ["mask"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "web",
                          attr: {},
                          classList: ["mask-body"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask-body_left"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask-body_right"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "提示"},
                          classList: ["title"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "您确定真的要退出吗？"},
                          classList: ["des"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "web",
                          attr: {},
                          classList: ["mask_yes"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask_yes_left"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask_yes_right"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "是"},
                          classList: ["mask_yes_text"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          },
                          events: {click: "backFn"}
                        },
                        {
                          type: "web",
                          attr: {},
                          classList: ["mask_close"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "否"},
                          classList: ["mask_close_text"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          },
                          events: {click: "closeFn"}
                        }
                      ]
                    },
                    {
                      type: "block",
                      attr: {},
                      shown: function () {
                        return !this.isClickBaiduAdProbability
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask-body"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask-body_left"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask-body_right"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "提示"},
                          classList: ["title"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "您确定真的要退出吗？"},
                          classList: ["des"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          events: {click: "backFn"},
                          classList: ["mask_yes"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask_yes_left"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["mask_yes_right"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "是"},
                          events: {click: "backFn"},
                          classList: ["mask_yes_text"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          events: {click: "closeFn"},
                          classList: ["mask_close"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        },
                        {
                          type: "text",
                          attr: {value: "否"},
                          events: {click: "closeFn"},
                          classList: ["mask_close_text"],
                          style: {
                            display: function () {
                              return this.backShow ? "flex" : "none"
                            }
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          522: (t, e, i) => {
            var n = i(9953)
            $app_define$("@app-component/ad-web", [], function (t, e, s) {
              n(s, e, t),
                e.__esModule && e.default && (s.exports = e.default),
                (s.exports.template = i(3780))
            })
          },
          3644: (t, e) => {
            "use strict"
            Object.defineProperty(e, "__esModule", {value: !0}),
              (e.validateAdstyle =
                e.dispatchAdEvent =
                e.defineAdComponent =
                  void 0)
            let i = function (t, e) {
              try {
                this.isAdDestroyed ||
                  (this.adEvent && this.adEvent[t]
                    ? this.adEvent[t].call(this, e)
                    : "shake" === t &&
                      this.parent &&
                      this.parent.adEvent &&
                      this.parent.adEvent.onClick &&
                      this.parent.adEvent.onClick.call(this.parent, e))
              } catch (t) {}
            }
            ;(e.validateAdstyle = function (t) {
              var e,
                i = [
                  "containerStyle",
                  "titleStyle",
                  "imgStyle",
                  "buttonStyle",
                  "iconStyle",
                  "descStyle",
                  "brandStyle",
                  "closeBtnStyle",
                  "downloadStyle",
                  "downloadBrandStyle",
                  "downloadIconStyle",
                  "downloadButtonStyle",
                  "downloadTextStyle",
                  "openAdBtnStyle"
                ]
              let n = !1
              for (e in (t = JSON.parse(JSON.stringify(t))))
                i && !~i.indexOf(e) && (n = !0)
              return !n
            }),
              (e.defineAdComponent = function (t) {
                try {
                  this.adTimer && clearInterval(this.adTimer)
                  let e = setInterval(() => {
                    if (this.isAdDestroyed || !this.$app) clearInterval(e)
                    else if (
                      this.$app &&
                      this.$app.$def &&
                      this.$app.$def.union_quick_app_sdk &&
                      this.$app.$def.union_quick_app_sdk.components
                    ) {
                      clearInterval(e)
                      let n = this.$app.$def.union_quick_app_sdk.components[t]
                      n &&
                        (Object.keys(n).forEach((t) => {
                          this[t] = n[t]
                        }),
                        i.call(this, "onInit"))
                    }
                  }, 10)
                  this.adTimer = e
                } catch (t) {}
              }),
              (e.dispatchAdEvent = i)
          }
        },
        e = {}
      function i(n) {
        var s = e[n]
        if (void 0 !== s) return s.exports
        var a = (e[n] = {exports: {}})
        return t[n](a, a.exports, i), a.exports
      }
      ;(() => {
        i(522)
        var t = i(1378),
          e = i(2166)
        $app_define$("@app-component/index", [], function (n, s, a) {
          e(a, s, n),
            s.__esModule && s.default && (a.exports = s.default),
            (a.exports.template = i(428)),
            (a.exports.style = t)
        }),
          $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
      })()
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
