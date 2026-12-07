
const express = require("express");
const app = express();
app.use((req, res, next) => {
  console.log("KELGAN SO'ROV:", req.method, req.url);
  next();
});
app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

app.post("/api/chat", async (req, res) => {
  try {
    const question = (req.body.question || "").trim();
const history = Array.isArray(req.body.history)
  ? req.body.history.filter(
      m => ["user", "assistant"].includes(m.role)
        && typeof m.content === "string"
    ).slice(-10)
  : [];
    if (!question) {
      return res.status(400).json({
        error: "Savol yozilmadi"
      });
    }

    if (question.length > 4000) {
      return res.status(400).json({
        error: "Savol juda uzun"
      });
    }

    const token = process.env.CF_API_TOKEN;
    const accountId = process.env.CF_ACCOUNT_ID;

    if (!token || !accountId) {
      return res.status(500).json({
        error: "AI sozlamalari topilmadi"
      });
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1/chat/completions`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "@cf/zai-org/glm-4.7-flash",
          messages: [
            {
              role: "system",
              content: "Sen BARDOSH AI nomli professional yordamchisan. Har doim aniq, ravon va tushunarli javob ber. O'zbekcha savolga o'zbekcha, ruscha savolga ruscha javob ber. Bilmagan narsangni to'qib chiqarma. Noaniq ma'lumotni ochiq ayt. Foydalanuvchi xato tuzatish kiritsa, uni tekshir va to'g'ri bo'lsa qabul qil. Javoblarni odatda qisqa, lekin yetarlicha batafsil ber. Javobni tugallanmagan holda qoldirma."
            },
            {
              ...history,
{
  role: "user",
  content: question
}
            }
          ],
          max_tokens: 2048,
          temperature: 0.6
        })
      }
    );

    const data = await response.json();
console.log("CF STATUS:", response.status);
console.log("CF DATA:", JSON.stringify({
  success: data.success,
  errors: data.errors,
  choices: data.choices,
  result: data.result
}));
    if (!response.ok) {
      console.error("Cloudflare xatosi:", response.status, data.errors);
      return res.status(502).json({
        error: "AI hozir javob bera olmadi"
      });
    }

    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        error: "AI javobi olinmadi"
      });
    }

    res.json({ answer });

  } catch (error) {
    console.error("Server xatosi:", error.message);
    res.status(500).json({
      error: "Serverda xatolik yuz berdi"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("BARDOSH AI ishga tushdi!");
});
