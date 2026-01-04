export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).end("Method Not Allowed");
    }

    // Simple protection key
    if (req.headers["x-key"] !== process.env.API_KEY) {
        return res.status(403).end("Forbidden");
    }

    await fetch(process.env.DISCORD_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body)
    });

    res.status(204).end();
}
