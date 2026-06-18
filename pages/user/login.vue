<template>
  <view class="page-container login-page">
    <view class="login-header">
      <image class="login-header__logo" src="/static/img/logo.svg" mode="aspectFit" />
      <text class="login-header__title">缘托</text>
      <text class="login-header__subtitle">让关心你的人，帮你遇见对的人</text>
    </view>

    <view class="login-body">
      <button
        class="btn-primary login-btn"
        open-type="getPhoneNumber"
        @getphonenumber="handleLogin"
      >
        微信手机号一键登录
      </button>
      <text class="login-tip">登录即表示同意《用户协议》和《隐私政策》</text>
      <button class="btn-ghost login-skip" @click="goHome">暂不登录，先看看</button>
    </view>
  </view>
</template>

<script setup>
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

async function handleLogin(e) {
  try {
    await userStore.getPhoneNumber(e)
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/index/index' })
    }, 1000)
  } catch {
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  }
}

function goHome() {
  uni.switchTab({ url: '/pages/index/index' })
}
</script>

<style lang="scss" scoped>
.login-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: $color-bg-white;
  padding: 0 $spacing-xl;
}

.login-header {
  text-align: center;
  margin-bottom: 120rpx;

  &__logo {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: $spacing-lg;
    border-radius: $border-radius-lg;
  }

  &__title {
    font-size: 64rpx;
    font-weight: 700;
    color: $color-primary;
  }

  &__subtitle {
    display: block;
    font-size: $font-size-md;
    color: $color-text-secondary;
    margin-top: $spacing-sm;
  }
}

.login-body {
  width: 100%;
  text-align: center;
}

.login-btn {
  width: 100%;
  height: 96rpx;
  line-height: 96rpx;
  font-size: $font-size-lg;
}

.login-tip {
  display: block;
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-top: $spacing-md;
}

.login-skip {
  margin-top: $spacing-xl;
  color: $color-text-light;
}
</style>
