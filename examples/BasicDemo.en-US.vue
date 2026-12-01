<script setup lang="ts">
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
</script>

<template>
  <UCollapse :default-value="['account']">
    <UCollapseItem name="account" title="Account settings">
      Update your avatar, display name, and sign-in email. Email changes require verification.
    </UCollapseItem>
    <UCollapseItem name="notification" title="Notification preferences">
      Choose which email and in-app notifications you receive.
    </UCollapseItem>
    <UCollapseItem name="security" title="Security">
      Manage signed-in devices, two-factor authentication, and access tokens.
    </UCollapseItem>
  </UCollapse>
</template>
