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

// สร้างสำเนาข้อมูลเพื่อไม่ให้กระทบข้อมูลหลักจนกว่าจะกดบันทึก
const formData = ref({ ...props.modelValue })

// คอยดูว่าถ้ามีการเปลี่ยน Props (เช่น กดแก้ไขวิชาอื่น) ให้รีเฟรชค่าในฟอร์ม
watch(() => props.modelValue, (val) => {
  formData.value = { ...val }
}, { deep: true })

const onSave = () => {
  emit('save', { ...formData.value })
}
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('cancel')">
    <div class="modal-box shadow-lg">
      
      <div class="modal-head">
        <h5 class="modal-title">
          <i class="bi bi-rocket-takeoff me-2"></i>
          {{ isEditing ? 'แก้ไขวิชา' : 'เพิ่มวิชาใหม่' }}
        </h5>
        <button type="button" class="btn-close" @click="$emit('cancel')" aria-label="Close"></button>
      </div>

      <form @submit.prevent="onSave">
        <div class="modal-body">
          <div class="mb-4">
            <label class="form-label">
              <span class="me-1">🐾</span> รหัสวิชา (Course Code)
            </label>
            <input 
              type="text" 
              class="form-control space-input" 
              v-model="formData.code" 
              required 
              placeholder="เช่น 01xxxxx"
            >
          </div>

          <div class="mb-4">
            <label class="form-label">
              <span class="me-1">🐾</span> ชื่อวิชา (Course Name)
            </label>
            <input 
              type="text" 
              class="form-control space-input" 
              v-model="formData.name" 
              required 
              placeholder="เช่น Introduction to Computer Science"
            >
          </div>

          <div class="row">
            <div class="col-6 mb-3">
              <label class="form-label">
                <span class="me-1">🐾</span> หน่วยกิต
              </label>
              <input 
                type="number" 
                class="form-control space-input" 
                v-model="formData.credits" 
                min="1" max="6" 
                required
              >
            </div>
            <div class="col-6 mb-3">
              <label class="form-label">
                <span class="me-1">🐾</span> เกรด (Grade)
              </label>
              <select class="form-select space-select" v-model="formData.grade" required>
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
          <button type="button" class="btn btn-outline-light btn-sm px-4" @click="$emit('cancel')">
            ยกเลิก
          </button>
          <button type="submit" class="btn btn-galactic px-4">
            <i class="bi bi-cloud-arrow-up-fill me-1"></i> บันทึกข้อมูล
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
/* ดึงไฟล์ CSS หลักมาใช้ร่วมด้วย */
@import "../../assets/css/course.css";

/* --- สไตล์หน้าต่างป๊อปอัพ (Space Cat Modal) --- */

.modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(2, 6, 23, 0.85); /* มืดแบบอวกาศ */
  backdrop-filter: blur(10px); /* เอฟเฟกต์กระจกฝ้า */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1060;
}

.modal-box {
  width: 92%;
  max-width: 450px; /* ย่อขนาดให้กะทัดรัด */
  background: #0f172a; /* สีพื้นหลังห้องควบคุมยาน */
  border: 2px solid #01cdfe; /* ขอบสีฟ้า Cyan */
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(1, 205, 254, 0.25);
  animation: catJump 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes catJump {
  from { opacity: 0; transform: translateY(40px) scale(0.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.modal-head {
  padding: 18px 24px;
  background: rgba(1, 205, 254, 0.05);
  border-bottom: 1px solid rgba(1, 205, 254, 0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #01cdfe;
  margin: 0;
  text-shadow: 0 0 10px rgba(1, 205, 254, 0.4);
}

.btn-close {
  filter: invert(1) grayscale(100%) brightness(200%); /* ปรับปุ่ม X ให้ขาวสว่าง */
}

.modal-body {
  padding: 24px;
}

.modal-foot {
  padding: 16px 24px;
  background: rgba(15, 23, 42, 0.8);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* --- ส่วนของ Input & Select (แก้ปัญหาตัวหนังสือมองไม่เห็น) --- */

.form-label {
  color: #b967ff; /* สีม่วงนีออน */
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.space-input, .space-select {
  background-color: rgba(2, 6, 23, 0.7) !important;
  border: 1px solid rgba(1, 205, 254, 0.3) !important;
  color: #ffffff !important; /* บังคับตัวหนังสือสีขาว */
  border-radius: 12px;
  padding: 10px 15px;
  transition: all 0.2s;
}

.space-input:focus, .space-select:focus {
  border-color: #ff71ce !important; /* ขอบชมพูตอนคลิก */
  box-shadow: 0 0 12px rgba(255, 113, 206, 0.4) !important;
  background-color: #0f172a !important;
}

/* แก้ไข Dropdown Options ให้มองเห็นชัดเจน */
.space-select option {
  background-color: #1a1b3a !important; /* พื้นหลังสีเข้ม */
  color: #ffffff !important; /* ตัวหนังสือสีขาว */
  padding: 10px;
}

/* ปุ่มบันทึกแบบ Galactic */
.btn-galactic {
  background: linear-gradient(135deg, #01cdfe, #b967ff) !important;
  border: none !important;
  color: white !important;
  font-weight: 600;
  border-radius: 12px;
  transition: all 0.3s;
}

.btn-galactic:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(185, 103, 255, 0.5);
}

.btn-outline-light {
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.2);
}

/* ปรับสี Placeholder */
::placeholder {
  color: rgba(255, 255, 255, 0.2) !important;
  font-size: 0.85rem;
}
</style>