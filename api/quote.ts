import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    name, email, phone, country, city,
    runnersCount, companionsCount, rooms, checkIn, checkOut, nights, people
  } = req.body;

  // Forward to Google Apps Script if configured (for logging/email)
  const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (googleScriptUrl) {
    try {
      await fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email, phone, country, city,
          runners: runnersCount,
          companions: companionsCount,
          rooms, checkIn, checkOut, nights,
          people,
          timestamp: new Date().toISOString()
        })
      });
    } catch (error) {
      console.error('Google Script Error:', error);
    }
  }

  return res.json({ success: true });
}
