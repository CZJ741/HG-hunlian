<template>
  <view class="page-container">
    <!-- 用户信息卡片 -->
    <view class="user-card card" @click="goProfile">
      <image class="user-card__avatar" :src="userInfo?.avatar || '/static/img/default-avatar.svg'" mode="aspectFill" />
      <view class="user-card__info">
        <text class="user-card__name">{{ userInfo?.nickname || '点击登录' }}</text>
        <text class="user-card__desc" v-if="userInfo">{{ userInfo.city || '完善个人资料' }}</text>
      </view>
      <text class="user-card__arrow">></text>
    </view>

    <!-- 会员状态 -->
    <view class="member-card card" @click="goMember">
      <view class="member-card__left">
        <text class="member-card__title">{{ isVip ? 'VIP会员' : '普通用户' }}</text>
        <text class="member-card__views">
          本月还可查看 <text class="member-card__count">{{ remainingViews }}</text> 条
        </text>
      </view>
      <view class="member-card__right">
        <text class="member-card__action">{{ isVip ? '管理' : '开通会员' }}</text>
        <text class="member-card__arrow">></text>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-list card">
      <view class="menu-item" @click="goPage('/pages/notice/manage')">
        <text class="menu-item__label">我的启事</text>
        <text class="menu-item__arrow">></text>
      </view>
      <view class="menu-item" @click="goPage('/pages/user/records')">
        <text class="menu-item__label">查看记录</text>
        <text class="menu-item__arrow">></text>
      </view>
      <view class="menu-item" @click="goPage('/pages/user/applies')">
        <text class="menu-item__label">申请记录</text>
        <text class="menu-item__arrow">></text>
      </view>
    </view>

    <view class="menu-list card">
      <view class="menu-item" @click="goPage('/pages/user/elder')">
        <text class="menu-item__label">长辈模式</text>
        <text class="menu-item__desc">大字体，更清晰</text>
        <text class="menu-item__arrow">></text>
      </view>
      <view class="menu-item" @click="goPage('/pages/user/profile')">
        <text class="menu-item__label">编辑资料</text>
        <text class="menu-item__arrow">></text>
      </view>
      <view class="menu-item" @click="handleAbout">
        <text class="menu-item__label">关于我们</text>
        <text class="menu-item__arrow">></text>
      </view>
    </view>

    <view class="menu-list card">
      <view class="menu-item" @click="handleLogout">
        <text class="menu-item__label menu-item__label--danger">退出登录</text>
        <text class="menu-item__arrow">></text>
      </view>
    </view>

    <!-- 登录弹窗 -->
    <view v-if="showLogin" class="modal-mask" @click="showLogin = false">
      <view class="login-modal" @click.stop>
        <text class="login-modal__title">登录缘托</text>
        <text class="login-modal__desc">登录后可发布启事、查看联系方式</text>
        <button
          class="btn-primary login-modal__btn"
          open-type="getPhoneNumber"
          @getphonenumber="handleGetPhone"
        >
          微信手机号一键登录
        </button>
        <button class="btn-ghost" @click="showLogin = false">暂不登录</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)
const remainingViews = computed(() => userStore.remainingViews)
const isVip = computed(() => userStore.userInfo?.isVip || false)
const showLogin = ref(false)

function goProfile() {
  if (!userInfo.value) {
    showLogin.value = true
    return
  }
  uni.navigateTo({ url: '/pages/user/profile' })
}

function goMember() {
  uni.navigateTo({ url: '/pages/member/index' })
}

function goPage(url) {
  if (!userInfo.value) {
    showLogin.value = true
    return
  }
  uni.navigateTo({ url })
}

async function handleGetPhone(e) {
  await userStore.getPhoneNumber(e)
  showLogin.value = false
}

function handleAbout() {
  uni.showModal({
    title: '关于缘托',
    content: '代发婚恋启事平台 v1.0.0\n让关心你的人，帮你遇见对的人',
    showCancel: false,
  })
}

function handleLogout() {
  if (!userInfo.value) return
  uni.showModal({
    title: '退出登录',
    content: '确定要退出登录吗？',
    success(res) {
      if (res.confirm) {
        userStore.logout()
      }
    },
  })
}
</script>

<style lang="scss" scoped>
.user-card {
  display: flex;
  align-items: center;
  margin-top: $spacing-sm;

  &__avatar {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background: $color-bg;
  }

  &__info {
    flex: 1;
    margin-left: $spacing-md;
  }

  &__name {
    font-size: $font-size-lg;
    font-weight: 600;
  }

  &__desc {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    margin-top: 4rpx;
  }

  &__arrow {
    color: $color-text-light;
  }
}

.member-card {
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__title {
    font-size: $font-size-md;
    font-weight: 600;
    margin-bottom: 4rpx;
  }

  &__views {
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }

  &__count {
    color: $color-primary;
    font-weight: 700;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
  }

  &__action {
    font-size: $font-size-sm;
    color: $color-primary;
    font-weight: 500;
  }

  &__arrow {
    color: $color-text-light;
  }
}

.menu-list {
  .menu-item {
    display: flex;
    align-items: center;
    padding: $spacing-sm 0;
    border-bottom: 1rpx solid $color-border;

    &:last-child {
      border-bottom: none;
    }

    &__label {
      flex: 1;
      font-size: $font-size-md;

      &--danger {
        color: $color-danger;
      }
    }

    &__desc {
      font-size: $font-size-xs;
      color: $color-text-secondary;
      margin-right: $spacing-sm;
    }

    &__arrow {
      color: $color-text-light;
    }
  }
}

// 登录弹窗
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  z-index: 999;
}

.login-modal {
  width: 100%;
  background: $color-bg-white;
  border-radius: $border-radius-lg $border-radius-lg 0 0;
  padding: $spacing-xl $spacing-md;
  text-align: center;

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
  }

  &__desc {
    display: block;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin: $spacing-sm 0 $spacing-xl;
  }

  &__btn {
    width: 100%;
    height: 88rpx;
    line-height: 88rpx;
    margin-bottom: $spacing-sm;
  }
}
</style>
