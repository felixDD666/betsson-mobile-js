# Betsson Mobile JS

A sample WebdriverIO-based test suite, using page objects, for sauceLabs mobile app.

## 🚀 How to run

Follow these steps to get the tests up and running:

1. **Download APK**
    - Download the APK from https://github.com/saucelabs/sample-app-mobile/releases.
    - Update "appium:app" var in wdio.conf.js to point to the downloaded APK path. 

2. **Start Android Studio**
   - Open Android Studio and launch an emulator or connect a physical device.

3. **Run Appium server**
   - From a terminal, start Appium: `appium`.
   - Ensure the server is listening and that the desired capabilities match your device/emulator.

4. **Run tests**
   - In the project root, install dependencies if you haven't already:
     ```bash
     npm install
     ```
   - Execute the test suite:
     ```bash
     npx wdio run wdio.conf.js
     ```

5. **Troubleshooting**
   - Verify device is reachable via `adb devices`.
   - Ensure Appium logs show a successful session creation.

**Reminder**
Adjust paths or ports in `wdio.conf.js` as needed for your environment.
