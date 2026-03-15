<script setup>
import { ref, watch } from 'vue'

// === Props & Emits ===
const props = defineProps({
  modelValue: { type: Object, required: true }
})
const emit = defineEmits(['save', 'cancel'])

// === Form State ===
const formData = ref({ ...props.modelValue })

watch(() => props.modelValue, (val) => {
  formData.value = { ...val }
}, { deep: true })

// === Field Config ===
const fields = [
  { key: 'studentId',      label: 'รหัสนิสิต',          placeholder: 'เช่น 67302xxxxx',            required: true,  col: 6 },
  { key: 'name',           label: 'ชื่อ-นามสกุล (TH)',   placeholder: 'เช่น นาย สมชาย ใจดี',        required: true,  col: 6 },
  { key: 'nameEN',         label: 'ชื่อ-นามสกุล (EN)',   placeholder: 'เช่น Mr. Somchai Jaidee',    required: false, col: 6 },
  { key: 'faculty',        label: 'คณะ',                 placeholder: 'เช่น วิทยาศาสตร์ ศรีราชา',    required: false, col: 6 },
  { key: 'major',          label: 'สาขาวิชา',            placeholder: 'เช่น วิทยาการคอมพิวเตอร์',   required: true,  col: 6 },
  { key: 'previousSchool', label: 'โรงเรียนเดิม',        placeholder: 'เช่น โรงเรียนพานทอง',         required: true,  col: 6 },
]

// === Image Upload ===
const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const MAX = 300
      let { width: w, height: h } = img
      if (w > h) { if (w > MAX) { h *= MAX / w; w = MAX } }
      else       { if (h > MAX) { w *= MAX / h; h = MAX } }
      canvas.width = w
      canvas.height = h
      canvas.getContext('2d').drawImage(img, 0, 0, w, h)
      formData.value.imageUrl = canvas.toDataURL('image/jpeg', 0.8)
    }
    img.src = e.target.result
  }
  reader.readAsDataURL(file)
}

// === Submit ===
const onSave = () => emit('save', { ...formData.value })
</script>

<template>
  <form @submit.prevent="onSave" class="profile-form">
    <input type="hidden" v-model="formData.id">

    <!-- Dynamic Text Fields -->
    <div class="row">
      <div v-for="f in fields" :key="f.key" :class="`col-md-${f.col} mb-3`">
        <label class="form-label">{{ f.label }}</label>
        <input
          type="text"
          class="form-control"
          v-model="formData[f.key]"
          :required="f.required"
          :placeholder="f.placeholder"
        >
      </div>

      <!-- Image Upload -->
      <div class="col-12 mb-3">
        <label class="form-label">รูปภาพประจำตัว</label>
        <input type="file" class="form-control" @change="handleFileUpload" accept="image/*">
        <div v-if="formData.imageUrl" class="img-preview">
          <img :src="formData.imageUrl" alt="Preview">
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button type="button" class="btn btn-secondary" @click="$emit('cancel')">ยกเลิก</button>
      <button type="submit" class="btn btn-success">
        <i class="bi bi-save me-1"></i>บันทึก
      </button>
    </div>
  </form>
</template>

<style scoped>
.profile-form {
  animation: fadeIn 0.2s ease;
}

.form-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
}

.form-control,
.form-select {
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 0.88rem;
  padding: 8px 12px;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.form-control:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.img-preview {
  margin-top: 10px;
  text-align: center;
}

.img-preview img {
  max-height: 90px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
