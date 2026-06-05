<script setup>
import SidebarNav from '@/components/SidebarNav.vue'
import TopbarUser from '@/components/TopbarUser.vue'
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-gray-50 dark:bg-background text-gray-900 dark:text-white">
    <SidebarNav />
    <div class="flex-1 flex flex-col min-w-0 ml-64">
      <TopbarUser />
      <main v-auto-animate class="flex-1 overflow-y-auto p-6 lg:p-8 bg-gray-50 dark:bg-background">
        <router-view />
      </main>
    </div>
  </div>
</template>
