<script setup>
import { computed } from 'vue'

const props = defineProps({ courses: { type: Array, required: true } })

const gradePoints = { 'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0 }

const creditCourses = computed(() => props.courses.filter(c => gradePoints[c.grade] !== undefined))
const totalCreditsAttempted = computed(() => creditCourses.value.reduce((s, c) => s + Number(c.credits), 0))
const totalGradePoints = computed(() => creditCourses.value.reduce((s, c) => s + gradePoints[c.grade] * Number(c.credits), 0))
const gpa = computed(() => totalCreditsAttempted.value === 0 ? '0.00' : (totalGradePoints.value / totalCreditsAttempted.value).toFixed(2))
const totalCreditsAll = computed(() => props.courses.reduce((s, c) => s + Number(c.credits), 0))

const gpaColor = computed(() => {
  const g = parseFloat(gpa.value)
  if (g >= 3.5) return '#10b981'
  if (g >= 3.0) return '#3b82f6'
  if (g >= 2.5) return '#06b6d4'
  if (g >= 2.0) return '#f59e0b'
  return '#ef4444'
})

const gpaLabel = computed(() => {
  const g = parseFloat(gpa.value)
  if (g >= 3.5) return 'เกียรตินิยมอันดับ 1'
  if (g >= 3.25) return 'เกียรตินิยมอันดับ 2'
  if (g >= 2.0) return 'ผ่านเกณฑ์'
  if (totalCreditsAttempted.value === 0) return '—'
  return 'ต่ำกว่าเกณฑ์'
})
</script>

<template>
  <div class="gpa-wrap" v-if="courses.length > 0">
    <!-- Stat Cards -->
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:#eff6ff;color:#3b82f6;">
          <i class="bi bi-journals"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ courses.length }}</div>
          <div class="stat-label">รายวิชา</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#f0fdf4;color:#10b981;">
          <i class="bi bi-award"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalCreditsAll }}</div>
          <div class="stat-label">หน่วยกิต</div>
        </div>
      </div>
      <div class="stat-card gpa-card">
        <div class="stat-icon" :style="`background:${gpaColor}18; color:${gpaColor};`">
          <i class="bi bi-graph-up-arrow"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value" :style="`color:${gpaColor};`">{{ gpa }}</div>
          <div class="stat-label">เกรดเฉลี่ย (GPA)</div>
        </div>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="gpa-bar-wrap" v-if="totalCreditsAttempted > 0">
      <div class="gpa-bar-meta">
        <span class="gpa-bar-label" :style="`color:${gpaColor};`">
          <i class="bi bi-patch-check-fill me-1"></i>{{ gpaLabel }}
        </span>
        <span class="gpa-bar-fraction">{{ gpa }} / 4.00</span>
      </div>
      <div class="gpa-bar-track">
        <div
          class="gpa-bar-fill"
          :style="`width:${parseFloat(gpa)/4*100}%;background:${gpaColor};`"
        ></div>
      </div>
      <p class="gpa-bar-note">คำนวณจาก {{ creditCourses.length }} วิชา ({{ totalCreditsAttempted }} หน่วยกิต) · ไม่รวม I, W, S, U</p>
    </div>
  </div>
</template>

<style scoped>
.gpa-wrap {
  padding: 16px 16px 20px;
  border-top: 1px solid #f1f5f9;
  background: #fafafa;
}
.stat-grid {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}
.stat-card {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}
.stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  flex-shrink: 0;
}
.stat-value {
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1;
  color: #1e293b;
}
.stat-label {
  font-size: 0.72rem;
  color: #94a3b8;
  margin-top: 2px;
  font-weight: 500;
}
/* GPA bar */
.gpa-bar-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
}
.gpa-bar-label { font-size: 0.82rem; font-weight: 600; }
.gpa-bar-fraction { font-size: 0.78rem; color: #94a3b8; }
.gpa-bar-track {
  height: 8px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}
.gpa-bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.8s cubic-bezier(.22,1,.36,1);
}
.gpa-bar-note {
  font-size: 0.72rem;
  color: #94a3b8;
  margin-top: 6px;
  margin-bottom: 0;
}
</style>
