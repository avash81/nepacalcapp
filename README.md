# NepaCalc Mobile App (Capacitor - Separate Folder)

This folder (`nepacalc-app/`) is **completely separate** from your website code (`calcpro-final-build/`). Updating or building the app never modifies your live website repository.

## Key Policy Decisions Built In
- **One unified app** with a **Nepal | International | Both** focus switcher (avoids running Google Play's 12-tester / 14-day rule twice and avoids duplicate-app rejections).
- **Zero AdMob / AdSense SDK** (safe against disabled Publisher ID `pub-9123093080720168`).
- **No user login required** (avoids Apple Guideline 5.1.1(v) account-deletion hurdle).
- **Offline-first app shell** with pinned favorites, adaptive bottom tab bar, safe-area padding, and cached last-known live rates.

## Quick Commands

### Preview in a browser on Windows

Run these commands from the app folder:

```powershell
Set-Location 'D:\calcpro-FIXED\nepacalc-app'
npm start
```

Open http://localhost:3005 and keep the terminal running. Press Ctrl+C to stop.
The first start may download the static preview utility through npx.

```powershell
# 1. Install Capacitor dependencies
npm install

# 2. Copy static website pages from ../calcpro-final-build/out into ./www/site/
#    (read-only on calcpro-final-build; skips admin/ and api/)
npm run sync:web

# 3. Add Android platform (run once)
npm run cap:add:android

# 4. Sync web assets + native plugins into Android project
npm run cap:sync

# 5. Open in Android Studio to run on emulator/phone or generate signed .aab
npm run cap:open
```

## Google Play Release Checklist
1. Build a signed **App Bundle (`.aab`)** in Android Studio (`Build -> Generate Signed Bundle / APK`).
2. Add your public Privacy Policy URL (`https://nepacalc.com/privacy/`).
3. If your personal Play Console account was created after Nov 13, 2023, run **Closed testing** with **12+ opted-in testers (aim for 15-20)** for **14 consecutive days** before applying for Production.
4. Keep **AdMob disabled / removed** until your Google Publisher appeal is resolved, or monetize later via Google Play Billing (small one-time Pro upgrade) or an alternative ad network.

## Adding iOS Later (macOS / Codemagic)
```bash
npm install @capacitor/ios
npx cap add ios
npx cap sync ios
```
Remember to match App Store Connect Privacy Nutrition Labels and safe-area insets before submitting to Apple.
