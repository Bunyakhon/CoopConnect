---
name: coopconnect-workflow
description: Use for scoped development and handoff in the CoopConnect repository.
---

# CoopConnect workflow

1. อ่าน `AGENTS.md`, `docs/HANDOFF.md` และการ์ดบน board `coopconnect` ที่ได้รับมอบหมาย ตรวจ Git Status และไล่ Source/callers ก่อนแก้ ยืนยันว่า workspace เป็น CoopConnect ไม่ใช่ CWIE-IT-CoopConnect
2. ใช้ Ponytail Full แก้เฉพาะไฟล์ที่ได้รับมอบหมายด้วยวิธีเล็กที่สุดที่ครบ รักษางานเดิม ไม่เพิ่ม abstraction/dependencies/งานนอก Requirement และไม่ใช้ `fitm-intern-workflow`
3. ใช้ Docker สำหรับ npm และการพัฒนา Application ไม่แก้ Database, Docker, Environment Variables หรือ Authentication และไม่รัน SQL/Migration หากไม่มี Owner อนุมัติ ไม่ Commit หรือ Push โดยไม่ได้รับอนุญาต
4. Developer ตรวจ Build และ Type Check ของงานตนเองตามขอบเขตที่อนุมัติ บันทึกผลจริง พร้อมขอบเขต ไฟล์ที่เปลี่ยน Contract ข้อจำกัด และสิ่งที่รออนุมัติ
5. ใช้ `SOURCE COMPLETE — PENDING QA` เมื่อพัฒนาครบ ส่งต่อ Owner และ ChatGPT ภายนอก Hermes ห้ามสร้างหรือรับงาน QA และห้ามประกาศ QA PASS หรือ MANUAL ACCEPTED แทน Owner หยุดหลังส่งมอบ
