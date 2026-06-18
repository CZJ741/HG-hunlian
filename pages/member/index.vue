<template>
  <view class="page-container">
    <!-- 会员卡片 -->
    <view class="vip-card" :class="currentPlan ? 'vip-card--active' : ''">
      <view class="vip-card__header">
        <text class="vip-card__title">{{ currentPlan ? 'VIP会员' : '普通用户' }}</text>
        <text class="vip-card__expiry" v-if="currentPlan">{{ expiryText }}</text>
      </view>
      <view class="vip-card__body">
        <view class="vip-card__benefit">
          <text class="vip-card__benefit-value">100条</text>
          <text class="vip-card__benefit-label">每月查看</text>
        </view>
        <view class="vip-card__benefit">
          <text class="vip-card__benefit-value">优先</text>
          <text class="vip-card__benefit-label">申请展示</text>
        </view>
        <view class="vip-card__benefit">
          <text class="vip-card__benefit-value">无限</text>
          <text class="vip-card__benefit-label">联系次数</text>
        </view>
      </view>
    </view>

    <!-- 套餐选择 -->
    <view class="plan-list" v-if="!currentPlan">
      <view
        class="plan-card card"
        v-for="plan in plans"
        :key="plan.key"
        :class="{ 'plan-card--selected': selectedPlan === plan.key }"
        @click="selectedPlan = plan.key"
      >
        <view class="plan-card__header">
          <text class="plan-card__name">{{ plan.name }}</text>
          <view class="plan-card__recommend" v-if="plan.recommend">推荐</view>
        </view>
        <view class="plan-card__price">
          <text class="plan-card__currency">¥</text>
          <text class="plan-card__amount">{{ plan.price }}</text>
          <text class="plan-card__unit">/{{ plan.unit }}</text>
        </view>
        <text class="plan-card__per-day">约¥{{ plan.perDay }}/天</text>
      </view>
    </view>

    <!-- 支付按钮 -->
    <view class="pay-section" v-if="!currentPlan">
      <button class="btn-primary pay-btn" @click="handlePay">
        立即开通 ¥{{ selectedPlanPrice }}
      </button>
      <text class="pay-tip">到期前3天提醒，可随时取消</text>
    </view>

    <!-- 已开通用户 -->
    <view class="card" v-if="currentPlan">
      <view class="card-title">会员管理</view>
      <view class="manage-item" @click="toggleAutoRenew">
        <text class="manage-item__label">自动续费</text>
        <switch :checked="autoRenew" color="#E8784A" />
      </view>
      <view class="manage-item" @click="handleCancel">
        <text class="manage-item__label">取消订阅</text>
        <text class="manage-item__arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const plans = [
  { key: 'month', name: '月卡', price: '19.9', unit: '月', perDay: '0.66', recommend: false },
  { key: 'quarter', name: '季卡', price: '49.9', unit: '季', perDay: '0.55', recommend: true },
  { key: 'year', name: '年卡', price: '169', unit: '年', perDay: '0.46', recommend: false },
]

const selectedPlan = ref('quarter')
const currentPlan = ref(null)
const autoRenew = ref(false)

const selectedPlanPrice = computed(() => {
  return plans.find((p) => p.key === selectedPlan.value)?.price || '0'
})

const expiryText = computed(() => {
  if (!currentPlan.value) return ''
  return `到期时间：${currentPlan.value.expiryDate || '--'}`
})

function handlePay() {
  uni.showToast({ title: '支付功能开发中', icon: 'none' })
}

function toggleAutoRenew() {
  autoRenew.value = !autoRenew.value
}

function handleCancel() {
  uni.showModal({
    title: '取消订阅',
    content: '确定要取消订阅吗？取消后会员权益将在到期后失效。',
    success(res) {
      if (res.confirm) {
        uni.showToast({ title: '已取消自动续费', icon: 'success' })
      }
    },
  })
}
</script>

<style lang="scss" scoped>
.vip-card {
  background: linear-gradient(135deg, #f5e0d0, #fdf2ea);
  margin: $spacing-sm $spacing-md;
  padding: $spacing-lg;
  border-radius: $border-radius-lg;

  &--active {
    background: linear-gradient(135deg, #fce4cf, #fdefdd);
  }

  &__header {
    text-align: center;
    margin-bottom: $spacing-md;
  }

  &__title {
    font-size: $font-size-xxl;
    font-weight: 700;
    color: $color-primary-dark;
  }

  &__expiry {
    display: block;
    font-size: $font-size-xs;
    color: $color-text-secondary;
    margin-top: $spacing-xs;
  }

  &__body {
    display: flex;
    justify-content: space-around;
  }

  &__benefit {
    text-align: center;

    &-value {
      display: block;
      font-size: $font-size-lg;
      font-weight: 700;
      color: $color-text;
    }

    &-label {
      font-size: $font-size-xs;
      color: $color-text-secondary;
    }
  }
}

.plan-list {
  display: flex;
  gap: $spacing-sm;
  padding: $spacing-md;
}

.plan-card {
  flex: 1;
  text-align: center;
  padding: $spacing-md $spacing-sm;
  border: 2rpx solid $color-border;
  transition: all 0.2s;

  &--selected {
    border-color: $color-primary;
    background: rgba($color-primary, 0.04);
  }

  &__header {
    position: relative;
    display: inline-block;
  }

  &__name {
    font-size: $font-size-md;
    font-weight: 600;
  }

  &__recommend {
    position: absolute;
    top: -20rpx;
    right: -40rpx;
    font-size: 18rpx;
    color: #fff;
    background: $color-primary;
    padding: 2rpx 12rpx;
    border-radius: 16rpx;
  }

  &__price {
    margin: $spacing-sm 0;
  }

  &__currency {
    font-size: $font-size-sm;
    color: $color-primary;
  }

  &__amount {
    font-size: $font-size-xxl;
    font-weight: 700;
    color: $color-primary;
  }

  &__unit {
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }

  &__per-day {
    font-size: $font-size-xs;
    color: $color-text-light;
  }
}

.pay-section {
  padding: 0 $spacing-md;
  text-align: center;
}

.pay-btn {
  width: 100%;
  height: 96rpx;
  line-height: 96rpx;
  font-size: $font-size-lg;
}

.pay-tip {
  display: block;
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-top: $spacing-sm;
}

.manage-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-sm 0;
  border-bottom: 1rpx solid $color-border;

  &:last-child {
    border-bottom: none;
  }

  &__label {
    font-size: $font-size-md;
  }

  &__arrow {
    color: $color-text-light;
  }
}
</style>
