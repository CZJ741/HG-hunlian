<template>
  <view class="page-container">
    <view class="card">
      <view class="card-title">申请认识</view>
      <view class="apply-preview">
        <text class="apply-preview__label">您将申请查看此启事的联系方式</text>
        <text class="apply-preview__notice-title">{{ notice?.title || '加载中...' }}</text>
      </view>

      <view class="apply-form">
        <view class="form-item">
          <text class="form-item__label">留言（60字以内）</text>
          <textarea
            class="form-textarea"
            v-model="message"
            placeholder="例如：我是XX，在XX工作，觉得挺合适的，可以认识一下吗？"
            maxlength="60"
            :show-confirm-bar="false"
          />
          <text class="form-item__counter">{{ message.length }}/60</text>
        </view>
      </view>

      <view class="apply-notice">
        <text class="apply-notice__text">您的申请信息将对被代发人可见，联系方式在对方同意后展示。</text>
      </view>

      <button class="btn-primary apply-btn" :disabled="submitting" @click="submitApply">
        {{ submitting ? '提交中...' : '发送申请' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const notice = ref(null)
const message = ref('')
const submitting = ref(false)

onMounted(async () => {
  const pages = getCurrentPages()
  const id = pages[pages.length - 1].options.id
  if (id) {
    // const res = await api.get(`/notices/${id}`)
    // notice.value = res.data
    notice.value = { title: '示例启事', id }
  }
})

async function submitApply() {
  if (submitting.value) return
  submitting.value = true
  try {
    // await api.post('/applies', { noticeId: notice.value.id, message: message.value })
    uni.showToast({ title: '申请已发送，请等待对方回复', icon: 'success', duration: 2000 })
    setTimeout(() => uni.navigateBack(), 2000)
  } catch {
    // ignore
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.apply-preview {
  padding: $spacing-sm $spacing-md;
  margin: $spacing-sm 0;
  background: $color-bg;
  border-radius: $border-radius-sm;

  &__label {
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }

  &__notice-title {
    display: block;
    font-size: $font-size-md;
    font-weight: 500;
    margin-top: $spacing-xs;
  }
}

.apply-form {
  margin-top: $spacing-md;
}

.form-item {
  &__label {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-bottom: $spacing-xs;
  }

  &__counter {
    text-align: right;
    font-size: $font-size-xs;
    color: $color-text-light;
  }
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  border: 1rpx solid $color-border;
  border-radius: $border-radius-sm;
  padding: $spacing-sm;
  font-size: $font-size-sm;
  box-sizing: border-box;
}

.apply-notice {
  margin-top: $spacing-md;
  padding: $spacing-sm $spacing-md;
  background: rgba($color-primary, 0.06);
  border-radius: $border-radius-sm;

  &__text {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    line-height: 1.6;
  }
}

.apply-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  margin-top: $spacing-lg;
}
</style>
