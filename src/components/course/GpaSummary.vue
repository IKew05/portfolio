<script setup>
import { computed } from 'vue'

const props = defineProps({
  courses: { type: Array, required: true }
})

const gradePoints = { A: 4.0, 'B+': 3.5, B: 3.0, 'C+': 2.5, C: 2.0, 'D+': 1.5, D: 1.0, F: 0.0 }

const creditCourses = computed(() =>
  props.courses.filter(c => gradePoints[c.grade] !== undefined)
)
const totalCourses  = computed(() => props.courses.length)
const totalCredits  = computed(() => creditCourses.value.reduce((s, c) => s + Number(c.credits), 0))
const totalPoints   = computed(() => creditCourses.value.reduce((s, c) => s + gradePoints[c.grade] * Number(c.credits), 0))
const gpa           = computed(() =>
  totalCredits.value === 0 ? 0 : totalPoints.value / totalCredits.value
)
const gpaDisplay    = computed(() => gpa.value.toFixed(2))
const gpaPercent    = computed(() => Math.min((gpa.value / 4.0) * 100, 100))

const gpaColor = computed(() => {
  if (gpa.value >= 3.5) return '#05ffa1'
  if (gpa.value >= 2.5) return '#01cdfe'
  if (gpa.value >= 2.0) return '#fffb1f'
  return '#ff4f81'
})

const stats = computed(() => [
  { icon: 'bi-journal-text',   label: 'รายวิชา',   value: totalCourses.value,  unit: 'วิชา' },
  { icon: 'bi-award-fill',     label: 'หน่วยกิต',  value: totalCredits.value,  unit: 'หน่วย' },
  { icon: 'bi-stars',          label: 'เกรดเฉลี่ย', value: gpaDisplay.value,   unit: '' },
])
</script>

<template>
  <div class="gpa-wrap">
    <!-- Stat cards -->
    <div class="stat-grid">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="stat-icon"><i :class="['bi', s.icon]"></i></div>
        <div class="stat-info">
          <span class="stat-label">{{ s.label }}</span>
          <span class="stat-value">{{ s.value }}<small v-if="s.unit"> {{ s.unit }}</small></span>
        </div>
      </div>
    </div>

    <!-- GPA bar -->
    <div class="gpa-bar-wrap">
      <div class="gpa-bar-meta">
        <span class="gpa-bar-label" :style="{ color: gpaColor }">🐾 GPA Progress</span>
        <span class="gpa-bar-fraction">{{ gpaDisplay }} / 4.00</span>
      </div>
      <div class="gpa-bar-track">
        <div class="gpa-bar-fill" :style="{ width: gpaPercent + '%', boxShadow: `0 0 12px ${gpaColor}` }"></div>
      </div>
      <p class="gpa-bar-note">คำนวณจากวิชาที่มีหน่วยกิต (ไม่รวม S/U/I/W)</p>
    </div>
  </div>
</template>

<style scoped>
.gpa-wrap {
  padding: 20px;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid rgba(255, 113, 206, 0.4);
  margin-top: auto;
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.35);
}

/* stat grid */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(185, 103, 255, 0.3);
  border-radius: 14px;
  position: relative;
  transition: all 0.3s ease;
}

/* cat ears */
.stat-card::before,
.stat-card::after {
  content: "";
  position: absolute;
  top: -8px;
  width: 16px; height: 14px;
  background: rgba(30, 41, 59, 0.95);
  border-top: 1px solid rgba(185, 103, 255, 0.4);
  z-index: 1;
}
.stat-card::before { left: 20%; border-left: 1px solid rgba(185, 103, 255, 0.4); border-radius: 4px 0 0 0; transform: skewY(-28deg); }
.stat-card::after  { right: 20%; border-right: 1px solid rgba(185, 103, 255, 0.4); border-radius: 0 4px 0 0; transform: skewY(28deg); }

.stat-card:hover {
  transform: translateY(-6px);
  background: rgba(185, 103, 255, 0.08);
  border-color: #ff71ce;
  box-shadow: 0 10px 24px rgba(255, 113, 206, 0.15);
}

.stat-icon {
  width: 40px; height: 40px;
  background: linear-gradient(135deg, #01cdfe, #b967ff);
  color: #fff;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(185, 103, 255, 0.3);
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.stat-label {
  font-size: 0.68rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  white-space: nowrap;
}

.stat-value {
  font-size: 1.2rem;
  font-weight: 700;
  color: #01cdfe;
  line-height: 1.1;
}
.stat-value small { font-size: 0.65rem; color: #64748b; }

/* gpa bar */
.gpa-bar-wrap { margin-top: 4px; }

.gpa-bar-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.gpa-bar-label {
  font-size: 0.8rem;
  font-weight: 600;
}

.gpa-bar-fraction {
  font-size: 0.88rem;
  font-weight: 700;
  color: #e2e8f0;
}

.gpa-bar-track {
  height: 12px;
  background: rgba(2, 6, 23, 0.7);
  border-radius: 20px;
  padding: 2px;
  border: 1px solid rgba(1, 205, 254, 0.2);
  overflow: visible;
  position: relative;
}

.gpa-bar-fill {
  height: 100%;
  border-radius: 20px;
  background: linear-gradient(90deg, #b967ff, #ff71ce, #01cdfe);
  position: relative;
  transition: width 1.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.gpa-bar-fill::after {
  content: "🐾";
  position: absolute;
  right: -10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 13px;
  filter: drop-shadow(0 0 4px #01cdfe);
}

.gpa-bar-note {
  font-size: 0.7rem;
  color: #64748b;
  margin-top: 7px;
  margin-bottom: 0;
}

@media (max-width: 480px) {
  .stat-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-value { font-size: 1rem; }
}
</style>