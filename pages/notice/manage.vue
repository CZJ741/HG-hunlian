<template>
  <view class="page-container">
    <view v-if="notices.length" class="notice-list">
      <view v-for="item in notices" :key="item.id" class="notice-card card">
        <view class="notice-card__header">
          <text class="notice-card__title">{{ item.title }}</text>
          <text class="notice-card__status" :class="statusClass(item.status)">{{ statusText(item.status) }}</text>
        </view>
        <view class="notice-card__body">
          <text class="notice-card__tag">{{ item.gender === 'male' ? '男' : '女' }}</text>
          <text class="notice-card__tag">{{ item.age }}岁</text>
          <text class="notice-card__tag">{{ item.city }}</text>
          <text class="notice-card__tag" v-if="item.isProxy">代发</text>
        </view>
        <view class="notice-card__footer">
          <text class="notice-card__time">{{ item.createdAt }}</text>
          <view class="notice-card__actions">
            <button
              v-if="item.status === 'published'"
              class="btn-ghost notice-card__action-btn"
              @click="changeStatus(item.id, 'offline')"
            >
              下架
            </button>
            <button
              v-if="item.status === 'published'"
              class="btn-ghost notice-card__action-btn notice-card__action-btn--match"
              @click="changeStatus(item.id, 'matched')"
            >
              标记已匹配
            </button>
            <button
              v-if="item.status === 'offline'"
              class="btn-ghost notice-card__action-btn notice-card__action-btn--relist"
              @click="changeStatus(item.id, 'published')"
            >
              重新上架
            </button>
          </view>
        </view>
      </view>
    </view>

    <view v-else-if="!loading" class="empty-state">
      <image class="empty-state__icon" src="/static/img/empty-notice.svg" mode="aspectFit" />
      <text class="empty-state__text">还没有发布启事</text>
      <button class="btn-primary empty-state__btn" @click="goPublish">去发布</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const notices = ref([])
const loading = ref(true)

const statusMap = { published: '上架中', offline: '已下架', matched: '已匹配' }

function statusText(status) { return statusMap[status] || status }

function statusClass(status) {
  return {
    'notice-card__status--published': status === 'published',
    'notice-card__status--offline': status === 'offline',
    'notice-card__status--matched': status === 'matched',
  }
}

onMounted(async () => {
  // const res = await api.get('/notices/my')
  // notices.value = res.data.list
  loading.value = false
})

async function changeStatus(id, status) {
  const labels = { offline: '下架', matched: '标记已匹配', published: '重新上架' }
  uni.showModal({
    title: '确认操作',
    content: `确定要${labels[status]}该启事吗？`,
    success: async (res) => {
      if (!res.confirm) return
      // await api.put(`/notices/${id}/status`, { status })
      const notice = notices.value.find((n) => n.id === id)
      if (notice) notice.status = status
      uni.showToast({ title: '操作成功', icon: 'success' })
    },
  })
}

function goPublish() {
  uni.switchTab({ url: '/pages/notice/publish' })
}
</script>

<style lang="scss" scoped>
.notice-list {
  padding-top: $spacing-sm;
}

.notice-card {
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xs;
  }

  &__title {
    font-size: $font-size-md;
    font-weight: 500;
  }

  &__status {
    font-size: $font-size-xs;

    &--published {
      color: $color-success;
    }

    &--offline {
      color: $color-text-light;
    }

    &--matched {
      color: $color-primary;
    }
  }

  &__body {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-xs;
    margin-bottom: $spacing-sm;
  }

  &__tag {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    background: $color-bg;
    padding: 4rpx 12rpx;
    border-radius: 4rpx;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: $spacing-sm;
    border-top: 1rpx solid $color-border;
  }

  &__time {
    font-size: $font-size-xs;
    color: $color-text-light;
  }

  &__actions {
    display: flex;
    gap: $spacing-xs;
  }

  &__action-btn {
    font-size: $font-size-xs;
    padding: 4rpx 16rpx;

    &--match {
      color: $color-primary;
    }

    &--relist {
      color: $color-success;
    }
  }
}

.empty-state {
  &__btn {
    width: 200rpx;
    margin-top: $spacing-md;
  }
}
</style>
