# Titan Club — نادي رياضي

صفحة نادي رياضي عربية مع المدربين والأسعار وجدول الحصص وحجز تجربة.

## Live demo

[https://titan-club-pages-1.vercel.app](https://titan-club-pages-1.vercel.app)

## Local run

This is a static frontend project. Run it with:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Review notes

The project is organized as a static frontend snapshot of the deployed experience. Before production use, replace demo contact details and claims, validate all forms on a server, and keep authentication and authorization outside client-side code. Do not commit API keys, passwords, personal records, or service-role credentials.

## Improvements to continue

The next engineering step is to split any remaining inline CSS and JavaScript, add automated checks for forms and responsive states, and document deployment environment variables without including their values.
