<template>
  <view class="page-container auth-page">
    <view class="auth-card card">
      <view class="auth-icon">
        <text class="auth-icon__emoji">💝</text>
      </view>
      <text class="auth-title">代发授权确认</text>
      <text class="auth-desc">
        <text class="auth-desc__name">{{ proxyName }}</text>
        （{{ proxyRelation }}）想代您发布婚恋启事
      </text>
      <view class="auth-info" v-if="noticePreview">
        <text class="auth-info__title">启事预览</text>
        <text class="auth-info__item">{{ noticePreview.title }}</text>
        <text class="auth-info__item">{{ noticePreview.gender === 'male' ? '男' : '女' }} / {{ noticePreview.age }}岁 / {{ noticePreview.city }}</text>
      </view>

      <view class="auth-actions" v-if="!confirmed">
        <button class="btn-primary auth-actions__btn" @click="handleConfirm('approve')">同意</button>
        <button class="btn-outline auth-actions__btn" @click="handleConfirm('reject')">拒绝</button>
      </view>
      <view v-else class="auth-result">
        <text class="auth-result__text">{{ resultText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const proxyName = ref('')
const proxyRelation = ref('')
const noticePreview = ref(null)
const confirmed = ref(false)
const resultText = ref('')

onMounted(async () => {
  const pages = getCurrentPages()
  const token = pages[pages.length - 1].options.token
  if (token) {
    // const res = await api.get(`/auth/proxy-confirm?token=${token}`)
    // proxyName.value = res.data.proxyName
    // proxyRelation.value = res.data.proxyRelation
    // noticePreview.value = res.data.notice
  }
})

async function handleConfirm(action) {
  confirmed.value = true
  if (action === 'approve') {
    resultText.value = '已同意，启事将尽快上架'
  } else {
    resultText.value = '已拒绝，该启事不会上架'
  }
  // await api.post('/auth/proxy-confirm', { token, action })
}
</script>

<style lang="scss" scoped>
.auth-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: $spacing-xl;
}

.auth-card {
  width: 100%;
  text-align: center;
  padding: $spacing-xl $spacing-lg;
}

.auth-icon {
  &__emoji {
    font-size: 100rpx;
  }
}

.auth-title {
  display: block;
  font-size: $font-size-xl;
  font-weight: 700;
  margin: $spacing-md 0;
}

.auth-desc {
  font-size: $font-size-sm;
  color: $color-text-secondary;
  line-height: 1.8;

  &__name {
    font-weight: 600;
    color: $color-text;
  }
}

.auth-info {
  margin-top: $spacing-lg;
  padding: $spacing-md;
  background: $color-bg;
  border-radius: $border-radius-sm;
  text-align: left;

  &__title {
    display: block;
    font-size: $font-size-sm;
    font-weight: 600;
    margin-bottom: $spacing-sm;
  }

  &__item {
    display: block;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: $spacing-xs;
  }
}

.auth-actions {
  display: flex;
  gap: $spacing-md;
  margin-top: $spacing-xl;

  &__btn {
    flex: 1;
    height: 88rpx;
    line-height: 88rpx;
  }
}

.auth-result {
  margin-top: $spacing-xl;

  &__text {
    font-size: $font-size-lg;
    color: $color-primary;
    font-weight: 500;
  }
}
</style>
