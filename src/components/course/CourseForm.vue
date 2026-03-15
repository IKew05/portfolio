<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ code: '', name: '', credits: 3, grade: 'A' })
  },
  isEditing: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['save', 'cancel'])

const formData = ref({ ...props.modelValue })

watch(() => props.modelValue, (val) => {
  formData.value = { ...val }
}, { deep: true })

const onSave = () => {
  emit('save', { ...formData.value })
}
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-box">
      <div class="modal-head">
        <h5 class="modal-title">{{ isEditing ? 'แก้ไขวิชา' : 'เพิ่มวิชา' }}</h5>
        <button type="button" class="btn-close" @click="$emit('cancel')" aria-label="Close"></button>
      </div>
      <form @submit.prevent="onSave">
        <div class="modal-body">
          <div class="mb-3">
            <label class="form-label">รหัสวิชา (Course Code)</label>
            <input type="text" class="form-control" v-model="formData.code" required placeholder="เช่น 01xxxxx">
          </div>
          <div class="mb-3">
            <label class="form-label">ชื่อวิชา (Course Name)</label>
            <input type="text" class="form-control" v-model="formData.name" required placeholder="เช่น Introduction to Computer Science">
          </div>
          <div class="row">
            <div class="col-6 mb-3">
              <label class="form-label">หน่วยกิต (Credits)</label>
              <input type="number" class="form-control" v-model="formData.credits" min="1" max="6" required>
            </div>
            <div class="col-6 mb-3">
              <label class="form-label">เกรด (Grade)</label>
              <select class="form-select" v-model="formData.grade" required>
                <option value="A">A</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="C+">C+</option>
                <option value="C">C</option>
                <option value="D+">D+</option>
                <option value="D">D</option>
                <option value="F">F</option>
                <option value="I">I</option>
                <option value="W">W</option>
                <option value="S">S</option>
                <option value="U">U</option>
              </select>
            </div>
          </div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn btn-secondary" @click="$emit('cancel')">ยกเลิก</button>
          <button type="submit" class="btn btn-success"><i class="bi bi-save me-1"></i>บันทึก</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1055;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.15s ease;
}

.modal-box {
  background: #fff;
  border-radius: 14px;
  max-width: 520px;
  width: 92%;
  box-shadow: 0 12px 40px rgba(0,0,0,0.2);
  overflow: hidden;
  animation: slideUp 0.2s ease;
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  background: #fafafa;
}

.modal-title {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.modal-body {
  padding: 20px;
}

.modal-foot {
  padding: 12px 20px;
  border-top: 1px solid #e2e8f0;
  background: #fafafa;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
