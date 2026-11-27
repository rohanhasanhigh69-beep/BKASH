# 🚀 দ্রুত শুরু করুন (Quick Start)

## ✅ ৫ মিনিটে আপনার iPhone এ bKash ক্লোন চালান

### ধাপ ১: Node.js ইন্সটল করুন (যদি না থাকে)

1. https://nodejs.org/ এ যান
2. "LTS" ভার্সন ডাউনলোড করুন
3. ইন্সটল করুন (সব ডিফল্ট সেটিংস ঠিক আছে)

### ধাপ ২: Expo Go অ্যাপ ডাউনলোড করুন

1. আপনার iPhone এ **App Store** খুলুন
2. "**Expo Go**" সার্চ করুন
3. ডাউনলোড এবং ইন্সটল করুন (100% ফ্রি)

### ধাপ ৩: প্রজেক্ট সেটআপ

#### Windows PowerShell / Command Prompt খুলুন:

```powershell
# এই ফোল্ডারে যান
cd "g:\avado tech web projects - Copy\BKASH"

# Dependencies ইন্সটল করুন (প্রথমবার শুধুমাত্র)
npm install
```

⏳ এটি ৫-১০ মিনিট নিতে পারে প্রথমবার।

### ধাপ ৪: অ্যাপ চালান

```powershell
npm start
```

অথবা

```powershell
npx expo start
```

### ধাপ ৫: আপনার iPhone এ খুলুন

টার্মিনালে একটি **QR Code** দেখাবে। এখন:

**অপশন A: iPhone ক্যামেরা দিয়ে (iOS 11+)**
1. আপনার iPhone এর **Camera** অ্যাপ খুলুন
2. কম্পিউটার স্ক্রিনে দেখানো **QR Code** এর দিকে ক্যামেরা তাক করুন
3. একটি নোটিফিকেশন আসবে "Open in Expo Go"
4. নোটিফিকেশনে ট্যাপ করুন

**অপশন B: Expo Go অ্যাপ থেকে**
1. **Expo Go** অ্যাপ খুলুন
2. "**Scan QR Code**" বাটনে ট্যাপ করুন
3. কম্পিউটার স্ক্রিনে দেখানো QR Code স্ক্যান করুন

### ধাপ ৬: Enjoy! 🎉

- অ্যাপ লোড হবে Expo Go এর ভিতরে
- **PIN**: `555555` দিয়ে লগইন করুন
- ব্যালেন্স, ট্রানজ্যাকশন এবং সব ফিচার দেখুন!

---

## 🎨 কাস্টম আইকন যোগ করতে চান?

### সহজ পদ্ধতি:

1. **Canva.com** এ যান (ফ্রি, signup লাগবে)
2. "Create a design" > Custom dimensions: **1024 x 1024**
3. Background color: `#E2136E` (bKash এর pink)
4. Text যোগ করুন: "**bKash**" (white color, bold)
5. **Download** করুন PNG format এ
6. ফাইলের নাম দিন `icon.png`
7. এই প্রজেক্টের `assets` ফোল্ডারে paste করুন

### Splash Screen এর জন্য:

একই পদ্ধতি, কিন্তু:
- Size: **1242 x 2436**
- ফাইলের নাম: `splash.png`
- `assets` ফোল্ডারে save করুন

---

## 🔧 সমস্যা সমাধান (Troubleshooting)

### ❌ "QR Code স্ক্যান করা যাচ্ছে না"

**সমাধান:**
```powershell
# Tunnel mode ব্যবহার করুন
npx expo start --tunnel
```

এটি একটু slow হতে পারে, কিন্তু WiFi সমস্যা solve করবে।

### ❌ "Module not found" error

**সমাধান:**
```powershell
# Cache clear করুন
npx expo start --clear

# যদি তাও কাজ না করে:
Remove-Item -Recurse -Force node_modules
npm install
```

### ❌ "Expo Go তে অ্যাপ ক্র্যাশ করছে"

**সমাধান:**
1. Expo Go অ্যাপ সম্পূর্ণভাবে close করুন
2. iPhone restart করুন
3. আবার QR Code স্ক্যান করুন

### ❌ "iPhone এবং Computer একই network এ নেই"

**সমাধান:**
- নিশ্চিত করুন দুটোই একই WiFi এ connected
- অথবা `npx expo start --tunnel` ব্যবহার করুন

---

## 📱 নিজের iPhone এ পারমানেন্ট ইন্সটল করতে চান?

### Expo Go ছাড়া standalone app হিসেবে

এর জন্য আপনার লাগবে:
- ✅ Mac computer (Xcode দরকার)
- ✅ Apple ID (ফ্রি)
- ⏳ সময়: 30-45 মিনিট

**ধাপসমূহ README.md ফাইলে দেখুন** - "পদ্ধতি ২" সেকশন

---

## 🎯 লগইন তথ্য

যখন আপনি অ্যাপ খুলবেন:

- **Phone Number**: 01722371906
- **User Name**: Rohan
- **PIN**: `555555` (ছয়টা ৫)
- **Balance**: ৳৫৬,০০০

---

## 💡 টিপস

1. **Code পরিবর্তন করলে**: ফাইল save করলেই অ্যাপ auto-reload হবে
2. **অ্যাপ Shake করলে**: Developer menu খুলবে (Expo Go তে)
3. **নতুন ট্রানজ্যাকশন যোগ করতে**: `app/home.tsx` ফাইল এডিট করুন

---

## 🤝 সাহায্য দরকার?

যদি কোন সমস্যা হয়:
1. README.md ফাইলে Troubleshooting সেকশন দেখুন
2. `npm install` এবং `npx expo start --clear` চালান
3. সব ঠিক না হলে প্রজেক্ট delete করে নতুন করে শুরু করুন

---

**সব কিছু কাজ করছে? অভিনন্দন! 🎉**

এখন আপনি:
- ব্যালেন্স show/hide করতে পারবেন
- ট্রানজ্যাকশন হিস্টোরি দেখতে পারবেন  
- সব bKash ফিচার explore করতে পারবেন
- কোড modify করে নিজের মত করে customize করতে পারবেন!

---

*তৈরি করা হয়েছে শেখার উদ্দেশ্যে ❤️*
