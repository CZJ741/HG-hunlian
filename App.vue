<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

onLaunch(() => {
  const token = uni.getStorageSync('token')
  if (token) {
    // 可以在这里验证 token 有效性
  }
})

onShow(() => {
  // 小程序切前台
})

onHide(() => {
  // 小程序切后台
})
</script>

<style lang="scss">
@use '@/styles/global.scss' as *;
</style>
