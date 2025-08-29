!(function () {
  var t = function () {
    return (() => {
      var t,
        e,
        i = {
          7519: (t, e, i) => {
            t.exports = function (t, e, a) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var s = p(a("@app-module/system.app")),
                o = p(a("@app-module/system.prompt")),
                r = p(a("@app-module/system.router")),
                n = p(a("@app-module/system.clipboard")),
                l = i(2599)
              function p(t) {
                return t && t.__esModule ? t : {default: t}
              }
              e.default = {
                data: {
                  source: "",
                  oaid: "",
                  androidId: "",
                  passwordShow: !1,
                  password: "20230315",
                  passwordValue: "",
                  guiyinId: "",
                  configData: {},
                  hasAdRiskControl: "",
                  localAdDebugerBol: "",
                  hasMenubarRiskControl: "",
                  localMenuDebugerBol: "",
                  localHwDebugerBol: "",
                  isGuiYinSuccess: !1,
                  simStatus: "",
                  riskAdInstallList: [],
                  riskMenuInstallList: [],
                  riskHwInstallList: [],
                  hasGuiYinSuccess: !1,
                  enterTime: "",
                  timeExpire: null,
                  localMenubarRiskControlPass: ""
                },
                async onInit() {
                  this.source = s.default.getInfo().source || {}
                  const {oaid: t, userId: e} =
                    $getGlobalData("deviceData") || {}
                  ;(this.oaid = t),
                    (this.androidId = e),
                    (this.guiyinId =
                      (await $storage.getStorageSync("guiyin")) || ""),
                    (this.hasGuiYinSuccess =
                      (await $storage.getStorageSync("hasGuiYinSuccess")) ||
                      !1),
                    (this.configData = this.$app.$def.configData),
                    (this.hasAdRiskControl = this.$app.$def.hasAdRiskControl),
                    (this.hasMenubarRiskControl =
                      this.$app.$def.hasMenubarRiskControl),
                    (this.isGuiYinSuccess =
                      this.$app.$def.urlParams.isGuiYinSuccess),
                    (this.enterTime = this.$app.$def.enterTimestrap),
                    (this.timeExpire = this.$app.$def.isEnterAppTimeExpire),
                    (this.simStatus = this.$app.$def.simStatus || ""),
                    (this.riskAdInstallList =
                      (await (0, l.getRiskInstallFn)("ad")) || []),
                    (this.riskMenuInstallList =
                      (await (0, l.getRiskInstallFn)("MENU")) || []),
                    (this.localMenuDebugerBol = await $storage.getStorageSync(
                      "localMenuDebugerBol"
                    )),
                    (this.localHwDebugerBol = await $storage.getStorageSync(
                      "localHwDebugerBol"
                    )),
                    (this.localAdDebugerBol = await $storage.getStorageSync(
                      "localAdDebugerBol"
                    )),
                    (this.localMenubarRiskControlPass =
                      await $storage.getStorageSync(
                        "localMenubarRiskControlPass"
                      )),
                    "huawei" === this.$app.$def.mobilePhoneBrand &&
                      (this.riskHwInstallList =
                        (await (0, l.getRiskInstallFn)("HW")) || [])
                },
                copyToClip(t) {
                  n.default.set({
                    text: "string" == typeof t ? t : JSON.stringify(t),
                    success() {
                      o.default.showToast({message: "已复制到粘贴板"})
                    },
                    fail() {
                      o.default.showToast({message: "复制失败"})
                    }
                  })
                },
                async switchDomain(t) {
                  "test" === t
                    ? (await $storage.clearStorageSync(),
                      await $storage.setStorageSync({
                        key: "debugmode",
                        value: !0
                      }))
                    : (await $storage.clearStorageSync(),
                      await $storage.setStorageSync({
                        key: "debugmode",
                        value: !1
                      })),
                    o.default.showToast({
                      message: `切换${"test" === t ? "测试" : "正式"}环境成功`
                    }),
                    setTimeout(() => {
                      this.$app.exit()
                    }, 2e3)
                },
                showChangePrompt(t) {
                  this.passwordValue = t.value
                },
                submitFn() {
                  this.passwordValue.trim() == this.password
                    ? (this.routerLink(), (this.passwordShow = !1))
                    : o.default.showToast({message: "密码不正确"})
                },
                openPassFn(t) {
                  this.passwordShow = t
                },
                routerLink() {
                  r.default.push({
                    uri: "/WebView",
                    params: {
                      title: "",
                      uri: "http://h5.zhuishushenqi.com/public/activities/openQuickApp/index.html"
                    }
                  })
                }
              }
              const c = e.default || t.exports,
                d = ["public", "protected", "private"]
              if (
                c.data &&
                d.some(function (t) {
                  return c[t]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    d.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              c.data ||
                ((c.data = {}),
                (c._descriptor = {}),
                d.forEach(function (t) {
                  const e = typeof c[t]
                  if ("object" === e) {
                    c.data = Object.assign(c.data, c[t])
                    for (const e in c[t]) c._descriptor[e] = {access: t}
                  }
                }))
            }
          },
          9193: (t) => {
            t.exports = {
              ".picker-mask": {
                width: "100%",
                height: "100%",
                backgroundColor: "#ffffff",
                flexDirection: "column"
              },
              ".item_lay_scroll": {
                display: "flex",
                flexWrap: "wrap",
                textAlign: "center",
                color: "#333333"
              },
              ".item_lay_scroll .line": {
                paddingTop: "30px",
                paddingRight: "30px",
                paddingBottom: "30px",
                paddingLeft: "30px",
                fontSize: "32px",
                borderTopWidth: "2px",
                borderRightWidth: "2px",
                borderBottomWidth: "2px",
                borderLeftWidth: "2px",
                borderStyle: "solid",
                borderTopColor: "#999999",
                borderRightColor: "#999999",
                borderBottomColor: "#999999",
                borderLeftColor: "#999999",
                marginRight: "10px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "item_lay_scroll"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "line"}
                  ]
                }
              },
              ".item_lay": {
                width: "100%",
                paddingTop: "20px",
                paddingRight: "20px",
                paddingBottom: "20px",
                paddingLeft: "20px",
                flexDirection: "column",
                borderBottomWidth: "30px",
                borderBottomStyle: "solid",
                borderBottomColor: "#f3f3f3"
              },
              ".item_title": {
                fontSize: "40px",
                fontWeight: "bold",
                paddingBottom: "20px",
                color: "#9e0101"
              },
              ".appInfo": {flexDirection: "column"},
              ".appInfo_item": {
                width: "100%",
                paddingTop: "20px",
                paddingRight: "0px",
                paddingBottom: "20px",
                paddingLeft: "0px",
                color: "#666666",
                borderBottomWidth: "2px",
                borderBottomStyle: "dashed",
                borderBottomColor: "#d1d1d1"
              },
              ".risk_body": {flexDirection: "column"},
              ".appInfo_item-label": {fontWeight: "bold", color: "#000000"},
              ".mask_body": {
                position: "fixed",
                top: "0px",
                left: "0px",
                bottom: "0px",
                right: "0px",
                backgroundColor: "rgba(0,0,0,0.5)"
              },
              ".mask_body .mask_content": {
                width: "600px",
                height: "400px",
                position: "absolute",
                left: "75px",
                top: "400px",
                backgroundColor: "#ffffff",
                borderRadius: "20px",
                flexDirection: "row",
                alignItems: "center",
                paddingTop: "20px",
                paddingRight: "20px",
                paddingBottom: "100px",
                paddingLeft: "20px",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "mask_body"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "mask_content"}
                  ]
                }
              },
              ".mask_body .input-text": {
                width: "350px",
                height: "80px",
                lineHeight: "80px",
                paddingLeft: "30px",
                paddingRight: "30px",
                marginLeft: "30px",
                marginRight: "30px",
                borderTopWidth: "1px",
                borderRightWidth: "1px",
                borderBottomWidth: "1px",
                borderLeftWidth: "1px",
                borderStyle: "solid",
                borderTopColor: "#999999",
                borderRightColor: "#999999",
                borderBottomColor: "#999999",
                borderLeftColor: "#999999",
                borderRadius: "10px",
                fontSize: "30px",
                backgroundColor: "#ffffff",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "mask_body"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "input-text"}
                  ]
                },
                "borderTopColor:focus": "#f76160",
                "borderRightColor:focus": "#f76160",
                "borderBottomColor:focus": "#f76160",
                "borderLeftColor:focus": "#f76160"
              },
              ".mask_body .button": {
                position: "absolute",
                bottom: "80px",
                left: "200px",
                width: "200px",
                height: "70px",
                borderRadius: "10px",
                backgroundColor: "#a52a2a",
                color: "#ffffff",
                textAlign: "center",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "mask_body"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "button"}
                  ]
                }
              },
              ".mask_body .close": {
                width: "50px",
                height: "50px",
                backgroundImage:
                  "http://flow.zuocaibusiness.com/flow/cartoon/Images/common/close.png",
                backgroundSize: "100% 100%",
                position: "absolute",
                top: "15px",
                right: "15px",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "mask_body"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "close"}
                  ]
                }
              }
            }
          },
          0: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["picker-mask"],
              children: [
                {
                  type: "div",
                  attr: {},
                  classList: ["item_lay"],
                  children: [
                    {
                      type: "text",
                      attr: {value: "选择环境后重新打开小程序"},
                      classList: ["item_title"]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["item_lay_scroll"],
                      children: [
                        {
                          type: "div",
                          attr: {dataDomain: "i1"},
                          classList: ["line"],
                          events: {
                            click: function (t) {
                              return this.switchDomain("test", t)
                            }
                          },
                          children: [{type: "text", attr: {value: "测试环境"}}]
                        },
                        {
                          type: "div",
                          attr: {dataDomain: "i1"},
                          classList: ["line"],
                          events: {click: "switchDomain"},
                          children: [{type: "text", attr: {value: "正式环境"}}]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  classList: ["item_lay"],
                  children: [
                    {
                      type: "text",
                      attr: {value: "应用来源"},
                      classList: ["item_title"]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["appInfo"],
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.oaid, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "oaid:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.oaid
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.androidId, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "androidId:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.androidId
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.source.packageName, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "一级来源:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.source.packageName
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.source.type, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "来源类型:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.source.type
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.source.extra, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "来源其他信息:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.source.extra
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.riskAdInstallList, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "广告风险码:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return JSON.stringify(this.riskAdInstallList)
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(
                                this.riskMenuInstallList,
                                t
                              )
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "menu 风险码:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return JSON.stringify(
                                    this.riskMenuInstallList
                                  )
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          shown: function () {
                            return "huawei" === this.$app.$def.mobilePhoneBrand
                          },
                          classList: ["appInfo_item"],
                          events: {
                            click: function (t) {
                              return this.copyToClip(this.riskHwInstallList, t)
                            }
                          },
                          children: [
                            {
                              type: "text",
                              attr: {value: "华为风险码:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return (
                                    JSON.stringify(this.riskHwInstallList) +
                                    "/" +
                                    this.localHwDebugerBol
                                  )
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "SIM卡:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.simStatus
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "isGuiYinSuccess:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.isGuiYinSuccess
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "hasGuiYinSuccess:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.hasGuiYinSuccess
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "传入时间戳:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.enterTime
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "是否过期:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.timeExpire
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "归因Id:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.guiyinId
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "万能配置:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return (
                                    "IsMenu: " + this.configData.IsMenu + "；"
                                  )
                                }
                              }
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return "IsAd: " + this.configData.IsAd + "；"
                                }
                              }
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return "IsIpBack: " + this.configData.IsIpBack
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "Menu 优化缓存:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.localMenubarRiskControlPass
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "是否 Menu 风控:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return (
                                    this.hasMenubarRiskControl +
                                    "/" +
                                    this.localMenuDebugerBol
                                  )
                                }
                              }
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["appInfo_item"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "是否 Ad 风控:"},
                              classList: ["appInfo_item-label"]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return (
                                    this.hasAdRiskControl +
                                    "/" +
                                    this.localAdDebugerBol
                                  )
                                }
                              }
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  classList: ["item_lay"],
                  children: [
                    {
                      type: "text",
                      attr: {value: "跳转链接"},
                      classList: ["item_title"]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["item_lay_scroll"],
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["line"],
                          events: {
                            click: function (t) {
                              return this.openPassFn(!0, t)
                            }
                          },
                          children: [
                            {type: "text", attr: {value: "跳转H5页面"}}
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return this.passwordShow
                  },
                  classList: ["mask_body"],
                  children: [
                    {
                      type: "div",
                      attr: {},
                      classList: ["mask_content"],
                      children: [
                        {
                          type: "text",
                          attr: {value: "请输入密码"},
                          classList: ["title"]
                        },
                        {
                          type: "input",
                          attr: {type: "password"},
                          classList: ["input-text"],
                          events: {change: "showChangePrompt"}
                        },
                        {
                          type: "text",
                          attr: {value: " 确认 "},
                          events: {click: "submitFn"},
                          classList: ["button"]
                        },
                        {
                          type: "div",
                          attr: {},
                          events: {
                            click: function (t) {
                              return this.openPassFn(!1, t)
                            }
                          },
                          classList: ["close"]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          8395: (t) => {
            "use strict"
            t.exports = {
              defaultDebugerPkgForAdList: [
                "ch.com.vivo.hw.ctest",
                "cn.i4.mobile",
                "com.baidu.hi",
                "com.cpc.sdk.testweb",
                "com.fvcorp.android.aijiasuclient",
                "com.ichano.deepipconverter",
                "com.iclicash.adv",
                "com.ifast.virtualvpn",
                "com.iknow.client",
                "com.linghang520.jlipnet",
                "com.lishun.flyfish",
                "com.qi.earthnutproxy",
                "com.qi.hjproxy",
                "com.qi.staticsproxy",
                "com.teamtalk.im",
                "com.tuziip.tuzi",
                "com.vivo.hybrid.debugger",
                "com.vivo.hybrid.sdkdemo",
                "com.xiyan.xiniu",
                "com.yiqixie.kem",
                "org.hapjs.debugger",
                "org.hapjs.mockup",
                "top.a6b.shendunet",
                "tool.seagull.v",
                "main.smart.zaozhuang",
                "cn.jb321.android.jbzs",
                "com.github.shadowsocks",
                "com.heytap.ocsp.client",
                "com.heytap.testing",
                "com.nearme.instant.router.demo"
              ]
            }
          },
          2599: (t, e, i) => {
            "use strict"
            var a,
              s =
                (a = $app_require$("@app-module/system.package")) &&
                a.__esModule
                  ? a
                  : {default: a},
              o = i(8395)
            function r(t) {
              return new Promise((e, i) => {
                s.default.hasInstalled({
                  package: t,
                  success: function (t) {
                    e(t.result)
                  },
                  fail: function () {
                    e(!1)
                  }
                })
              })
            }
            t.exports = {
              getRiskCode: async function (t = "ad") {
                let e = ""
                const i = o.defaultDebugerPkgForAdList.map((t) => r(t))
                return (
                  (await Promise.all(i)).some((t) => t) &&
                    ($storage.setStorageSync({
                      key: "localAdDebugerBol",
                      value: !0
                    }),
                    (e = "1014")),
                  e
                )
              },
              isInstallPkg: r,
              isRiskControl: async ({
                enterIntoTimeStr: t,
                enterIntoTimeBol: e
              }) => {
                const i = (await $storage.getStorageSync("configData")) || {},
                  a = await $storage.getStorageSync("hasGuiYinSuccess"),
                  s = await $storage.getStorageSync("localAdDebugerBol"),
                  {IsAd: o, IsIpBack: r} = i
                return !!(o || r || s) || (t ? e : !a)
              },
              getRiskInstallFn: async function (t = "ad") {
                const e =
                    "ad" === t
                      ? o.defaultDebugerPkgForAdList
                      : defaultDebugerPkgForMenubarList,
                  i = e.map((t) => r(t)),
                  a = await Promise.all(i),
                  s = []
                return (
                  a.map((t, i) => {
                    if (t) return s.push(e[i]), e[i]
                  }),
                  s
                )
              }
            }
          }
        },
        a = {}
      function s(t) {
        var e = a[t]
        if (void 0 !== e) return e.exports
        var o = (a[t] = {exports: {}})
        return i[t](o, o.exports, s), o.exports
      }
      ;(t = s(9193)),
        (e = s(7519)),
        $app_define$("@app-component/index", [], function (i, a, o) {
          e(o, a, i),
            a.__esModule && a.default && (o.exports = a.default),
            (o.exports.template = s(0)),
            (o.exports.style = t)
        }),
        $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
