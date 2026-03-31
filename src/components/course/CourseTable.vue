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
  <div class="table-wrap">
    <table class="course-table">
      <thead>
        <tr>
          <th>รหัสวิชา</th>
          <th>ชื่อวิชา</th>
          <th class="text-center">หน่วยกิต</th>
          <th class="text-center">เกรด</th>
          <th class="text-end">จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <!-- มีข้อมูล -->
        <tr v-for="course in courses" :key="course.id" class="course-row">
          <td class="td-code">{{ course.code }}</td>
          <td class="td-name">{{ course.name }}</td>
          <td class="text-center td-credits">{{ course.credits }}</td>
          <td class="text-center">
            <span :class="['grade-label', `grade-${course.grade.replace('+', 'plus')}`]">
              {{ course.grade }}
            </span>
          </td>
          <td class="text-end td-actions">
            <button class="btn-icon btn-edit" @click="$emit('edit', course)" title="แก้ไข">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn-icon btn-delete" @click="$emit('delete', course.id)" title="ลบ">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>

        <!-- ไม่มีข้อมูล -->
        <tr v-if="courses.length === 0">
          <td colspan="5" class="empty-state">
            <div class="empty-inner">
              <span class="empty-icon">🐾</span>
              <p class="empty-title">ยังไม่มีรายวิชา</p>
              <p class="empty-sub">กดปุ่ม "เพิ่มวิชา" เพื่อเริ่มต้น</p>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
/* ─────────────────────────────────────────────
   CourseTable.vue — Space Cat theme
───────────────────────────────────────────── */

.table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.course-table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'Sarabun', sans-serif;
  font-size: 0.9rem;
}

/* ── Head ── */
.course-table thead tr {
  border-bottom: 2px solid rgba(255, 113, 206, 0.35);
}

.course-table thead th {
  padding: 13px 16px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #ff71ce;
  background: rgba(185, 103, 255, 0.07);
  white-space: nowrap;
}

/* ── Body rows ── */
.course-row {
  border-bottom: 1px solid rgba(1, 205, 254, 0.07);
  transition: all 0.25s cubic-bezier(0.23, 1, 0.32, 1);
}

.course-row:last-child {
  border-bottom: none;
}

.course-row:hover {
  background: rgba(1, 205, 254, 0.06);
  box-shadow: inset 4px 0 0 #01cdfe;
}

.course-table tbody td {
  padding: 14px 16px;
  color: #e2e8f0;
  vertical-align: middle;
}

/* รหัสวิชา */
.td-code {
  font-family: 'Courier New', Courier, monospace;
  color: #01cdfe;
  letter-spacing: 1px;
  font-size: 0.85rem;
  white-space: nowrap;
}

/* ชื่อวิชา */
.td-name {
  color: #f1f5f9;
  font-weight: 500;
}

/* หน่วยกิต */
.td-credits {
  color: #b967ff;
  font-weight: 600;
}

.text-center { text-align: center; }
.text-end    { text-align: right;  }

/* ── Action buttons ── */
.td-actions { white-space: nowrap; }

.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px; height: 32px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s;
  margin-left: 6px;
}

.btn-edit {
  border-color: rgba(1, 205, 254, 0.3);
  color: #01cdfe;
}
.btn-edit:hover {
  background: rgba(1, 205, 254, 0.12);
  border-color: #01cdfe;
  transform: translateY(-1px);
}

.btn-delete {
  border-color: rgba(255, 79, 129, 0.3);
  color: #ff4f81;
}
.btn-delete:hover {
  background: rgba(255, 79, 129, 0.12);
  border-color: #ff4f81;
  transform: translateY(-1px);
}

/* ── Empty state ── */
.empty-state {
  padding: 52px 16px;
}

.empty-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.empty-icon {
  font-size: 2rem;
  opacity: 0.35;
  animation: floatPaw 3s ease-in-out infinite;
}

@keyframes floatPaw {
  0%, 100% { transform: translateY(0);    }
  50%       { transform: translateY(-6px); }
}

.empty-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #475569;
  margin: 0;
}

.empty-sub {
  font-size: 0.8rem;
  color: #334155;
  margin: 0;
}

/* ── Responsive ── */
@media (max-width: 480px) {
  .course-table thead th,
  .course-table tbody td {
    padding: 10px 10px;
    font-size: 0.8rem;
  }

  .td-name {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>