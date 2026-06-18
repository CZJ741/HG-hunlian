<template>
  <view class="page-container">
    <view v-if="notice" class="detail">
      <!-- 启事头部 -->
      <view class="detail-header card">
        <view class="detail-header__top">
          <text class="detail-header__title">{{ notice.title }}</text>
          <text class="detail-header__status" :class="statusClass">{{ statusText }}</text>
        </view>
        <view class="detail-header__tags">
          <text class="tag">{{ notice.gender === 'male' ? '男' : '女' }}</text>
          <text class="tag">{{ notice.age }}岁</text>
          <text class="tag">{{ notice.city }}</text>
          <text class="tag" v-if="notice.education">{{ notice.education }}</text>
          <text class="tag" v-if="notice.profession">{{ notice.profession }}</text>
        </view>
        <view class="detail-header__proxy" v-if="notice.isProxy">
          <text class="detail-header__proxy-text">{{ notice.proxyRelation || '好友' }}代{{ notice.gender === 'male' ? '他' : '她' }}发布</text>
        </view>
      </view>

      <!-- 自我介绍 -->
      <view class="detail-section card">
        <view class="card-title">自我介绍</view>
        <view class="detail-section__content">
          {{ notice.introduction || '这个人很神秘，什么都没写' }}
        </view>
      </view>

      <!-- 期望对象 -->
      <view class="detail-section card">
        <view class="card-title">期待遇见</view>
        <view class="detail-section__content">
          {{ notice.expectation || '随缘' }}
        </view>
      </view>

      <!-- 联系方式（默认隐藏） -->
      <view class="detail-section card">
        <view class="detail-section__contact">
          <view v-if="!contactRevealed" class="contact-hidden">
            <image class="contact-hidden__icon" src="/static/img/lock.svg" mode="aspectFit" />
            <text class="contact-hidden__text">保护隐私，联系方式需申请后可见</text>
            <button class="btn-primary contact-hidden__btn" @click="goApply">申请认识</button>
          </view>
          <view v-else class="contact-revealed">
            <view class="contact-revealed__item">
              <text class="contact-revealed__label">微信</text>
              <text class="contact-revealed__value">{{ notice.wechat }}</text>
            </view>
            <view class="contact-revealed__item" v-if="notice.phone">
              <text class="contact-revealed__label">手机</text>
              <text class="contact-revealed__value">{{ maskedPhone(notice.phone) }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 底部操作栏 -->
      <view class="detail-actions safe-area-bottom">
        <button class="btn-outline detail-actions__btn" @click="handleReport">
          <text>举报</text>
        </button>
        <button class="btn-primary detail-actions__btn detail-actions__btn--main" @click="goApply">
          <text>申请认识</text>
        </button>
      </view>
    </view>

    <view v-else-if="!loading" class="empty-state">
      <text class="empty-state__text">启事不存在或已下架</text>
    </view>

    <!-- 举报弹窗 -->
    <view v-if="showReport" class="modal-mask" @click="showReport = false">
      <view class="modal-content" @click.stop>
        <view class="modal-title">举报启事</view>
        <view class="modal-body">
          <view
            v-for="reason in reportReasons"
            :key="reason.value"
            class="modal-radio"
            :class="{ 'modal-radio--active': reportReason === reason.value }"
            @click="reportReason = reason.value"
          >
            {{ reason.label }}
          </view>
          <textarea
            class="modal-textarea"
            v-model="reportDetail"
            placeholder="补充说明（选填）"
            maxlength="200"
          />
        </view>
        <view class="modal-footer">
          <button class="btn-ghost" @click="showReport = false">取消</button>
          <button class="btn-primary" @click="submitReport">提交举报</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useNoticeStore } from '@/store/notice'

const noticeStore = useNoticeStore()

const notice = computed(() => noticeStore.current)
const loading = ref(true)
const contactRevealed = ref(false)
const showReport = ref(false)
const reportReason = ref('')
const reportDetail = ref('')

const reportReasons = [
  { label: '虚假信息', value: 'fake' },
  { label: '骚扰/不友善', value: 'harass' },
  { label: '涉黄涉政', value: 'illegal' },
  { label: '诱导线下交易', value: 'scam' },
  { label: '其他', value: 'other' },
]

const statusMap = { published: '上架中', matched: '已匹配', offline: '已下架' }
const statusText = computed(() => statusMap[notice.value?.status] || '')
const statusClass = computed(() => ({
  'detail-header__status--active': notice.value?.status === 'published',
  'detail-header__status--matched': notice.value?.status === 'matched',
  'detail-header__status--offline': notice.value?.status === 'offline',
}))

onMounted(async () => {
  const pages = getCurrentPages()
  const id = pages[pages.length - 1].options.id
  if (id) {
    try {
      await noticeStore.fetchDetail(id)
    } catch {
      // ignore
    }
  }
  loading.value = false
})

function goApply() {
  const id = notice.value?.id
  if (!id) return
  uni.navigateTo({ url: `/pages/apply/send?id=${id}` })
}

function handleReport() {
  showReport.value = true
}

function submitReport() {
  if (!reportReason.value) {
    uni.showToast({ title: '请选择举报原因', icon: 'none' })
    return
  }
  // API call here
  uni.showToast({ title: '举报已提交', icon: 'success' })
  showReport.value = false
}

function maskedPhone(phone) {
  return phone?.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') || ''
}
</script>

<style lang="scss" scoped>
.detail {
  padding-bottom: 160rpx;
}

.detail-header {
  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-sm;
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
  }

  &__status {
    font-size: $font-size-xs;
    padding: 4rpx 16rpx;
    border-radius: 20rpx;

    &--active {
      color: $color-success;
      background: rgba($color-success, 0.08);
    }

    &--matched {
      color: $color-text-secondary;
      background: rgba($color-text-secondary, 0.08);
    }

    &--offline {
      color: $color-danger;
      background: rgba($color-danger, 0.08);
    }
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-sm;
  }

  &__proxy {
    margin-top: $spacing-sm;
    padding-top: $spacing-sm;
    border-top: 1rpx solid $color-border;

    &-text {
      font-size: $font-size-sm;
      color: $color-primary;
    }
  }
}

.detail-section {
  &__content {
    color: $color-text-secondary;
    font-size: $font-size-sm;
    line-height: 1.8;
  }

  &__contact {
    .contact-hidden {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: $spacing-lg 0;

      &__icon {
        width: 80rpx;
        height: 80rpx;
        margin-bottom: $spacing-sm;
        opacity: 0.4;
      }

      &__text {
        color: $color-text-secondary;
        font-size: $font-size-sm;
        margin-bottom: $spacing-md;
      }

      &__btn {
        width: 240rpx;
      }
    }

    .contact-revealed {
      &__item {
        display: flex;
        justify-content: space-between;
        padding: $spacing-sm 0;
        border-bottom: 1rpx solid $color-border;

        &:last-child {
          border-bottom: none;
        }
      }

      &__label {
        color: $color-text-secondary;
      }

      &__value {
        font-weight: 500;
        user-select: all;
      }
    }
  }
}

.detail-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: $spacing-md;
  padding: $spacing-sm $spacing-md;
  background: $color-bg-white;
  box-shadow: 0 -2rpx 16rpx rgba(0, 0, 0, 0.04);

  &__btn {
    flex: 1;
    height: 88rpx;
    line-height: 88rpx;

    &--main {
      flex: 2;
    }
  }
}

// 举报弹窗
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  z-index: 999;
}

.modal-content {
  width: 100%;
  background: $color-bg-white;
  border-radius: $border-radius-lg $border-radius-lg 0 0;
  padding: $spacing-lg $spacing-md;
}

.modal-title {
  font-size: $font-size-lg;
  font-weight: 600;
  text-align: center;
  margin-bottom: $spacing-lg;
}

.modal-radio {
  padding: $spacing-sm $spacing-md;
  margin-bottom: $spacing-sm;
  border: 1rpx solid $color-border;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;

  &--active {
    border-color: $color-primary;
    color: $color-primary;
    background: rgba($color-primary, 0.04);
  }
}

.modal-textarea {
  width: 100%;
  height: 120rpx;
  border: 1rpx solid $color-border;
  border-radius: $border-radius-sm;
  padding: $spacing-sm;
  font-size: $font-size-sm;
  margin-top: $spacing-sm;
  box-sizing: border-box;
}

.modal-footer {
  display: flex;
  gap: $spacing-md;
  margin-top: $spacing-lg;
}
</style>
