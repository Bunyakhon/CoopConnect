# CoopConnect — Handoff

## สถานะปัจจุบัน

- ขอบเขต: ตั้งทีม Hermes เท่านั้น ยังไม่เริ่มงาน Application
- Baseline ที่ตรวจตอนเริ่มตั้งทีม: branch `main`, HEAD `bccb6e6`; โครงสร้าง Application ที่ Owner เตรียมไว้ยังเป็น untracked
- ทีม: default ประสานงาน, codex2 ดูแล Backend/Database/API/Security, codex3 ดูแล Frontend/UI/UX; บอร์ด `coopconnect`, Project slug `coopconnect-new`, workspace แบบ `dir:`
- Build, Type Check, Health Checks และ Manual Acceptance ของ Application ไม่ได้รันในรอบตั้งทีม
- QA: Owner และ ChatGPT ภายนอก Hermes เท่านั้น ยังไม่มีการส่งมอบ Source หรือขอ Manual Acceptance ในรอบนี้

## เมื่อส่งมอบงานพัฒนา

แทนที่สถานะปัจจุบันด้วย Task ID, Git baseline, ขอบเขตและไฟล์ที่แก้, Contract, หลักฐาน Build/Type Check ของ Developer, สิ่งที่ไม่ได้ตรวจ, blockers และการอนุมัติที่ต้องรอ ใช้ `SOURCE COMPLETE — PENDING QA` เมื่อ Source ครบ และบันทึก `MANUAL ACCEPTED` เฉพาะเมื่อ Owner แจ้งผลอนุมัติ ไม่เริ่มงานถัดไปเอง
