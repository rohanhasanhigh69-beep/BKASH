# 📱 iOS এ ফ্রি তে bKash অ্যাপ ইন্সটল এবং ব্যবহার করুন

## 🎯 তিনটি পদ্ধতি (সহজ থেকে Advanced)

---

## 🥇 পদ্ধতি ১: Expo Go দিয়ে (Easiest - 5 Minutes)

### ✅ সুবিধা:
- সবচেয়ে সহজ এবং দ্রুত
- কোন Apple Developer Account লাগবে না
- কোন Mac লাগবে না
- কোন টাকা লাগবে না
- Instant updates (code change করলেই app update হবে)

### ❌ অসুবিধা:
- অ্যাপ Expo Go এর ভিতরে চলবে
- Home screen এ "bKash" নাম দেখাবে না (দেখাবে "Expo Go")
- Offline কাজ করবে না (development server চালু থাকতে হবে)

### 📝 ধাপসমূহ:

#### ১. iPhone এ Expo Go ইন্সটল করুন
- App Store খুলুন
- "Expo Go" search করুন
- Download করুন (ফ্রি)

#### ২. Computer এ Setup করুন
```powershell
# প্রজেক্ট ফোল্ডারে যান
cd "g:\avado tech web projects - Copy\BKASH"

# Dependencies install করুন (প্রথমবার শুধু)
npm install

# Dev server চালু করুন
npm start
```

#### ৩. iPhone এ খুলুন
- Terminal এ QR code দেখাবে
- iPhone Camera দিয়ে scan করুন
- "Open in Expo Go" notification এ tap করুন
- অথবা Expo Go app এর ভিতর থেকে "Scan QR Code" করুন

#### ৪. ব্যবহার করুন!
- PIN: `555555` দিয়ে login করুন
- সব feature explore করুন

### 🔄 Daily ব্যবহার:
```powershell
# Computer এ
npm start

# iPhone এ  
# QR code scan করুন (প্রতিবার)
```

---

## 🥈 পদ্ধতি ২: Development Build (Recommended for Real Testing)

### ✅ সুবিধা:
- Standalone app (Expo Go ছাড়া চলবে)
- Home screen এ custom icon এবং "bKash" নাম
- আসল অ্যাপের মত experience
- Offline কাজ করবে

### ❌ অসুবিধা:
- Mac computer লাগবে (Xcode এর জন্য)
- Setup একটু জটিল
- সময় লাগবে: 30-60 minutes (first time)

### 📝 ধাপসমূহ:

#### প্রয়োজনীয়:
- ✅ Mac computer  
- ✅ Xcode (Mac App Store থেকে ফ্রি)
- ✅ Apple ID (ফ্রি)
- ✅ iPhone cable (USB)

#### ১. Xcode ইন্সটল করুন (Mac এ)
1. Mac App Store খুলুন
2. "Xcode" search করুন
3. Download করুন (12-15 GB, সময় নিতে পারে)
4. Install complete হলে:
```bash
sudo xcode-select --switch /Applications/Xcode.app
sudo xcodebuild -license accept
```

#### ২. EAS CLI ইন্সটল করুন
```bash
npm install -g eas-cli
```

#### ৩. Expo Account তৈরি করুন (ফ্রি)
```bash
eas login
```
- Browser এ signup page খুলবে
- Email দিয়ে signup করুন (ফ্রি)

#### ৪. Project Configure করুন
```bash
cd "g:\avado tech web projects - Copy\BKASH"
eas build:configure
```
- সব questions এ "Yes" select করুন

#### ৫. iPhone Register করুন
```bash
eas device:create
```
- একটি URL পাবেন
- iPhone এ সেই URL খুলুন (Safari দিয়ে)
- "Allow" করুন profile install করতে
- Settings > General > VPN & Device Management
- Profile install করুন

#### ৬. Build করুন (প্রথমবার 30-60 min নিবে)
```bash
eas build --profile development --platform ios
```
- Build complete হলে একটি `.ipa` download link পাবেন

#### ৭. iPhone এ Install করুন

**অপশন A: Xcode দিয়ে (Cable)**
1. iPhone কে Mac এ connect করুন (cable দিয়ে)
2. Xcode খুলুন
3. Window > Devices and Simulators
4. আপনার iPhone select করুন
5. .ipa file drag করে Installed Apps section এ drop করুন

**অপশন B: Apple Configurator দিয়ে**
1. Mac App Store থেকে "Apple Configurator" install করুন (ফ্রি)
2. iPhone connect করুন
3. .ipa file add করুন

#### ৮. Trust Developer Certificate
1. Settings > General > VPN & Device Management
2. আপনার email/name select করুন
3. "Trust" করুন

#### ৯. অ্যাপ খুলুন!
- Home screen এ "bKash" icon দেখবেন
- Tap করুন
- PIN: `555555`

### 🔄 Daily ব্যবহার:
```bash
# Development server চালু করুন (Mac এ)
npx expo start --dev-client

# iPhone এ bKash app খুলুন
# Automatically connect হবে
```

### 🔁 Code Update করার পর:
- File save করলেই app automatically reload হবে
- Server চালু থাকলে real-time updates পাবেন

---

## 🥉 পদ্ধতি ৩: TestFlight (Production Like)

### ✅ সুবিধা:
- সবচেয়ে professional method
- App Store এর মত experience
- যেকোনো device থেকে install করতে পারবেন (Mac লাগবে না)
- বন্ধুদের সাথে share করতে পারবেন (100 জন পর্যন্ত)

### ❌ অসুবিধা:
- সবচেয়ে জটিল setup
- Apple Developer Account লাগতে পারে (বছরে $99, কিন্তু TestFlight ফ্রি)
- Review process (1-2 days)
- প্রতিবার update এ নতুন build upload করতে হবে

### 📝 ধাপসমূহ:

#### ১. Apple Developer Account তৈরি করুন
- https://developer.apple.com/
- Sign in with Apple ID
- Enroll করুন (প্রথম 7 দিন ফ্রি trial পাবেন TestFlight এর জন্য)

#### ২. App Store Connect এ App তৈরি করুন
1. https://appstoreconnect.apple.com/ এ login করুন
2. "My Apps" > "+" > "New App"
3. Fill করুন:
   - Platform: iOS
   - Name: bKash Clone (অথবা যেকোনো নাম)
   - Language: English
   - Bundle ID: com.bkash.clone (unique হতে হবে)
   - SKU: bkash-clone-001

#### ৩. Build এবং Upload করুন
```bash
cd "g:\avado tech web projects - Copy\BKASH"

# Production build
eas build --platform ios

# Upload to App Store Connect
eas submit --platform ios
```

- Build complete হলে automatically upload হবে
- App Store Connect এ processing হতে 10-30 মিনিট লাগবে

#### ৪. TestFlight Configure করুন
1. App Store Connect > Your App > TestFlight tab
2. Build select করুন
3. "Provide Export Compliance Information"
   - সব questions এ "No" select করুন (এটা demo app)
4. Internal Testing group এ নিজেকে add করুন

#### ৫. iPhone এ Install করুন
1. App Store থেকে "TestFlight" app download করুন (ফ্রি)
2. Same Apple ID দিয়ে login করুন
3. আপনার app দেখবেন
4. "Install" করুন
5. Home screen এ icon পাবেন

#### ৬. ব্যবহার করুন!
- TestFlight থেকে install হওয়া app সম্পূর্ণভাবে offline কাজ করবে
- PIN: `555555`

### 🔄 Update করার জন্য:
```bash
# নতুন build তৈরি এবং upload করুন
eas build --platform ios
eas submit --platform ios

# TestFlight automatically update notification পাঠাবে
```

---

## 📊 তুলনা (Which Method to Choose?)

| Feature | Expo Go | Development Build | TestFlight |
|---------|---------|-------------------|------------|
| **সহজতা** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ |
| **সময়** | 5 min | 30-60 min | 2-3 hours |
| **Cost** | ফ্রি | ফ্রি | ফ্রি (trial) / $99/year |
| **Mac লাগবে?** | না | হ্যাঁ | না (upload এর জন্য হ্যাঁ) |
| **Custom Icon** | না | হ্যাঁ | হ্যাঁ |
| **Offline** | না | হ্যাঁ (server চালু থাকলে) | হ্যাঁ (সম্পূর্ণভাবে) |
| **Real-time Updates** | হ্যাঁ | হ্যাঁ | না |
| **Share করতে পারবেন?** | না | না | হ্যাঁ (100 জন) |
| **Best For** | Quick testing | Development | Production testing |

---

## 💡 সুপারিশ (Recommendation):

### যদি আপনি:

**শুধু test করতে চান (5 মিনিট):**
→ ✅ **পদ্ধতি ১: Expo Go** ব্যবহার করুন

**Serious development করতে চান:**
→ ✅ **পদ্ধতি ২: Development Build** ব্যবহার করুন

**বন্ধুদের দেখাতে চান বা production-like experience:**
→ ✅ **পদ্ধতি ৩: TestFlight** ব্যবহার করুন

---

## 🔧 সাধারণ সমস্যা এবং সমাধান

### ❌ "Unable to resolve module"
```powershell
npx expo start --clear
npm install
```

### ❌ "Development server not responding"
```powershell
# Tunnel mode ব্যবহার করুন
npx expo start --tunnel
```

### ❌ "iPhone connected but app not loading"
- iPhone এবং computer একই WiFi তে আছে নিশ্চিত করুন
- iPhone এর firewall/VPN disable করুন
- Router restart করুন

### ❌ "Build failed on EAS"
```bash
# Credentials clear করুন
eas credentials

# আবার build করুন
eas build --platform ios --clear-cache
```

### ❌ "App crashes on launch"
- Expo Go app update করুন latest version এ
- iPhone restart করুন
- Cache clear করে আবার try করুন

---

## 🎓 পরবর্তী ধাপ

অ্যাপ চলার পরে:

1. **Customize করুন:**
   - `app/home.tsx` - হোম স্ক্রিন
   - `app/index.tsx` - লগইন স্ক্রিন
   - Balance, name, number change করুন

2. **Features যোগ করুন:**
   - নতুন services
   - আরো transactions
   - Settings screen

3. **Share করুন:**
   - Code GitHub এ upload করুন
   - বন্ধুদের সাথে TestFlight দিয়ে share করুন

---

## 📚 সহায়ক লিংক

- **Expo Documentation**: https://docs.expo.dev/
- **React Native**: https://reactnative.dev/
- **EAS Build**: https://docs.expo.dev/build/introduction/
- **TestFlight**: https://developer.apple.com/testflight/

---

## ❓ প্রশ্ন আছে?

README.md এবং QUICK_START_BANGLA.md ফাইল দেখুন আরো বিস্তারিত জানার জন্য।

---

**শুভকামনা! আপনার bKash clone app enjoy করুন! 🎉📱**
