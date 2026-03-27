import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const timestamp = new Date().toISOString();
    
    // Flatten data to an array
    const rowData = [
      timestamp,
      data.language || '',
      data.playerName || '',
      data.role || '',
      data.leadTroopType || '',
      Array.isArray(data.joinerTroopType) ? data.joinerTroopType.join(', ') : (data.joinerTroopType || ''),
      data.t5Power || '',
      data.primaryHero || '',
      data.availability || '',
    ];

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (scriptUrl) {
      const response = await fetch(scriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rowData }),
      });

      if (!response.ok) {
        throw new Error('Failed to forward request to Apps Script');
      }
      console.log('Successfully written to Google Sheets via Apps Script');
    } else {
      console.warn('[DEV MODE] GOOGLE_SCRIPT_URL missing. Logging data locally instead:');
      console.log(rowData);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
