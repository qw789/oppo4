!(function () {
  var e = function () {
    return (() => {
      var e = {
          8793: (e, t, a) => {
            e.exports = function (e, t, i) {
              "use strict"
              Object.defineProperty(t, "__esModule", {value: !0}),
                (t.default = void 0)
              var o = p(i("@app-module/system.router")),
                n = p(i("@app-module/system.fetch")),
                r = p(i("@app-module/system.device")),
                s = p(i("@app-module/system.app")),
                c = a(4659)
              function p(e) {
                return e && e.__esModule ? e : {default: e}
              }
              t.default = {
                public: {
                  url: c.url,
                  userInfo: {nickname: "", _id: ""},
                  accountInfo: {balance: 0, voucherCount: 0},
                  autoBuy: !1,
                  firstLoadPage: !0,
                  iosPayTip: !1,
                  buttonConfig: {recharge: !1},
                  deviceInfo: {},
                  channel: "",
                  versionName: ""
                },
                private: {fullscreenTimer: null},
                onInit() {
                  const e = this
                  ;(e.channel = e.$app.$def.mobilePhoneBrand),
                    r.default.getInfo({
                      success: function (t) {
                        e.deviceInfo = t
                      }
                    })
                },
                onReady() {
                  ;["vivo", "xiaomi"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.handleFullScreen()
                },
                onShow() {
                  ;["oppo", "huawei"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.handleFullScreen(),
                    this.$app.login().then((e) => {
                      ;(this.userInfo = e),
                        this.$app.queryAlias(e.token),
                        (this.versionName = s.default.getInfo().versionName),
                        this.getAccountInfo()
                    })
                },
                onHide() {
                  ;["oppo", "huawei"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.$page.exitFullscreen()
                },
                handleFullScreen() {
                  this.$app.$def.hasMenubarRiskControl ||
                    (this.fullscreenTimer && clearTimeout(this.fullscreenTimer),
                    (this.fullscreenTimer = setTimeout(() => {
                      "huawei" !== this.$app.$def.mobilePhoneBrand &&
                        this.$element("stack-setting-wrap") &&
                        this.$element("stack-setting-wrap").requestFullscreen({
                          screenOrientation: "portrait"
                        }),
                        ("vivo" !== this.$app.$def.mobilePhoneBrand &&
                          "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                          (this.$element("page-setting-full") &&
                            this.$element(
                              "page-setting-full"
                            ).requestFullscreen({
                              screenOrientation: "portrait|landscape"
                            }))
                    }, 100)))
                },
                getUserInfo() {
                  const e = this
                  n.default.fetch({
                    url: c.url.user.userInfo + "?token=" + e.userInfo.token,
                    responseType: "json",
                    header: {appName: "quickApp"},
                    success: (t) => {
                      t.data && t.data.ok && (e.userInfo = t.data)
                    }
                  })
                },
                getAccountInfo() {
                  const e = this
                  n.default.fetch({
                    url: c.url.user.account + "?token=" + e.userInfo.token,
                    responseType: "json",
                    header: {appName: "quickApp"},
                    success: (t) => {
                      t.data && t.data.ok && (e.accountInfo = t.data)
                    }
                  })
                },
                jump(e) {
                  o.default.push({uri: e})
                },
                jumpWebView(e, t) {
                  o.default.push({uri: "/WebView", params: {title: t, uri: e}})
                }
              }
              const l = t.default || e.exports,
                u = ["public", "protected", "private"]
              if (
                l.data &&
                u.some(function (e) {
                  return l[e]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    u.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              l.data ||
                ((l.data = {}),
                (l._descriptor = {}),
                u.forEach(function (e) {
                  const t = typeof l[e]
                  if ("object" === t) {
                    l.data = Object.assign(l.data, l[e])
                    for (const t in l[e]) l._descriptor[t] = {access: e}
                  }
                }))
            }
          },
          5620: (e, t, a) => {
            e.exports = function (e, t, i) {
              "use strict"
              Object.defineProperty(t, "__esModule", {value: !0}),
                (t.default = void 0)
              var o = a(1749)
              t.default = {
                props: ["backgroundcolor"],
                data: {iconLoading: o.iconLoading}
              }
            }
          },
          7801: (e) => {
            e.exports = {
              ".page-mine-wraper": {width: "100%", flexDirection: "column"},
              ".page-mine-wraper .userInfo": {
                height: "140px",
                marginTop: "0px",
                marginRight: "30px",
                marginBottom: "0px",
                marginLeft: "30px",
                display: "flex",
                alignItems: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"}
                  ]
                }
              },
              ".page-mine-wraper .userInfo div": {
                marginLeft: "30px",
                display: "flex",
                flexDirection: "column",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"},
                    {t: "d"},
                    {t: "t", n: "div"}
                  ]
                }
              },
              ".page-mine-wraper .userInfo .name": {
                height: "40px",
                fontSize: "30px",
                lineHeight: "40px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "name"}
                  ]
                }
              },
              ".page-mine-wraper .userInfo .id": {
                height: "40px",
                fontSize: "24px",
                lineHeight: "40px",
                color: "#999999",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "id"}
                  ]
                }
              },
              ".page-mine-wraper .userInfo .bind": {
                fontSize: "24px",
                lineHeight: "40px",
                color: "#e14a4a",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "bind"}
                  ]
                }
              },
              ".page-mine-wraper .userInfo .avatar": {
                width: "72px",
                height: "72px",
                borderRadius: "999px",
                fontSize: "60px",
                lineHeight: "140px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "userInfo"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "avatar"}
                  ]
                }
              },
              ".page-mine-wraper .user-list": {
                paddingTop: "0px",
                paddingRight: "30px",
                paddingBottom: "0px",
                paddingLeft: "30px",
                display: "flex",
                alignItems: "center",
                width: "100%",
                height: "148px",
                borderTopWidth: "0px",
                borderRightWidth: "0px",
                borderBottomWidth: "0px",
                borderLeftWidth: "0px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .icon": {
                marginRight: "20px",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "icon"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .icon image": {
                width: "80px",
                height: "80px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "icon"},
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .vip": {
                marginRight: "20px",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "vip"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .vip image": {
                width: "56px",
                height: "56px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "vip"},
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .left": {
                flex: 1,
                display: "flex",
                height: "148px",
                flexDirection: "column",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "left"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .left .con1": {
                fontSize: "32px",
                color: "#676767",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "left"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "con1"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .left .con2": {
                marginTop: "10px",
                fontSize: "26px",
                color: "#9a9a9a",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "left"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "con2"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .right": {
                display: "flex",
                height: "148px",
                alignItems: "center",
                justifyContent: "flex-end",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "right"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .right .toPay": {
                width: "120px",
                height: "48px",
                borderTopWidth: "2px",
                borderRightWidth: "2px",
                borderBottomWidth: "2px",
                borderLeftWidth: "2px",
                borderStyle: "solid",
                borderTopColor: "#e14a4a",
                borderRightColor: "#e14a4a",
                borderBottomColor: "#e14a4a",
                borderLeftColor: "#e14a4a",
                borderRadius: "48px",
                fontSize: "24px",
                color: "#e14a4a",
                textAlign: "center",
                lineHeight: "48px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "right"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "toPay"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .right .text": {
                color: "#e14a4a",
                fontSize: "26px",
                paddingRight: "10px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "right"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "text"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .right .arrow": {
                width: "26px",
                height: "26px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "right"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "arrow"}
                  ]
                }
              },
              ".page-mine-wraper .user-list .right .autobuy": {
                width: "100px",
                height: "50px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "user-list"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "right"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "autobuy"}
                  ]
                }
              },
              ".page-mine-wraper .versionNumber": {
                width: "100%",
                paddingTop: "20px",
                paddingRight: "0px",
                paddingBottom: "20px",
                paddingLeft: "0px",
                textAlign: "center",
                fontSize: "24px",
                color: "#d6d5d8",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "versionNumber"
                    }
                  ]
                }
              },
              ".page-mine-wraper .btn": {
                marginTop: "200px",
                marginRight: "auto",
                marginBottom: "0px",
                marginLeft: "auto",
                width: "594px",
                height: "100px",
                backgroundColor: "#ee4745",
                borderRadius: "50px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "btn"}
                  ]
                }
              },
              ".page-mine-wraper .btn text": {
                width: "100%",
                height: "100%",
                fontSize: "35px",
                fontWeight: "500",
                color: "#ffffff",
                textAlign: "center",
                lineHeight: "100px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "page-mine-wraper"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "btn"},
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              "#page-setting-full": {
                position: "absolute",
                opacity: 0,
                display: "none"
              }
            }
          },
          757: (e) => {
            e.exports = {
              ".c-loading": {
                position: "absolute",
                zIndex: 999,
                top: "0px",
                left: "0px",
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f7f7f7"
              },
              ".c-loading .inner": {
                width: "90px",
                height: "90px",
                paddingTop: "15px",
                paddingRight: "15px",
                paddingBottom: "15px",
                paddingLeft: "15px",
                borderRadius: "10px",
                backgroundColor: "#000000",
                opacity: 0.8,
                alignItems: "center",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "c-loading"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "inner"}
                  ]
                }
              },
              ".c-loading .inner image": {
                width: "40px",
                height: "40px",
                animationTimingFunction: "linear",
                animationDuration: "3000ms",
                animationIterationCount: -1,
                animationName: "rotate",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "c-loading"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "inner"},
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              "@KEYFRAMES": {
                rotate: [
                  {transform: '{"rotate":"0deg"}', time: 0},
                  {transform: '{"rotate":"360deg"}', time: 100}
                ]
              }
            }
          },
          6437: (e) => {
            e.exports = {
              type: "div",
              attr: {},
              classList: ["c-loading"],
              style: {
                backgroundColor: function () {
                  return this.backgroundcolor || "#f7f7f7"
                }
              },
              children: [
                {
                  type: "div",
                  attr: {},
                  classList: ["inner"],
                  children: [
                    {
                      type: "image",
                      attr: {
                        src: function () {
                          return this.iconLoading
                        }
                      }
                    }
                  ]
                }
              ]
            }
          },
          7044: (e) => {
            e.exports = {
              type: "stack",
              attr: {
                id: "stack-setting-wrap",
                enablevideofullscreencontainer: function () {
                  return this.$app.$def.enablevideofullscreencontainer
                }
              },
              id: "stack-setting-wrap",
              children: [
                {
                  type: "video",
                  attr: {
                    src: "/packages/common/Setting/xxx.mp4",
                    id: "page-setting-full",
                    autoplay: "false",
                    orientation: "landscape"
                  },
                  id: "page-setting-full"
                },
                {
                  type: "div",
                  attr: {},
                  classList: ["page-mine-wraper"],
                  children: [
                    {
                      type: "div",
                      attr: {},
                      classList: ["user-list"],
                      events: {
                        click: function (e) {
                          return this.jumpWebView(
                            `${this.$app.$def.aggrementUrl}`,
                            "用户协议",
                            e
                          )
                        }
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["icon"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://wechatapp.zhuishushenqi.com/zhuishu/images/setting/yhxy.png"
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["left"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "用户协议"},
                              classList: ["con1"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["right"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://statics.zhuishushenqi.com/quickApp/arrow.png"
                              },
                              classList: ["arrow"]
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["user-list"],
                      events: {
                        click: function (e) {
                          return this.jumpWebView(
                            `${this.$app.$def.privacyUrl}`,
                            "用户隐私保护政策",
                            e
                          )
                        }
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["icon"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://wechatapp.zhuishushenqi.com/zhuishu/images/setting/yhys.png"
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["left"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "用户隐私保护政策"},
                              classList: ["con1"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["right"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://statics.zhuishushenqi.com/quickApp/arrow.png"
                              },
                              classList: ["arrow"]
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["user-list"],
                      events: {
                        click: function (e) {
                          return this.jumpWebView(
                            `https://h5.zhuishushenqi.com/agreement/public-guidelinesForTortClaims.html?cn=${this.$app.$def.appName}`,
                            "侵权申诉指引",
                            e
                          )
                        }
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["icon"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://wechatapp.zhuishushenqi.com/zhuishu/images/setting/qqzy.png"
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["left"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "侵权申述指引"},
                              classList: ["con1"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["right"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "https://statics.zhuishushenqi.com/quickApp/arrow.png"
                              },
                              classList: ["arrow"]
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["btn"],
                      events: {
                        click: function (e) {
                          return this.jumpWebView(
                            `https://h5.zhuishushenqi.com/public/faq/kyy_cancel_account.html?platform=android&plversion=4.3&userId=${
                              userInfo._id
                            }&vip=${
                              accountInfo.isMonthly
                            }&channel=${channel}&deviceModel=${
                              deviceInfo.model
                            }&systemVersion=${
                              deviceInfo.osVersionCode
                            }&t=${new Date().getTime()}`,
                            "账号注销",
                            e
                          )
                        }
                      },
                      children: [{type: "text", attr: {value: "注销账号"}}]
                    },
                    {
                      type: "loading",
                      attr: {},
                      shown: function () {
                        return this.isLoading
                      }
                    }
                  ]
                }
              ]
            }
          },
          2977: (e, t, a) => {
            var i = a(757),
              o = a(5620)
            $app_define$("@app-component/loading", [], function (e, t, n) {
              o(n, t, e),
                t.__esModule && t.default && (n.exports = t.default),
                (n.exports.template = a(6437)),
                (n.exports.style = i)
            })
          },
          1749: (e, t) => {
            "use strict"
            function a(e) {
              return `http://flow.zuocaibusiness.com/flow/quick/zhuishu_free/${e}`
            }
            function i(e) {
              return `http://flow.zuocaibusiness.com/flow/cartoon/Images/${e}`
            }
            Object.defineProperty(t, "__esModule", {value: !0}),
              (t.ylhAdLogo =
                t.vivoAdLogo =
                t.oppoAdLogo =
                t.miAdLogo =
                t.iconScore =
                t.iconPlayer =
                t.iconNavhomeActive =
                t.iconNavhome =
                t.iconNavPlayletActive =
                t.iconNavPlaylet =
                t.iconNavPersonalActive =
                t.iconNavPersonal =
                t.iconNavDiscoverActive =
                t.iconNavDiscover =
                t.iconNavClassifyActive =
                t.iconNavClassify =
                t.iconNavBookshelfActive =
                t.iconNavBookshelf =
                t.iconLock =
                t.iconLoading =
                t.iconCancelWhite =
                t.iconCancelGray =
                t.iconCancelFillet =
                t.iconArrowDown =
                t.iconAddShortcut =
                t.hwAdLogo =
                t.baiduAdLogo =
                t.alipayPoster =
                  void 0)
            ;(t.iconCancelWhite = a("icon_cancel_white.png")),
              (t.iconNavBookshelf = a("icon-nav-bookshelf.png")),
              (t.iconNavBookshelfActive = a("icon-nav-bookshelf-active.png")),
              (t.iconNavhome = a("icon-nav-home.png")),
              (t.iconNavhomeActive = a("icon-nav-home-active.png")),
              (t.iconNavClassify = a("icon-nav-classify.png")),
              (t.iconNavClassifyActive = a("icon-nav-classify-active.png")),
              (t.iconNavPersonal = a("icon-nav-personal.png")),
              (t.iconNavPersonalActive = a("icon-nav-personal-active.png")),
              (t.iconNavDiscover = a("icon-nav-discover.png")),
              (t.iconNavDiscoverActive = a("icon-nav-discover-active.png")),
              (t.oppoAdLogo = a("oppo_ad_logo.png")),
              (t.miAdLogo = a("xiaomi_ad_logo.png")),
              (t.hwAdLogo = a("huawei_ad_logo.png")),
              (t.vivoAdLogo = a("vivo_ad_logo.png")),
              (t.ylhAdLogo = a("ylh_ad_logo.png")),
              (t.baiduAdLogo = a("baidu_ad_logo.png")),
              (t.iconCancelGray = a("icon_cancel_gray.png")),
              (t.iconScore = a("icon_score.png")),
              (t.iconCancelFillet = a("icon_cancel_fillet.png")),
              (t.iconLoading = a("icon-loading.png")),
              (t.alipayPoster = a("alipay-poster.jpg")),
              (t.iconArrowDown = a("arrow-down.png")),
              (t.iconPlayer = a("playlet/icon-player.png")),
              (t.iconAddShortcut = a("playlet/add-shortcut.png")),
              (t.iconLock = a("playlet/icon-lock.png")),
              (t.iconNavPlaylet = i("playlet/4005/2-1.png")),
              (t.iconNavPlayletActive = i("playlet/4005/2-2.png"))
          },
          4659: (e) => {
            "use strict"
            const t = "https://api.zhuishushenqi.com",
              a = "https://chapter3.zhuishushenqi.com/chapter2/",
              i = "https://b.zhuishushenqi.com",
              o = "https://pay.zhuishushenqi.com",
              n = "https://purchase.zhuishushenqi.com",
              r = "https://goldcoin.zhuishushenqi.com",
              s = "https://bookapi01.zhuishushenqi.com",
              c = "https://auth.zhuishushenqi.com",
              p = "https://chapter31.zhuishushenqi.com/chapter2/",
              l = "https://apinew.zhuishushenqi.com"
            function u() {
              return (
                "https://" +
                [
                  "bookapi01",
                  "bookapi02",
                  "bookapi03",
                  "bookapi04",
                  "bookapi05"
                ][parseInt(5 * Math.random() + 1, 10) - 1] +
                ".zhuishushenqi.com"
              )
            }
            const h = {
                configInfo: t + "/config/info",
                cdn: "https://statics.zhuishushenqi.com",
                recommend: i + "/book/",
                getBookDetail: t + "/book/",
                getBookDetailNew: u() + "/book/",
                getBookChapterBought: n + "/purchase/book/",
                readRecord: t + "/user/book/readRecord",
                getBookSource: t + "/btoc",
                getBookChapterList: u() + "/dtoc/",
                bookRecord: t + "/user/mweb/readRecord",
                getBookChapterDetail: a,
                getBookChapterPrice: n + "/purchase/batchInfo",
                getComments: t + "/books/",
                category: {
                  statistics: t + "/cats/lv2/statistics",
                  level: t + "/cats/lv2",
                  books: t + "/book/by-categories"
                },
                user: {
                  login: t + "/user/login",
                  logoff: t + "/user/quickLoginOff",
                  account: t + "/user/account",
                  monthlyInfo: t + "/user/monthly/info",
                  config: t + "/mweb/user/config",
                  detail: t + "/user/detail-info",
                  bookshelf: t + "/v3/user/bookshelf",
                  userInfo: t + "/user/info"
                },
                bConfig: {
                  categoryStatics: i + "/category/statics",
                  categoryCats: i + "/category/cats",
                  fuzzySearch: i + "/books/fuzzy-search",
                  ranklist: i + "/category/ranklist?node=",
                  rankinfo:
                    i +
                    "/category/rankinfo?ajax=ajax&size=100&st=1&type=main_free&packageName=",
                  home:
                    i +
                    "/category/classifylist?node=f0b9f6cb3f35454a89848f92bc4eece8",
                  monthly: i + "/category/classifylist",
                  booklist: i + "/category/booklist",
                  hotWord: i + "/book/hot-word",
                  author: i + "/books/accurate-search-author",
                  auto_search: i + "/books/auto-suggest",
                  recommend: i + "/book/",
                  getCpsChannel: i + "/cps/channel"
                },
                batchBuyBookChapter: n + "/v2/purchase/batchBuy",
                pay: {
                  weixin: t + "/mweb/charge/wechatpay",
                  alipay: t + "/mweb/charge/alipay",
                  weixinForMonthly: t + "/mweb/monthy/wechatpay",
                  alipayForMonthly: o + "/pay/unifiedorder",
                  productId: t + "/charge/product?platform=mweb",
                  confirm: t + "/charge/order/status/",
                  payStatus: o + "/pay/status/",
                  weixinForSignIn: t + "/mweb/charge/signIn/weixinpay",
                  forPartner: t + "/charge/union/product",
                  payEcommerce: t + "/ec/orders",
                  unifiedorder: o + "/pay/unifiedorder"
                },
                setTags: t + "/quick/set-tags",
                getTags: t + "/quick/get-tags",
                getUserSign: r + "/user/sign?group=quickApp&token=",
                doSign: r + "/user/do-sign?group=quickApp&token=",
                getTasks:
                  r + "/v2/tasks?version=9&platform=android&special=&token=",
                finishTask: r + "/tasks",
                uploadReadTime: r + "/user/read-time",
                readTime: r + "/user/read-time?group=quickApp&token=",
                popup:
                  t + "/v2/activity/popup?platform=quickApp&version=&channel=",
                floatLayer:
                  t +
                  "/v2/activity/floatLayer?platform=quickApp&version=&channel=",
                queryAlias: t + "/quick/query-alias",
                bindAlias: t + "/quick/bind-alias",
                getTaskId: t + "/push/getTaskId",
                isMarketBook: t + "/book/market/paid",
                getRechargeNum: t + "/quick/recharge",
                reportRechargeNum: t + "/quick/recharge/report",
                getUserPayCount: o + "/pay/user/count",
                getIndexImgs: i + "/advert_center/cpt_splash_adverts",
                getBookshelfTopRecommend:
                  i +
                  "/book/bookshelf-top-recommend?group=quickapp&v=" +
                  new Date().getTime(),
                getChapterLinkById: u() + "/ntoc/chapter",
                crypto: {
                  getBookDetail: u() + "/book/crypto/",
                  getBookSource: u() + "/btoc/crypto",
                  getBookChapterList: u() + "/btoc/crypto/",
                  getBookChapterListNew: u() + "/dtoc/crypto/",
                  getBookChapterBought:
                    c + "/purchase/crypto/v2/book/chapters/bought",
                  batchBuyBookFreeChapter: c + "/purchase/crypto/buy/free",
                  batchBuyBookChapter: c + "/purchase/crypto/batchBuy",
                  getBookChapter2Detail: a,
                  getBookChapter2DetailForYuewen: p,
                  getBookRealPoint: c + "/purchase/book/price",
                  getBookChapterPrice: c + "/purchase/batchInfo",
                  costLog: c + "/purchase/record",
                  singleBuyBookChapterByAd: u() + "/book/crypto/"
                },
                onlineconfig: l + "/onlineconfig/list?type=",
                getCity: t + "/user/getCity",
                ad: {
                  advert_list: i + "/advert_center/advert_list",
                  switch_config: i + "/advert_center/switch_config"
                },
                bookCpsRecommand: l + "/book/cps/recommand"
              },
              d = {
                cdn: "https://statics.zhuishushenqi.com",
                page: {
                  home: i + "/category/minlist?pl=android&type=main_free&node="
                },
                getNodeData:
                  i + "/category/info?pl=androidtype=main_free&node=",
                category: i + "/category/statics?type=main_free",
                categoryDetail: i + "/category/fuzzy-search",
                nodeList: i + "/category/booklist",
                hotword: i + "/hotword/list?type=main_free",
                hot: t + "/book/hot-word?appName=zhuishuFree",
                fuzzySearch: i + "/books/fuzzy-search",
                autoSearch: i + "/books/auto-suggest",
                user: {
                  account: t + "/user/account",
                  monthlyInfo: t + "/user/monthly/info",
                  config: t + "/mweb/user/config",
                  detail: t + "/user/detail-info",
                  bookshelf: t + "/v3/user/bookshelf",
                  bookshelfdiff: t + "/v3/user/bookshelf/diff",
                  userInfo: t + "/user/info"
                },
                log: {
                  payLog: t + "/charge/order",
                  costLog: n + "/purchase/record"
                },
                voucher: {
                  voucher: t + "/voucher",
                  activitiespay: t + "/charge/activitiespay",
                  useable: t + "/voucher",
                  unuseable: t + "/voucher",
                  expired: t + "/voucher"
                },
                bConfig: {
                  categoryStatics: i + "/category/statics",
                  categoryCats: i + "/category/cats",
                  fuzzySearch: i + "/books/fuzzy-search",
                  ranklist:
                    i +
                    "/v2/category/ranklist?node=8c31c6a912464c3e9de4cc6c2c8c402a",
                  rankinfo: i + "/category/rankinfo?ajax=ajax",
                  home:
                    i +
                    "/category/classifylist?node=f0b9f6cb3f35454a89848f92bc4eece8",
                  monthly: i + "/category/classifylist",
                  booklist: i + "/category/booklist",
                  hotWord: i + "/book/hot-word",
                  author: i + "/books/accurate-search-author",
                  auto_search: i + "/books/auto-suggest",
                  recommend: i + "/book/"
                },
                crypto: {
                  getBookDetail: s + "/book/crypto/",
                  getBookSource: s + "/btoc/crypto",
                  getBookChapterList: s + "/dtoc/crypto/",
                  getBookChapterListNew: s + "/dtoc/crypto/",
                  getBookChapterBought:
                    c + "/purchase/crypto/v2/book/chapters/bought",
                  batchBuyBookFreeChapter: c + "/purchase/crypto/buy/free",
                  batchBuyBookChapter: c + "/purchase/crypto/batchBuy",
                  getBookChapter2Detail: a,
                  getBookChapter2DetailForYuewen: p,
                  getBookRealPoint: c + "/purchase/book/price"
                },
                domainName: "http://flow.zuocaibusiness.com"
              }
            e.exports = {url: h, config: d}
          }
        },
        t = {}
      function a(i) {
        var o = t[i]
        if (void 0 !== o) return o.exports
        var n = (t[i] = {exports: {}})
        return e[i](n, n.exports, a), n.exports
      }
      ;(() => {
        a(2977)
        var e = a(7801),
          t = a(8793)
        $app_define$("@app-component/index", [], function (i, o, n) {
          t(n, o, i),
            o.__esModule && o.default && (n.exports = o.default),
            (n.exports.template = a(7044)),
            (n.exports.style = e)
        }),
          $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
      })()
    })()
  }
  if ("undefined" == typeof window) return e()
  window.createPageHandler = e
})()
