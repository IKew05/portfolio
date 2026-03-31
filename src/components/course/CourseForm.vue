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
  <Teleport to="body">
    <div class="modal-overlay" @click.self="$emit('cancel')">
      <div class="modal-box">

        <div class="modal-head">
          <h5 class="modal-title">
            <i class="bi bi-rocket-takeoff me-2"></i>
            {{ isEditing ? 'แก้ไขวิชา' : 'เพิ่มวิชาใหม่' }}
          </h5>
          <button type="button" class="btn-close-custom" @click="$emit('cancel')" aria-label="Close">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <form @submit.prevent="onSave">
          <div class="modal-body">

            <div class="form-group">
              <label class="form-label">🐾 รหัสวิชา (Course Code)</label>
              <input
                type="text"
                class="space-input"
                v-model="formData.code"
                required
                placeholder="เช่น 01xxxxx"
              >
            </div>

            <div class="form-group">
              <label class="form-label">🐾 ชื่อวิชา (Course Name)</label>
              <input
                type="text"
                class="space-input"
                v-model="formData.name"
                required
                placeholder="เช่น Introduction to Computer Science"
              >
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">🐾 หน่วยกิต</label>
                <input
                  type="number"
                  class="space-input"
                  v-model="formData.credits"
                  min="1" max="6"
                  required
                >
              </div>
              <div class="form-group">
                <label class="form-label">🐾 เกรด (Grade)</label>
                <select class="space-input" v-model="formData.grade" required>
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
            <button type="button" class="btn-ghost" @click="$emit('cancel')">
              ยกเลิก
            </button>
            <button type="submit" class="btn-galactic">
              <i class="bi bi-cloud-arrow-up-fill me-1"></i> บันทึกข้อมูล
            </button>
          </div>
        </form>

      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* ─────────────────────────────────────────────
   CourseForm.vue — Modal (Space Cat)
   ใช้ตัวแปรจาก main.css ผ่าน :root
   ไม่ import course.css ซ้ำ เพื่อกัน conflict
───────────────────────────────────────────── */

/* ── Overlay ── */
.modal-overlay {
  position: fixed;
  inset: 0;                          /* แทน top/left/width/height */
  background: rgba(2, 6, 23, 0.88);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1060;
}

/* ── Box ── */
.modal-box {
  width: 92%;
  max-width: 460px;
  background: #0f172a;
  border: 1.5px solid #01cdfe;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(1, 205, 254, 0.2),
              inset 0 0 20px rgba(1, 205, 254, 0.04);
  animation: catJump 0.38s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}

@keyframes catJump {
  from { opacity: 0; transform: translateY(36px) scale(0.92); }
  to   { opacity: 1; transform: translateY(0)    scale(1);    }
}

/* ── Header ── */
.modal-head {
  padding: 18px 22px;
  background: rgba(1, 205, 254, 0.05);
  border-bottom: 1px solid rgba(1, 205, 254, 0.18);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #01cdfe;
  margin: 0;
  letter-spacing: 0.5px;
}

.btn-close-custom {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.6);
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.8rem;
}
.btn-close-custom:hover {
  border-color: #ff71ce;
  color: #ff71ce;
}

/* ── Body ── */
.modal-body {
  padding: 22px 22px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-group {
  margin-bottom: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

/* ── Label ── */
.form-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #b967ff;
  margin-bottom: 7px;
  letter-spacing: 0.3px;
}

/* ── Input & Select (รวม class เดียว ไม่ใช้ !important) ── */
.space-input {
  width: 100%;
  background: rgba(2, 6, 23, 0.75);
  border: 1px solid rgba(1, 205, 254, 0.3);
  border-radius: 12px;
  color: #f1f5f9;
  font-size: 0.9rem;
  font-family: 'Sarabun', sans-serif;
  padding: 10px 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  appearance: none;
  -webkit-appearance: none;
}

.space-input::placeholder {
  color: rgba(241, 245, 249, 0.25);
  font-style: italic;
}

.space-input:focus {
  border-color: #ff71ce;
  box-shadow: 0 0 0 3px rgba(255, 113, 206, 0.15);
  background: #0f172a;
  color: #f1f5f9;
}

/* Dropdown options (สีพื้นหลังตอนเปิด native select) */
.space-input option {
  background: #1a1b3a;
  color: #f1f5f9;
  padding: 8px;
}

/* ── Footer ── */
.modal-foot {
  padding: 16px 22px;
  background: rgba(15, 23, 42, 0.85);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-ghost {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  color: rgba(241, 245, 249, 0.7);
  padding: 9px 22px;
  font-size: 0.88rem;
  font-family: 'Sarabun', sans-serif;
  cursor: pointer;
  transition: all 0.25s;
}
.btn-ghost:hover {
  border-color: #01cdfe;
  color: #01cdfe;
}

.btn-galactic {
  background: linear-gradient(135deg, #01cdfe, #b967ff);
  border: none;
  border-radius: 12px;
  color: #fff;
  font-weight: 700;
  font-size: 0.88rem;
  font-family: 'Sarabun', sans-serif;
  padding: 9px 22px;
  cursor: pointer;
  transition: all 0.25s;
  box-shadow: 0 4px 14px rgba(185, 103, 255, 0.3);
}
.btn-galactic:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(185, 103, 255, 0.5);
}
</style>