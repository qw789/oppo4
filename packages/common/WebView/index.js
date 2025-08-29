!(function () {
  var e = function () {
    return (() => {
      var e,
        o,
        t = {
          9461: (e, o, t) => {
            e.exports = function (e, o, a) {
              "use strict"
              Object.defineProperty(o, "__esModule", {value: !0}),
                (o.default = void 0)
              var r = c(a("@app-module/system.router")),
                s = c(a("@app-module/system.fetch")),
                i = c(a("@app-module/system.prompt"))
              function c(e) {
                return e && e.__esModule ? e : {default: e}
              }
              const n = t(4659).url
              t(4659).config
              o.default = {
                private: {fullscreenTimer: null},
                protected: {uri: "", title: "", userInfo: {}},
                async onInit() {
                  this.title && this.$page.setTitleBar({text: this.title}),
                    this.$app.login().then((e) => {
                      ;(this.userInfo = e), this.$app.queryAlias(e.token)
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
                        this.$element("stack-webview-wrap") &&
                        this.$element("stack-webview-wrap").requestFullscreen({
                          screenOrientation: "portrait"
                        }),
                        ("vivo" !== this.$app.$def.mobilePhoneBrand &&
                          "huawei" !== this.$app.$def.mobilePhoneBrand) ||
                          (this.$element("page-webview-full") &&
                            this.$element(
                              "page-webview-full"
                            ).requestFullscreen({
                              screenOrientation: "portrait|landscape"
                            }))
                    }, 100)))
                },
                onMessage(e) {
                  let o = this,
                    t = JSON.parse(e.message)
                  t.handleBookShelf &&
                    o.toggleSubtract("remove" === t.type, t.id)
                },
                routeDetail() {
                  r.default.push({uri: "/DemoDetail"})
                },
                toggleSubtract(e, o) {
                  let t = this
                  s.default.fetch({
                    url:
                      n.user.bookshelf +
                      "?token=" +
                      t.userInfo.token +
                      "&books=" +
                      o,
                    method: e ? "DELETE" : "PUT",
                    responseType: "json",
                    header: {appName: "quickApp"},
                    data: {token: t.userInfo.token, books: o},
                    success: (o) => {
                      ;(t.isLoading = !1),
                        o.data && o.data.ok
                          ? (e = !e)
                          : JSON.stringify(o).indexOf("LIMIT") > -1
                          ? i.default.showToast({
                              message:
                                "最多只能添加300本,请删除多余的小说后再进行添加"
                            })
                          : i.default.showToast({message: "加入书架失败"})
                    }
                  })
                }
              }
              const p = o.default || e.exports,
                u = ["public", "protected", "private"]
              if (
                p.data &&
                u.some(function (e) {
                  return p[e]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    u.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              p.data ||
                ((p.data = {}),
                (p._descriptor = {}),
                u.forEach(function (e) {
                  const o = typeof p[e]
                  if ("object" === o) {
                    p.data = Object.assign(p.data, p[e])
                    for (const o in p[e]) p._descriptor[o] = {access: e}
                  }
                }))
            }
          },
          855: (e) => {
            e.exports = {
              "#page-webview-full": {
                position: "absolute",
                opacity: 0,
                display: "none"
              }
            }
          },
          4338: (e) => {
            e.exports = {
              type: "stack",
              attr: {
                id: "stack-webview-wrap",
                enablevideofullscreencontainer: function () {
                  return this.$app.$def.enablevideofullscreencontainer
                }
              },
              id: "stack-webview-wrap",
              children: [
                {
                  type: "video",
                  attr: {
                    src: "/packages/common/WebView/xxx.mp4",
                    id: "page-webview-full",
                    autoplay: "false",
                    orientation: "landscape"
                  },
                  id: "page-webview-full"
                },
                {
                  type: "web",
                  attr: {
                    id: "web",
                    src: function () {
                      return this.uri
                    }
                  },
                  id: "web",
                  events: {message: "onMessage"}
                }
              ]
            }
          },
          4659: (e) => {
            "use strict"
            const o = "https://api.zhuishushenqi.com",
              t = "https://chapter3.zhuishushenqi.com/chapter2/",
              a = "https://b.zhuishushenqi.com",
              r = "https://pay.zhuishushenqi.com",
              s = "https://purchase.zhuishushenqi.com",
              i = "https://goldcoin.zhuishushenqi.com",
              c = "https://bookapi01.zhuishushenqi.com",
              n = "https://auth.zhuishushenqi.com",
              p = "https://chapter31.zhuishushenqi.com/chapter2/",
              u = "https://apinew.zhuishushenqi.com"
            function h() {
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
            const l = {
                configInfo: o + "/config/info",
                cdn: "https://statics.zhuishushenqi.com",
                recommend: a + "/book/",
                getBookDetail: o + "/book/",
                getBookDetailNew: h() + "/book/",
                getBookChapterBought: s + "/purchase/book/",
                readRecord: o + "/user/book/readRecord",
                getBookSource: o + "/btoc",
                getBookChapterList: h() + "/dtoc/",
                bookRecord: o + "/user/mweb/readRecord",
                getBookChapterDetail: t,
                getBookChapterPrice: s + "/purchase/batchInfo",
                getComments: o + "/books/",
                category: {
                  statistics: o + "/cats/lv2/statistics",
                  level: o + "/cats/lv2",
                  books: o + "/book/by-categories"
                },
                user: {
                  login: o + "/user/login",
                  logoff: o + "/user/quickLoginOff",
                  account: o + "/user/account",
                  monthlyInfo: o + "/user/monthly/info",
                  config: o + "/mweb/user/config",
                  detail: o + "/user/detail-info",
                  bookshelf: o + "/v3/user/bookshelf",
                  userInfo: o + "/user/info"
                },
                bConfig: {
                  categoryStatics: a + "/category/statics",
                  categoryCats: a + "/category/cats",
                  fuzzySearch: a + "/books/fuzzy-search",
                  ranklist: a + "/category/ranklist?node=",
                  rankinfo:
                    a +
                    "/category/rankinfo?ajax=ajax&size=100&st=1&type=main_free&packageName=",
                  home:
                    a +
                    "/category/classifylist?node=f0b9f6cb3f35454a89848f92bc4eece8",
                  monthly: a + "/category/classifylist",
                  booklist: a + "/category/booklist",
                  hotWord: a + "/book/hot-word",
                  author: a + "/books/accurate-search-author",
                  auto_search: a + "/books/auto-suggest",
                  recommend: a + "/book/",
                  getCpsChannel: a + "/cps/channel"
                },
                batchBuyBookChapter: s + "/v2/purchase/batchBuy",
                pay: {
                  weixin: o + "/mweb/charge/wechatpay",
                  alipay: o + "/mweb/charge/alipay",
                  weixinForMonthly: o + "/mweb/monthy/wechatpay",
                  alipayForMonthly: r + "/pay/unifiedorder",
                  productId: o + "/charge/product?platform=mweb",
                  confirm: o + "/charge/order/status/",
                  payStatus: r + "/pay/status/",
                  weixinForSignIn: o + "/mweb/charge/signIn/weixinpay",
                  forPartner: o + "/charge/union/product",
                  payEcommerce: o + "/ec/orders",
                  unifiedorder: r + "/pay/unifiedorder"
                },
                setTags: o + "/quick/set-tags",
                getTags: o + "/quick/get-tags",
                getUserSign: i + "/user/sign?group=quickApp&token=",
                doSign: i + "/user/do-sign?group=quickApp&token=",
                getTasks:
                  i + "/v2/tasks?version=9&platform=android&special=&token=",
                finishTask: i + "/tasks",
                uploadReadTime: i + "/user/read-time",
                readTime: i + "/user/read-time?group=quickApp&token=",
                popup:
                  o + "/v2/activity/popup?platform=quickApp&version=&channel=",
                floatLayer:
                  o +
                  "/v2/activity/floatLayer?platform=quickApp&version=&channel=",
                queryAlias: o + "/quick/query-alias",
                bindAlias: o + "/quick/bind-alias",
                getTaskId: o + "/push/getTaskId",
                isMarketBook: o + "/book/market/paid",
                getRechargeNum: o + "/quick/recharge",
                reportRechargeNum: o + "/quick/recharge/report",
                getUserPayCount: r + "/pay/user/count",
                getIndexImgs: a + "/advert_center/cpt_splash_adverts",
                getBookshelfTopRecommend:
                  a +
                  "/book/bookshelf-top-recommend?group=quickapp&v=" +
                  new Date().getTime(),
                getChapterLinkById: h() + "/ntoc/chapter",
                crypto: {
                  getBookDetail: h() + "/book/crypto/",
                  getBookSource: h() + "/btoc/crypto",
                  getBookChapterList: h() + "/btoc/crypto/",
                  getBookChapterListNew: h() + "/dtoc/crypto/",
                  getBookChapterBought:
                    n + "/purchase/crypto/v2/book/chapters/bought",
                  batchBuyBookFreeChapter: n + "/purchase/crypto/buy/free",
                  batchBuyBookChapter: n + "/purchase/crypto/batchBuy",
                  getBookChapter2Detail: t,
                  getBookChapter2DetailForYuewen: p,
                  getBookRealPoint: n + "/purchase/book/price",
                  getBookChapterPrice: n + "/purchase/batchInfo",
                  costLog: n + "/purchase/record",
                  singleBuyBookChapterByAd: h() + "/book/crypto/"
                },
                onlineconfig: u + "/onlineconfig/list?type=",
                getCity: o + "/user/getCity",
                ad: {
                  advert_list: a + "/advert_center/advert_list",
                  switch_config: a + "/advert_center/switch_config"
                },
                bookCpsRecommand: u + "/book/cps/recommand"
              },
              d = {
                cdn: "https://statics.zhuishushenqi.com",
                page: {
                  home: a + "/category/minlist?pl=android&type=main_free&node="
                },
                getNodeData:
                  a + "/category/info?pl=androidtype=main_free&node=",
                category: a + "/category/statics?type=main_free",
                categoryDetail: a + "/category/fuzzy-search",
                nodeList: a + "/category/booklist",
                hotword: a + "/hotword/list?type=main_free",
                hot: o + "/book/hot-word?appName=zhuishuFree",
                fuzzySearch: a + "/books/fuzzy-search",
                autoSearch: a + "/books/auto-suggest",
                user: {
                  account: o + "/user/account",
                  monthlyInfo: o + "/user/monthly/info",
                  config: o + "/mweb/user/config",
                  detail: o + "/user/detail-info",
                  bookshelf: o + "/v3/user/bookshelf",
                  bookshelfdiff: o + "/v3/user/bookshelf/diff",
                  userInfo: o + "/user/info"
                },
                log: {
                  payLog: o + "/charge/order",
                  costLog: s + "/purchase/record"
                },
                voucher: {
                  voucher: o + "/voucher",
                  activitiespay: o + "/charge/activitiespay",
                  useable: o + "/voucher",
                  unuseable: o + "/voucher",
                  expired: o + "/voucher"
                },
                bConfig: {
                  categoryStatics: a + "/category/statics",
                  categoryCats: a + "/category/cats",
                  fuzzySearch: a + "/books/fuzzy-search",
                  ranklist:
                    a +
                    "/v2/category/ranklist?node=8c31c6a912464c3e9de4cc6c2c8c402a",
                  rankinfo: a + "/category/rankinfo?ajax=ajax",
                  home:
                    a +
                    "/category/classifylist?node=f0b9f6cb3f35454a89848f92bc4eece8",
                  monthly: a + "/category/classifylist",
                  booklist: a + "/category/booklist",
                  hotWord: a + "/book/hot-word",
                  author: a + "/books/accurate-search-author",
                  auto_search: a + "/books/auto-suggest",
                  recommend: a + "/book/"
                },
                crypto: {
                  getBookDetail: c + "/book/crypto/",
                  getBookSource: c + "/btoc/crypto",
                  getBookChapterList: c + "/dtoc/crypto/",
                  getBookChapterListNew: c + "/dtoc/crypto/",
                  getBookChapterBought:
                    n + "/purchase/crypto/v2/book/chapters/bought",
                  batchBuyBookFreeChapter: n + "/purchase/crypto/buy/free",
                  batchBuyBookChapter: n + "/purchase/crypto/batchBuy",
                  getBookChapter2Detail: t,
                  getBookChapter2DetailForYuewen: p,
                  getBookRealPoint: n + "/purchase/book/price"
                },
                domainName: "http://flow.zuocaibusiness.com"
              }
            e.exports = {url: l, config: d}
          }
        },
        a = {}
      function r(e) {
        var o = a[e]
        if (void 0 !== o) return o.exports
        var s = (a[e] = {exports: {}})
        return t[e](s, s.exports, r), s.exports
      }
      ;(e = r(855)),
        (o = r(9461)),
        $app_define$("@app-component/index", [], function (t, a, s) {
          o(s, a, t),
            a.__esModule && a.default && (s.exports = a.default),
            (s.exports.template = r(4338)),
            (s.exports.style = e)
        }),
        $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
    })()
  }
  if ("undefined" == typeof window) return e()
  window.createPageHandler = e
})()
