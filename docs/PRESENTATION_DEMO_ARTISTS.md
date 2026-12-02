# IndiFolks presentation demo artists

Run this only against the presentation/demo database. It creates or refreshes three fictional, clearly presentation-only artist accounts with representative Indian cultural stock imagery and sample reviews.

From the repository root:

```powershell
cd backend
npm install
node scripts/seed-demo-artists.js
```

The script reads `MONGODB_URI` from `backend/.env`. It uses the demo password `Demo@123` by default; to choose another password for all three demo accounts, set `DEMO_ARTIST_PASSWORD` before running it.

| Fictional artist | Login email | Art form | Location |
|---|---|---|---|
| Ananya Iyer | ananya.iyer.demo@example.com | Bharatanatyam | Chennai, Tamil Nadu |
| Arindam Roy | arindam.roy.demo@example.com | Baul Music | Santiniketan, West Bengal |
| Advaith Menon | advaith.menon.demo@example.com | Kathakali | Kochi, Kerala |

Default demo password for all three: `Demo@123`.

**Important:** The names, biographies, reviews and accounts are fictional. The photographs are editorial/representative images of the art forms, not photographs of the fictional account holders. Do not present the seeded profiles as real artists or use these demo credentials on a public production service. Remove the accounts before any public launch.
