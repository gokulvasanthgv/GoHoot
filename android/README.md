# GoHoot Android

Open the **android** directory in Android Studio. The app runs on Android 8.0 and later. The local APK targets Android 16 and uses JDK 17, the Android 36 SDK, and the checked-in Gradle 8.13 wrapper.

Run the Gradle wrapper from the Android project directory.

    .\gradlew.bat :app:assembleDebug :app:testDebugUnitTest :app:lintDebug

The debug-signed APK is written to **app/build/outputs/apk/debug/app-debug.apk**. Install it from Android Studio or use the following ADB command.

    adb install -r app/build/outputs/apk/debug/app-debug.apk

Tap **Set server** and enter the origin you use for GoHoot in your browser. On the Android emulator, a server running on the same PC is reachable at **http://10.0.2.2:3000** when GoHoot is serving on port 3000. On a phone, use the server's HTTPS URL or its reachable LAN HTTP address and port. For LAN HTTP, enter the scheme explicitly. DNS for plain HTTP is limited to private, loopback, and link-local addresses. To join from a QR invitation, open the invite in a scanner and paste or share the link into GoHoot.

The app uses the repository’s existing GoHoot server, account roles, signed sessions, join tickets, and live game events. Player history and solo results use the same server-side data as the browser. Hosts can switch to **Presenter view** from the live game menu. Reports use Android’s file picker to save an Excel workbook.

## Theme and phone checks

The app uses the same navy, ice-blue and orange theme as the browser, with system, light and dark appearance in Settings. Wallpaper-derived colours remain optional on Android 12 and later. The default background is a bundled static vector, and custom quiz wallpapers remain supported.

For this build, test the following on your phone.

- Install the debug APK over your existing GoHoot installation. Confirm your selected server and account are retained.
- In Settings, switch between Light, Dark and System. Inspect Play, Library, Host, the editor, reports and dialogs. If using Android 12 or later, also check wallpaper colours.
- Join a live quiz with four and seven options. Confirm colours and symbols match the conductor, the tiles stay equally sized, and symbols sit at the left centre.
- Try a long question with an image, rotate the phone, and use large system text. The question and media should stay readable while the answer controls remain reachable.
- Try multi-select and puzzle questions, including touch feedback and reordering. Confirm the question-type badge remains prominent during Get ready and the round.
- Confirm new games start muted, then independently enable Background music and Sound effects and question audio from the quiz audio settings.
- Check an image slide and YouTube slide, reconnect to an active room, and review the round result and final score.
- In the web app, use the Appearance selector, reload to check it is remembered, and resize the conductor to portrait, square and landscape.

## Performance checks

Run the Macrobenchmark on a physical device to measure cold launch, round transitions, and puzzle reordering.

    .\gradlew.bat :benchmark:connectedBenchmarkAndroidTest

The benchmark launches a local game fixture, so it can measure the same Compose controls without needing a server. It reports frame duration and deadline overrun. Check the measured frame deadlines on a high-refresh device with animations enabled. The benchmark target uses a separate application ID, so it can run alongside the local debug APK.
