<template>
  <view class="page-container">
    <!-- 顶部统计条 -->
    <view class="stats-bar">
      <view class="stats-bar__item">
        <text class="stats-bar__value">{{ remainingViews }}</text>
        <text class="stats-bar__label">本月剩余查看</text>
      </view>
      <view class="stats-bar__divider"></view>
      <view class="stats-bar__item" @click="goMember">
        <text class="stats-bar__value stats-bar__value--highlight">VIP</text>
        <text class="stats-bar__label">开通会员 ></text>
      </view>
    </view>

    <!-- 启事列表 -->
    <view v-if="noticeList.length" class="notice-list">
      <view
        v-for="item in noticeList"
        :key="item.id"
        class="notice-card card"
        @click="goDetail(item.id)"
      >
        <view class="notice-card__header">
          <view class="notice-card__conditions">
            <text class="notice-card__title">{{ item.title }}</text>
            <view class="notice-card__tags">
              <text class="tag">{{ item.gender === 'male' ? '男' : '女' }}</text>
              <text class="tag">{{ item.age }}岁</text>
              <text class="tag">{{ item.city }}</text>
            </view>
          </view>
        </view>
        <view class="notice-card__body text-ellipsis-2">
          {{ item.expectation || '期待遇见合适的你' }}
        </view>
        <view class="notice-card__footer">
          <text class="notice-card__proxy" v-if="item.isProxy">
            {{ item.proxyRelation || '好友' }}代发
          </text>
          <text class="notice-card__time">{{ formatTime(item.createdAt) }}</text>
        </view>
      </view>
    </view>

    <view v-else-if="!loading" class="empty-state">
      <image class="empty-state__icon" src="/static/img/empty-notice.svg" mode="aspectFit" />
      <text class="empty-state__text">还没有启事，快来发布第一条吧</text>
    </view>

    <!-- 加载更多 -->
    <view v-if="hasMore && noticeList.length" class="load-more" @click="loadMore">
      <text class="load-more__text">{{ loadingMore ? '加载中...' : '加载更多' }}</text>
    </view>
    <view v-if="!hasMore && noticeList.length" class="load-more">
      <text class="load-more__text load-more__text--end">—— 已经到底了 ——</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useNoticeStore } from '@/store/notice'
import { useUserStore } from '@/store/user'

const noticeStore = useNoticeStore()
const userStore = useUserStore()

const loading = ref(true)
const loadingMore = ref(false)

const noticeList = computed(() => noticeStore.list)
const hasMore = computed(() => noticeStore.hasMore)
const remainingViews = computed(() => userStore.remainingViews)

onMounted(async () => {
  await noticeStore.fetchList(true)
  loading.value = false
})

async function loadMore() {
  if (loadingMore.value) return
  loadingMore.value = true
  await noticeStore.fetchList()
  loadingMore.value = false
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/notice/detail?id=${id}` })
}

function goMember() {
  uni.navigateTo({ url: '/pages/member/index' })
}

function formatTime(ts) {
  const d = new Date(ts)
  const now = new Date()
  const diff = now - d
  if (diff < 86400000) return '今天'
  if (diff < 172800000) return '昨天'
  return `${d.getMonth() + 1}月${d.getDate()}日`
}
</script>

<style lang="scss" scoped>
.stats-bar {
  display: flex;
  align-items: center;
  background: $color-bg-white;
  margin: $spacing-sm $spacing-md;
  padding: $spacing-md;
  border-radius: $border-radius-md;
  box-shadow: $box-shadow-card;

  &__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4rpx;
  }

  &__divider {
    width: 1rpx;
    height: 48rpx;
    background: $color-border;
  }

  &__value {
    font-size: $font-size-xl;
    font-weight: 700;
    color: $color-primary;

    &--highlight {
      font-size: $font-size-lg;
    }
  }

  &__label {
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }
}

.notice-list {
  padding-bottom: $spacing-xl;
}

.notice-card {
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-sm;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: 600;
    color: $color-text;
  }

  &__tags {
    margin-top: $spacing-xs;
    display: flex;
    flex-wrap: wrap;
  }

  &__body {
    color: $color-text-secondary;
    font-size: $font-size-sm;
    margin-bottom: $spacing-sm;
    line-height: 1.6;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: $spacing-sm;
    border-top: 1rpx solid $color-border;
  }

  &__proxy {
    font-size: $font-size-xs;
    color: $color-primary;
  }

  &__time {
    font-size: $font-size-xs;
    color: $color-text-light;
  }
}

.load-more {
  display: flex;
  justify-content: center;
  padding: $spacing-md;

  &__text {
    font-size: $font-size-sm;
    color: $color-text-light;

    &--end {
      color: $color-text-light;
    }
  }
}
</style>
