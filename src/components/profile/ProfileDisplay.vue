<script setup>
// === Props ===
const props = defineProps({
  profile: { type: Object, required: true }
})

// === Data-driven field config ===
const fields = [
  { key: 'studentId',      label: 'รหัสนิสิต' },
  { key: 'name',           label: 'ชื่อ-นามสกุล (TH)' },
  { key: 'nameEN',         label: 'ชื่อ-นามสกุล (EN)' },
  { key: 'faculty',        label: 'คณะ' },
  { key: 'major',          label: 'สาขาวิชา' },
  { key: 'previousSchool', label: 'โรงเรียนเดิม' },
]
</script>

<template>
  <div class="profile-display">
    <div
      v-for="(field, i) in fields"
      :key="field.key"
      class="info-row"
      :class="{ last: i === fields.length - 1 }"
    >
      <span class="info-label">{{ field.label }}</span>
      <span class="info-value" :class="{ 'fw-semibold': field.key === 'studentId' }">
        {{ profile[field.key] || '—' }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.profile-display {
  padding: 4px 0;
}

.info-row {
  display: flex;
  align-items: baseline;
  padding: 12px 4px;
  border-bottom: 1px solid #f1f5f9;
  gap: 20px;
  transition: background 0.15s;
}

.info-row:hover {
  background: #f8fafc;
  border-radius: 6px;
}

.info-row.last {
  border-bottom: none;
}

.info-label {
  flex: 0 0 180px;
  font-size: 0.82rem;
  color: #64748b;
  font-weight: 500;
}

.info-value {
  flex: 1;
  font-size: 0.9rem;
  color: #1e293b;
  line-height: 1.5;
}
</style>
