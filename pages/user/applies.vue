<template>
  <view class="page-container">
    <view class="tab-bar">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-bar__item"
        :class="{ 'tab-bar__item--active': activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </view>
    </view>

    <view v-if="filteredApplies.length" class="apply-list">
      <view v-for="item in filteredApplies" :key="item.id" class="apply-card card">
        <view class="apply-card__header">
          <text class="apply-card__title">{{ item.noticeTitle }}</text>
          <text class="apply-card__status" :class="statusClass(item.status)">{{ statusText(item.status) }}</text>
        </view>
        <view class="apply-card__message" v-if="item.message">
          <text class="apply-card__message-label">我的留言：</text>
          <text>{{ item.message }}</text>
        </view>
        <view class="apply-card__message" v-if="item.reply">
          <text class="apply-card__message-label">对方回复：</text>
          <text>{{ item.reply }}</text>
        </view>
        <view class="apply-card__footer" v-if="item.status === 'approved' && item.contact">
          <text class="apply-card__contact-label">联系方式：</text>
          <text class="apply-card__contact-value">{{ item.contact }}</text>
        </view>
      </view>
    </view>

    <view v-else class="empty-state">
      <text class="empty-state__text">暂无申请记录</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待回复' },
  { key: 'approved', label: '已通过' },
  { key: 'rejected', label: '已拒绝' },
]

const activeTab = ref('all')
const applies = ref([])

const filteredApplies = computed(() => {
  if (activeTab.value === 'all') return applies.value
  return applies.value.filter((a) => a.status === activeTab.value)
})

const statusMap = { pending: '待回复', approved: '已通过', rejected: '已拒绝' }

function statusText(status) { return statusMap[status] || status }
function statusClass(status) {
  return {
    'apply-card__status--pending': status === 'pending',
    'apply-card__status--approved': status === 'approved',
    'apply-card__status--rejected': status === 'rejected',
  }
}

async function fetchApplies() {
  // const res = await api.get('/applies/my')
  // applies.value = res.data.list
}

fetchApplies()
</script>

<style lang="scss" scoped>
.tab-bar {
  display: flex;
  background: $color-bg-white;
  padding: $spacing-sm $spacing-md;
  gap: $spacing-md;

  &__item {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    padding: $spacing-xs $spacing-md;
    border-radius: 32rpx;
    background: $color-bg;

    &--active {
      color: $color-primary;
      background: rgba($color-primary, 0.08);
      font-weight: 500;
    }
  }
}

.apply-list {
  padding: $spacing-sm $spacing-md;
}

.apply-card {
  margin: 0 0 $spacing-sm 0;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-sm;
  }

  &__title {
    font-size: $font-size-md;
    font-weight: 500;
  }

  &__status {
    font-size: $font-size-xs;

    &--pending {
      color: $color-warning;
    }

    &--approved {
      color: $color-success;
    }

    &--rejected {
      color: $color-text-light;
    }
  }

  &__message {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: $spacing-xs;
    line-height: 1.6;

    &-label {
      font-weight: 500;
      color: $color-text;
    }
  }

  &__footer {
    margin-top: $spacing-sm;
    padding-top: $spacing-sm;
    border-top: 1rpx solid $color-border;
    font-size: $font-size-sm;
  }

  &__contact-label {
    color: $color-text-secondary;
  }

  &__contact-value {
    color: $color-primary;
    user-select: all;
  }
}
</style>
