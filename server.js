const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// واجهة مرئية تفاعلية تظهر للمستخدم عند الدخول على الرابط المحلي
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: Arial; text-align: center; margin-top: 50px; background-color: #f8fafc; padding: 40px; border-radius: 10px;">
      <h1 style="color: #2563EB;">TaskFlow Pro System</h1>
      <p style="color: #64748B; font-size: 18px;">النظام يعمل بنجاح وجاهز لاستقبال مهامك البرمجية!</p>
      <div style="margin-top: 20px; padding: 15px; background: #e2e8f0; display: inline-block; border-radius: 5px;">
        <b>الحالة:</b> نشط ويعمل (Active)
      </div>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
