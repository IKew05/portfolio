<script setup>
const props = defineProps({
  profile: { type: Object, required: true }
})

const fields = [
  { key: 'studentId',      label: 'รหัสนิสิต',         icon: 'bi-fingerprint'    },
  { key: 'name',           label: 'ชื่อ-นามสกุล (ไทย)', icon: 'bi-person-badge'   },
  { key: 'nameEN',         label: 'ชื่อ-นามสกุล (EN)',  icon: 'bi-translate'      },
  { key: 'faculty',        label: 'คณะ',                icon: 'bi-mortarboard'    },
  { key: 'major',          label: 'สาขาวิชา',           icon: 'bi-cpu'            },
  { key: 'previousSchool', label: 'โรงเรียนเดิม',       icon: 'bi-building'       },
  { key: 'email',          label: 'อีเมล',               icon: 'bi-envelope-fill'  },
  { key: 'phone',          label: 'เบอร์โทรศัพท์',       icon: 'bi-telephone-fill' },
]
</script>

<template>
  <div class="profile-display">
    <div class="hud-scanner"></div>

    <div
      v-for="(field, i) in fields"
      :key="field.key"
      class="info-row"
      :class="{ last: i === fields.length - 1 }"
    >
      <div class="label-group">
        <i :class="['bi', field.icon]"></i>
        <span class="info-label">{{ field.label }}</span>
      </div>

      <div class="value-group">
        <span class="info-value" :class="{ 'id-style': field.key === 'studentId' }">
          {{ profile[field.key] || '—' }}
        </span>
        <span class="tech-dots"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ─────────────────────────────────────────────
   ProfileDisplay.vue — scoped styles
   (profile.css ถูก import ใน main.css แล้ว
    ไม่ต้อง import ซ้ำที่นี่ เพื่อหลีกเลี่ยง
    .info-row ชนกัน)
───────────────────────────────────────────── */

.profile-display {
  position: relative;
  overflow: hidden;
  padding: 10px;
}

/* เส้นสแกน HUD วิ่งลางๆ */
.hud-scanner {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, #01cdfe, transparent);
  opacity: 0.25;
  animation: scanMove 5s linear infinite;
  pointer-events: none;
}

@keyframes scanMove {
  0%   { top: 0%; }
  100% { top: 100%; }
}

/* ── Info Row ── */
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 22px;
  margin-bottom: 6px;
  border-radius: 12px;
  border: 1px solid rgba(1, 205, 254, 0.12);
  background: rgba(1, 205, 254, 0.02);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}

.info-row:hover {
  background: rgba(1, 205, 254, 0.08);
  border-color: #01cdfe;
  transform: translateX(8px);
  box-shadow: -4px 0 16px rgba(1, 205, 254, 0.18);
}

/* ── Label side ── */
.label-group {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #01cdfe;
  flex: 0 0 auto;        /* ไม่หด ไม่ขยาย */
  white-space: nowrap;   /* label ไม่ตัดบรรทัด */
}

.label-group i {
  font-size: 1.1rem;
  filter: drop-shadow(0 0 4px #01cdfe);
  flex-shrink: 0;
}

.info-label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #01cdfe;
}

/* ── Value side ── */
.value-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: flex-end;
  min-width: 0;          /* อนุญาตให้ flex item หดได้ */
}

.info-value {
  font-size: 0.95rem;
  font-weight: 500;
  color: #f1f5f9;
  text-align: right;
  word-break: break-word; /* ถ้ายาวมากจริงๆ ค่อยตัด */
}

/* รหัสนิสิต — สไตล์ดิจิทัล */
.id-style {
  font-family: 'Courier New', Courier, monospace;
  color: #ff71ce;
  font-weight: 700;
  letter-spacing: 2.5px;
  font-size: 0.9rem;
}

/* จุด tech ท้ายแถว */
.tech-dots::after {
  content: "•••";
  font-size: 9px;
  color: rgba(1, 205, 254, 0.25);
  letter-spacing: 2px;
}

/* last row ไม่มี margin ล่าง */
.info-row.last {
  margin-bottom: 0;
}
</style>