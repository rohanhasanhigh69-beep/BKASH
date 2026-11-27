# bKash Clone App

একটি সম্পূর্ণ bKash ক্লোন অ্যাপ্লিকেশন যা iOS এবং Android এ চলে।

## বৈশিষ্ট্য

- ✅ PIN দিয়ে লগইন (PIN: 555555)
- ✅ অ্যানিমেটেড ব্যালেন্স ডিসপ্লে (৫৬,০০০ টাকা)
- ✅ ইউজার ইনফো: Rohan (01722371906)
- ✅ bKash এর আসল UI ডিজাইন (পিঙ্ক থিম)
- ✅ সকল সার্ভিস বাটন (Send Money, Cash Out, Mobile Recharge, etc.)
- ✅ ট্রানজ্যাকশন হিস্টোরি
- ✅ Smooth অ্যানিমেশন

## কীভাবে চালাবেন

### প্রয়োজনীয় সফটওয়্যার

1. **Node.js** ইন্সটল করুন (https://nodejs.org/)
2. **Expo Go** অ্যাপ ডাউনলোড করুন আপনার iPhone এ (App Store থেকে)

### ইন্সটলেশন

```bash
# Dependencies ইন্সটল করুন
npm install

# অথবা
yarn install
```

### অ্যাপ চালানো

```bash
# Development server শুরু করুন
npm start

# অথবা
npx expo start
```

### iOS এ চালানো (ফ্রি)

#### পদ্ধতি ১: Expo Go ব্যবহার করে (সবচেয়ে সহজ - কোন ডেভেলপার একাউন্ট লাগবে না)

1. `npm start` বা `npx expo start` কমান্ড চালান
2. আপনার iPhone এ **Expo Go** অ্যাপ খুলুন (App Store থেকে ফ্রি ডাউনলোড করুন)
3. টার্মিনালে দেখানো **QR Code টি স্ক্যান করুন**:
   - iPhone এর ক্যামেরা অ্যাপ দিয়ে QR code স্ক্যান করুন
   - অথবা Expo Go অ্যাপের ভিতর থেকে "Scan QR Code" বাটন চাপুন
4. অ্যাপ অটোমেটিক লোড হবে Expo Go এর ভিতরে

**নোট**: এই পদ্ধতিতে অ্যাপটি Expo Go এর ভিতরে চলবে, কিন্তু সম্পূর্ণভাবে কাজ করবে।

#### পদ্ধতি ২: নিজের iPhone এ সরাসরি ইন্সটল (ফ্রি, কিন্তু একটু জটিল)

**প্রয়োজন:**
- Mac কম্পিউটার
- Xcode (ফ্রি)
- Apple ID (ফ্রি)

**ধাপসমূহ:**

1. **Xcode ইন্সটল করুন** Mac App Store থেকে (ফ্রি)

2. **EAS CLI ইন্সটল করুন:**
```bash
npm install -g eas-cli
```

3. **Expo একাউন্ট তৈরি করুন** (ফ্রি):
```bash
eas login
```

4. **iOS ডিভাইস রেজিস্টার করুন:**
```bash
eas device:create
```
   - এটি একটি লিংক দেবে
   - iPhone এ সেই লিংক খুলুন
   - প্রোফাইল ইন্সটল করুন (Settings > Profile Downloaded)

5. **Build করুন:**
```bash
eas build --profile development --platform ios
```
   - Build complete হলে একটি লিংক পাবেন
   - iPhone দিয়ে সেই লিংক খুলে .ipa ফাইল ডাউনলোড করুন

6. **iPhone এ ইন্সটল করুন:**
   - Xcode এ Windows > Devices and Simulators খুলুন
   - আপনার iPhone connect করুন
   - ডাউনলোড করা .ipa ফাইল drag করে ফেলুন

#### পদ্ধতি ৩: TestFlight (প্রোডাকশন লেভেল, ফ্রি)

1. **EAS Build করুন:**
```bash
eas build --platform ios
```

2. **App Store Connect এ আপলোড করুন:**
```bash
eas submit --platform ios
```

3. **TestFlight থেকে ইন্সটল করুন:**
   - TestFlight অ্যাপ ডাউনলোড করুন (App Store থেকে ফ্রি)
   - আপনার Apple ID দিয়ে সাইন ইন করুন
   - আপনার অ্যাপ পাবেন TestFlight এ

### কাস্টম আইকন এবং স্প্ল্যাশ স্ক্রিন

আপনার নিজের bKash লোগো যোগ করতে:

1. `assets/icon.png` - 1024x1024 পিক্সেল (অ্যাপ আইকন)
2. `assets/splash.png` - 1242x2436 পিক্সেল (স্প্ল্যাশ স্ক্রিন)
3. `assets/adaptive-icon.png` - 1024x1024 পিক্সেল (Android adaptive icon)

**টিপ**: আপনি চাইলে Canva বা Figma দিয়ে bKash এর মত লোগো বানাতে পারেন।

## লগইন তথ্য

- **Phone**: 01722371906
- **User Name**: Rohan
- **PIN**: 555555
- **Balance**: ৳৫৬,০০০

## অ্যাপের স্ক্রিনশট

### লগইন স্ক্রিন
- bKash ব্র্যান্ডেড পিঙ্ক গ্রেডিয়েন্ট
- নাম্বার এবং নাম দেখানো হয়
- 6-ডিজিটের PIN ইনপুট
- কাস্টম নাম্বার প্যাড

### হোম স্ক্রিন
- অ্যানিমেটেড ব্যালেন্স কার্ড
- Show/Hide ব্যালেন্স বাটন
- 8টি Quick Service বাটন
- লাইভ ট্রানজ্যাকশন হিস্টোরি

## প্রযুক্তি

- **React Native** - Cross-platform mobile framework
- **Expo** - Development toolchain
- **Expo Router** - File-based navigation
- **TypeScript** - Type safety
- **React Native Reanimated** - Smooth animations
- **Expo Linear Gradient** - Gradient backgrounds

## নোট

⚠️ **গুরুত্বপূর্ণ**: এটি একটি ডেমো/ক্লোন প্রজেক্ট শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে। এটি আসল bKash অ্যাপ নয় এবং কোন রিয়েল লেনদেন করতে পারবে না।

## ট্রাবলশুটিং

### "Expo Go" অ্যাপে QR Code স্ক্যান করা যাচ্ছে না
- নিশ্চিত করুন আপনার ফোন এবং কম্পিউটার একই WiFi নেটওয়ার্কে আছে
- টার্মিনালে `npx expo start --tunnel` চালান

### অ্যাপ লোড হচ্ছে না
- `npm install` আবার চালান
- `npx expo start --clear` চালান cache clear করতে

### iOS Simulator এ চালাতে চাইলে
```bash
npm run ios
```
(শুধুমাত্র Mac এ কাজ করবে)

## লাইসেন্স

এই প্রজেক্ট শুধুমাত্র শিক্ষামূলক এবং ডেমো উদ্দেশ্যে। bKash এবং এর লোগো/ব্র্যান্ডিং bKash Limited এর মালিকানাধীন।

## ক্রিয়েটর

Made with ❤️ for learning purposes
