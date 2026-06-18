<template>
  <view class="page-container">
    <view v-if="records.length" class="record-list">
      <view v-for="item in records" :key="item.id" class="record-item card" @click="goDetail(item.noticeId)">
        <view class="record-item__header">
          <text class="record-item__title">{{ item.noticeTitle || '已下架启事' }}</text>
          <text class="record-item__time">{{ item.viewedAt }}</text>
        </view>
        <view class="record-item__footer">
          <text class="record-item__status" :class="item.contactRevealed ? 'record-item__status--revealed' : ''">
            {{ item.contactRevealed ? '已获得联系方式' : '仅浏览' }}
          </text>
        </view>
      </view>
    </view>

    <view v-else class="empty-state">
      <image class="empty-state__icon" src="/static/img/empty-record.svg" mode="aspectFit" />
      <text class="empty-state__text">还没有查看记录</text>
      <button class="btn-primary empty-state__btn" @click="goHome">去看看</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const records = ref([])

async function fetchRecords() {
  // const res = await api.get('/user/view-logs')
  // records.value = res.data.list
}

function goDetail(id) {
  if (id) {
    uni.navigateTo({ url: `/pages/notice/detail?id=${id}` })
  }
}

function goHome() {
  uni.switchTab({ url: '/pages/index/index' })
}

fetchRecords()
</script>

<style lang="scss" scoped>
.record-list {
  padding-top: $spacing-sm;
}

.record-item {
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xs;
  }

  &__title {
    font-size: $font-size-md;
    font-weight: 500;
    color: $color-text;
  }

  &__time {
    font-size: $font-size-xs;
    color: $color-text-light;
  }

  &__status {
    font-size: $font-size-xs;
    color: $color-text-secondary;

    &--revealed {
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
