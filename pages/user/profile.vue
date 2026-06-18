<template>
  <view class="page-container">
    <view class="profile-card card">
      <!-- 头像 -->
      <view class="profile-avatar" @click="changeAvatar">
        <image
          class="profile-avatar__img"
          :src="form.avatar || '/static/img/default-avatar.svg'"
          mode="aspectFill"
        />
        <text class="profile-avatar__tip">点击更换头像</text>
      </view>

      <!-- 表单 -->
      <view class="form-item">
        <text class="form-item__label">昵称</text>
        <input class="form-item__input" v-model="form.nickname" placeholder="输入昵称" maxlength="20" />
      </view>
      <view class="form-item">
        <text class="form-item__label">性别</text>
        <view class="form-item__radio-group">
          <view
            class="form-item__radio"
            :class="{ 'form-item__radio--active': form.gender === 'male' }"
            @click="form.gender = 'male'"
          >男</view>
          <view
            class="form-item__radio"
            :class="{ 'form-item__radio--active': form.gender === 'female' }"
            @click="form.gender = 'female'"
          >女</view>
        </view>
      </view>
      <view class="form-item">
        <text class="form-item__label">年龄</text>
        <picker mode="selector" :range="ageRange" :value="ageIdx" @change="onAgeChange">
          <view class="form-item__picker">{{ form.age ? form.age + '岁' : '请选择' }}</view>
        </picker>
      </view>
      <view class="form-item">
        <text class="form-item__label">所在城市</text>
        <input class="form-item__input" v-model="form.city" placeholder="输入城市" maxlength="20" />
      </view>
      <view class="form-item">
        <text class="form-item__label">职业</text>
        <input class="form-item__input" v-model="form.profession" placeholder="输入职业" maxlength="20" />
      </view>
      <view class="form-item">
        <text class="form-item__label">学历</text>
        <picker mode="selector" :range="eduOptions" :value="eduIdx" @change="onEduChange">
          <view class="form-item__picker">{{ form.education || '请选择' }}</view>
        </picker>
      </view>
      <view class="form-item">
        <text class="form-item__label">收入范围</text>
        <picker mode="selector" :range="incomeOptions" :value="incomeIdx" @change="onIncomeChange">
          <view class="form-item__picker">{{ form.income || '请选择' }}</view>
        </picker>
      </view>
      <view class="form-item">
        <text class="form-item__label">婚姻状况</text>
        <picker mode="selector" :range="marriageOptions" :value="marriageIdx" @change="onMarriageChange">
          <view class="form-item__picker">{{ form.maritalStatus || '请选择' }}</view>
        </picker>
      </view>
    </view>

    <view class="profile-card card">
      <view class="card-title">自我介绍</view>
      <textarea
        class="form-textarea"
        v-model="form.introduction"
        placeholder="简单介绍一下自己..."
        maxlength="300"
      />
    </view>

    <view class="profile-actions">
      <button class="btn-primary profile-actions__btn" :disabled="saving" @click="saveProfile">
        {{ saving ? '保存中...' : '保存' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

const saving = ref(false)
const form = reactive({
  avatar: '',
  nickname: '',
  gender: '',
  age: '',
  city: '',
  profession: '',
  education: '',
  income: '',
  maritalStatus: '',
  introduction: '',
})

const ageRange = Array.from({ length: 43 }, (_, i) => `${i + 18}岁`)
const ageIdx = ref(0)
const eduOptions = ['高中及以下', '大专', '本科', '硕士', '博士及以上']
const eduIdx = ref(0)
const incomeOptions = ['5万以下', '5-10万', '10-20万', '20-50万', '50万以上']
const incomeIdx = ref(0)
const marriageOptions = ['未婚', '离异', '丧偶']
const marriageIdx = ref(0)

function onAgeChange(e) {
  ageIdx.value = e.detail.value
  form.age = String(18 + e.detail.value)
}

function onEduChange(e) {
  eduIdx.value = e.detail.value
  form.education = eduOptions[e.detail.value]
}

function onIncomeChange(e) {
  incomeIdx.value = e.detail.value
  form.income = incomeOptions[e.detail.value]
}

function onMarriageChange(e) {
  marriageIdx.value = e.detail.value
  form.maritalStatus = marriageOptions[e.detail.value]
}

function changeAvatar() {
  uni.chooseImage({
    count: 1,
    success(res) {
      form.avatar = res.tempFilePaths[0]
    },
  })
}

async function saveProfile() {
  saving.value = true
  try {
    // await api.put('/user/profile', form)
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1000)
  } catch {
    // ignore
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.profile-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-lg 0;
  margin-bottom: $spacing-md;

  &__img {
    width: 140rpx;
    height: 140rpx;
    border-radius: 50%;
    background: $color-bg;
  }

  &__tip {
    font-size: $font-size-xs;
    color: $color-text-light;
    margin-top: $spacing-sm;
  }
}

.profile-card {
  margin-top: $spacing-sm;
}

.form-item {
  padding: $spacing-sm 0;
  border-bottom: 1rpx solid $color-border;

  &__label {
    display: block;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-bottom: $spacing-xs;
  }

  &__input {
    width: 100%;
    height: 72rpx;
    font-size: $font-size-md;
  }

  &__picker {
    width: 100%;
    height: 72rpx;
    line-height: 72rpx;
    font-size: $font-size-md;
    color: $color-text-secondary;
  }

  &__radio-group {
    display: flex;
    gap: $spacing-md;
  }

  &__radio {
    flex: 1;
    text-align: center;
    padding: $spacing-sm;
    border: 1rpx solid $color-border;
    border-radius: $border-radius-sm;

    &--active {
      border-color: $color-primary;
      color: $color-primary;
      background: rgba($color-primary, 0.04);
    }
  }
}

.form-textarea {
  width: 100%;
  height: 180rpx;
  font-size: $font-size-sm;
  color: $color-text;
  box-sizing: border-box;
  margin-top: $spacing-sm;
}

.profile-actions {
  padding: $spacing-lg $spacing-md;

  &__btn {
    width: 100%;
    height: 88rpx;
    line-height: 88rpx;
  }
}
</style>
