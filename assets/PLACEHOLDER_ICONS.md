# Placeholder Icons গাইড

## 🎨 Temporary Placeholder ব্যবহার করে শুরু করুন

আপনি এখনই `npm start` চালাতে পারবেন। Expo automatically একটি default icon ব্যবহার করবে।

## ✨ আপনার নিজের bKash Style আইকন বানান

### অনলাইন টুল দিয়ে (১০ মিনিট):

#### ১. Canva দিয়ে (সবচেয়ে সহজ - Recommended!)

**icon.png তৈরি করুন:**
1. https://www.canva.com/ এ যান
2. Sign up করুন (Facebook/Google দিয়ে ফ্রি)
3. "Create a design" > Custom size: `1024 x 1024` px
4. Background: Pink color (`#E2136E`)
5. Elements > Text: "bKash" লিখুন
   - Font: Bold (যেমন: Montserrat Bold, Poppins Bold)
   - Color: White (`#FFFFFF`)
   - Size: বড় করুন যাতে ভালো দেখায়
6. (Optional) Circle বা rounded square shape যোগ করুন
7. Download > PNG > Download
8. Save as: `icon.png` এই folder এ: `assets/icon.png`

**splash.png তৈরি করুন:**
1. একই Canva account এ
2. Create a design > Custom size: `1242 x 2436` px  
3. Background: Same pink (`#E2136E`)
4. Center এ "bKash" text যোগ করুন (white, bold, large)
5. (Optional) নিচে "Loading..." লিখুন (ছোট)
6. Download > PNG
7. Save as: `splash.png` এই folder এ: `assets/splash.png`

**adaptive-icon.png তৈরি করুন:**
- Same as icon.png (1024x1024)
- Just copy করে rename করুন `adaptive-icon.png`

**favicon.png তৈরি করুন:**
1. icon.png টি open করুন কোন image editor এ
2. Resize করুন: 48x48 px
3. Save as `favicon.png`

---

#### ২. Figma দিয়ে (Design experience থাকলে)

1. https://www.figma.com/ এ যান (ফ্রি)
2. New design file
3. Frame: 1024x1024
4. Fill: #E2136E
5. Text: "bKash" (White, Bold)
6. Export: PNG, 1x
7. Download and rename

---

#### ৩. AI Tool দিয়ে (Advanced)

**Microsoft Designer (ফ্রি):**
- https://designer.microsoft.com/
- Prompt: "Simple mobile app icon, pink background #E2136E, white text 'bKash', minimalist, flat design, 1024x1024"

**Canva AI:**
- Canva তে "Magic Media" feature
- Text-to-image prompt দিন

---

## 🎯 Design টিপস:

### আইকন Design Guidelines:
✅ **করবেন:**
- Simple রাখুন - শুধু text এবং background color
- Bold font ব্যবহার করুন
- High contrast (white on pink)
- Center aligned
- Clear এবং readable

❌ **করবেন না:**
- আসল bKash logo copy করবেন না (copyright!)
- খুব complex design
- Multiple colors (2-3 টার বেশি না)
- ছোট text বা details (icon ছোট দেখাবে)

### Color Palette:
- **Primary Pink**: `#E2136E` (bKash brand color)
- **Text/Icons**: `#FFFFFF` (white)
- **Accent** (optional): `#D91768` (darker pink)

---

## 📂 ফাইল Structure:

```
assets/
├── icon.png          (1024x1024) - Main app icon
├── splash.png        (1242x2436) - Splash screen
├── adaptive-icon.png (1024x1024) - Android adaptive icon
└── favicon.png       (48x48)     - Web favicon
```

---

## 🚀 আইকন যোগ করার পরে:

1. সব ফাইল `assets/` folder এ রাখুন
2. Terminal এ:
   ```
   npx expo start --clear
   ```
3. আবার QR code scan করুন
4. নতুন আইকন দেখবেন! 🎉

---

## 🌟 Pro Tips:

### Quick Icon Generator Websites:
1. **App Icon Generator** - https://www.appicon.co/
   - একটা 1024x1024 image upload করুন
   - সব size automatic generate হবে

2. **MakeAppIcon** - https://makeappicon.com/
   - iOS এবং Android উভয়ের জন্য

3. **Icon Kitchen** - https://icon.kitchen/
   - Android adaptive icons এর জন্য perfect

---

## ❓ FAQ:

**Q: আমার কি Photoshop লাগবে?**  
A: না! Canva সম্পূর্ণভাবে browser-based এবং ফ্রি।

**Q: আইকন না বানালে কি হবে?**  
A: Expo একটা default icon ব্যবহার করবে। অ্যাপ normally কাজ করবে।

**Q: আমি কি আসল bKash logo ব্যবহার করতে পারি?**  
A: না - এটি copyright protected। similar কিছু বানান কিন্তু exact copy না।

**Q: কোন format সবচেয়ে ভালো?**  
A: PNG with transparent background (যদি background না থাকে) অথবা PNG with solid background।

---

## 🎨 Sample Design Ideas:

### Idea 1: Minimal Text
```
+-------------------+
|                   |
|                   |
|      bKash        |
|                   |
|                   |
+-------------------+
Pink background, white bold text
```

### Idea 2: Circle Badge
```
+-------------------+
|                   |
|    +---------+    |
|    | bKash   |    |
|    +---------+    |
|                   |
+-------------------+
White circle, pink background, pink text
```

### Idea 3: Initial Letter
```
+-------------------+
|                   |
|                   |
|        B          |
|                   |
|                   |
+-------------------+
Just "B" letter, large and bold
```

---

**শুভকামনা! আপনার bKash ক্লোন অ্যাপ সুন্দর দেখাবে! 💖**
