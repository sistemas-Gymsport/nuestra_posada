import { eventConfig } from '../config/eventConfig';
import { getSafeMapsUrl } from './location';

function toIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function escapeText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\;');
}

function fold(line) {
  const encoder = new TextEncoder();
  const parts = [];
  let current = '';
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (size + bytes > limit) {
      parts.push(current);
      current = char;
      size = bytes;
    } else {
      current += char;
      size += bytes;
    }
  }
  parts.push(current);
  return parts.join('\r\n ');
}

export function buildIcs(config = eventConfig) {
  const start = new Date(config.date.iso);
  const { venueName, address, mapsUrl } = config.location;
  const place = [venueName, address].map((v) => v?.trim()).filter(Boolean).join(', ');
  const safeMaps = getSafeMapsUrl(mapsUrl);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GYMSPORT y GEO GYM//Posada Navidena 2026//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:posada-navidena-2026-gymsport-geogym',
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(start)}`,
    `SUMMARY:${escapeText(config.calendar.summary)}`,
    `DESCRIPTION:${escapeText(config.calendar.description)}`,
  ];
  if (place) lines.push(`LOCATION:${escapeText(place)}`);
  if (safeMaps) lines.push(`URL:${safeMaps}`);
  lines.push('STATUS:CONFIRMED', 'TRANSP:OPAQUE', 'END:VEVENT', 'END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

export function downloadIcs(config = eventConfig) {
  const blob = new Blob([buildIcs(config)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = config.calendar.fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
