import JSZip from 'jszip';

export const CAPACITOR_CONFIG_JSON = `{
  "appId": "com.smartgarments.sampleroom",
  "appName": "Smart Garments Academy",
  "webDir": "dist",
  "server": {
    "androidScheme": "https"
  },
  "android": {
    "backgroundColor": "#0f172a",
    "allowMixedContent": true
  }
}
`;

export const GITHUB_APK_WORKFLOW_YML = `name: Build Android APK

on:
  push:
    branches:
      - main
      - master
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build-apk:
    name: Build Smart Garments Academy Android APK
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: '22'

      - name: Setup Java JDK 21
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '21'

      - name: Accept Android SDK Licenses
        run: |
          if [ -n "$ANDROID_HOME" ] && [ -x "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" ]; then
            yes | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" --licenses > /dev/null 2>&1 || true
          fi

      - name: Install Dependencies
        run: npm install --legacy-peer-deps

      - name: Build Production Web Bundle
        run: npm run build

      - name: Ensure Capacitor Config Exists
        run: |
          if [ ! -f "capacitor.config.json" ] && [ ! -f "capacitor.config.ts" ]; then
            printf '%s\n' '{"appId":"com.smartgarments.sampleroom","appName":"Smart Garments Academy","webDir":"dist","server":{"androidScheme":"https"},"android":{"backgroundColor":"#0f172a","allowMixedContent":true}}' > capacitor.config.json
          fi

      - name: Install Capacitor Android Tooling
        run: npm install --legacy-peer-deps @capacitor/core@^7.0.0 @capacitor/cli@^7.0.0 @capacitor/android@^7.0.0

      - name: Add & Sync Android Project
        run: |
          if [ ! -d "android" ]; then
            npx cap add android
          fi
          npx cap sync android

      - name: Fix Android Status Bar Safe Area in styles.xml
        run: |
          node -e '
            const fs = require("fs");
            const p = "android/app/src/main/res/values/styles.xml";
            if (fs.existsSync(p)) {
              let xml = fs.readFileSync(p, "utf8");
              if (!xml.includes("fitsSystemWindows")) {
                xml = xml.replace(
                  /<style name="AppTheme\.NoActionBar"[^>]*>/,
                  "$&\n        <item name=\"android:fitsSystemWindows\">true</item>\n        <item name=\"android:statusBarColor\">#0f172a</item>\n        <item name=\"android:windowOptOutEdgeToEdgeEnforcement\">true</item>"
                );
                fs.writeFileSync(p, xml);
              }
            }
          '

      - name: Configure Gradle Memory & Permissions
        run: |
          chmod +x android/gradlew
          echo "org.gradle.jvmargs=-Xmx3072m -Dfile.encoding=UTF-8" >> android/gradle.properties

      - name: Build Debug APK
        working-directory: android
        run: ./gradlew assembleDebug --no-daemon

      - name: Prepare Direct APK File
        run: cp android/app/build/outputs/apk/debug/app-debug.apk SmartGarmentsAcademy-Android.apk

      - name: Publish Direct .APK to GitHub Releases
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          if gh release view latest-apk >/dev/null 2>&1; then
            gh release upload latest-apk SmartGarmentsAcademy-Android.apk --clobber
          else
            gh release create latest-apk SmartGarmentsAcademy-Android.apk --title "Smart Garments Academy Android APK" --notes "Smart Garments Academy Android .apk (Developer: আসাদুল ইসলাম)"
          fi

      - name: Upload APK Artifact Backup
        uses: actions/upload-artifact@v4
        with:
          name: SmartGarmentsAcademy-Android-APK
          path: SmartGarmentsAcademy-Android.apk
          retention-days: 30
`;

const GITIGNORE_CONTENT = `node_modules/
build/
dist/
coverage/
android/
.DS_Store
*.log
.env*
!.env.example
`;

const ENV_EXAMPLE_CONTENT = `# Optional environment configuration
`;

const README_MD_CONTENT = `# Smart Garments Academy — Android APK Ready
Developer: Asadul Islam (আসাদুল ইসলাম)

This repository includes full Capacitor configuration (\`capacitor.config.json\`) and GitHub Actions workflow (\`.github/workflows/build-android-apk.yml\`) to automatically compile a downloadable Android \`.apk\` directly on GitHub.

## Build Android APK directly on GitHub (3 Steps)
1. Upload/Push all files in this folder (including \`.github/workflows/build-android-apk.yml\` and \`capacitor.config.json\`) to your GitHub repository.
2. Open the **Actions** tab on GitHub -> click **Build Android APK** -> click **Run workflow** (it also triggers automatically on push to \`main\`).
3. Once completed (~3 mins), download **SmartGarmentsAcademy-Android.apk** directly from Releases or **SmartGarmentsAcademy-Android-APK** from Artifacts and install it on any Android phone.
`;

// Lazy-load project source files only when the user explicitly clicks export
const sourceTextModules = import.meta.glob(
  [
    '/package.json',
    '/index.html',
    '/vite.config.ts',
    '/tsconfig.json',
    '/eslint.config.js',
    '/metadata.json',
    '/BUILD_ANDROID_APK_GUIDE.md',
    '/src/**/*.ts',
    '/src/**/*.tsx',
    '/src/**/*.css',
  ],
  { query: '?raw', import: 'default' }
) as Record<string, () => Promise<string>>;

const sourceImageModules = import.meta.glob('/src/assets/images/*.jpg', {
  import: 'default',
}) as Record<string, () => Promise<string>>;

export async function generateFullGitHubApkZip(): Promise<{ blob: Blob; fileCount: number }> {
  const zip = new JSZip();
  let fileCount = 0;

  // 1. Add all source code & root config text files
  await Promise.all(
    Object.entries(sourceTextModules).map(async ([rawPath, loader]) => {
      const content = await loader();
      const zipPath = rawPath.replace(/^\/+/, '');
      zip.file(zipPath, content);
      fileCount += 1;
    })
  );

  // 2. Add bundled garment, fabric, print/embroidery/wash & machine timing photos
  await Promise.all(
    Object.entries(sourceImageModules).map(async ([rawPath, loader]) => {
      const assetUrl = await loader();
      const res = await fetch(assetUrl);
      if (res.ok) {
        const blob = await res.blob();
        const zipPath = rawPath.replace(/^\/+/, '');
        zip.file(zipPath, blob);
        fileCount += 1;
      }
    })
  );

  // 3. Add public app icon & uploaded machine reference photos
  try {
    const iconRes = await fetch('/icon.svg');
    if (iconRes.ok) {
      zip.file('public/icon.svg', await iconRes.text());
      fileCount += 1;
    }
  } catch {
    // Ignore if unavailable
  }

  const publicMachinePhotos = [
    '/assets/aistudio/IMG_20261123_181118_386_a3f0b69a.jpg',
    '/assets/aistudio/IMG_20261123_181127_960_b998bfd3.jpg',
    '/assets/aistudio/IMG_20261123_184845_016_1e7816b6.jpg',
    '/assets/aistudio/IMG_20261123_184908_827_9f923fc5.jpg',
    '/assets/aistudio/IMG_20261123_184921_987_897f583c.jpg',
    '/assets/aistudio/FB_IMG_1795445357431_32d1e876.jpg',
  ];

  await Promise.all(
    publicMachinePhotos.map(async (photoPath) => {
      try {
        const res = await fetch(photoPath);
        if (res.ok) {
          const blob = await res.blob();
          zip.file(`public${photoPath}`, blob);
          fileCount += 1;
        }
      } catch {
        // Ignore if unavailable
      }
    })
  );

  // 4. Always add Capacitor + GitHub Actions APK Workflow + GitHub files explicitly
  zip.file('capacitor.config.json', CAPACITOR_CONFIG_JSON);
  zip.file('.github/workflows/build-android-apk.yml', GITHUB_APK_WORKFLOW_YML);
  zip.file('.gitignore', GITIGNORE_CONTENT);
  zip.file('.env.example', ENV_EXAMPLE_CONTENT);
  zip.file('README.md', README_MD_CONTENT);
  fileCount += 5;

  const blob = await zip.generateAsync({ type: 'blob' });
  return { blob, fileCount };
}
