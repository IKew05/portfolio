<script setup>
import { ref, onMounted } from 'vue'
import CourseTable from './course/CourseTable.vue'
import CourseForm from './course/CourseForm.vue'
import GpaSummary from './course/GpaSummary.vue'

const courses = ref([])
const showModal = ref(false)
const isEditing = ref(false)
const currentCourse = ref({ code: '', name: '', credits: 3, grade: 'A' })

const fetchCourses = async () => {
  try {
    const res = await fetch('http://localhost:3000/courses')
    courses.value = await res.json()
  } catch (err) {
    console.error('Error fetching courses:', err)
  }
}

onMounted(fetchCourses)

const openAddModal = () => {
  currentCourse.value = { code: '', name: '', credits: 3, grade: 'A' }
  isEditing.value = false
  showModal.value = true
}

const openEditModal = (course) => {
  currentCourse.value = { ...course }
  isEditing.value = true
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const saveCourse = async (formData) => {
  try {
    const method = isEditing.value ? 'PUT' : 'POST'
    const url = isEditing.value
      ? `http://localhost:3000/courses/${formData.id}`
      : 'http://localhost:3000/courses'

    const payload = { ...formData }
    if (!isEditing.value) delete payload.id

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (res.ok) {
      await fetchCourses()
      closeModal()
    }
  } catch (err) {
    console.error('Error saving course:', err)
  }
}

const deleteCourse = async (id) => {
  if (!confirm('คุณต้องการลบรายวิชานี้ใช่หรือไม่? (Are you sure you want to delete this course?)')) return
  try {
    const res = await fetch(`http://localhost:3000/courses/${id}`, { method: 'DELETE' })
    if (res.ok) await fetchCourses()
  } catch (err) {
    console.error('Error deleting course:', err)
  }
}
</script>

<template>
  <div style="display: flex; flex-direction: column; height: 100%;">
    <!-- Toolbar -->
    <div class="d-flex justify-content-end mb-3 px-4 pt-4">
      <button class="btn btn-primary btn-sm" @click="openAddModal">
        <i class="bi bi-plus-circle me-1"></i> เพิ่มวิชา
      </button>
    </div>

    <!-- ส่วนตารางรายวิชา -->
    <div class="px-4">
      <CourseTable
        :courses="courses"
        @edit="openEditModal"
        @delete="deleteCourse"
      />
    </div>

    <!-- ส่วนสรุปเกรดเฉลี่ย -->
    <GpaSummary :courses="courses" style="margin-top: auto;" />


    <!-- ส่วนฟอร์มเพิ่ม/แก้ไขวิชา -->
    <CourseForm
      v-if="showModal"
      :model-value="currentCourse"
      :is-editing="isEditing"
      @save="saveCourse"
      @cancel="closeModal"
    />
  </div>
</template>
