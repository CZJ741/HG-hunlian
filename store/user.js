import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/utils/request'

export const useUserStore = defineStore('user', () => {
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref(null)
  const remainingViews = ref(0)

  function setToken(val) {
    token.value = val
    uni.setStorageSync('token', val)
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    remainingViews.value = 0
    uni.clearStorageSync()
  }

  async function fetchUserInfo() {
    try {
      const res = await api.get('/user/info')
      userInfo.value = res.data
      remainingViews.value = res.data.remainingViews || 0
    } catch {
      // ignore
    }
  }

  async function loginByWechat() {
    const [err, res] = await uni.login({ provider: 'weixin' })
    if (err) throw err
    const loginRes = await api.post('/auth/login', { code: res.code })
    setToken(loginRes.data.token)
    await fetchUserInfo()
  }

  async function getPhoneNumber(e) {
    if (!e.detail.code) return
    await api.post('/auth/bind-phone', { code: e.detail.code })
    await fetchUserInfo()
  }

  return {
    token,
    userInfo,
    remainingViews,
    setToken,
    logout,
    fetchUserInfo,
    loginByWechat,
    getPhoneNumber,
  }
})
