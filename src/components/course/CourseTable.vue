<script setup>
defineProps({
  courses: {
    type: Array,
    required: true
  }
})

defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="table-responsive">
    <table class="table table-hover table-striped mb-0">
      <thead class="table-light">
        <tr>
          <th>รหัสวิชา</th>
          <th>ชื่อวิชา</th>
          <th>หน่วยกิต</th>
          <th>เกรด</th>
          <th class="text-end">จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="course in courses" :key="course.id">
          <td>{{ course.code }}</td>
          <td>{{ course.name }}</td>
          <td>{{ course.credits }}</td>
          <td>
            <span :class="['badge', {
              'bg-success': course.grade === 'A' || course.grade === 'B+' || course.grade === 'S',
              'bg-primary': course.grade === 'B' || course.grade === 'C+',
              'bg-warning text-dark': course.grade === 'C' || course.grade === 'D+' || course.grade === 'I',
              'bg-danger': course.grade === 'D' || course.grade === 'F',
              'bg-secondary': course.grade === 'W' || course.grade === 'U'
            }]">
              {{ course.grade }}
            </span>
          </td>
          <td class="text-end">
            <button class="btn btn-sm btn-outline-primary me-2" @click="$emit('edit', course)">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', course.id)">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
        <tr v-if="courses.length === 0">
          <td colspan="5" class="text-center py-4 text-muted">
            ยังไม่มีข้อมูลรายวิชา (No courses added yet)
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
