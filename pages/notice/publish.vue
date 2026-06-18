<template>
  <view class="page-container">
    <!-- 步骤指示器 -->
    <view class="steps">
      <view class="step" :class="{ 'step--active': currentStep >= 1, 'step--current': currentStep === 1 }">
        <view class="step__dot">1</view>
        <text class="step__label">发布类型</text>
      </view>
      <view class="step__line" :class="{ 'step__line--active': currentStep >= 2 }"></view>
      <view class="step" :class="{ 'step--active': currentStep >= 2, 'step--current': currentStep === 2 }">
        <view class="step__dot">2</view>
        <text class="step__label">填写信息</text>
      </view>
      <view class="step__line" :class="{ 'step__line--active': currentStep >= 3 }"></view>
      <view class="step" :class="{ 'step--active': currentStep >= 3, 'step--current': currentStep === 3 }">
        <view class="step__dot">3</view>
        <text class="step__label">确认授权</text>
      </view>
    </view>

    <!-- Step 1: 发布类型 -->
    <view v-if="currentStep === 1" class="step-content card">
      <view class="step-title">选择发布类型</view>
      <view class="publish-type-list">
        <view
          class="publish-type-card"
          :class="{ 'publish-type-card--selected': publishType === 'self' }"
          @click="selectType('self')"
        >
          <view class="publish-type-card__icon">
            <text class="publish-type-card__emoji">📝</text>
          </view>
          <text class="publish-type-card__title">本人发布</text>
          <text class="publish-type-card__desc">为自己发布婚恋启事</text>
        </view>
        <view
          class="publish-type-card"
          :class="{ 'publish-type-card--selected': publishType === 'proxy' }"
          @click="selectType('proxy')"
        >
          <view class="publish-type-card__icon">
            <text class="publish-type-card__emoji">💝</text>
          </view>
          <text class="publish-type-card__title">代他人发布</text>
          <text class="publish-type-card__desc">为亲友发布婚恋启事</text>
        </view>
      </view>
      <button class="btn-primary step-btn" @click="nextStep" :disabled="!publishType">
        下一步
      </button>
    </view>

    <!-- Step 2: 填写信息 -->
    <view v-if="currentStep === 2" class="step-content">
      <view class="card">
        <view class="step-title">基本信息</view>
        <view class="form-item">
          <text class="form-item__label">标题 <text class="required">*</text></text>
          <input class="form-item__input" v-model="form.title" placeholder="例如：女，28岁，互联网行业" maxlength="30" />
        </view>
        <view class="form-item">
          <text class="form-item__label">性别 <text class="required">*</text></text>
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
          <text class="form-item__label">年龄 <text class="required">*</text></text>
          <picker mode="selector" :range="ageRange" :value="ageIndex" @change="onAgeChange">
            <view class="form-item__picker">
              {{ form.age ? form.age + '岁' : '请选择' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="form-item__label">所在城市 <text class="required">*</text></text>
          <input class="form-item__input" v-model="form.city" placeholder="例如：北京" maxlength="20" />
        </view>
        <view class="form-item">
          <text class="form-item__label">职业</text>
          <input class="form-item__input" v-model="form.profession" placeholder="例如：产品经理" maxlength="20" />
        </view>
        <view class="form-item">
          <text class="form-item__label">学历</text>
          <picker mode="selector" :range="educationOptions" :value="eduIndex" @change="onEduChange">
            <view class="form-item__picker">
              {{ form.education || '请选择' }}
            </view>
          </picker>
        </view>
      </view>

      <view class="card">
        <view class="step-title">自我介绍（选填）</view>
        <textarea class="form-textarea" v-model="form.introduction" placeholder="简单介绍一下自己，让TA更好地了解你..." maxlength="300" />
      </view>

      <view class="card">
        <view class="step-title">期待遇见</view>
        <textarea class="form-textarea" v-model="form.expectation" placeholder="描述你期望的TA是什么样的..." maxlength="200" />
      </view>

      <!-- 代发信息 -->
      <view v-if="publishType === 'proxy'" class="card">
        <view class="step-title">代发信息</view>
        <view class="form-item">
          <text class="form-item__label">您是被代发人的 <text class="required">*</text></text>
          <picker mode="selector" :range="proxyRelations" :value="proxyRelationIndex" @change="onProxyRelationChange">
            <view class="form-item__picker">
              {{ form.proxyRelation || '请选择' }}
            </view>
          </picker>
        </view>
        <view class="form-item">
          <text class="form-item__label">被代发人手机号 <text class="required">*</text></text>
          <input class="form-item__input" v-model="form.proxyPhone" type="number" placeholder="用于发送授权确认" maxlength="11" />
        </view>
      </view>

      <view class="step-btns">
        <button class="btn-outline" @click="currentStep = 1">上一步</button>
        <button class="btn-primary" @click="nextStep" :disabled="!validateStep2">下一步</button>
      </view>
    </view>

    <!-- Step 3: 确认授权 -->
    <view v-if="currentStep === 3" class="step-content">
      <view class="card confirm-card">
        <view class="step-title">发布前确认</view>
        <view class="confirm-list">
          <view class="confirm-item">
            <text class="confirm-item__label">发布类型</text>
            <text class="confirm-item__value">{{ publishType === 'self' ? '本人发布' : '代他人发布' }}</text>
          </view>
          <view class="confirm-item">
            <text class="confirm-item__label">标题</text>
            <text class="confirm-item__value">{{ form.title }}</text>
          </view>
          <view class="confirm-item">
            <text class="confirm-item__label">基本信息</text>
            <text class="confirm-item__value">{{ form.gender === 'male' ? '男' : '女' }} / {{ form.age }}岁 / {{ form.city }}</text>
          </view>
          <view class="confirm-item" v-if="publishType === 'proxy'">
            <text class="confirm-item__label">代发关系</text>
            <text class="confirm-item__value">{{ form.proxyRelation }}</text>
          </view>
        </view>
        <view class="confirm-notice">
          <text class="confirm-notice__text">
            {{ publishType === 'self'
              ? '确认发布即表示您同意平台服务协议，并保证信息真实有效。'
              : '我们将向被代发人发送短信确认，获得授权后启事方可上架。' }}
          </text>
        </view>
      </view>
      <view class="step-btns">
        <button class="btn-outline" @click="currentStep = 2">上一步</button>
        <button class="btn-primary" :disabled="submitting" @click="submitPublish">
          {{ submitting ? '提交中...' : '提交发布' }}
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useNoticeStore } from '@/store/notice'

const noticeStore = useNoticeStore()
const currentStep = ref(1)
const publishType = ref('')
const submitting = ref(false)

const form = ref({
  title: '',
  gender: '',
  age: '',
  city: '',
  profession: '',
  education: '',
  introduction: '',
  expectation: '',
  proxyRelation: '',
  proxyPhone: '',
})

const ageRange = Array.from({ length: 43 }, (_, i) => `${i + 18}岁`)
const ageIndex = ref(0)
const educationOptions = ['高中及以下', '大专', '本科', '硕士', '博士及以上']
const eduIndex = ref(0)
const proxyRelations = ['父母', '朋友', '同事', '亲戚', '其他']
const proxyRelationIndex = ref(0)

const validateStep2 = computed(() => {
  const f = form.value
  const base = f.title && f.gender && f.age && f.city
  if (publishType.value === 'proxy') {
    return base && f.proxyRelation && f.proxyPhone && f.proxyPhone.length === 11
  }
  return base
})

function selectType(type) {
  publishType.value = type
}

function nextStep() {
  if (currentStep.value === 1 && !publishType.value) return
  if (currentStep.value === 2 && !validateStep2.value) {
    uni.showToast({ title: '请填写必填项', icon: 'none' })
    return
  }
  currentStep.value++
}

function onAgeChange(e) {
  ageIndex.value = e.detail.value
  form.value.age = String(18 + e.detail.value)
}

function onEduChange(e) {
  eduIndex.value = e.detail.value
  form.value.education = educationOptions[e.detail.value]
}

function onProxyRelationChange(e) {
  proxyRelationIndex.value = e.detail.value
  form.value.proxyRelation = proxyRelations[e.detail.value]
}

async function submitPublish() {
  submitting.value = true
  try {
    const api = publishType.value === 'proxy' ? 'proxyPublish' : 'publish'
    await noticeStore[api](form.value)
    uni.showToast({ title: publishType.value === 'proxy' ? '已发送授权确认，待对方同意后上架' : '发布成功，等待审核', icon: 'none', duration: 2000 })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/index/index' })
    }, 2000)
  } catch {
    // handled by request interceptor
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.steps {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-lg $spacing-md;
  background: $color-bg-white;
  margin: $spacing-sm $spacing-md;
  border-radius: $border-radius-md;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;

  &__dot {
    width: 48rpx;
    height: 48rpx;
    border-radius: 50%;
    background: $color-border;
    color: $color-text-light;
    font-size: $font-size-sm;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
  }

  &__label {
    font-size: $font-size-xs;
    color: $color-text-light;
  }

  &--active &__dot {
    background: $color-primary;
    color: #fff;
  }

  &--active &__label {
    color: $color-primary;
  }

  &--current &__dot {
    transform: scale(1.15);
  }

  &__line {
    width: 80rpx;
    height: 2rpx;
    background: $color-border;
    margin: 0 $spacing-sm;
    margin-top: -20rpx;
  }

  &__line--active {
    background: $color-primary;
  }
}

.step-content {
  padding: $spacing-sm $spacing-md;
}

.step-title {
  font-size: $font-size-lg;
  font-weight: 600;
  margin-bottom: $spacing-md;
  color: $color-text;
}

.publish-type-list {
  display: flex;
  gap: $spacing-md;
}

.publish-type-card {
  flex: 1;
  padding: $spacing-lg $spacing-md;
  border: 2rpx solid $color-border;
  border-radius: $border-radius-md;
  text-align: center;
  transition: all 0.2s;

  &--selected {
    border-color: $color-primary;
    background: rgba($color-primary, 0.04);
  }

  &__emoji {
    font-size: 64rpx;
  }

  &__title {
    display: block;
    font-size: $font-size-md;
    font-weight: 600;
    margin-top: $spacing-sm;
  }

  &__desc {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    margin-top: $spacing-xs;
  }
}

.step-btn {
  width: 100%;
  margin-top: $spacing-xl;
  height: 88rpx;
  line-height: 88rpx;
}

// 表单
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
    color: $color-text;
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

.required {
  color: $color-danger;
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  font-size: $font-size-sm;
  color: $color-text;
  box-sizing: border-box;
}

.step-btns {
  display: flex;
  gap: $spacing-md;
  margin-top: $spacing-lg;
  padding-bottom: $spacing-xl;

  button {
    flex: 1;
    height: 88rpx;
    line-height: 88rpx;
  }
}

// 确认页
.confirm-card {
  margin-top: $spacing-sm;
}

.confirm-item {
  display: flex;
  justify-content: space-between;
  padding: $spacing-sm 0;
  border-bottom: 1rpx solid $color-border;

  &__label {
    color: $color-text-secondary;
    font-size: $font-size-sm;
  }

  &__value {
    font-size: $font-size-sm;
    font-weight: 500;
  }
}

.confirm-notice {
  margin-top: $spacing-lg;
  padding: $spacing-sm $spacing-md;
  background: rgba($color-primary, 0.06);
  border-radius: $border-radius-sm;

  &__text {
    font-size: $font-size-xs;
    color: $color-text-secondary;
    line-height: 1.6;
  }
}
</style>
