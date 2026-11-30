
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/api/chat", (req, res) => {
  const question = (req.body.question || "").toLowerCase().trim();

  if (!question) {
    return res.status(400).json({
      error: "Savol yozilmadi"
    });
  }

  let answer;

  if (question.includes("salom")) {
    answer = "Assalomu alaykum! Men BARDOSH AI. Sizga qanday yordam beray?";
  } else if (question.includes("isming")) {
    answer = "Mening ismim BARDOSH AI. Men sizning aqlli yordamchingizman.";
  } else if (question.includes("nima qila olasan")) {
    answer = "Men hozircha suhbatlashish va ayrim savollarga javob berish imkoniyatiga egaman.";
  } else if (question.includes("rahmat")) {
    answer = "Arzimaydi! BARDOSH AI doimo yordam berishga tayyor.";
  } else if (question.includes("yaxshimisan")) {
    answer = "Rahmat! Men ishlashga tayyorman. Siz-chi?";
  } else if (question.includes("kim yaratgan")) {
    answer = "Men BARDOSH AI loyihasiman. Meni siz yaratmoqdasiz!";
  } else {
    answer = "Savolingizni qabul qildim. Hozircha demo rejimda ishlayman. Tez orada imkoniyatlarim kengayadi!";
  }

  res.json({ answer });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("BARDOSH AI ishga tushdi!");
});
