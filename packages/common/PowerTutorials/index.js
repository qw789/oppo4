!(function () {
  var t = function () {
    return (() => {
      var t,
        e,
        i = {
          5114: (t) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a,
                o =
                  (a = i("@app-module/system.router")) && a.__esModule
                    ? a
                    : {default: a}
              e.default = {
                protected: {
                  showType: "left",
                  pageTipsList: {
                    left: [
                      {
                        title: "自动调节屏幕亮度",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsLeft1.png",
                        tips: "降低屏幕亮度或打开自动调节屏幕亮度既能保护眼睛，又能节省电量，合理调节屏幕亮度是提升电池续航能力的重要手段"
                      },
                      {
                        title: "合理设置屏幕休眠时间",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsLeft2.png",
                        tips: "可以把自动锁屏时间设置为15秒左右，通过合理设置屏幕休眠时间来节约电量"
                      },
                      {
                        title: "精简消息通知",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsLeft3.png",
                        tips: "对于不重要的应用，可以直接关闭其消息通知，从而减少手机的唤醒次数，节省电量"
                      },
                      {
                        title: "关闭不必要的软件自启",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsLeft4.png",
                        tips: "可以关闭所有不需要自启动的应用，只保留你确实需要的应用，手机开机或者重启时，就不会有一大堆应用在后台自动运行，从而节省了电量"
                      },
                      {
                        title: "手机震动提醒",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsLeft5.png",
                        tips: "震动对电量消耗很快，有铃声就不要开震动了，它能不用就尽量不用"
                      }
                    ],
                    right: [
                      {
                        title: "培养良好的充电习惯",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsRight1.png",
                        tips: "不建议频繁的给手机充电、保持较高的电池健康度，减少对电池的损伤"
                      },
                      {
                        title: "避免过度充电和过度放电",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsRight2.png",
                        tips: "建议在电量低于20%时开始充电，然后在电量达到80-90%时断开充电，以避免电池过度充电"
                      },
                      {
                        title: "避免边冲边用",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsRight3.png",
                        tips: "充电时使用手机会使电池温度逐渐升高、损耗电池健康"
                      },
                      {
                        title: "避免不正规的充电配件",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsRight4.png",
                        tips: "使用非正规认证的充电器和数据线可能会对设备造成不可逆的损伤"
                      },
                      {
                        title: "避免处于极端的温度环境",
                        icon: "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/tutorialsRight5.png",
                        tips: "介于常态的10°~30°之间是理想状态，避免长期暴露在10°以下~35°以上的场所 "
                      }
                    ]
                  }
                },
                private: {fullscreenTimer: null},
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
                  ;["oppo", "huawei"].includes(
                    this.$app.$def.mobilePhoneBrand
                  ) && this.$page.exitFullscreen()
                },
                handleFullScreen() {
                  this.$app.$def.hasMenubarRiskControl ||
                    (this.fullscreenTimer && clearTimeout(this.fullscreenTimer),
                    (this.fullscreenTimer = setTimeout(() => {
                      "huawei" !== this.$app.$def.mobilePhoneBrand &&
                        this.$element("stack-tutorials-wrap") &&
                        this.$element("stack-tutorials-wrap").requestFullscreen(
                          {screenOrientation: "portrait"}
                        ),
                        ("vivo" !== this.$app.$def.mobilePhoneBrand &&
                          "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                          (this.$element("page-tutorials-full") &&
                            this.$element(
                              "page-tutorials-full"
                            ).requestFullscreen({
                              screenOrientation: "portrait|landscape"
                            }))
                    }, 100)))
                },
                backClick() {
                  o.default.back()
                }
              }
              const s = e.default || t.exports,
                l = ["public", "protected", "private"]
              if (
                s.data &&
                l.some(function (t) {
                  return s[t]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    l.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              s.data ||
                ((s.data = {}),
                (s._descriptor = {}),
                l.forEach(function (t) {
                  const e = typeof s[t]
                  if ("object" === e) {
                    s.data = Object.assign(s.data, s[t])
                    for (const e in s[t]) s._descriptor[e] = {access: t}
                  }
                }))
            }
          },
          1578: (t) => {
            t.exports = {
              ".tutorials-body": {
                width: "100%",
                height: "100%",
                borderTopWidth: "1px",
                borderRightWidth: "1px",
                borderBottomWidth: "1px",
                borderLeftWidth: "1px",
                borderStyle: "solid",
                borderTopColor: "#000000",
                borderRightColor: "#000000",
                borderBottomColor: "#000000",
                borderLeftColor: "#000000",
                position: "relative",
                backgroundImage:
                  "http://flow.zuocaibusiness.com/flow/cartoon/Images/clear/clearCommonBackground.png",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat"
              },
              ".tutorials-container": {
                width: "100%",
                height: "100%",
                paddingTop: "120px",
                paddingRight: "30px",
                paddingBottom: "0px",
                paddingLeft: "30px",
                flexDirection: "column"
              },
              ".tutorials-container .singel_tutorials_box": {
                width: "100%",
                height: "206px",
                backgroundColor: "#ffffff",
                marginBottom: "30px",
                borderRadius: "20px",
                alignItems: "center",
                paddingTop: "20px",
                paddingRight: "20px",
                paddingBottom: "20px",
                paddingLeft: "20px",
                justifyContent: "space-between",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "tutorials-container"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "singel_tutorials_box"
                    }
                  ]
                }
              },
              ".tutorials-container .singel_tutorials_box .singel_tutorials_right":
                {
                  width: "120px",
                  height: "120px",
                  _meta: {
                    ruleDef: [
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "tutorials-container"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_box"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_right"
                      }
                    ]
                  }
                },
              ".tutorials-container .singel_tutorials_box .singel_tutorials_left":
                {
                  width: "406px",
                  flexDirection: "column",
                  justifyContent: "center",
                  _meta: {
                    ruleDef: [
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "tutorials-container"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_box"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_left"
                      }
                    ]
                  }
                },
              ".tutorials-container .singel_tutorials_box .singel_tutorials_left .singel_tutorials_title":
                {
                  fontSize: "32px",
                  color: "#000000",
                  marginBottom: "20px",
                  fontWeight: "bold",
                  _meta: {
                    ruleDef: [
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "tutorials-container"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_box"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_left"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_title"
                      }
                    ]
                  }
                },
              ".tutorials-container .singel_tutorials_box .singel_tutorials_left .singel_tutorials_tips":
                {
                  fontSize: "24px",
                  color: "#666666",
                  lineHeight: "28px",
                  _meta: {
                    ruleDef: [
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "tutorials-container"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_box"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_left"
                      },
                      {t: "d"},
                      {
                        t: "a",
                        n: "class",
                        i: !1,
                        a: "element",
                        v: "singel_tutorials_tips"
                      }
                    ]
                  }
                },
              ".header": {
                position: "absolute",
                left: "0px",
                top: "4px",
                width: "100%",
                zIndex: 999,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingTop: "30px",
                paddingRight: "30px",
                paddingBottom: "30px",
                paddingLeft: "30px"
              },
              ".header .back-icon": {
                height: "48px",
                width: "50px",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "header"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "back-icon"}
                  ]
                }
              },
              ".header .page_title": {
                fontSize: "34px",
                lineHeight: "38px",
                color: "#000000",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "header"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "page_title"}
                  ]
                }
              },
              ".header .placeholder_test": {
                color: "rgba(0,0,0,0)",
                height: "48px",
                width: "50px",
                _meta: {
                  ruleDef: [
                    {t: "a", n: "class", i: !1, a: "element", v: "header"},
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "placeholder_test"
                    }
                  ]
                }
              },
              "#page-tutorials-full": {
                position: "absolute",
                opacity: 0,
                display: "none"
              }
            }
          },
          3733: (t) => {
            t.exports = {
              type: "stack",
              attr: {id: "stack-tutorials-wrap"},
              id: "stack-tutorials-wrap",
              children: [
                {
                  type: "video",
                  attr: {
                    src: "/packages/common/PowerTutorials/xxx.mp4",
                    id: "page-tutorials-full",
                    autoplay: "false",
                    orientation: "landscape"
                  },
                  id: "page-tutorials-full"
                },
                {
                  type: "div",
                  attr: {},
                  classList: ["tutorials-body"],
                  children: [
                    {
                      type: "div",
                      attr: {},
                      classList: ["tutorials-container"],
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["singel_tutorials_box"],
                          repeat: {
                            exp: function () {
                              return this.pageTipsList[this.showType]
                            },
                            key: "index",
                            value: "item"
                          },
                          children: [
                            {
                              type: "div",
                              attr: {},
                              classList: ["singel_tutorials_left"],
                              children: [
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.item.title
                                    }
                                  },
                                  classList: ["singel_tutorials_title"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.item.tips
                                    }
                                  },
                                  classList: ["singel_tutorials_tips"]
                                }
                              ]
                            },
                            {
                              type: "image",
                              attr: {
                                src: function () {
                                  return this.item.icon
                                }
                              },
                              classList: ["singel_tutorials_right"]
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["header"],
                      children: [
                        {
                          type: "image",
                          attr: {
                            src: "http://flow.zuocaibusiness.com/flow/cartoon/Images/common/back_dark.png"
                          },
                          classList: ["back-icon"],
                          events: {click: "backClick"}
                        },
                        {
                          type: "text",
                          attr: {
                            value: function () {
                              return "left" === this.showType
                                ? "省电小窍门"
                                : "电池养护"
                            }
                          },
                          classList: ["page_title"]
                        },
                        {
                          type: "text",
                          attr: {value: "占位"},
                          classList: ["placeholder_test"]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          }
        },
        a = {}
      function o(t) {
        var e = a[t]
        if (void 0 !== e) return e.exports
        var s = (a[t] = {exports: {}})
        return i[t](s, s.exports, o), s.exports
      }
      ;(t = o(1578)),
        (e = o(5114)),
        $app_define$("@app-component/index", [], function (i, a, s) {
          e(s, a, i),
            a.__esModule && a.default && (s.exports = a.default),
            (s.exports.template = o(3733)),
            (s.exports.style = t)
        }),
        $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
