# CoopConnect

กฎนี้ใช้กับ `Bunyakhon/CoopConnect` เท่านั้น ไม่ใช่ CWIE-IT-CoopConnect ห้ามนำ Architecture, Database Schema, Migration, Business Rules, Backlog หรือผล Acceptance เดิมมาใช้โดยอัตโนมัติ

## ทีมและ Workspace

- `default`: วางแผน แบ่งงาน ประสานงาน และส่งมอบผ่าน Kanban ไม่รับงานเขียน Application เป็นหลัก
- `codex2`: Backend, Database Design, API และ Security
- `codex3`: Frontend และ UI/UX ใช้ `ui-ux-pro-max`, `ui-styling`, `design-system`, `brand` ตามงาน
- ทุก Profile ใช้ Ponytail Full และ Project-local `coopconnect-workflow` ไม่ใช้ `fitm-intern-workflow` หาก Skill ที่ต้องใช้ยังโหลดไม่ได้ให้แจ้ง Owner ไม่ข้าม Trust gate
- ใช้ board `coopconnect` และ Project slug `coopconnect-new` ใน Profile ของผู้รับ ระบุ `--workspace "dir:<repo-root>"` ทุกครั้ง วางขอบเขตไฟล์ที่แก้ได้และไม่ให้ผู้เขียนทำงานทับกัน ไม่ใช้ board `cwie`, workspace หรือ Project ID เดิม

## การพัฒนา

- ตรวจ Git Status, Source, callers และข้อกำหนดก่อนแก้ รักษางานเดิมและแก้เฉพาะไฟล์ที่ได้รับมอบหมาย ใช้ทางแก้เล็กที่สุดที่ครบ ไม่เพิ่ม dependency, abstraction, ตาราง, audit, history, snapshot, workflow หรือ guard โดยไม่มี Requirement
- Frontend: Vue 3, TypeScript, Vite, PrimeVue 4, Pinia, Vue Router, Axios, Zod, Lucide และ CSS Design System; Backend: Node.js 24, TypeScript, Express 5, Sequelize 6, PostgreSQL 16; NLP: ใช้ Source FastAPI ที่มีใน repo นี้
- ใช้ Docker สำหรับ npm และการพัฒนา Application ไม่ติดตั้ง npm dependencies บน Windows โดยตรง ไม่แก้ Docker, Environment Variables หรือ Authentication โดยไม่ได้รับอนุญาต
- อธิบายหน้าที่ของตารางและความสัมพันธ์ให้ Owner พิจารณาก่อนสร้าง ไม่แก้ Database หรือรัน SQL/Migration โดยไม่ได้รับอนุญาต ห้ามรัน Migration อัตโนมัติ และห้าม `sequelize.sync({ force: true })` / `sequelize.sync({ alter: true })`
- ไม่ Commit, Push, ใช้อินเทอร์เน็ต หรือติดตั้ง Dependencies โดยไม่ได้รับอนุญาต ไม่อ่านหรือเปิดเผย Credentials, Tokens และ Secrets

## ส่งมอบ

- Developers ตรวจ Build และ Type Check ของงานตนเองตามขอบเขตที่อนุมัติผ่าน Docker และรายงานคำสั่งกับผลจริง ถ้าไม่ได้รันให้ระบุว่าไม่ได้รัน การตรวจนี้ไม่ใช่ QA Acceptance
- ส่ง Scope, ไฟล์, Contract, หลักฐาน, Blockers และสิ่งที่ต้องอนุมัติที่ `docs/HANDOFF.md` ด้วยสถานะ `SOURCE COMPLETE — PENDING QA` เมื่อ Source ครบจริง
- QA/Code Review/Integration Review เป็นของ Owner และ ChatGPT ภายนอก Hermes เท่านั้น ห้าม Profiles สร้าง รับ หรือมอบงาน QA และห้ามสร้าง QA Agent/Subagent ห้ามประกาศ `QA PASS` หรือ `MANUAL ACCEPTED` แทน Owner
- Owner อนุมัติ `MANUAL ACCEPTED` เท่านั้น เมื่อส่งมอบแล้วให้หยุดรอ ไม่เริ่ม Requirement ถัดไปเอง
