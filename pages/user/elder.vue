<template>
  <view class="page-container elder-page">
    <!-- 顶部提示 -->
    <view class="elder-banner">
      <text class="elder-banner__title">长辈模式</text>
      <text class="elder-banner__desc">大字体，大按钮，操作更简单</text>
    </view>

    <!-- 核心操作 -->
    <view class="elder-actions">
      <button class="elder-btn elder-btn--publish" @click="goPublish">
        <text class="elder-btn__icon">📝</text>
        <text class="elder-btn__text">帮TA发布启事</text>
      </button>
      <button class="elder-btn elder-btn--view" @click="goHome">
        <text class="elder-btn__icon">👀</text>
        <text class="elder-btn__text">查看启事</text>
      </button>
      <button class="elder-btn elder-btn--help" @click="handleContact">
        <text class="elder-btn__icon">📞</text>
        <text class="elder-btn__text">联系客服</text>
      </button>
    </view>

    <!-- 使用帮助 -->
    <view class="elder-help card">
      <view class="card-title">使用帮助</view>
      <view class="elder-help__item">
        <text class="elder-help__q">如何帮孩子发布启事？</text>
        <text class="elder-help__a">点击"帮TA发布启事"，填写孩子的基本信息和您的身份，我们会短信通知孩子确认授权。</text>
      </view>
      <view class="elder-help__item">
        <text class="elder-help__q">启事上架需要多久？</text>
        <text class="elder-help__a">发布后我们会尽快审核，一般在1小时内完成。</text>
      </view>
      <view class="elder-help__item">
        <text class="elder-help__q">如何联系看中的对象？</text>
        <text class="elder-help__a">在启事详情页点击"申请认识"，对方同意后即可交换联系方式。</text>
      </view>
    </view>

    <!-- 退出 -->
    <view class="elder-exit">
      <button class="btn-ghost" @click="exitElder">退出长辈模式</button>
    </view>
  </view>
</template>

<script setup>
function goPublish() {
  uni.navigateTo({ url: '/pages/notice/publish' })
}

function goHome() {
  uni.switchTab({ url: '/pages/index/index' })
}

function handleContact() {
  uni.showModal({
    title: '联系客服',
    content: '客服微信：yuantuo_kefu\n服务时间：9:00-21:00',
    showCancel: false,
  })
}

function exitElder() {
  uni.switchTab({ url: '/pages/user/center' })
}
</script>

<style lang="scss" scoped>
.elder-page {
  font-size: 36rpx;
}

.elder-banner {
  text-align: center;
  padding: $spacing-xl $spacing-lg;

  &__title {
    font-size: 56rpx;
    font-weight: 700;
    color: $color-primary-dark;
  }

  &__desc {
    display: block;
    font-size: $font-size-lg;
    color: $color-text-secondary;
    margin-top: $spacing-sm;
  }
}

.elder-actions {
  padding: 0 $spacing-md;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.elder-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-md;
  height: 120rpx;
  border-radius: $border-radius-md;
  border: none;
  font-size: 36rpx;

  &::after {
    border: none;
  }

  &--publish {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    color: #fff;
  }

  &--view {
    background: $color-bg-white;
    color: $color-text;
    border: 3rpx solid $color-primary;
  }

  &--help {
    background: $color-bg-white;
    color: $color-text;
    border: 3rpx solid $color-border;
  }

  &__icon {
    font-size: 52rpx;
  }

  &__text {
    font-weight: 500;
  }
}

.elder-help {
  margin-top: $spacing-lg;
  padding: $spacing-lg;

  .card-title {
    font-size: $font-size-xl;
    margin-bottom: $spacing-lg;
  }

  &__item {
    margin-bottom: $spacing-lg;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__q {
    display: block;
    font-size: $font-size-lg;
    font-weight: 500;
    color: $color-text;
    margin-bottom: $spacing-sm;
  }

  &__a {
    display: block;
    font-size: $font-size-md;
    color: $color-text-secondary;
    line-height: 1.8;
  }
}

.elder-exit {
  text-align: center;
  padding: 60rpx;
}
</style>
