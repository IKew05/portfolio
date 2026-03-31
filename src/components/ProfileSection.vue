<script setup>
import { ref, computed, onMounted } from 'vue'
import ProfileDisplay from './profile/ProfileDisplay.vue'
import ProfileForm from './profile/ProfileForm.vue'

// === State ===
const profile = ref(null)
const courses = ref([])
const isEditing = ref(false)

const gradePoints = { 'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0 }
const creditCourses = computed(() => courses.value.filter(c => gradePoints[c.grade] !== undefined))
const totalCredits = computed(() => creditCourses.value.reduce((s, c) => s + Number(c.credits), 0))
const totalGradePoints = computed(() => creditCourses.value.reduce((s, c) => s + gradePoints[c.grade] * Number(c.credits), 0))
const gpa = computed(() => totalCredits.value === 0 ? '0.00' : (totalGradePoints.value / totalCredits.value).toFixed(2))

// === Emits ===
const emit = defineEmits(['update'])

// === Methods ===
const fetchProfile = async () => {
  try {
    const res = await fetch('http://localhost:3000/profile')
    profile.value = await res.json()
  } catch (err) {
    console.error('Error fetching profile:', err)
  }
}

const fetchCourses = async () => {
  try {
    const res = await fetch('http://localhost:3000/courses')
    courses.value = await res.json()
  } catch (err) {
    console.error('Error fetching courses:', err)
  }
}

const saveProfile = async (formData) => {
  try {
    const res = await fetch('http://localhost:3000/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    if (res.ok) {
      profile.value = await res.json()
      isEditing.value = false
      emit('update', profile.value)
    }
  } catch (err) {
    console.error('Error saving profile:', err)
  }
}

onMounted(() => {
  fetchProfile()
  fetchCourses()
})
</script>

<template>
  <div v-if="profile" class="profile-section space-card">
    <div v-if="!isEditing" class="d-flex justify-content-end mb-3">
      <button class="btn btn-neon-command" @click="isEditing = true">
        <i class="bi bi-pencil-square me-2"></i>แก้ไขข้อมูลส่วนบุคคล
      </button>
    </div>

    <transition name="warp" mode="out-in">
      <ProfileDisplay v-if="!isEditing" :profile="profile" />
      <ProfileForm
        v-else
        :model-value="profile"
        @save="saveProfile"
        @cancel="isEditing = false"
      />
    </transition>
  </div>

  <div v-else class="space-loader text-center py-5">
    <div class="spinner-galactic"></div>
    <p class="loading-text">ACCESSING DATABASE...</p>
  </div>
</template>

<style scoped>
@import "../assets/css/profile.css";

/* --- ปรับแต่งปุ่มแก้ไขให้นีออนชัดเจน --- */
.btn-neon-command {
  background: rgba(1, 205, 254, 0.1);
  border: 2px solid #01cdfe; /* กรอบสีฟ้า Cyan ชัดเจน */
  color: #ffffff; /* ตัวหนังสือขาวชัด */
  font-size: 0.9rem;
  font-weight: 700;
  padding: 10px 24px;
  border-radius: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px rgba(1, 205, 254, 0.3), inset 0 0 5px rgba(1, 205, 254, 0.2);
}

.btn-neon-command:hover {
  background: #01cdfe;
  color: #020617; /* สลับสีให้เด่นตอน Hover */
  box-shadow: 0 0 25px #01cdfe;
  transform: translateY(-2px);
}

.space-card {
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(1, 205, 254, 0.2);
  border-radius: 20px;
  padding: 25px;
  backdrop-filter: blur(15px);
}

/* Warp Transition */
.warp-enter-active, .warp-leave-active { transition: all 0.3s; }
.warp-enter-from { opacity: 0; transform: scale(0.98); }
.warp-leave-to { opacity: 0; transform: scale(1.02); }
</style>