const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// ตัวอย่างผู้ใช้ในหน่วยความจำเพื่อจำลองฐานข้อมูล
const sampleUsers = [];
for (let i = 1; i <= 30; i++) {
  sampleUsers.push({
    id: i,
    name: `User ${i}`,
    phone: `080000${String(i).padStart(4, '0')}`
  });
}

function queryUsers(search, limit, offset) {
  const s = (search || '').toLowerCase();
  const filtered = sampleUsers.filter(u =>
    u.name.toLowerCase().includes(s) || u.phone.includes(s)
  );
  return filtered.slice(offset, offset + limit);
}

app.get('/users', (req, res) => {
  const search = req.query.search || '';
  const page = parseInt(req.query.page) || 1;

  const limit = 10;
  const offset = (page - 1) * limit;

  const users = queryUsers(search, limit, offset);

  res.json({
    data: users,
    page: page
  });
});

app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
