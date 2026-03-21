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

<style src="../../assets/css/course.css"></style>
