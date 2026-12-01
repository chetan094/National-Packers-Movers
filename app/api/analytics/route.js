import { createAnalyticsEvent } from '@/lib/supabase';
import { NextResponse } from 'next/server';
import { consumeRateLimit } from '@/lib/rateLimit';
import { getClientIp, isPrivateOrReservedIp } from '@/lib/security';

export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const rateCheck = consumeRateLimit(`analytics:${ip}`, 120, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
    }

    // Parse and validate request body
    const body = await req.json();
    if (!body || typeof body !== 'object' || typeof body.event_type !== 'string' || typeof body.page_path !== 'string' || typeof body.session_id !== 'string') {
      return NextResponse.json({ error: 'Invalid analytics payload' }, { status: 400 });
    }

    const userAgent = req.headers.get('user-agent') || '';
    
    // Basic regex classification for user device types
    let deviceType = 'desktop';
    if (/Mobi|Android|iPhone|webOS/i.test(userAgent)) {
      deviceType = 'mobile';
    } else if (/iPad|Tablet/i.test(userAgent)) {
      deviceType = 'tablet';
    }
    
    // Check Vercel location headers first
    const vercelCity = req.headers.get('x-vercel-ip-city') || '';
    const vercelRegion = req.headers.get('x-vercel-ip-country-region') || '';
    const vercelCountry = req.headers.get('x-vercel-ip-country') || '';
    
    let location = 'Unknown';
    if (vercelCity || vercelRegion) {
      location = `${vercelCity}${vercelCity && vercelRegion ? ', ' : ''}${vercelRegion}${vercelCountry ? ` (${vercelCountry})` : ''}`.slice(0, 120);
    } else if (!isPrivateOrReservedIp(ip)) {
      // Fallback: Query public geolocation lookup only with verified public IP
      try {
        const geoRes = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}`, { signal: AbortSignal.timeout(2000) });
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          if (geoData.status === 'success') {
            location = `${geoData.city}, ${geoData.regionName || geoData.region} (${geoData.countryCode})`.slice(0, 120);
          }
        }
      } catch (e) {
        console.error('IP Geolocation error:', e);
      }
    } else {
      location = 'Localhost';
    }
    
    // Save record to database with bounded string sizes
    await createAnalyticsEvent({
      event_type: body.event_type.trim().slice(0, 50),
      event_name: typeof body.event_name === 'string' ? body.event_name.trim().slice(0, 200) : null,
      page_path: body.page_path.trim().slice(0, 300),
      session_id: body.session_id.trim().slice(0, 100),
      referrer: typeof body.referrer === 'string' ? body.referrer.trim().slice(0, 500) : null,
      device_type: deviceType,
      ip_address: ip,
      visitor_location: location
    });
    
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error('Error inserting analytics event:', err);
    return NextResponse.json({ error: 'Failed to record analytics event' }, { status: 500 });
  }
}
