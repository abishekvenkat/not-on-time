# not on time

A deliberate rejection of precision culture.

## About

**not on time** is a web app that tells you the time - but approximately. In a world obsessed with exact timestamps and second-by-second tracking, this app embraces approximation.

Time doesn't need to be measured in minutes and seconds to be useful. Sometimes "5 something PM" or "almost 6 PM" is all the information you need. This app respects your attention and doesn't demand precision when approximation will do.

Inspired by natural language and human perception, it tells you the time the way you might casually tell a friend - with phrases that feel right, not with digits that demand exactness.

## Features

- Clean, minimal interface displaying approximate time in IBM Plex Mono
- Simple time approximations
- No exact minutes displayed anywhere
- API endpoint at `/api/time` returning JSON format
- Uses browser time

## API

Get the current approximate time via a simple GET request.

**Endpoint:** `GET /api/time`

**Query Parameters:**
- `tz` (optional): IANA timezone identifier (e.g., `America/New_York`, `Europe/London`, `Asia/Tokyo`)
  - If not provided, uses server time
  - If invalid, falls back to server time

**Sample Requests:**

Default (server timezone):
```bash
curl https://notontime.vercel.app/api/time
```

With specific timezone:
```bash
curl https://notontime.vercel.app/api/time?tz=America/New_York
curl https://notontime.vercel.app/api/time?tz=Europe/London
curl https://notontime.vercel.app/api/time?tz=Asia/Kolkata
```

**Sample Response:**
```json
{
  "time": "5 something PM"
}
```

or

```json
{
  "time": "almost 6 PM"
}
```

## Related

Check out [monodial](https://monodial.vercel.app) for another take on time display.

## Tech Stack

Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.
