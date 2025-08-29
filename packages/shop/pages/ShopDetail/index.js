!(function () {
  var t = function () {
    return (() => {
      var t,
        e,
        a = {
          6103: (t, e, a) => {
            t.exports = function (t, e, o) {
              "use strict"
              Object.defineProperty(e, "__esModule", {value: !0}),
                (e.default = void 0)
              var i = r(o("@app-module/system.router")),
                s = r(o("@app-module/system.clipboard")),
                n = r(o("@app-module/system.prompt")),
                l = a(2599)
              function r(t) {
                return t && t.__esModule ? t : {default: t}
              }
              const c = "http://flow.zuocaibusiness.com"
              e.default = {
                protected: {goodsItem: null},
                private: {
                  goodsItemData: null,
                  domainName: "http://flow.zuocaibusiness.com",
                  bannerList: [
                    c + "/flow/cartoon/Images/shop/5001/seckill-banner.png",
                    c + "/flow/cartoon/Images/shop/5001/seckill-banner.png",
                    c + "/flow/cartoon/Images/shop/5001/seckill-banner.png"
                  ],
                  couponObj: {},
                  hours: null,
                  hours1: "",
                  hours2: "",
                  minutes: null,
                  minutes1: "",
                  minutes2: "",
                  seconds: null,
                  seconds1: "",
                  seconds2: "",
                  seckill: ["2022-7-4 00:00:00", "2023-7-4 00:00:00"],
                  buyBtnStatus: !1,
                  borderC: "borderC",
                  borderR: "borderR",
                  timeBgColor: "#7F4E28",
                  btnBgColor: "#111111",
                  timeFontColor: "#fff",
                  detailPriceColor: "#fff",
                  detailFontColor: "#fff",
                  detailKillImage:
                    "http://flow.zuocaibusiness.com/flow/cartoon/Images/shop/public/ticket-pink.png",
                  isLoading: !0
                },
                onInit() {
                  ;(this.activeIndex = 0),
                    (this.goodsItemData = JSON.parse(this.goodsItem)),
                    (this.couponObj.uri = this.goodsItemData.couponUrl),
                    (this.couponObj.title = "优惠券"),
                    this.couponTimeValid(),
                    (this.isLoading = !1)
                },
                onReady() {
                  const t = Date.parse(
                    new Date(new Date().setHours(0, 0, 0, 0) + 864e5 - 1)
                  ).toString()
                  this.killTime(t)
                },
                handleFullScreen() {
                  this.$app.$def.hasMenubarRiskControl ||
                    setTimeout(() => {
                      this.$element("stack-home-wrap").requestFullscreen({
                        screenOrientation: "portrait"
                      }),
                        (this.isFullScreen = !0)
                    })
                },
                onShow() {
                  setTimeout(() => {
                    this.handleFullScreen()
                  })
                },
                onHide() {
                  this.$page.exitFullscreen()
                },
                couponTimeValid() {
                  const t = Date.parse(new Date())
                  Date.parse(this.goodsItemData.couponEndTime) > t &&
                    (this.buyBtnStatus = !0)
                },
                goDetail() {
                  i.default.push({uri: "/ShopDetail"})
                },
                jumpWebView(t) {
                  ;(t = JSON.stringify(t)), this.routerToTaobaoFn(t)
                },
                goTbGoodsDetail() {
                  let t = {uri: this.goodsItemData.goodsDetailUrl}
                  ;(t = JSON.stringify(t)), this.routerToTaobaoFn(t)
                },
                async routerToTaobaoFn(t) {
                  const e = await this.getTaobaoAppFn()
                  s.default.set({
                    text: this.goodsItemData.commission,
                    success: function (t) {
                      n.default.showToast({
                        message: "复制淘口令成功，正在跳转淘宝"
                      }),
                        e
                          ? i.default.push({uri: "taobao://taobao.com"})
                          : n.default.showToast({
                              message: "未安装淘宝，请先至应用商店下载安装"
                            })
                    },
                    fail: function (t, e) {
                      n.default.showToast({
                        message: "复制淘口令失败，请打开检查权限设置"
                      })
                    }
                  })
                },
                getTaobaoAppFn: async () =>
                  !!(await (0, l.isInstallPkg)("com.taobao.taobao")),
                killTime(t) {
                  if (new Date().getTime() <= parseInt(t)) {
                    let e = Math.abs(new Date().getTime() - parseInt(t))
                    e /= 1e3
                    let a = parseInt(e / 86400),
                      o = parseInt((e % 86400) / 3600),
                      i = parseInt((e % 3600) / 60),
                      s = parseInt(e % 60)
                    const n = setInterval(() => {
                      s--,
                        s < 0 && (i--, (s = 59)),
                        i < 0 && (o--, (i = 59)),
                        o < 0 && (a--, (o = 23)),
                        a < 0 && ((a = o = i = s = 0), clearInterval(n)),
                        (this.hours = o < 10 ? "0" + o : o),
                        (this.hours1 = String(this.hours).substring(0, 1)),
                        (this.hours2 = String(this.hours).substring(1, 2)),
                        (this.minutes = i < 10 ? "0" + i : i),
                        (this.minutes1 = String(this.minutes).substring(0, 1)),
                        (this.minutes2 = String(this.minutes).substring(1, 2)),
                        (this.seconds = s < 10 ? "0" + s : s),
                        (this.seconds1 = String(this.seconds).substring(0, 1)),
                        (this.seconds2 = String(this.seconds).substring(1, 2))
                    }, 1e3)
                  }
                }
              }
              const d = e.default || t.exports,
                u = ["public", "protected", "private"]
              if (
                d.data &&
                u.some(function (t) {
                  return d[t]
                })
              )
                throw new Error(
                  '页面VM对象中的属性data不可与"' +
                    u.join(",") +
                    '"同时存在，请使用private替换data名称'
                )
              d.data ||
                ((d.data = {}),
                (d._descriptor = {}),
                u.forEach(function (t) {
                  const e = typeof d[t]
                  if ("object" === e) {
                    d.data = Object.assign(d.data, d[t])
                    for (const e in d[t]) d._descriptor[e] = {access: t}
                  }
                }))
            }
          },
          6065: (t) => {
            t.exports = {
              ".shop-detail-body": {width: "100%", flexDirection: "column"},
              ".shop-detail-body .load-wrapper": {
                width: "100%",
                height: "100%",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "load-wrapper"}
                  ]
                }
              },
              ".shop-detail-body .load-wrapper image": {
                width: "68px",
                height: "68px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "load-wrapper"
                    },
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".shop-detail-body .load-wrapper text": {
                fontSize: "28px",
                color: "#666666",
                marginTop: "26px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "load-wrapper"
                    },
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".shop-detail-body .slide-out": {
                width: "100%",
                height: "620px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "slide-out"}
                  ]
                }
              },
              ".shop-detail-body .slide-out .swiper": {
                width: "100%",
                height: "620px",
                flexDirection: "column",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "slide-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "swiper"}
                  ]
                }
              },
              ".shop-detail-body .slide-out .swiper .banner-out": {
                width: "100%",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "slide-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "swiper"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "banner-out"}
                  ]
                }
              },
              ".shop-detail-body .slide-out .swiper .banner-out image": {
                width: "100%",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "slide-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "swiper"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "banner-out"},
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".shop-detail-body .price-time": {
                width: "670px",
                marginTop: "50px",
                marginRight: "auto",
                marginBottom: "270px",
                marginLeft: "auto",
                justifyContent: "space-between",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"}
                  ]
                }
              },
              ".shop-detail-body .price-time .price text": {
                fontWeight: "500",
                color: "#FF1F59",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".shop-detail-body .price-time .price .qh": {
                fontSize: "24px",
                marginTop: "10px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "qh"}
                  ]
                }
              },
              ".shop-detail-body .price-time .price .fh": {
                fontSize: "24px",
                marginLeft: "20px",
                marginTop: "10px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "fh"}
                  ]
                }
              },
              ".shop-detail-body .price-time .price .qhj": {
                fontSize: "40px",
                fontWeight: "bold",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "qhj"}
                  ]
                }
              },
              ".shop-detail-body .price-time .price .xhx": {
                fontWeight: "400",
                color: "#999999",
                textDecoration: "line-through",
                marginLeft: "20px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "xhx"}
                  ]
                }
              },
              ".shop-detail-body .price-time .time": {
                alignItems: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "time"}
                  ]
                }
              },
              ".shop-detail-body .price-time .time .pink": {
                width: "26px",
                height: "36px",
                textAlign: "center",
                lineHeight: "36px",
                backgroundColor: "#FFE7E9",
                borderRadius: "6px",
                color: "#595959",
                fontSize: "24px",
                marginLeft: "6px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "pink"}
                  ]
                }
              },
              ".shop-detail-body .price-time .time .fs": {
                fontWeight: "500",
                color: "#E11521",
                fontSize: "28px",
                marginLeft: "6px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "fs"}
                  ]
                }
              },
              ".shop-detail-body .price-time .time .end": {
                fontSize: "24px",
                color: "#666666",
                marginLeft: "10px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price-time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "time"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "end"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out": {
                width: "670px",
                height: "140px",
                marginTop: "30px",
                marginRight: "auto",
                marginBottom: "0px",
                marginLeft: "auto",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                position: "relative",
                borderRadius: "20px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .price": {
                marginLeft: "50px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .price .fh": {
                fontSize: "28px",
                marginTop: "18px",
                color: "#ffffff",
                fontWeight: "500",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "fh"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .price .jg": {
                fontSize: "56px",
                color: "#ffffff",
                fontWeight: "500",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "price"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "jg"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .title": {
                width: "300px",
                flexDirection: "column",
                justifyContent: "center",
                marginLeft: "50px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "title"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .title text": {
                fontWeight: "500",
                fontSize: "24px",
                color: "#ffffff",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "title"},
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .ljlq": {
                position: "absolute",
                right: "0px",
                width: "190px",
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "ljlq"}
                  ]
                }
              },
              ".shop-detail-body .coupon-out .ljlq text": {
                fontSize: "32px",
                fontWeight: "500",
                color: "#ffffff",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "coupon-out"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "ljlq"},
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".shop-detail-body .goods-title": {
                width: "670px",
                marginTop: "30px",
                marginRight: "auto",
                marginBottom: "0px",
                marginLeft: "auto",
                fontSize: "32px",
                fontWeight: "600",
                color: "#262626",
                lines: 2,
                textOverflow: "ellipsis",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "goods-title"}
                  ]
                }
              },
              ".shop-detail-body .one-tag": {
                width: "670px",
                marginTop: "50px",
                marginRight: "auto",
                marginBottom: "20px",
                marginLeft: "auto",
                justifyContent: "space-between",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "one-tag"}
                  ]
                }
              },
              ".shop-detail-body .one-tag .tag-out image": {
                width: "34px",
                height: "32px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "one-tag"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "tag-out"},
                    {t: "d"},
                    {t: "t", n: "image"}
                  ]
                }
              },
              ".shop-detail-body .one-tag .tag-out text": {
                color: "#999999",
                fontSize: "24px",
                marginLeft: "16px",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "one-tag"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "tag-out"},
                    {t: "d"},
                    {t: "t", n: "text"}
                  ]
                }
              },
              ".shop-detail-body .one-tag .tag-ys": {
                fontSize: "24px",
                color: "#999999",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "one-tag"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "tag-ys"}
                  ]
                }
              },
              ".shop-detail-body .bottom": {
                position: "fixed",
                bottom: "0px",
                width: "100%",
                height: "192px",
                backgroundColor: "#FFFFFF",
                justifyContent: "center",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "bottom"}
                  ]
                }
              },
              ".shop-detail-body .bottom .submit-buy": {
                width: "678px",
                height: "92px",
                backgroundColor: "#FFFFFF",
                borderRadius: "44px",
                fontSize: "32px",
                fontWeight: "500",
                lineHeight: "88px",
                textAlign: "center",
                color: "#ffffff",
                background:
                  '{"values":[{"type":"linearGradient","directions":["232deg"],"values":["#9539FF 0%","#AD66FF 100%"]}]}',
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "bottom"},
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "submit-buy"}
                  ]
                }
              },
              ".shop-detail-body .borderC": {
                borderTopWidth: "3px",
                borderRightWidth: "3px",
                borderBottomWidth: "3px",
                borderLeftWidth: "3px",
                borderStyle: "solid",
                borderTopColor: "#DDDDDD",
                borderRightColor: "#DDDDDD",
                borderBottomColor: "#DDDDDD",
                borderLeftColor: "#DDDDDD",
                _meta: {
                  ruleDef: [
                    {
                      t: "a",
                      n: "class",
                      i: !1,
                      a: "element",
                      v: "shop-detail-body"
                    },
                    {t: "d"},
                    {t: "a", n: "class", i: !1, a: "element", v: "borderC"}
                  ]
                }
              }
            }
          },
          4500: (t) => {
            t.exports = {
              type: "stack",
              attr: {id: "stack-home-wrap"},
              id: "stack-home-wrap",
              children: [
                {
                  type: "div",
                  attr: {},
                  classList: ["shop-detail-body"],
                  children: [
                    {
                      type: "block",
                      attr: {},
                      shown: function () {
                        return !this.buyBtnStatus
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["load-wrapper"],
                          children: [
                            {
                              type: "image",
                              attr: {
                                src: "http://flow.zuocaibusiness.com/flow/cartoon/Images/common/icon_coupon.png"
                              }
                            },
                            {type: "text", attr: {value: "详情页优惠券加载中…"}}
                          ]
                        }
                      ]
                    },
                    {
                      type: "block",
                      attr: {},
                      shown: function () {
                        return !!this.buyBtnStatus
                      },
                      children: [
                        {
                          type: "div",
                          attr: {},
                          classList: ["slide-out"],
                          children: [
                            {
                              type: "swiper",
                              attr: {
                                autoplay: function () {
                                  return !0
                                }
                              },
                              classList: ["swiper"],
                              children: [
                                {
                                  type: "div",
                                  attr: {},
                                  classList: ["banner-out"],
                                  repeat: {
                                    exp: function () {
                                      return this.bannerList
                                    },
                                    key: "index",
                                    value: "item"
                                  },
                                  children: [
                                    {
                                      type: "image",
                                      attr: {
                                        src: function () {
                                          return this.goodsItemData.goodsImg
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
                          type: "text",
                          attr: {
                            value: function () {
                              return this.goodsItemData.goodsName
                            }
                          },
                          classList: ["goods-title"]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["one-tag"],
                          children: [
                            {
                              type: "div",
                              attr: {},
                              classList: ["tag-out"],
                              children: [
                                {
                                  type: "image",
                                  attr: {
                                    src: function () {
                                      return (
                                        this.domainName +
                                        "/flow/cartoon/Images/shop/5001/Fill.png"
                                      )
                                    }
                                  }
                                },
                                {type: "text", attr: {value: "天猫"}}
                              ]
                            },
                            {
                              type: "text",
                              attr: {
                                value: function () {
                                  return this.goodsItemData.randomNum + "人付款"
                                }
                              },
                              classList: ["tag-ys"]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["coupon-out"],
                          style: {
                            backgroundImage: function () {
                              return this.detailKillImage
                            }
                          },
                          children: [
                            {
                              type: "div",
                              attr: {},
                              classList: ["price"],
                              children: [
                                {
                                  type: "text",
                                  attr: {value: "¥"},
                                  style: {
                                    color: function () {
                                      return this.detailPriceColor
                                    }
                                  },
                                  classList: ["fh"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.goodsItemData.couponFacePrice
                                    }
                                  },
                                  style: {
                                    color: function () {
                                      return this.detailPriceColor
                                    }
                                  },
                                  classList: ["jg"]
                                }
                              ]
                            },
                            {
                              type: "div",
                              attr: {},
                              classList: ["title"],
                              children: [
                                {
                                  type: "text",
                                  attr: {value: "天猫优惠券"},
                                  style: {
                                    color: function () {
                                      return this.detailFontColor
                                    }
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return (
                                        "有效期至" +
                                        this.goodsItemData.couponEndTime
                                      )
                                    }
                                  },
                                  style: {
                                    color: function () {
                                      return this.detailFontColor
                                    }
                                  }
                                }
                              ]
                            },
                            {
                              type: "div",
                              attr: {},
                              shown: function () {
                                return this.buyBtnStatus
                              },
                              events: {
                                click: function (t) {
                                  return this.jumpWebView(this.couponObj, t)
                                }
                              },
                              classList: ["ljlq"],
                              children: [
                                {
                                  type: "text",
                                  attr: {value: "立即领取"},
                                  style: {
                                    color: function () {
                                      return this.detailFontColor
                                    }
                                  }
                                }
                              ]
                            },
                            {
                              type: "div",
                              attr: {},
                              shown: function () {
                                return !this.buyBtnStatus
                              },
                              classList: ["ljlq"],
                              children: [
                                {type: "text", attr: {value: "已过期"}}
                              ]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["price-time"],
                          children: [
                            {
                              type: "div",
                              attr: {},
                              classList: ["price"],
                              children: [
                                {
                                  type: "text",
                                  attr: {value: "¥"},
                                  classList: ["fh"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return (
                                        this.goodsItemData.goodsPrice -
                                        this.goodsItemData.couponFacePrice
                                      ).toFixed(2)
                                    }
                                  },
                                  classList: ["qhj"]
                                },
                                {
                                  type: "text",
                                  attr: {value: "券后价"},
                                  classList: ["qh"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return "¥" + this.goodsItemData.goodsPrice
                                    }
                                  },
                                  classList: ["xhx"]
                                }
                              ]
                            },
                            {
                              type: "div",
                              attr: {},
                              classList: ["time"],
                              children: [
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.hours1
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.hours2
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {value: ":"},
                                  classList: ["fs"],
                                  style: {
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.minutes1
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.minutes2
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {value: ":"},
                                  classList: ["fs"],
                                  style: {
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  }
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.seconds1
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {
                                    value: function () {
                                      return this.seconds2
                                    }
                                  },
                                  style: {
                                    backgroundColor: function () {
                                      return this.timeBgColor
                                    },
                                    color: function () {
                                      return this.timeFontColor
                                    }
                                  },
                                  classList: ["pink"]
                                },
                                {
                                  type: "text",
                                  attr: {value: "结束"},
                                  classList: ["end"]
                                }
                              ]
                            }
                          ]
                        },
                        {
                          type: "div",
                          attr: {},
                          classList: ["bottom"],
                          children: [
                            {
                              type: "text",
                              attr: {value: "领券购买"},
                              shown: function () {
                                return this.buyBtnStatus
                              },
                              events: {click: "goTbGoodsDetail"},
                              classList: ["submit-buy", "borderR"]
                            },
                            {
                              type: "text",
                              attr: {value: "优惠券已过期"},
                              shown: function () {
                                return !this.buyBtnStatus
                              },
                              style: {color: "#cccccc"},
                              classList: function () {
                                return [
                                  "submit-buy",
                                  this.buyBtnStatus ? "" : this.borderC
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
          2599: (t, e, a) => {
            "use strict"
            var o,
              i =
                (o = $app_require$("@app-module/system.package")) &&
                o.__esModule
                  ? o
                  : {default: o},
              s = a(8395)
            function n(t) {
              return new Promise((e, a) => {
                i.default.hasInstalled({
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
                const a = s.defaultDebugerPkgForAdList.map((t) => n(t))
                return (
                  (await Promise.all(a)).some((t) => t) &&
                    ($storage.setStorageSync({
                      key: "localAdDebugerBol",
                      value: !0
                    }),
                    (e = "1014")),
                  e
                )
              },
              isInstallPkg: n,
              isRiskControl: async ({
                enterIntoTimeStr: t,
                enterIntoTimeBol: e
              }) => {
                const a = (await $storage.getStorageSync("configData")) || {},
                  o = await $storage.getStorageSync("hasGuiYinSuccess"),
                  i = await $storage.getStorageSync("localAdDebugerBol"),
                  {IsAd: s, IsIpBack: n} = a
                return !!(s || n || i) || (t ? e : !o)
              },
              getRiskInstallFn: async function (t = "ad") {
                const e =
                    "ad" === t
                      ? s.defaultDebugerPkgForAdList
                      : defaultDebugerPkgForMenubarList,
                  a = e.map((t) => n(t)),
                  o = await Promise.all(a),
                  i = []
                return (
                  o.map((t, a) => {
                    if (t) return i.push(e[a]), e[a]
                  }),
                  i
                )
              }
            }
          }
        },
        o = {}
      function i(t) {
        var e = o[t]
        if (void 0 !== e) return e.exports
        var s = (o[t] = {exports: {}})
        return a[t](s, s.exports, i), s.exports
      }
      ;(t = i(6065)),
        (e = i(6103)),
        $app_define$("@app-component/index", [], function (a, o, s) {
          e(s, o, a),
            o.__esModule && o.default && (s.exports = o.default),
            (s.exports.template = i(4500)),
            (s.exports.style = t)
        }),
        $app_bootstrap$("@app-component/index", {packagerVersion: "1.9.16"})
    })()
  }
  if ("undefined" == typeof window) return t()
  window.createPageHandler = t
})()
