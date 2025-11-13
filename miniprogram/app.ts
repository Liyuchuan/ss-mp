// app.ts
App<IAppOption>({
  globalData: {},
  onLaunch() {
    // 展示本地存储能力
    // const logs = wx.getStorageSync('logs') || []
    // logs.unshift(Date.now())
    // wx.setStorageSync('logs', logs)

    // 登录
    // wx.login({
    //   success: res => {
    //     console.log(res.code)
    //     // 发送 res.code 到后台换取 openId, sessionKey, unionId
    //     wx.request({
    //         method: 'POST',
    //         url: 'http://127.0.0.1:9501/login',
    //         data: {
    //             code: res.code
    //         }
    //     })
    //   },
    // })
  },
})