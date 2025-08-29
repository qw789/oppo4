!(function () {
  var t = function () {
    return (() => {
      var t = {
          3676: (t) => {
            t.exports = function (t, e, n) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              e.default = {
                private: {style: {closeBtnStyle: {}}, fullscreenTimer: null},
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
                        this.$element("stack-bd-page-wrap") &&
                        this.$element("stack-bd-page-wrap").requestFullscreen({
                          screenOrientation: "portrait"
                        }),
                        ("vivo" !== this.$app.$def.mobilePhoneBrand &&
                          "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                          (this.$element("page-bd-page-full") &&
                            this.$element(
                              "page-bd-page-full"
                            ).requestFullscreen({
                              screenOrientation: "portrait|landscape"
                            }))
                    }, 100)))
                },
                onadShow() {},
                adClick() {},
                onadClosed() {}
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
          9932: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: {
                  bottomBar: {
                    type: Array,
                    default: [
                      {
                        icon: "https://miniapp-ad.bj.bcebos.com/quickapp/bookshelfgray.png",
                        highlightIcon:
                          "https://miniapp-ad.bj.bcebos.com/quickapp/bookshelf.png",
                        text: "书架"
                      },
                      {
                        icon: "https://miniapp-ad.bj.bcebos.com/quickapp/bookcitygray.png",
                        highlightIcon:
                          "https://miniapp-ad.bj.bcebos.com/quickapp/bookcity.png",
                        text: "书城"
                      }
                    ]
                  },
                  currentIndex: {type: Number, default: 0}
                },
                data: () => ({curIndex: 0}),
                onInit() {
                  a.defineAdComponent.call(this, "bottomBar")
                },
                onclickBottomBar(t) {
                  a.dispatchAdEvent.call(this, "onclickBottomBar", t)
                }
              }
            }
          },
          1544: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: ["percent", "content", "size"],
                data: () => ({style: {}, circleSize: ""}),
                onInit() {
                  this.$watch("percent", "watchPercentChange"),
                    a.defineAdComponent.call(this, "circle")
                },
                watchPercentChange(t, e) {
                  a.dispatchAdEvent.call(this, "onPercentChange", t)
                }
              }
            }
          },
          2559: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: ["imgsrc", "text", "btnstyle"],
                data: {closeImg: "", closeText: "", closeImgStyle: ""},
                onInit() {
                  a.defineAdComponent.call(this, "closeAdBtn")
                }
              }
            }
          },
          7713: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: [
                  "list",
                  "customstyle",
                  "item",
                  "bindevent",
                  "id",
                  "shakeInterval",
                  "adTouchstart",
                  "templateId",
                  "rewardTime"
                ],
                data: () => ({}),
                onInit() {
                  a.defineAdComponent.call(this, "custom")
                },
                clickHandler(t, e) {
                  t &&
                    t.click &&
                    ((e.adEventName = t.click),
                    this.$emit("customClick", e),
                    t.clickBubble || (e.stopPropagation && e.stopPropagation()))
                },
                touchstartHandler(t, e) {
                  e.stopPropagation && e.stopPropagation()
                },
                customClick(t) {
                  this.$emit("customClick", t),
                    t.stopPropagation && t.stopPropagation()
                },
                customTouchstart(t) {
                  this.$emit("customTouchstart", t),
                    t && t.stopPropagation && t.stopPropagation()
                },
                videoFinish(t, e) {
                  t.finish &&
                    ((e.adEventName = t.finish), this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                videoTimeUpdate(t, e) {
                  t.timeupdate &&
                    ((e.adEventName = t.timeupdate),
                    this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                videoPrepared(t, e) {
                  t.prepared &&
                    ((e.adEventName = t.prepared),
                    this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                videoPause(t, e) {
                  t.pause &&
                    ((e.adEventName = t.pause), this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                videoError(t, e) {
                  t.error &&
                    ((e.adEventName = t.error), this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                videoStart(t, e) {
                  t.error &&
                    ((e.adEventName = t.start), this.$emit("customClick", e)),
                    e.stopPropagation && e.stopPropagation()
                },
                containerClick(t, e) {
                  t = t || this.item
                  var n = ((e && e.detail) || {}).adEventName
                  ;((t && t.click) || "shake" === n) &&
                    ((e.adEventName = t.click || "shake"),
                    this.$emit("customClick", e),
                    t.clickBubble || (e.stopPropagation && e.stopPropagation()))
                },
                containerTouchstart(t, e) {
                  t &&
                    t.touchstart &&
                    ((e.adEventName = t.touchstart),
                    this.$emit("customTouchstart", e),
                    !t.clickBubble) &&
                    e &&
                    e.stopPropagation &&
                    e.stopPropagation()
                }
              }
            }
          },
          5933: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: ["visible"],
                data() {
                  return {
                    overlayClass: "",
                    panelClass: "",
                    isVisible: this.visible,
                    adData: {},
                    style: {},
                    closePng: ""
                  }
                },
                onInit() {
                  this.$watch("visible", "toggleVisible"),
                    a.defineAdComponent.call(this, "downloadPanel")
                },
                toggleVisible(t) {
                  a.dispatchAdEvent.call(this, "toggleVisible", t)
                },
                closeClick(t) {
                  a.dispatchAdEvent.call(this, "closeClick", t)
                },
                btnClick(t) {
                  a.dispatchAdEvent.call(this, "btnClick", t)
                },
                panelClick(t) {
                  a.dispatchAdEvent.call(this, "panelClick", t)
                }
              }
            }
          },
          2111: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: [
                  "adstyle",
                  "videoautoplay",
                  "videomuted",
                  "downloadpanel",
                  "templateid",
                  "showvolumn",
                  "needrefresh",
                  "shakeSize"
                ],
                data: () => ({
                  feedType: "",
                  adData: {},
                  btnText: "",
                  closePng: "",
                  rePlayPng: "",
                  showTailFrame: !1,
                  tailFrameStyle: {},
                  isDownloadPanel: !1,
                  customPanel: !1,
                  videoMuted: !1,
                  templateId: "",
                  templateConfig: [],
                  isAdLoaded: !1,
                  downloadPanelConfig: [],
                  exposeId: "",
                  btnAnimate: ""
                }),
                onInit() {
                  a.defineAdComponent.call(this, "feedAd")
                },
                onAdExpose() {
                  a.dispatchAdEvent.call(this, "onAdExpose")
                },
                onAdDisappear() {
                  a.dispatchAdEvent.call(this, "onAdDisappear")
                },
                customClick(t) {
                  t.detail.adEventName &&
                    a.dispatchAdEvent.call(this, t.detail.adEventName, t)
                },
                customTouchstart(t) {
                  var e = t && t.detail && t.detail.adEventName
                  e && a.dispatchAdEvent.call(this, e, t)
                }
              }
            }
          },
          7149: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                data: () => ({
                  isAdLoaded: !1,
                  feedType: "",
                  adData: {},
                  btnText: "",
                  closePng: "",
                  templateId: "",
                  templateConfig: [],
                  enableClose: !1,
                  countdown: 3,
                  showTailFrame: !1,
                  intMainStyle: {},
                  intContentStyle: {},
                  countDownStyle: {},
                  lastTime: 0,
                  videoMuted: !0,
                  enableSkip: !1
                }),
                onAdExpose() {
                  a.dispatchAdEvent.call(this, "onAdExpose")
                },
                onAdDisappear() {
                  a.dispatchAdEvent.call(this, "onAdDisappear")
                },
                customClick(t) {
                  t.detail.adEventName &&
                    a.dispatchAdEvent.call(this, t.detail.adEventName, t)
                },
                onInit() {
                  a.defineAdComponent.call(this, "intAd")
                },
                bindClose(t) {
                  t.stopPropagation(), this.$emit("close")
                },
                bindTimerClick(t) {
                  t.stopPropagation()
                }
              }
            }
          },
          5711: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              function o(t, e) {
                var n = Object.keys(t)
                if (Object.getOwnPropertySymbols) {
                  var i = Object.getOwnPropertySymbols(t)
                  e &&
                    (i = i.filter(function (e) {
                      return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })),
                    n.push.apply(n, i)
                }
                return n
              }
              function r(t) {
                for (var e = 1; e < arguments.length; e++) {
                  var n = null != arguments[e] ? arguments[e] : {}
                  e % 2
                    ? o(Object(n), !0).forEach(function (e) {
                        s(t, e, n[e])
                      })
                    : Object.getOwnPropertyDescriptors
                    ? Object.defineProperties(
                        t,
                        Object.getOwnPropertyDescriptors(n)
                      )
                    : o(Object(n)).forEach(function (e) {
                        Object.defineProperty(
                          t,
                          e,
                          Object.getOwnPropertyDescriptor(n, e)
                        )
                      })
                }
                return t
              }
              function s(t, e, n) {
                return (
                  (e = (function (t) {
                    var e = (function (t, e) {
                      if ("object" != typeof t || !t) return t
                      var n = t[Symbol.toPrimitive]
                      if (void 0 !== n) {
                        var i = n.call(t, e || "default")
                        if ("object" != typeof i) return i
                        throw new TypeError(
                          "@@toPrimitive must return a primitive value."
                        )
                      }
                      return ("string" === e ? String : Number)(t)
                    })(t, "string")
                    return "symbol" == typeof e ? e : e + ""
                  })(e)) in t
                    ? Object.defineProperty(t, e, {
                        value: n,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                      })
                    : (t[e] = n),
                  t
                )
              }
              e.default = {
                props: ["entry", "itemStyle"],
                data: () => ({style: {}, logoUrl: ""}),
                computed: {
                  styleBox() {
                    return r(r({}, this.itemStyle), this.style.logoContainer)
                  }
                },
                onInit() {
                  a.defineAdComponent.call(this, "logo")
                },
                onClick(t) {
                  a.dispatchAdEvent.call(this, "onClick", t)
                },
                onTouchstart(t) {
                  a.dispatchAdEvent.call(this, "onTouchstart", t)
                }
              }
            }
          },
          6981: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: {
                  appid: {type: [String, Number], required: !0},
                  apid: {type: [String, Number], required: !0},
                  type: {type: String, required: !0, default: "feed"},
                  entry: {type: String, required: !1},
                  openimg: {type: String, required: !1},
                  adstyle: {
                    type: Object,
                    required: !1,
                    default: {},
                    validator: function (t) {
                      return (0, a.validateAdstyle)(t)
                    }
                  },
                  videoautoplay: {
                    type: [Boolean, String],
                    required: !1,
                    default: "true"
                  },
                  downloadpanel: {type: Boolean, default: !1},
                  videomuted: {
                    type: [Boolean, String],
                    required: !1,
                    default: "true"
                  },
                  templateid: {type: String, required: !1},
                  customclose: {type: Boolean, required: !1, default: !1},
                  device: {type: String, required: !1, default: ""},
                  mac: {type: String, required: !1, default: ""},
                  showCountdown: {type: Boolean, required: !1, default: !1},
                  showvolumn: {type: Boolean, required: !1, default: !0},
                  refresh: {required: !1},
                  skiptime: {type: Number, required: !1},
                  visible: {
                    type: [Boolean, String, Number],
                    required: !1,
                    default: !1
                  },
                  req: {type: String, required: !1, default: ""},
                  channelId: {type: String, default: ""},
                  scid: {type: String, default: ""},
                  novelAdType: {type: Number, default: 1},
                  websrc: {type: String, default: ""},
                  landingPage: {type: String, defaut: ""},
                  backpress: {type: Number, default: 0},
                  shakeSize: {type: Number, required: !1, default: 3}
                },
                data() {
                  return {
                    adData: {},
                    panelVisible: !1,
                    adVisible: !0,
                    pageY: "100",
                    needrefresh: !1,
                    sendLogUrl: "",
                    intVisible: !1,
                    shakeInterval: 3,
                    isShake: !1,
                    lastDownloadpanel: this.downloadpanel,
                    openCloudClickArea: 0
                  }
                },
                onInit() {
                  ;(this.initTime = new Date().getTime()),
                    this.$watch("refresh", "onRefreshPropChange"),
                    this.$watch("visible", "onIntVisibleChange"),
                    a.defineAdComponent.call(this, "mobadsAd")
                },
                onIntVisibleChange(t, e) {
                  ;(this.intVisible = !0),
                    a.dispatchAdEvent.call(this, "onRefreshPropChange", t !== e)
                },
                onReady() {
                  a.dispatchAdEvent.call(this, "onReady")
                },
                onDestroy() {
                  a.dispatchAdEvent.call(this, "onDestroy")
                },
                onClick(t) {
                  a.dispatchAdEvent.call(this, "onClick", t)
                },
                onTouchstart(t) {
                  a.dispatchAdEvent.call(this, "onTouchstart", t)
                },
                downloadPanelClose(t) {
                  a.dispatchAdEvent.call(this, "downloadPanelClose", t)
                },
                downloadClick(t) {
                  a.dispatchAdEvent.call(this, "downloadClick", t)
                },
                showFeedback(t) {
                  a.dispatchAdEvent.call(this, "showFeedback", t)
                },
                initComplete(t) {
                  a.dispatchAdEvent.call(this, "initComplete", t)
                },
                areaClick(t) {
                  "novel" === this.type
                    ? a.dispatchAdEvent.call(this, "onClick", t)
                    : a.dispatchAdEvent.call(this, "onClick", t.detail)
                },
                onRefreshPropChange(t, e) {
                  a.dispatchAdEvent.call(this, "onRefreshPropChange", t !== e)
                },
                intClose() {
                  a.dispatchAdEvent.call(this, "onIntClose")
                },
                areaTouchstart(t) {
                  a.dispatchAdEvent.call(this, "onTouchstart", t)
                }
              }
            }
          },
          4238: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: {
                  websrc: {type: String, default: ""},
                  channelId: {type: String, required: !0, default: ""},
                  scid: {type: String, default: ""},
                  landingPage: {type: String, default: ""},
                  novelAdType: {type: Number, default: 1},
                  backpress: {type: Number, default: 0}
                },
                data: () => ({
                  allow: !0,
                  novelUrl: "",
                  isLoaded: !1,
                  trustedurls: [
                    /^https:\/\/boxnovel.baidu.com/,
                    /^https:\/\/cpu.baidu.com/
                  ]
                }),
                onInit() {
                  this.$watch("backpress", "onBackpress"),
                    a.defineAdComponent.call(this, "novelAd")
                },
                onPagefinish(t) {
                  a.dispatchAdEvent.call(this, "onPagefinish", t)
                },
                onMessage(t) {
                  a.dispatchAdEvent.call(this, "onMessage", t)
                },
                onBackpress() {
                  a.dispatchAdEvent.call(this, "onBackpress")
                }
              }
            }
          },
          1061: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: ["bottomBarData", "scid", "channelId", "backpress"],
                data: () => ({
                  bottomBarType: 0,
                  topBartype: 0,
                  websrc: "",
                  isLoaded: !1,
                  showTopBar: !1,
                  showBottomBar: !1,
                  topBarIndex: 0,
                  bottomBarIndex: 0,
                  trustedurls: [/^https:\/\/boxnovel.baidu.com/]
                }),
                onInit() {
                  this.$watch("backpress", "onBackpress"),
                    a.defineAdComponent.call(this, "novelBookCity")
                },
                onPageStart(t) {
                  a.dispatchAdEvent.call(this, "onPageStart", t)
                },
                onPagefinish(t) {
                  a.dispatchAdEvent.call(this, "onPagefinish", t)
                },
                onMessage(t) {
                  a.dispatchAdEvent.call(this, "onMessage", t)
                },
                onloadingPage(t) {
                  a.dispatchAdEvent.call(this, "onloadingPage", t)
                },
                onBackpress() {
                  a.dispatchAdEvent.call(this, "onBackpress")
                }
              }
            }
          },
          9511: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: [
                  "openimg",
                  "entry",
                  "adstyle",
                  "downloadpanel",
                  "customclose",
                  "skiptime",
                  "isShake",
                  "shakeSize"
                ],
                data: () => ({
                  adData: {},
                  countdown: 5,
                  imgUrl: "",
                  isshow: !1,
                  percent: 20,
                  closetype: 4,
                  style: {},
                  isDownloadPanel: !1,
                  btnText: "",
                  showSplashBtn: !1,
                  circleSize: 90,
                  templateConfig: [],
                  openContentStyle: {},
                  intContentStyle: {},
                  isDownload: !1,
                  cloudClickArea: -1
                }),
                onInit() {
                  a.defineAdComponent.call(this, "openAd")
                },
                imgLoadCompleted() {
                  a.dispatchAdEvent.call(this, "imgLoadCompleted")
                },
                logoClick() {
                  a.dispatchAdEvent.call(this, "logoClick")
                },
                onAdSkip(t) {
                  a.dispatchAdEvent.call(this, "onAdSkip", t)
                },
                imgLoadErr() {
                  a.dispatchAdEvent.call(this, "imgLoadErr")
                },
                onDestroy() {
                  a.dispatchAdEvent.call(this, "onDestroy")
                },
                customClick(t) {
                  t.detail.adEventName &&
                    a.dispatchAdEvent.call(this, t.detail.adEventName, t)
                },
                capabilityClick(t) {
                  a.dispatchAdEvent.call(this, "capabilityClick", t)
                },
                privacyClick(t) {
                  a.dispatchAdEvent.call(this, "privacyClick", t)
                },
                permissionClick(t) {
                  a.dispatchAdEvent.call(this, "permissionClick", t)
                }
              }
            }
          },
          6873: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: [
                  "adstyle",
                  "rewardtime",
                  "closetime",
                  "showCountdown",
                  "downloadpanel"
                ],
                data: () => ({
                  adData: {},
                  templateConfig: [],
                  videomuted: !1,
                  showTailFrame: !1,
                  progress: 0,
                  lastTime: 0,
                  showSkip: !1,
                  lastRewardTime: 0
                }),
                onInit() {
                  a.defineAdComponent.call(this, "rewardAd")
                },
                customClick(t) {
                  t.detail.adEventName &&
                    a.dispatchAdEvent.call(this, t.detail.adEventName, t)
                }
              }
            }
          },
          8191: (t, e, n) => {
            t.exports = function (t, e, i) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var a = n(3644)
              e.default = {
                props: {
                  menu: {type: Array, default: ["推荐", "男生", "女生"]},
                  currentIndex: {type: Number, default: 0}
                },
                data: () => ({curIndex: 0}),
                onInit() {
                  a.defineAdComponent.call(this, "tab")
                },
                onChangeTabIndex(t) {
                  a.dispatchAdEvent.call(this, "onChangeTabIndex", t)
                }
              }
            }
          },
          7968: (t) => {
            t.exports = {
              ".bottom-bar": {
                width: "100%",
                height: "144px",
                backgroundColor: "#ffffff",
                display: "flex",
                position: "fixed",
                bottom: "0px",
                left: "0px"
              },
              ".bottom-bar-item": {width: "50%", justifyContent: "center"},
              ".bottom-bar-item image": {
                width: "60px",
                height: "60px",
                marginTop: "20px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "bottom-bar-item"
                    },
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".bottom-bar-item text": {
                fontFamily: "PingFangSC-Regular",
                fontSize: "24px",
                color: "#b8b8b8",
                textAlign: "center",
                marginTop: "40px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "bottom-bar-item"
                    },
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".bottom-bar-item .current": {
                color: "#ff824a",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "bottom-bar-item"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "current"}
                  ]
                }
              }
            }
          },
          2355: (t) => {
            t.exports = {".ad-image": {width: "100%"}}
          },
          359: (t) => {
            t.exports = {
              "@KEYFRAMES": {
                overlayEnter: [
                  {opacity: 0, time: 0},
                  {opacity: 1, time: 100}
                ],
                overlayLeave: [
                  {opacity: 1, time: 0},
                  {opacity: 0, time: 100}
                ],
                panelenter: [
                  {height: "0px", transform: '{"translateY":"100%"}', time: 0},
                  {height: "100%", transform: '{"translateY":"0px"}', time: 100}
                ],
                panelleave: [
                  {height: "100%", transform: '{"translateY":"0px"}', time: 0},
                  {height: "0px", transform: '{"translateY":"100%"}', time: 100}
                ]
              },
              ".overlay-enter": {animationName: "overlayEnter", zIndex: 2},
              ".overlay-leave": {animationName: "overlayLeave"},
              ".panel-enter": {
                animationName: "panelenter",
                animationDuration: "200ms",
                animationTimingFunction: "ease-in"
              },
              ".panel-leave": {height: "0px"}
            }
          },
          7055: (t) => {
            t.exports = {
              ".feed-ad": {
                backgroundColor: "rgba(0,0,0,0)",
                color: "#FF0000",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
              },
              ".feed-ad-expose": {alignSelf: "center"}
            }
          },
          3720: (t) => {
            t.exports = {
              "@KEYFRAMES": {
                Opacity: [
                  {opacity: 0, time: 0},
                  {opacity: 1, time: 100}
                ]
              },
              ".ad-close-timer": {
                color: "#ffffff",
                backgroundColor: "#555555",
                display: "flex",
                height: "48px",
                width: "48px",
                borderRadius: "24px",
                textAlign: "center"
              },
              ".ad-closed-btn-wrap": {
                opacity: 0,
                animationName: "Opacity",
                animationDelay: "50ms",
                animationDuration: "100ms",
                animationTimingFunction: "ease-in-out",
                animationFillMode: "forwards"
              },
              ".feed-ad-expose": {alignSelf: "center"},
              ".int-main": {flexDirection: "column", width: "80%"},
              ".int-close": {
                width: "50px",
                height: "50px",
                alignSelf: "flex-end",
                marginBottom: "15px",
                marginRight: "5px"
              },
              ".mask": {
                position: "fixed",
                flex: 1,
                top: "0px",
                bottom: "0px",
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignContent: "center",
                alignItems: "center",
                backgroundColor: "rgba(5,5,5,0.6)"
              },
              ".int-content": {borderRadius: "30px"}
            }
          },
          3550: (t) => {
            t.exports = {
              ".novel-ad": {
                width: "100%",
                display: "flex",
                justifyContent: "center"
              },
              ".novel-web": {width: "100%", height: "100%"}
            }
          },
          6571: (t) => {
            t.exports = {
              ".novel-second-ad": {
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row"
              },
              ".novel-second-ad .tab": {
                width: "100%",
                height: "84px",
                backgroundColor: "#f5f6f9",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "novel-second-ad"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "tab"}
                  ]
                }
              },
              ".novel-second-ad .web": {
                width: "100%",
                height: "90%",
                marginTop: "84px",
                marginBottom: "144px",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "novel-second-ad"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "web"}
                  ]
                }
              },
              ".novel-second-ad .web-across-top": {
                marginTop: "0px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "novel-second-ad"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "web-across-top"
                    }
                  ]
                }
              },
              ".novel-second-ad .web-across-bottom": {
                marginBottom: "0px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "novel-second-ad"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "web-across-bottom"
                    }
                  ]
                }
              },
              ".novel-second-ad .bottom-bar": {
                height: "144px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "novel-second-ad"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "bottom-bar"}
                  ]
                }
              }
            }
          },
          2879: (t) => {
            t.exports = {
              "@KEYFRAMES": {
                Opacity: [
                  {opacity: 0, time: 0},
                  {opacity: 1, time: 100}
                ]
              },
              ".ad-closed-btn-wrap": {
                opacity: 0,
                animationName: "Opacity",
                animationDelay: "50ms",
                animationDuration: "100ms",
                animationTimingFunction: "ease-in-out",
                animationFillMode: "forwards"
              },
              ".openImgWrap": {
                opacity: 0,
                animationName: "Opacity",
                animationDelay: "50ms",
                animationDuration: "100ms",
                animationTimingFunction: "ease-in-out",
                animationFillMode: "forwards"
              }
            }
          },
          2466: (t) => {
            t.exports = {}
          },
          6071: (t) => {
            t.exports = {
              ".novel-wrapper": {
                backgroundColor: "#f1f1f1",
                display: "flex",
                flexWrap: "wrap"
              },
              ".tab-bar": {
                width: "100%",
                height: "84px",
                fontSize: "48px",
                textAlign: "center",
                display: "flex"
              },
              ".tabs": {width: "100%"},
              ".tab-bar-item": {
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                width: "96px",
                textAlign: "center"
              },
              ".tab-bar-text": {
                width: "96px",
                textAlign: "center",
                fontFamily: "PingFangSC-Semibold",
                marginBottom: "10px"
              },
              ".tab-bar-text-wrapper": {width: "96px", textAlign: "center"},
              ".cur-tab": {color: "#ff824a"},
              ".tab-bar-bg-line": {
                borderRadius: "6px",
                width: "42px",
                height: "9px",
                backgroundColor: "#ff824a"
              }
            }
          },
          3943: (t) => {
            t.exports = {
              ".union-ad-wraper": {width: "100%", height: "100%"},
              "#page-bd-page-full": {
                position: "absolute",
                opacity: 0,
                display: "none"
              }
            }
          },
          7025: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["bottom-bar"],
              children: [
                {
                  type: "stack",
                  attr: {},
                  classList: ["bottom-bar-item"],
                  repeat: function () {
                    return this.bottomBar
                  },
                  events: {
                    click: function (t) {
                      return this.onclickBottomBar(this.$idx, t)
                    }
                  },
                  children: [
                    {
                      type: "image",
                      attr: {
                        src: function () {
                          return this.$idx === this.curIndex
                            ? this.$item.highlightIcon
                            : this.$item.icon
                        }
                      },
                      shown: function () {
                        return this.$item.icon
                      },
                      classList: ["bottom-bar-img"]
                    },
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return this.$item.text
                        }
                      },
                      classList: function () {
                        return [this.$idx === this.curIndex ? "current" : ""]
                      }
                    }
                  ]
                }
              ]
            }
          },
          258: (t) => {
            t.exports = {
              type: "stack",
              attr: {},
              style: function () {
                return this.style.stackContainer
              },
              children: [
                {
                  type: "canvas",
                  attr: {id: "canvasId"},
                  id: "canvasId",
                  style: function () {
                    return this.style.timerCanvas
                  }
                },
                {
                  type: "div",
                  attr: {},
                  style: function () {
                    return this.style.circleContainer
                  },
                  children: [
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return this.content
                        }
                      },
                      style: function () {
                        return this.style.circleText
                      }
                    }
                  ]
                }
              ]
            }
          },
          4242: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["close-btn"],
              style: function () {
                return this.btnstyle
              },
              children: [
                {
                  type: "image",
                  attr: {
                    src: function () {
                      return this.closeImg
                    }
                  },
                  shown: function () {
                    return this.closeImg
                  },
                  style: function () {
                    return this.closeImgStyle
                  }
                },
                {
                  type: "text",
                  attr: {
                    value: function () {
                      return this.closeText
                    }
                  },
                  shown: function () {
                    return this.closeText
                  },
                  style: {
                    color: function () {
                      return this.btnstyle.color
                    }
                  },
                  classList: ["closebtn-text"]
                }
              ]
            }
          },
          8897: (t) => {
            t.exports = {
              type: "div",
              attr: {
                id: function () {
                  return this.id
                }
              },
              id: function () {
                return this.id
              },
              style: function () {
                return this.customstyle
              },
              events: {
                click: function (t) {
                  return this.containerClick(null, t)
                },
                touchstart: function (t) {
                  return this.containerTouchstart(this.adTouchstart, t)
                }
              },
              children: [
                {
                  type: "block",
                  attr: {},
                  repeat: function () {
                    return this.list
                  },
                  children: [
                    {
                      type: "text",
                      attr: {
                        id: function () {
                          return this.$item.id
                        },
                        value: function () {
                          return this.$item.value
                        }
                      },
                      shown: function () {
                        return "text" === this.$item.name && !this.$item.hidden
                      },
                      style: function () {
                        return this.$item.style
                      },
                      events: {
                        click: function (t) {
                          return this.clickHandler(this.$item, t)
                        }
                      },
                      id: function () {
                        return this.$item.id
                      }
                    },
                    {
                      type: "skip-circle",
                      attr: {
                        content: function () {
                          return this.$item.content
                        },
                        percent: function () {
                          return this.$item.percent
                        },
                        size: function () {
                          return this.$item.size
                        }
                      },
                      shown: function () {
                        return (
                          "circle" === this.$item.name && !this.$item.hidden
                        )
                      }
                    },
                    {
                      type: "video",
                      attr: {
                        controls: function () {
                          return this.$item.controls
                        },
                        autoplay: function () {
                          return this.$item.autoplay
                        },
                        muted: function () {
                          return this.$item.muted
                        },
                        src: function () {
                          return this.$item.video
                        },
                        poster: function () {
                          return this.$item.poster
                        },
                        id: "info-flow-video"
                      },
                      shown: function () {
                        return "video" === this.$item.name && !this.$item.hidden
                      },
                      id: "info-flow-video",
                      style: function () {
                        return this.$item.style
                      },
                      events: {
                        pause: function (t) {
                          return this.videoPause(this.$item, t)
                        },
                        error: function (t) {
                          return this.videoError(this.$item, t)
                        },
                        start: function (t) {
                          return this.videoStart(this.$item, t)
                        },
                        click: function (t) {
                          return this.clickHandler(this.$item, t)
                        },
                        prepared: function (t) {
                          return this.videoPrepared(this.$item, t)
                        },
                        finish: function (t) {
                          return this.videoFinish(this.$item, t)
                        },
                        timeupdate: function (t) {
                          return this.videoTimeUpdate(this.$item, t)
                        }
                      }
                    },
                    {
                      type: "image",
                      attr: {
                        src: function () {
                          return this.$item.value
                        },
                        id: function () {
                          return this.$item.id
                        }
                      },
                      style: function () {
                        return this.$item.style
                      },
                      classList: ["ad-image"],
                      events: {
                        click: function (t) {
                          return this.clickHandler(this.$item, t)
                        }
                      },
                      id: function () {
                        return this.$item.id
                      },
                      shown: function () {
                        return "image" === this.$item.name && !this.$item.hidden
                      }
                    },
                    {
                      type: "block",
                      attr: {},
                      shown: function () {
                        return "logo" === this.$item.name && !this.$item.hidden
                      },
                      children: [
                        {
                          type: "ad-logo",
                          attr: {
                            itemStyle: function () {
                              return this.$item.style
                            }
                          }
                        }
                      ]
                    },
                    {
                      type: "close-btn",
                      attr: {
                        btnstyle: function () {
                          return this.$item.style
                        },
                        imgsrc: function () {
                          return this.$item.imgsrc
                        }
                      },
                      shown: function () {
                        return "close" === this.$item.name && !this.$item.hidden
                      },
                      events: {
                        click: function (t) {
                          return this.clickHandler(this.$item, t)
                        },
                        touchstart: function (t) {
                          return this.touchstartHandler(this.$item, t)
                        }
                      }
                    },
                    {
                      type: "union-custom",
                      attr: {
                        id: function () {
                          return this.$item.id
                        },
                        shakeInterval: function () {
                          return this.$item.shakeInterval
                        },
                        list: function () {
                          return this.$item.children
                        },
                        customstyle: function () {
                          return this.$item.style
                        },
                        templateId: function () {
                          return this.templateId
                        },
                        rewardTime: function () {
                          return this.$item.rewardTime
                        },
                        adTouchstart: function () {
                          return this.$item
                        },
                        bindevent: function () {
                          return this.$item.bindEvent
                        },
                        item: function () {
                          return this.$item
                        }
                      },
                      shown: function () {
                        return (
                          "layout" === this.$item.name && !this.$item.hidden
                        )
                      },
                      id: function () {
                        return this.$item.id
                      },
                      events: {
                        "custom-click": "customClick",
                        "custom-touchstart": "customTouchstart"
                      }
                    },
                    {
                      type: "stack",
                      attr: {},
                      style: function () {
                        return this.$item.style
                      },
                      shown: function () {
                        return "stack" === this.$item.name && !this.$item.hidden
                      },
                      events: {
                        click: function (t) {
                          return this.containerClick(this.$item, t)
                        }
                      },
                      children: [
                        {
                          type: "block",
                          attr: {},
                          repeat: function () {
                            return this.$item.children
                          },
                          children: [
                            {
                              type: "text",
                              attr: {
                                id: function () {
                                  return this.$item.id
                                },
                                value: function () {
                                  return this.$item.value
                                }
                              },
                              shown: function () {
                                return (
                                  "text" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              },
                              style: function () {
                                return this.$item.style
                              },
                              id: function () {
                                return this.$item.id
                              },
                              classList: ["$item.animateType"],
                              events: {
                                click: function (t) {
                                  return this.clickHandler(this.$item, t)
                                }
                              }
                            },
                            {
                              type: "image",
                              attr: {
                                src: function () {
                                  return this.$item.value
                                },
                                id: function () {
                                  return this.$item.id
                                }
                              },
                              style: function () {
                                return this.$item.style
                              },
                              classList: ["ad-image"],
                              id: function () {
                                return this.$item.id
                              },
                              events: {
                                click: function (t) {
                                  return this.clickHandler(this.$item, t)
                                }
                              },
                              shown: function () {
                                return (
                                  "image" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              }
                            },
                            {
                              type: "block",
                              attr: {},
                              shown: function () {
                                return (
                                  "logo" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              },
                              children: [
                                {
                                  type: "ad-logo",
                                  attr: {
                                    itemStyle: function () {
                                      return this.$item.style
                                    }
                                  }
                                }
                              ]
                            },
                            {
                              type: "union-custom",
                              attr: {
                                id: function () {
                                  return this.$item.id
                                },
                                list: function () {
                                  return this.$item.children
                                },
                                shakeInterval: function () {
                                  return this.$item.shakeInterval
                                },
                                customstyle: function () {
                                  return this.$item.style
                                },
                                adTouchstart: function () {
                                  return this.$item
                                },
                                bindevent: function () {
                                  return this.$item.bindEvent
                                },
                                templateId: function () {
                                  return this.templateId
                                },
                                rewardTime: function () {
                                  return this.$item.rewardTime
                                },
                                item: function () {
                                  return this.$item
                                }
                              },
                              shown: function () {
                                return (
                                  "layout" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              },
                              id: function () {
                                return this.$item.id
                              },
                              events: {
                                "custom-click": "customClick",
                                "custom-touchstart": "customTouchstart"
                              }
                            },
                            {
                              type: "video",
                              attr: {
                                controls: function () {
                                  return this.$item.controls
                                },
                                autoplay: function () {
                                  return this.$item.autoplay
                                },
                                muted: function () {
                                  return this.$item.muted
                                },
                                src: function () {
                                  return this.$item.video
                                },
                                poster: function () {
                                  return this.$item.poster
                                },
                                id: "info-flow-video"
                              },
                              shown: function () {
                                return (
                                  "video" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              },
                              id: "info-flow-video",
                              style: function () {
                                return this.$item.style
                              },
                              events: {
                                click: function (t) {
                                  return this.clickHandler(this.$item, t)
                                },
                                pause: function (t) {
                                  return this.videoPause(this.$item, t)
                                },
                                error: function (t) {
                                  return this.videoError(this.$item, t)
                                },
                                start: function (t) {
                                  return this.videoStart(this.$item, t)
                                },
                                prepared: function (t) {
                                  return this.videoPrepared(this.$item, t)
                                },
                                finish: function (t) {
                                  return this.videoFinish(this.$item, t)
                                },
                                timeupdate: function (t) {
                                  return this.videoTimeUpdate(this.$item, t)
                                }
                              }
                            },
                            {
                              type: "skip-circle",
                              attr: {
                                content: function () {
                                  return this.$item.content
                                },
                                percent: function () {
                                  return this.$item.percent
                                },
                                size: function () {
                                  return this.$item.size
                                }
                              },
                              shown: function () {
                                return (
                                  "circle" === this.$item.name &&
                                  !this.$item.hidden
                                )
                              }
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          6346: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["overlay-container"],
              children: [
                {
                  type: "div",
                  attr: {},
                  classList: function () {
                    return [this.overlayClass]
                  },
                  style: function () {
                    return this.style.overlay
                  },
                  shown: function () {
                    return this.isVisible
                  },
                  events: {click: "closeClick"},
                  children: [
                    {
                      type: "div",
                      attr: {},
                      style: function () {
                        return this.style.panel
                      },
                      events: {click: "panelClick"},
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: function () {
                            return [this.panelClass]
                          },
                          style: function () {
                            return this.style.contentWrapper
                          },
                          children: [
                            {
                              type: "div",
                              attr: {},
                              style: function () {
                                return this.style.content
                              },
                              children: [
                                {
                                  type: "image",
                                  attr: {
                                    src: function () {
                                      return this.closePng
                                    }
                                  },
                                  style: function () {
                                    return this.style.close
                                  },
                                  events: {click: "closeClick"}
                                },
                                {
                                  type: "image",
                                  attr: {
                                    src: function () {
                                      return (
                                        this.adData.icon || this.adData.w_picurl
                                      )
                                    }
                                  },
                                  style: function () {
                                    return this.style.icon
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.adData.appname
                                    }
                                  },
                                  style: function () {
                                    return this.style.appname
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return (
                                        "版本" + (this.adData.app_version || "")
                                      )
                                    }
                                  },
                                  shown: function () {
                                    return this.adData.app_version
                                  },
                                  style: function () {
                                    return this.style.version
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.adData.publisher
                                    }
                                  },
                                  style: function () {
                                    return this.style.publisher
                                  }
                                },
                                {
                                  type: "div",
                                  attr: {},
                                  style: function () {
                                    return this.style.linkContainer
                                  },
                                  children: [
                                    {
                                      type: "a",
                                      attr: {
                                        href: function () {
                                          return this.adData.function_link
                                        },
                                        value: "功能"
                                      },
                                      style: function () {
                                        return this.style.link
                                      }
                                    },
                                    {
                                      type: "a",
                                      attr: {
                                        href: function () {
                                          return this.adData.privacy_link
                                        },
                                        value: "隐私"
                                      },
                                      style: function () {
                                        return this.style.link
                                      }
                                    },
                                    {
                                      type: "a",
                                      attr: {
                                        href: function () {
                                          return this.adData.permission_link
                                        },
                                        value: "权限"
                                      },
                                      style: function () {
                                        return this.style.link
                                      }
                                    }
                                  ]
                                },
                                {
                                  type: "text",
                                  attr: {value: "立即下载"},
                                  style: function () {
                                    return this.style.button
                                  },
                                  events: {click: "btnClick"}
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          9590: (t) => {
            t.exports = {
              type: "div",
              attr: {id: "feed-ad"},
              classList: ["feed-ad"],
              id: "feed-ad",
              children: [
                {
                  type: "block",
                  attr: {},
                  shown: function () {
                    return this.isAdLoaded
                  },
                  children: [
                    {
                      type: "div",
                      attr: {},
                      events: {
                        appear: "onAdExpose",
                        disappear: "onAdDisappear"
                      },
                      classList: ["feed-ad-expose"],
                      children: [
                        {
                          type: "image",
                          attr: {
                            id: function () {
                              return this.exposeId
                            }
                          },
                          style: {width: "1px", height: "1px"},
                          id: function () {
                            return this.exposeId
                          }
                        }
                      ]
                    },
                    {
                      type: "union-custom",
                      attr: {
                        list: function () {
                          return this.templateConfig
                        },
                        templateId: function () {
                          return this.templateId
                        }
                      },
                      events: {
                        "custom-click": "customClick",
                        "custom-touchstart": "customTouchstart"
                      }
                    }
                  ]
                },
                {
                  type: "block",
                  attr: {},
                  shown: function () {
                    return (
                      this.isAdLoaded &&
                      this.isDownloadPanel &&
                      !this.customPanel
                    )
                  },
                  children: [
                    {
                      type: "union-custom",
                      attr: {
                        list: function () {
                          return this.downloadPanelConfig
                        },
                        templateId: function () {
                          return this.templateId
                        }
                      },
                      events: {"custom-touchstart": "customTouchstart"}
                    }
                  ]
                }
              ]
            }
          },
          5787: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["int-ad"],
              children: [
                {
                  type: "div",
                  attr: {id: "ad-mask"},
                  classList: ["mask"],
                  shown: function () {
                    return this.isAdLoaded
                  },
                  id: "ad-mask",
                  children: [
                    {
                      type: "div",
                      attr: {},
                      events: {
                        appear: "onAdExpose",
                        disappear: "onAdDisappear"
                      },
                      classList: ["feed-ad-expose"],
                      children: [
                        {
                          type: "image",
                          attr: {},
                          style: {width: "1px", height: "1px"}
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      classList: ["int-main"],
                      style: function () {
                        return this.intMainStyle
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["int-close"],
                          style: function () {
                            return this.closeStyle
                          },
                          children: [
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.countdown + "s"
                                }
                              },
                              shown: function () {
                                return this.countdown && !this.enableClose
                              },
                              events: {click: "bindTimerClick"},
                              classList: [
                                "ad-closed-btn-wrap",
                                "ad-close-timer"
                              ],
                              style: function () {
                                return this.countDownStyle
                              }
                            },
                            {
                              type: "image",
                              attr: {
                                src: "https://render-server.cdn.bcebos.com/static/images/20220629/e1acc81f1440926315591a61bb287948.png"
                              },
                              shown: function () {
                                return this.enableClose
                              },
                              events: {click: "bindClose"},
                              classList: ["ad-closed-btn-wrap"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["int-content"],
                          style: function () {
                            return this.intContentStyle
                          },
                          children: [
                            {
                              type: "union-custom",
                              attr: {
                                list: function () {
                                  return this.templateConfig
                                },
                                templateId: function () {
                                  return this.templateId
                                }
                              },
                              events: {"custom-click": "customClick"}
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          3667: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              style: function () {
                return this.styleBox
              },
              events: {click: "onClick", touchstart: "onTouchstart"},
              classList: ["mssp-logo"],
              children: [
                {
                  type: "image",
                  attr: {
                    src: function () {
                      return this.logoUrl
                    }
                  },
                  style: function () {
                    return this.style.logoImg
                  }
                },
                {
                  type: "text",
                  attr: {value: "广告"},
                  style: function () {
                    return this.style.logoText
                  }
                }
              ]
            }
          },
          2167: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["mobads-ad"],
              events: {click: "onClick"},
              children: [
                {
                  type: "image",
                  attr: {
                    src: function () {
                      return this.sendLogUrl
                    }
                  },
                  style: {height: "1px", width: "1px"}
                },
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return "novel" === this.type
                  },
                  children: [
                    {
                      type: "novel-ad",
                      attr: {
                        channelId: function () {
                          return this.channelId
                        },
                        scid: function () {
                          return this.scid
                        },
                        websrc: function () {
                          return this.websrc
                        },
                        novelAdType: function () {
                          return this.novelAdType
                        },
                        landingPage: function () {
                          return this.landingPage
                        },
                        backpress: function () {
                          return this.backpress
                        }
                      },
                      events: {"area-click": "areaClick"}
                    },
                    {
                      type: "int-ad",
                      attr: {
                        downloadpanel: function () {
                          return this.downloadpanel
                        }
                      },
                      shown: function () {
                        return this.intVisible
                      },
                      events: {
                        close: "intClose",
                        "init-complete": "initComplete",
                        "area-click": "areaClick"
                      }
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return !("novel" === this.type)
                  },
                  children: [
                    {
                      type: "open-ad",
                      attr: {
                        entry: function () {
                          return this.entry
                        },
                        openimg: function () {
                          return this.openimg
                        },
                        adstyle: function () {
                          return this.adstyle
                        },
                        customclose: function () {
                          return this.customclose
                        },
                        downloadpanel: function () {
                          return this.downloadpanel
                        },
                        shakeSize: function () {
                          return this.shakeSize
                        },
                        isShake: function () {
                          return this.isShake
                        },
                        skiptime: function () {
                          return this.skiptime
                        }
                      },
                      shown: function () {
                        return "rsplash" === this.type
                      },
                      events: {"area-click": "areaClick"}
                    },
                    {
                      type: "int-ad",
                      attr: {
                        adstyle: function () {
                          return this.adstyle
                        },
                        downloadpanel: function () {
                          return this.downloadpanel
                        }
                      },
                      shown: function () {
                        return "int" === this.type && this.intVisible
                      },
                      events: {
                        close: "intClose",
                        "init-complete": "initComplete",
                        "area-click": "areaClick"
                      }
                    },
                    {
                      type: "native-ad",
                      attr: {
                        adstyle: function () {
                          return this.adstyle
                        },
                        shakeSize: function () {
                          return this.shakeSize
                        },
                        shakeInterval: function () {
                          return this.shakeInterval
                        },
                        isShake: function () {
                          return this.isShake
                        },
                        videoautoplay: function () {
                          return this.videoautoplay
                        },
                        videomuted: function () {
                          return this.videomuted
                        },
                        downloadpanel: function () {
                          return this.downloadpanel
                        },
                        showvolumn: function () {
                          return this.showvolumn
                        },
                        templateid: function () {
                          return this.templateid
                        },
                        needrefresh: function () {
                          return this.needrefresh
                        }
                      },
                      shown: function () {
                        return "feed" === this.type && this.adVisible
                      },
                      events: {
                        "feedback-click": "showFeedback",
                        "area-click": "areaClick",
                        "area-touchstart": "areaTouchstart"
                      }
                    },
                    {
                      type: "reward-ad",
                      attr: {
                        adstyle: function () {
                          return this.adstyle
                        },
                        downloadpanel: function () {
                          return this.downloadpanel
                        },
                        showCountdown: function () {
                          return this.showCountdown
                        }
                      },
                      shown: function () {
                        return "rvideo" === this.type && this.adVisible
                      },
                      events: {"area-click": "areaClick"}
                    },
                    {
                      type: "download-panel",
                      attr: {
                        visible: function () {
                          return this.panelVisible
                        }
                      },
                      events: {
                        "panel-close": "downloadPanelClose",
                        "download-click": "downloadClick"
                      }
                    },
                    {
                      type: "novel-books-ad",
                      attr: {
                        channelId: function () {
                          return this.channelId
                        },
                        scid: function () {
                          return this.scid
                        },
                        websrc: function () {
                          return this.websrc
                        },
                        backpress: function () {
                          return this.backpress
                        }
                      },
                      shown: function () {
                        return "novelBookCity" === this.type
                      },
                      events: {"area-click": "areaClick"}
                    }
                  ]
                }
              ]
            }
          },
          1586: (t) => {
            t.exports = {
              type: "stack",
              attr: {},
              classList: ["novel-ad"],
              children: [
                {
                  type: "web",
                  attr: {
                    src: function () {
                      return this.novelUrl
                    },
                    allowthirdpartycookies: function () {
                      return this.allow
                    },
                    trustedurl: function () {
                      return this.trustedurls
                    },
                    id: "web"
                  },
                  classList: ["novel-web"],
                  events: {pagefinish: "onPagefinish", message: "onMessage"},
                  id: "web"
                },
                {
                  type: "text",
                  attr: {value: " 加载中… "},
                  shown: function () {
                    return !this.isLoaded
                  }
                }
              ]
            }
          },
          4601: (t) => {
            t.exports = {
              type: "stack",
              attr: {},
              classList: ["novel-second-ad"],
              children: [
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return this.showTopBar
                  },
                  classList: ["tab"],
                  children: [
                    {
                      type: "tab",
                      attr: {
                        currentIndex: function () {
                          return this.topBarIndex
                        }
                      },
                      events: {"loading-page": "onloadingPage"}
                    }
                  ]
                },
                {
                  type: "stack",
                  attr: {},
                  classList: function () {
                    return [
                      "web",
                      !this.showTopBar && "web-across-top",
                      !this.showBottomBar && "web-across-bottom"
                    ]
                  },
                  children: [
                    {
                      type: "web",
                      attr: {
                        id: "web",
                        src: function () {
                          return this.websrc
                        },
                        allowthirdpartycookies: function () {
                          return this.allow
                        },
                        trustedurl: function () {
                          return this.trustedurls
                        }
                      },
                      id: "web",
                      events: {pagefinish: "onPagefinish", message: "onMessage"}
                    },
                    {
                      type: "text",
                      attr: {value: " 加载中… "},
                      shown: function () {
                        return !this.isLoaded
                      }
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return this.showBottomBar
                  },
                  classList: ["bottom-bar"],
                  children: [
                    {
                      type: "bottom-bar",
                      attr: {
                        data: "bottomBarData",
                        currentIndex: function () {
                          return this.bottomBarIndex
                        }
                      },
                      events: {"loading-page": "onloadingPage"}
                    }
                  ]
                }
              ]
            }
          },
          431: (t) => {
            t.exports = {
              type: "div",
              attr: {id: "open-screen-ad"},
              style: function () {
                return this.style.rootStyle
              },
              id: "open-screen-ad",
              children: [
                {
                  type: "stack",
                  attr: {},
                  style: function () {
                    return this.style.containerStyle
                  },
                  children: [
                    {
                      type: "div",
                      attr: {},
                      style: function () {
                        return this.style.imgWrapStyle
                      },
                      classList: ["imgWrapStyle"],
                      children: [
                        {
                          type: "image",
                          attr: {
                            src: function () {
                              return this.openimg
                            }
                          },
                          style: function () {
                            return this.style.imgStyle
                          },
                          events: {error: "imgLoadErr"}
                        }
                      ]
                    },
                    {
                      type: "stack",
                      attr: {},
                      style: function () {
                        return this.style.imgWrapStyle
                      },
                      classList: ["imgWrapStyle", "openImgWrap"],
                      shown: function () {
                        return this.isshow
                      },
                      children: [
                        {
                          type: "image",
                          attr: {
                            src: function () {
                              return this.imgUrl
                            }
                          },
                          style: function () {
                            return this.style.imgStyle
                          },
                          events: {
                            complete: "imgLoadCompleted",
                            error: "imgLoadErr"
                          }
                        },
                        {
                          type: "div",
                          attr: {},
                          style: function () {
                            return this.style.shakeContainerStyle
                          },
                          children: [
                            {
                              type: "union-custom",
                              attr: {
                                list: function () {
                                  return this.templateConfig
                                },
                                customstyle: function () {
                                  return this.style.innerCustomStyle
                                }
                              },
                              events: {"custom-click": "customClick"}
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          style: function () {
                            return this.style.adBtnWrapStyle
                          },
                          shown: function () {
                            return this.showSplashBtn
                          },
                          children: [
                            {
                              type: "text",
                              attr: {
                                dataId: "open-ad-btn",
                                value: function () {
                                  return this.btnText
                                }
                              },
                              style: function () {
                                return this.style.adBtnStyle
                              },
                              classList: ["open-ad-btn"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          style: function () {
                            return this.style.logoWrapStyle
                          },
                          children: [
                            {
                              type: "ad-logo",
                              attr: {
                                entry: function () {
                                  return this.entry
                                }
                              },
                              events: {"logo-click": "logoClick"}
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "div",
                      attr: {},
                      style: function () {
                        return this.style.closeWrapStyle
                      },
                      classList: ["ad-closed-btn-wrap"],
                      children: [
                        {
                          type: "text",
                          attr: {
                            value: function () {
                              return this.countdown + " 跳过"
                            }
                          },
                          style: function () {
                            return this.style.closeBtnStyle
                          },
                          shown: function () {
                            return 1 === this.closetype
                          },
                          events: {click: "onAdSkip"}
                        },
                        {
                          type: "skip-circle",
                          attr: {
                            content: "跳过",
                            size: function () {
                              return this.circleSize
                            },
                            percent: function () {
                              return this.percent
                            }
                          },
                          events: {click: "onAdSkip"},
                          shown: function () {
                            return 5 === this.closetype
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "div",
                  attr: {},
                  shown: function () {
                    return this.isDownloadPanel
                  },
                  style: function () {
                    return this.style.downloadStyle
                  },
                  children: [
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return this.adData.appname || "精选推荐"
                        }
                      },
                      style: function () {
                        return this.style.appname
                      }
                    },
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return "版本 " + this.adData.app_version
                        }
                      },
                      style: function () {
                        return this.style.version
                      }
                    },
                    {
                      type: "text",
                      attr: {value: "功能"},
                      style: function () {
                        return this.style.downloadText
                      },
                      events: {click: "capabilityClick"}
                    },
                    {
                      type: "text",
                      attr: {value: "隐私"},
                      style: function () {
                        return this.style.downloadText
                      },
                      events: {click: "privacyClick"}
                    },
                    {
                      type: "text",
                      attr: {value: "权限"},
                      style: function () {
                        return this.style.downloadText
                      },
                      events: {click: "permissionClick"}
                    },
                    {
                      type: "text",
                      attr: {
                        value: function () {
                          return this.adData.publisher
                        }
                      },
                      style: function () {
                        return this.style.publisher
                      }
                    }
                  ]
                }
              ]
            }
          },
          24: (t) => {
            t.exports = {
              type: "div",
              attr: {},
              classList: ["reward-ad"],
              children: [
                {
                  type: "union-custom",
                  attr: {
                    list: function () {
                      return this.templateConfig
                    }
                  },
                  events: {"custom-click": "customClick"}
                }
              ]
            }
          },
          1415: (t) => {
            t.exports = {
              type: "stack",
              attr: {},
              children: [
                {
                  type: "div",
                  attr: {},
                  classList: ["novel-wrapper"],
                  children: [
                    {
                      type: "tabs",
                      attr: {
                        index: function () {
                          return this.curIndex
                        }
                      },
                      classList: ["tabs"],
                      events: {change: "onChangeTabIndex"},
                      children: [
                        {
                          type: "tab-bar",
                          attr: {},
                          classList: ["tab-bar"],
                          children: [
                            {
                              type: "div",
                              attr: {
                                tid: function () {
                                  return this.$idx + "}"
                                }
                              },
                              classList: ["tab-bar-item"],
                              repeat: function () {
                                return this.menu
                              },
                              children: [
                                {
                                  type: "div",
                                  attr: {},
                                  classList: ["tab-bar-text-wrapper"],
                                  children: [
                                    {
                                      type: "text",
                                      attr: {
                                        value: function () {
                                          return this.$item
                                        }
                                      },
                                      classList: function () {
                                        return [
                                          this.curIndex === this.$idx
                                            ? "tab-bar-text cur-tab"
                                            : "tab-bar-text"
                                        ]
                                      }
                                    }
                                  ]
                                },
                                {
                                  type: "div",
                                  attr: {},
                                  classList: function () {
                                    return [
                                      this.curIndex === this.$idx
                                        ? "tab-bar-bg-line"
                                        : ""
                                    ]
                                  }
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          2438: (t) => {
            t.exports = {
              type: "stack",
              attr: {
                id: "stack-bd-page-wrap",
                enablevideofullscreencontainer: function () {
                  return this.$app.$def.enablevideofullscreencontainer
                }
              },
              id: "stack-bd-page-wrap",
              classList: ["union-ad-wraper"],
              children: [
                {
                  type: "video",
                  attr: {
                    src: "/UnionAd/AdPage/xxx.mp4",
                    id: "page-bd-page-full",
                    autoplay: "false",
                    orientation: "landscape"
                  },
                  id: "page-bd-page-full"
                },
                {
                  type: "union-ad",
                  attr: {
                    type: "rsplash",
                    apid: "7439506",
                    appid: "d5aa0cd7",
                    entry: "/Home",
                    openimg: "",
                    adstyle: function () {
                      return this.style
                    }
                  },
                  events: {
                    "ad-show": "onadShow",
                    "ad-click": "adClick",
                    "ad-closed": "onadClosed"
                  }
                }
              ]
            }
          },
          3529: (t, e, n) => {
            var i = n(7968),
              a = n(9932)
            $app_define$("@app-component/bottom-bar", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(7025)),
                (o.exports.style = i)
            })
          },
          6765: (t, e, n) => {
            var i = n(1544)
            $app_define$("@app-component/skip-circle", [], function (t, e, a) {
              i(a, e, t),
                e.__esModule && e.default && (a.exports = e.default),
                (a.exports.template = n(258))
            })
          },
          9969: (t, e, n) => {
            var i = n(2559)
            $app_define$("@app-component/close-btn", [], function (t, e, a) {
              i(a, e, t),
                e.__esModule && e.default && (a.exports = e.default),
                (a.exports.template = n(4242))
            })
          },
          3499: (t, e, n) => {
            n(3499), n(6747), n(9969), n(6765)
            var i = n(2355),
              a = n(7713)
            $app_define$("@app-component/union-custom", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(8897)),
                (o.exports.style = i)
            })
          },
          1503: (t, e, n) => {
            var i = n(359),
              a = n(5933)
            $app_define$(
              "@app-component/download-panel",
              [],
              function (t, e, o) {
                a(o, e, t),
                  e.__esModule && e.default && (o.exports = e.default),
                  (o.exports.template = n(6346)),
                  (o.exports.style = i)
              }
            )
          },
          5706: (t, e, n) => {
            n(3499)
            var i = n(7055),
              a = n(2111)
            $app_define$("@app-component/native-ad", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(9590)),
                (o.exports.style = i)
            })
          },
          9557: (t, e, n) => {
            n(3499)
            var i = n(3720),
              a = n(7149)
            $app_define$("@app-component/int-ad", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(5787)),
                (o.exports.style = i)
            })
          },
          6747: (t, e, n) => {
            var i = n(5711)
            $app_define$("@app-component/ad-logo", [], function (t, e, a) {
              i(a, e, t),
                e.__esModule && e.default && (a.exports = e.default),
                (a.exports.template = n(3667))
            })
          },
          6173: (t, e, n) => {
            n(5706), n(2301), n(9557), n(8113), n(1503), n(6376), n(1626)
            var i = n(6981)
            $app_define$("@app-component/union-ad", [], function (t, e, a) {
              i(a, e, t),
                e.__esModule && e.default && (a.exports = e.default),
                (a.exports.template = n(2167))
            })
          },
          6376: (t, e, n) => {
            var i = n(3550),
              a = n(4238)
            $app_define$("@app-component/novel-ad", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(1586)),
                (o.exports.style = i)
            })
          },
          1626: (t, e, n) => {
            n(3076), n(3529)
            var i = n(6571),
              a = n(1061)
            $app_define$(
              "@app-component/novel-books-ad",
              [],
              function (t, e, o) {
                a(o, e, t),
                  e.__esModule && e.default && (o.exports = e.default),
                  (o.exports.template = n(4601)),
                  (o.exports.style = i)
              }
            )
          },
          2301: (t, e, n) => {
            n(6747), n(6765), n(3499)
            var i = n(2879),
              a = n(9511)
            $app_define$("@app-component/open-ad", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(431)),
                (o.exports.style = i)
            })
          },
          8113: (t, e, n) => {
            n(3499)
            var i = n(2466),
              a = n(6873)
            $app_define$("@app-component/reward-ad", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(24)),
                (o.exports.style = i)
            })
          },
          3076: (t, e, n) => {
            var i = n(6071),
              a = n(8191)
            $app_define$("@app-component/tab", [], function (t, e, o) {
              a(o, e, t),
                e.__esModule && e.default && (o.exports = e.default),
                (o.exports.template = n(1415)),
                (o.exports.style = i)
            })
          },
          3644: (t, e) => {
            "use strict"
            Object.defineProperty(e, "__esModule", {value: !0}),
              (e.validateAdstyle =
                e.dispatchAdEvent =
                e.defineAdComponent =
                  void 0)
            let n = function (t, e) {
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
                n = [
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
              let i = !1
              for (e in (t = JSON.parse(JSON.stringify(t))))
                n && !~n.indexOf(e) && (i = !0)
              return !i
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
                      let i = this.$app.$def.union_quick_app_sdk.components[t]
                      i &&
                        (Object.keys(i).forEach((t) => {
                          this[t] = i[t]
                        }),
                        n.call(this, "onInit"))
                    }
                  }, 10)
                  this.adTimer = e
                } catch (t) {}
              }),
              (e.dispatchAdEvent = n)
          }
        },
        e = {}
      function n(i) {
        var a = e[i]
        if (void 0 !== a) return a.exports
        var o = (e[i] = {exports: {}})
        return t[i](o, o.exports, n), o.exports
      }
      ;(() => {
        n(6173)
        var t = n(3943),
          e = n(3676)
        $app_define$("@app-component/index", [], function (i, a, o) {
          e(o, a, i),
            a.__esModule && a.default && (o.exports = a.default),
            (o.exports.template = n(2438)),
            (o.exports.style = t)
        }),
          $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
      })()
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
