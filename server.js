const question = req.body.question;

    if (!question) {
      return res.status(400).json({
        error: "Savol yozilmadi"
      });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Sen BARDOSH AI nomli o'zbek tilida javob beradigan aqlli yordamchisan."
        },
        {
          role: "user",
          content: question
        }
      ]
    });

    res.
