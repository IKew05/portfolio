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

<style src="../../assets/css/profile.css"></style>
