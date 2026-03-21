<script setup>
import { ref, onMounted } from 'vue'
import ProfileSection from './components/ProfileSection.vue'
import CourseList from './components/CourseList.vue'

const profile = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/profile')
    profile.value = await res.json()
  } catch (e) { console.error(e) }
})
</script>

<template>
  <!-- ═══════════════════ TOP HEADER BANNER ═══════════════════ -->
  <header class="top-banner">
    <div class="banner-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>
    <div class="banner-inner">
      <div class="avatar-wrap">
        <div class="avatar-ring">
          <img
            :src="(profile?.imageUrl && profile.imageUrl.trim() !== '') ? profile.imageUrl : 'https://placehold.co/100x100/1e40af/fff?text=?'"
            alt="Profile"
            class="avatar-img"
          />
        </div>
        <span class="avatar-status-dot"></span>
      </div>
      <div class="banner-info">
        <p class="banner-id">{{ profile?.studentId || '—' }}</p>
        <p class="banner-name">{{ profile?.name || 'กำลังโหลด...' }}</p>
        <p class="banner-major">
          <i class="bi bi-mortarboard-fill me-2 opacity-75"></i>
          {{ profile?.major || '—' }}
        </p>
        <div class="banner-badges">
          <span class="pill pill-green">
            <i class="bi bi-dot"></i>กำลังศึกษา
          </span>
          <span class="pill pill-grey">
            <i class="bi bi-shield-check me-1"></i>ปกติ
          </span>
        </div>
      </div>
    </div>
  </header>

  <!-- ═══════════════════ BODY ═══════════════════ -->
  <div class="app-body">
    <!-- Main Content -->
    <main class="main-content">
      <div class="panels-container">
        <!-- Profile Panel -->
        <div class="panel fade-in">
          <div class="panel-header" style="border-left-color: #3b82f6;">
            <i class="bi bi-person-vcard-fill" style="color: #3b82f6;"></i>
            <span>ข้อมูลส่วนบุคคล</span>
          </div>
          <div class="panel-body">
            <ProfileSection @update="profile = $event" />
          </div>
        </div>

        <!-- Courses Panel -->
        <div class="panel fade-in" style="animation-delay: 0.1s;">
          <div class="panel-header" style="border-left-color: #10b981;">
            <i class="bi bi-journal-bookmarks-fill" style="color: #10b981;"></i>
            <span>รายวิชาและผลการศึกษา</span>
          </div>
          <div class="panel-body p-0">
            <CourseList />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style src="./assets/css/main.css"></style>
