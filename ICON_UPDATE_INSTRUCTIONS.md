# Update App Icon - Quick Guide

## Steps to Change Icon:

1. **Save the plane image** (the one you attached) as:
   - `d:\Spring\SpringBoot\WhereIsMyFlightRN\assets\icon.png`
   - Replace the existing file

2. **Also save it as** (for Android adaptive icon):
   - `d:\Spring\SpringBoot\WhereIsMyFlightRN\assets\adaptive-icon.png`
   - Replace the existing file

3. **Rebuild the APK:**
   ```powershell
   cd d:\Spring\SpringBoot\WhereIsMyFlightRN\android
   .\gradlew.bat assembleRelease
   ```

4. **Copy new APK to Downloads:**
   ```powershell
   cd d:\Spring\SpringBoot\WhereIsMyFlightRN
   .\copy-apk-to-downloads.ps1
   ```

5. **Install on your phone** - The new icon will appear!

## Icon Specs:
- **icon.png**: 1024x1024px (or 512x512px minimum)
- **adaptive-icon.png**: 1024x1024px (or 512x512px minimum)

The app.json is already configured to use these files, so just replacing them is enough!
