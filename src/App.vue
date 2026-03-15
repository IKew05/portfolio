<script setup>
import { ref, onMounted } from 'vue'
import ProfileSection from './components/ProfileSection.vue'
import CourseList from './components/CourseList.vue'

const activeTab = ref('profile')
const profile = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/profile')
    profile.value = await res.json()
  } catch (e) { console.error(e) }
})

const tabs = [
  { id: 'profile', icon: 'bi-person-vcard-fill', label: 'ข้อมูลทั่วไป',    color: '#3b82f6' },
  { id: 'courses', icon: "bi bi-mortarboard-fill", label: 'ข้อมูลการศึกษา',    color: '#10b981' },
]

const tabConfig = {
  profile: { title: 'ข้อมูลส่วนบุคคล', icon: 'bi-person-vcard-fill', accent: '#3b82f6' },
  courses: { title: 'รายวิชาและผลการศึกษา', icon: 'bi-journal-bookmarks-fill', accent: '#10b981' },
}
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

    <!-- Left Sidebar -->
    <aside class="sidebar">
      <nav class="sidebar-nav">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="nav-item"
          :class="{ active: activeTab === tab.id }"
          :style="activeTab === tab.id ? { borderLeftColor: tab.color, color: tab.color } : {}"
          @click="activeTab = tab.id"
        >
          <div
            class="nav-icon-wrap"
            :style="activeTab === tab.id
              ? { backgroundColor: tab.color + '1a', color: tab.color, '--active-bg': tab.color + '1a', '--active-color': tab.color }
              : {}"
          >
            <i :class="['bi', tab.icon]"></i>
          </div>
          <span class="nav-label">{{ tab.label }}</span>
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <template v-for="tab in tabs" :key="tab.id">
        <div v-if="activeTab === tab.id" class="fade-in">
          <div class="panel">
            <div class="panel-header" :style="{ borderLeftColor: tabConfig[tab.id].accent }">
              <i :class="['bi', tabConfig[tab.id].icon]" :style="{ color: tabConfig[tab.id].accent }"></i>
              <span>{{ tabConfig[tab.id].title }}</span>
            </div>
            <div :class="['panel-body', tab.id === 'courses' ? 'p-0' : '']">
              <ProfileSection v-if="tab.id === 'profile'" @update="profile = $event" />
              <CourseList v-else />
            </div>
          </div>
        </div>
      </template>
    </main>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Sarabun:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: #f1f5f9;
  font-family: 'Sarabun', sans-serif;
  color: #1e293b;
  min-height: 100vh;
}

/* ─── BANNER ─────────────────────────────────────── */
.top-banner {
  background: linear-gradient(120deg, #1e3a8a 0%, #1d4ed8 45%, #2563eb 100%);
  position: relative;
  overflow: hidden;
  padding: 28px 32px;
}

.banner-shapes .shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.06;
  background: #fff;
}
.shape-1 { width: 340px; height: 340px; top: -120px; right: -80px; }
.shape-2 { width: 180px; height: 180px; bottom: -60px; right: 300px; }
.shape-3 { width: 80px; height: 80px; top: 10px; right: 380px; }

.banner-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 32px;
  max-width: 900px;
}

.avatar-wrap {
  position: relative;
  flex-shrink: 0;
}
.avatar-ring {
  padding: 4px;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.05); /* Slight inner glow */
}
.avatar-img {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background-color: #f1f5f9;
}
.avatar-status-dot {
  position: absolute;
  bottom: 8px;
  right: 14px;
  width: 16px;
  height: 16px;
  background: #22c55e;
  border: 3px solid #1e3a8a;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0,0,0,0.1);
}

.banner-info { color: #fff; display: flex; flex-direction: column; justify-content: center; }
.banner-id   { font-size: 1rem; color: rgba(255,255,255,0.7); margin-bottom: 4px; letter-spacing: 0.03em; font-weight: 500; }
.banner-name { font-size: 1.6rem; font-weight: 700; line-height: 1.3; margin-bottom: 6px; letter-spacing: 0; }
.banner-major { font-size: 0.95rem; color: rgba(255,255,255,0.85); margin-bottom: 16px; display: flex; align-items: center;}

.banner-badges { display: flex; gap: 10px; flex-wrap: wrap; }
.pill {
  display: inline-flex;
  align-items: center;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 4px 14px;
  border-radius: 999px;
  line-height: 1.5;
  border: 1px solid transparent;
}
.pill-green {
  background: rgba(34,197,94,0.15);
  border-color: rgba(34,197,94,0.3);
  color: #4ade80;
}
.pill-green i { font-size: 1.5rem; line-height: 0; margin-right: 2px; }

.pill-grey {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.25);
  color: rgba(255,255,255,0.9);
}

/* ─── BODY LAYOUT ─────────────────────────────────── */
.app-body {
  display: flex;
  min-height: calc(100vh - 144px);
}

/* ─── SIDEBAR ─────────────────────────────────────── */
.sidebar {
  width: 140px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  padding: 12px 8px;
}
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 14px 8px;
  border: none;
  border-left: 3px solid transparent;
  background: transparent;
  cursor: pointer;
  color: #94a3b8;
  border-radius: 0 10px 10px 0;
  transition: all 0.18s ease;
  width: 100%;
  text-align: center;
}
.nav-item:hover {
  background: #f8fafc;
  color: #475569;
}
.nav-item.active {
  background: #f8fafc;
}
.nav-icon-wrap {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  background: #f1f5f9;
  color: #94a3b8;
  transition: all 0.18s ease;
}
.nav-item:hover .nav-icon-wrap { background: #e2e8f0; color: #475569; }
.nav-item.active .nav-icon-wrap { 
  background: var(--active-bg, #d1fae5) !important; 
  color: var(--active-color, #10b981) !important; 
}
.nav-label {
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
  white-space: pre-wrap;
  text-align: center;
}

/* ─── MAIN CONTENT ─────────────────────────────────── */
.main-content {
  flex: 1;
  padding: 24px 28px;
  overflow-x: auto;
}

.fade-in {
  animation: fadeInUp 0.22s ease both;
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── PANEL ─────────────────────────────────── */
.panel {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 1px 6px rgba(0,0,0,0.05), 0 4px 20px rgba(0,0,0,0.03);
}
.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 22px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  border-left: 4px solid #3b82f6;
  font-weight: 600;
  font-size: 0.95rem;
  color: #334155;
}
.panel-header i { font-size: 1.1rem; }
.panel-body { padding: 24px 22px; }
.panel-body.p-0 { padding: 0 !important; }

/* ─── INNER COMPONENT OVERRIDES ─────────────── */
/* Strip card styling from inner components */
.panel-body .card {
  border: none !important;
  box-shadow: none !important;
}
.panel-body .card-header {
  background: transparent !important;
  border-bottom: 1px solid #f1f5f9 !important;
  color: #334155 !important;
  padding: 0 0 12px 0 !important;
}
.panel-body .card-body { padding: 0 !important; }
.panel-body .card-header h5 { display: none; } /* hide redundant title */

/* table polish */
.panel-body table thead th {
  background: #f8fafc !important;
  color: #64748b !important;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
  border-bottom: 2px solid #e2e8f0 !important;
  border-top: none !important;
}
.panel-body table tbody td {
  padding: 14px 16px;
  font-size: 0.875rem;
  vertical-align: middle;
  border-bottom: 1px solid #f1f5f9;
}
.panel-body table tbody tr:hover td {
  background: #f8fafc;
}
.panel-body table tbody tr:last-child td {
  border-bottom: none;
}

/* btn add courses – inside panel */
.panel-body .btn-primary {
  background: #2563eb;
  border-color: #2563eb;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 6px 16px;
}
.panel-body .btn-primary:hover { background: #1d4ed8; border-color: #1d4ed8; }

/* outline icon buttons */
.panel-body .btn-outline-primary { border-radius: 6px; }
.panel-body .btn-outline-danger  { border-radius: 6px; }

/* badge tweak */
.panel-body .badge { border-radius: 6px; font-size: 0.78rem; padding: 4px 8px; }
</style>
