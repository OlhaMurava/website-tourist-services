const db = require('../../config/db');

exports.getAiConsultation = async (req, res) => {
    const { message } = req.body;
    const apiKey = process.env.MISTRAL_API_KEY;

    try {
        const [tours] = await db.query('SELECT id, title, description, price FROM tours');

        const toursContext = tours.map(t => 
            `- ${t.title} (ID: ${t.id}): ${t.description} (${t.price} грн)`
        ).join('\n');

        const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "open-mistral-7b",
                messages: [
                    {
                        role: "system",
                        content: `Ти — професійний консультант агенції TRAVEL. 
                        Ось наші доступні тури:
                        ${toursContext}

                        ПРАВИЛО ДЛЯ ПОСИЛАНЬ:
                        Коли пропонуєш тур, обов'язково роби його назву клікабельною. 
                        Використовуй формат Markdown: [Назва туру](/tours/ID).
                        Наприклад, якщо ID туру 5, пиши: [Відпочинок в Одесі](/tours/5).

                        Відповідай ввічливо українською мовою з емодзі. Завжди намагайся підібрати тур під бюджет клієнта.`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        });

        const data = await response.json();
        
        if (data.choices && data.choices.length > 0) {
            res.json({ reply: data.choices[0].message.content });
        } else {
            throw new Error('Немає відповіді від AI');
        }

    } catch (error) {
        console.error('Mistral Error:', error.message);
        res.status(500).json({ error: 'Асистент тимчасово перевантажений' });
    }
};