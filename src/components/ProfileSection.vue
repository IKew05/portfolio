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

const gpaColor = computed(() => {
  const g = parseFloat(gpa.value)
  if (g >= 3.5) return '#10b981'
  if (g >= 3.0) return '#3b82f6'
  if (g >= 2.5) return '#06b6d4'
  if (g >= 2.0) return '#f59e0b'
  return '#ef4444'
})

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

// === Lifecycle ===
onMounted(() => {
  fetchProfile()
  fetchCourses()
})
</script>

<template>
  <div v-if="profile" class="profile-section">
    <!-- Toolbar -->
    <div v-if="!isEditing" class="d-flex justify-content-end mb-4">
      <button class="btn btn-outline-primary btn-sm" @click="isEditing = true">
        <i class="bi bi-pencil me-1"></i> แก้ไขข้อมูล
      </button>
    </div>

    <!-- Display Mode -->
    <ProfileDisplay v-if="!isEditing" :profile="profile" />

    <!-- Edit Mode -->
    <ProfileForm
      v-else
      :model-value="profile"
      @save="saveProfile"
      @cancel="isEditing = false"
    />

    <!-- GPA Only -->
    <div v-if="courses.length > 0" class="gpa-badge-section mt-4">
      <div class="gpa-badge" :style="{ borderColor: gpaColor + '40' }">
        <div class="gpa-icon" :style="{ background: gpaColor + '18', color: gpaColor }">
          <i class="bi bi-graph-up-arrow"></i>
        </div>
        <div class="gpa-info">
          <span class="gpa-label">เกรดเฉลี่ยสะสม (GPA)</span>
          <span class="gpa-value" :style="{ color: gpaColor }">{{ gpa }}</span>
        </div>
        <span class="gpa-max">/ 4.00</span>
      </div>
    </div>
  </div>

  <!-- Loading State -->
  <div v-else class="text-center py-5">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>

</template>


<style scoped>
.profile-section {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

.gpa-badge-section {
  border-top: 1px solid #e2e8f0;
  padding-top: 20px;
}

.gpa-badge {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.gpa-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  flex-shrink: 0;
}

.gpa-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.gpa-label {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 500;
}

.gpa-value {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1;
}

.gpa-max {
  font-size: 0.85rem;
  color: #94a3b8;
  margin-left: auto;
  font-weight: 500;
}
</style>
