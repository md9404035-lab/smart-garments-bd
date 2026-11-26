# GitHub থেকে সরাসরি Android APK (.apk) বানানোর সহজ নিয়ম

এই প্রোজেক্টে আগে থেকেই **`capacitor.config.json`** এবং **`.github/workflows/build-android-apk.yml`** যুক্ত করা আছে। তাই কোনো কম্পিউটার বা Android Studio ছাড়াই **সরাসরি GitHub থেকে `.apk` ফাইল তৈরি ও ডাউনলোড** করতে পারবেন।

## ধাপ ১: প্রোজেক্টটি GitHub-এ আপলোড (Push) করুন
1. আপনার GitHub অ্যাকাউন্টে নতুন একটি Repository (যেমন: `sample-room-app`) খুলুন।
2. AI Studio থেকে প্রোজেক্ট কোড ডাউনলোড / Export করে আপনার সেই GitHub Repository-তে সব ফাইল (`.github` ও `capacitor.config.json` সহ) আপলোড (Push) করুন।

## ধাপ ২: GitHub Actions চালু করুন
1. GitHub Repository-র উপরে থাকা **`Actions`** ট্যাবে ক্লিক করুন।
2. বাম দিকে থাকা **`Build Android APK`** ওয়ার্কফ্লো সিলেক্ট করুন।
3. ডান পাশে থাকা **`Run workflow`** বাটনে ক্লিক করে চালিয়ে দিন (অথবা `main` ব্রাঞ্চে কোড পুশ করলেই এটি নিজে নিজে চালু হবে)।

## ধাপ ৩: `.apk` ফাইল ডাউনলোড ও ফোনে ইনস্টল করুন
1. প্রায় ২–৪ মিনিট পর কাজের পাশে সবুজ টিক (`✓`) চিহ্ন আসবে।
2. সরাসরি `.apk` পেতে আপনার রিপোজিটরির ডান পাশের **`Releases`** সেকশনে গিয়ে **`SmartGarmentsAcademy-Android.apk`** ডাউনলোড করে সরাসরি ফোনে **Install** দিন (আনজিপ করতে হবে না)।
3. অথবা **`Actions`** কাজের নিচে **`Artifacts`** সেকশনে থাকা **`SmartGarmentsAcademy-Android-APK`** নামিয়ে আনজিপ করে ভেতরের APK ইনস্টল করতে পারবেন।

---

### Google Play Store-এর জন্য Signed Release APK/AAB বানাতে চাইলে:
1. পিসিতে বা Cloud Shell-এ `keytool` দিয়ে একটি `.jks` keystore বানান।
2. GitHub Repository -> `Settings` -> `Secrets and variables` -> `Actions`-এ keystore secrets যুক্ত করে `gradlew assembleRelease` / `bundleRelease` রান করুন।
