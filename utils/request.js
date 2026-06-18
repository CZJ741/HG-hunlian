const BASE_URL = 'https://api.yuantuo.example.com'

let isRefreshing = false
let refreshSubscribers = []

function addRefreshSubscriber(cb) {
  refreshSubscribers.push(cb)
}

function onTokenRefreshed(token) {
  refreshSubscribers.forEach((cb) => cb(token))
  refreshSubscribers = []
}

function request(url, options = {}) {
  const { method = 'GET', data, header = {}, skipAuth = false } = options
  const token = uni.getStorageSync('token')

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...(token && !skipAuth ? { Authorization: `Bearer ${token}` } : {}),
        ...header,
      },
      success(res) {
        const { statusCode, data: resData } = res
        if (statusCode === 200) {
          resolve(resData)
        } else if (statusCode === 401) {
          // token 过期，尝试刷新
          if (!isRefreshing) {
            isRefreshing = true
            refreshToken()
              .then((newToken) => {
                isRefreshing = false
                onTokenRefreshed(newToken)
                request(url, options).then(resolve).catch(reject)
              })
              .catch(() => {
                isRefreshing = false
                uni.clearStorageSync()
                uni.reLaunch({ url: '/pages/user/login' })
                reject(new Error('登录已过期，请重新登录'))
              })
          } else {
            addRefreshSubscriber(() => {
              request(url, options).then(resolve).catch(reject)
            })
          }
        } else {
          uni.showToast({ title: resData.message || '请求失败', icon: 'none' })
          reject(resData)
        }
      },
      fail(err) {
        uni.showToast({ title: '网络异常，请稍后重试', icon: 'none' })
        reject(err)
      },
    })
  })
}

function refreshToken() {
  return new Promise((resolve, reject) => {
    const refreshToken = uni.getStorageSync('refreshToken')
    if (!refreshToken) return reject(new Error('无refreshToken'))
    uni.request({
      url: BASE_URL + '/auth/refresh',
      method: 'POST',
      data: { refreshToken },
      success(res) {
        if (res.statusCode === 200 && res.data.token) {
          uni.setStorageSync('token', res.data.token)
          resolve(res.data.token)
        } else {
          reject(new Error('刷新失败'))
        }
      },
      fail: reject,
    })
  })
}

export default {
  get(url, params) {
    return request(url, { method: 'GET', data: params })
  },
  post(url, data) {
    return request(url, { method: 'POST', data })
  },
  put(url, data) {
    return request(url, { method: 'PUT', data })
  },
  delete(url, data) {
    return request(url, { method: 'DELETE', data })
  },
}
