<script setup lang="ts">
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
</script>

<template>
  <UCollapse :default-value="['account']">
    <UCollapseItem name="account" title="账户设置">
      修改头像、昵称与登录邮箱。账户变更后需要重新验证邮箱。
    </UCollapseItem>
    <UCollapseItem name="notification" title="通知偏好">
      选择需要接收的邮件与站内通知类型。
    </UCollapseItem>
    <UCollapseItem name="security" title="安全设置">
      管理登录设备、两步验证与访问令牌。
    </UCollapseItem>
  </UCollapse>
</template>
