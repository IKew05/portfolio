## 📁 โปรเจกต์ Portfolio (Vue 3 + Vite)
เทมเพลตนี้เป็นจุดเริ่มต้นสำหรับการพัฒนาเว็บไซต์ด้วย Vue 3 ที่ทำงานร่วมกับ Vite

### 🛠️ 1. การตั้งค่าโปรแกรมและเครื่องมือ (Recommended Setup)

**โปรแกรมเขียนโค้ด (IDE)**
* แนะนำให้ใช้ **[VS Code](https://code.visualstudio.com/)**
* ติดตั้งส่วนเสริม **[Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)** * *หมายเหตุ: หากคุณมีส่วนเสริม Vetur อยู่ แนะนำให้ปิดการใช้งาน (Disable) เพื่อไม่ให้ทำงานซ้อนทับกัน*

**เบราว์เซอร์ (Browser)**
* **สำหรับ Chrome, Edge, Brave (Chromium-based):**
    * ติดตั้ง [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
    * [เปิดการใช้งาน Custom Object Formatter ใน Chrome DevTools](http://bit.ly/object-formatters)
* **สำหรับ Firefox:**
    * ติดตั้ง [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
    * [เปิดการใช้งาน Custom Object Formatter ใน Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

---

### 🚀 2. คำสั่งสำหรับรันโปรเจกต์ (Commands)

**การติดตั้งแพ็กเกจเริ่มต้น (Project Setup)**
รันคำสั่งนี้เพียงครั้งแรกหลังจากนำโปรเจกต์ลงมาที่เครื่อง เพื่อติดตั้งไลบรารีทั้งหมดที่จำเป็น:
```bash
npm install
```

**การรันโหมดพัฒนาและฐานข้อมูลจำลอง (Development & Hot-Reload)**
รันคำสั่งด้านล่างนี้เพื่อเปิดหน้าเว็บและใช้งานระบบ Hot-Reload:
```bash
npm run dev
```
เนื่องจากโปรเจกต์นี้มีการใช้ Mock API ด้วย JSON Server คุณต้องติดตั้งและรันเซิร์ฟเวอร์ฐานข้อมูลแยกอีกหนึ่งหน้าต่าง (Terminal) ด้วยคำสั่งนี้:
```bash
npm install json-server
npx json-server --watch data/db.json
```

**การสร้างไฟล์สำหรับใช้งานจริง (Production Build)**
เมื่อพัฒนาเสร็จแล้ว รันคำสั่งนี้เพื่อคอมไพล์และบีบอัดไฟล์ (Minify) สำหรับเตรียมนำไปอัปโหลดขึ้นโฮสติ้ง:
```bash
npm run build
```

---

### ⚙️ 3. การตั้งค่าเพิ่มเติม (Configuration)
หากต้องการปรับแต่งการทำงานของ Vite สามารถดูเอกสารอ้างอิงได้ที่ [Vite Configuration Reference](https://vite.dev/config/)

---
"# JS" 
