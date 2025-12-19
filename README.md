# ทดสอบอย่างรวดเร็วสำหรับ API จำลอง `/users`

คำสั่ง (Windows `cmd`):

1. ติดตั้งส่วนประกอบที่จำเป็น:

```bash
npm install
```

2. เริ่มเซิร์ฟเวอร์:

```bash
npm start
```

3. ตัวอย่างคำขอ (ใช้ PowerShell/cmd หรือ Postman):

รับหน้าแรก:

```bash
curl http://localhost:3000/users
```

ค้นหา `user 2` (เข้ารหัส URL หรือใส่เครื่องหมายคำพูดตามต้องการ):

```bash
curl "http://localhost:3000/users?search=User%202"
```

รับหน้าสอง:

```bash
curl "http://localhost:3000/users?page=2"
```

หมายเหตุ:
- เซิร์ฟเวอร์เป็นแบบจำลองขั้นต่ำที่ใช้หน่วยความจำภายใน ชุดข้อมูลนี้ไม่จำเป็นต้องใช้ฐานข้อมูล
- สำหรับการทดสอบอัตโนมัติ โปรดพิจารณาเพิ่ม `supertest` + `mocha`/`jest`