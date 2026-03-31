# ZenithPay UK

Premium mobile-first banking demo built with Next.js. The app now includes:

- responsive banking UI across the main routes
- installable PWA support
- generated app icons
- service worker for basic app-shell caching
- deployment-ready setup for Vercel

## Local Use

Run the app locally:

```powershell
cd C:\Users\USER\fintech-demo
npm.cmd install
npm.cmd run dev
```

Open:

```text
http://localhost:3000
```

Stop the server with `Ctrl + C`.

## Production Local Run

If you want a cleaner local run than `dev` mode:

```powershell
cd C:\Users\USER\fintech-demo
npm.cmd run build
npm.cmd run start
```

Then open:

```text
http://localhost:3000
```

## Deploy To Vercel

This is the simplest way to use it like a real app without reopening a terminal every time.

1. Create a GitHub repository and push this project.
2. Go to `https://vercel.com/new`
3. Import the GitHub repository.
4. Keep the default Next.js settings.
5. Click deploy.
6. Vercel will give you a permanent URL such as:
   `https://your-project.vercel.app`

After deployment, you can open that URL on desktop or phone without running localhost.

## Install As An App

After deploying to Vercel:

### On Android

1. Open the deployed URL in Chrome.
2. Tap the browser menu.
3. Tap `Add to Home screen` or `Install app`.

### On iPhone

1. Open the deployed URL in Safari.
2. Tap the Share button.
3. Tap `Add to Home Screen`.

### On Desktop Chrome / Edge

1. Open the deployed URL.
2. Click the install icon in the address bar.
3. Install the app.

## Same Network Phone Testing

If you want to test on your phone before deploying:

```powershell
cd C:\Users\USER\fintech-demo
npx next dev -H 0.0.0.0 -p 3000
```

Find your PC IP:

```powershell
ipconfig
```

Then open on your phone:

```text
http://YOUR-PC-IP:3000
```

Example:

```text
http://192.168.1.25:3000
```

## PWA Notes

The project includes:

- app manifest at [src/app/manifest.ts](src/app/manifest.ts)
- generated app icons at [src/app/icon.tsx](src/app/icon.tsx) and [src/app/apple-icon.tsx](src/app/apple-icon.tsx)
- service worker registration in [src/components/PWARegistrar.tsx](src/components/PWARegistrar.tsx)
- service worker file in [public/sw.js](public/sw.js)

If you update the app shell routes or major assets, update `APP_SHELL` in `public/sw.js`.
