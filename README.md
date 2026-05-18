# 🍊 Unhinged UI/UX Crimes - SAD_MEALS 🍊

> **A deliberately frustrating retro 1990s food delivery experience**  
> Built for the **Unhinged UI/UX Crimes Competition** 🏆

---

## 📋 Project Overview

**SAD_MEALS** is an intentionally terrible user experience (in the best way possible) designed as a stone-age era food delivery app that suffers from every classic UX crime imaginable.

Users CAN complete the entire order flow... but they'll question their life choices while doing it! 😭

---

## 🎯 Competition Requirements - ✅ ALL PASSED

- ✅ **3+ Screens**: 5 fully functional pages
- ✅ **Working User Flow**: Complete order → delivery → confirmation
- ✅ **Functional Application**: All features work perfectly
- ✅ **Frustrating UX**: Chaos without breaking functionality
- ✅ **Creativity & Humor**: Retro 90s theme with hilariously bad food items

---

## 🎪 Chaos Features Implemented

### UI/UX Crimes
- 🎯 **Random Popups** - Fake ads, virus warnings, congratulations messages
- ⏳ **Fake Loading Screens** - Stuck at 87%, retro modem styling (56k speed)
- 🚀 **Moving Buttons** - Login submit button escapes cursor
- 🔄 **Confusing Navigation** - Randomly rotated nav buttons, fake redirects
- 🔊 **Auto-playing Music** - 90s song plays on events/alerts
- 🎁 **Fake Ads** - "50 VIRUSES IN YOUR CAVE", fake pizza offers
- ⚠️ **Fake Virus Warnings** - System alerts that look real but are jokes
- 🔐 **Impossible Password Rules** - Must include "dinosaur" word
- ♾️ **Infinite Confirmations** - 3-step login process with CAPTCHA
- 📢 **Excessive Notifications** - Random system errors, memory leaks, kernel panics
- 🌐 **System Monitor Bar** - Fake CPU/RAM/HDD usage display
- ✨ **Glitch Effects** - Scanlines, CRT distortion, retro animations
- 📊 **Misleading Buttons** - Buttons with confusing labels and behaviors
- 🔀 **Floating Alerts** - Decorative system warnings popup randomly

---

## 🏗️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Pure CSS (no frameworks)
- **Theme**: Retro 1990s white/gray aesthetic
- **Audio**: HTML5 Audio API
- **State Management**: React hooks (useState, useEffect)

---

## 📁 Project Structure

```
src/
├── App.jsx                          # Main router & page loader
├── pages/
│   ├── SadMealsLanding.jsx         # Retro 90s landing with food menu
│   ├── Home.jsx                     # Stone Age Feast home page
│   ├── Menu.jsx                     # Multi-category menu system
│   ├── Delivery.jsx                 # 3-step delivery form
│   ├── Login.jsx                    # Cursed login with password rules
│   └── styles/
│       ├── sadmeals.css             # Landing page styling
│       ├── home.css, menu.css, etc.
│       ├── login.css
│       ├── delivery.css
│       └── chaos.css                # Shared chaos elements
├── components/
│   ├── ChaosPopup.jsx              # Random fake popups
│   ├── ChaosNotifications.jsx      # Fake notification toasts
│   ├── FakeLoadingScreen.jsx       # Retro loading animation
│   ├── ChaosCaptcha.jsx            # Impossible CAPTCHA
│   ├── OrderCompletedPopup.jsx     # Success card (styled like Uiverse)
│   ├── PageLoader.jsx              # Page transition loader
│   ├── FakeNavBar.jsx              # System monitor navbar
│   ├── DecorativeElements.jsx      # Floating fake alerts
│   └── styles/
│       ├── pageloader.css
│       ├── fakenavbar.css
│       └── decorative.css
├── styles/
│   ├── sadmeals.css                # SAD_MEALS landing theme
│   ├── shared.css                  # Global theme variables & consistency
│   └── index.css
└── App.css

public/
└── song.mp3                        # Chaos background music
```

---

## 🎮 User Flows

### Flow 1: SAD_MEALS Landing → Delivery
1. Land on **SAD_MEALS** retro terminal interface
2. Browse 8 hilariously bad food items (Cold Fries, Soggy Napkins, etc.)
3. Click "ORDER_NOW.EXE" → Add to cart (chaos popup appears)
4. Click "CHECKOUT" → Navigate to Delivery form
5. Fill 3-step form (form keeps expanding)
6. Wait through fake loading screen (87% forever)
7. See "Order Completed" success popup with Zomato-style comment
8. Redirect to home

### Flow 2: Stone Age Menu → Checkout
1. Start at **Home** page
2. Click "ORDER NOW" → Go to **Menu**
3. Select items from 3 categories (Meat, Vegetarian, Drinks)
4. Add to cart (3 confirmation popups required)
5. Proceed to delivery
6. Complete form
7. Order success!

### Flow 3: Login Chaos
1. Land on **Login** page
2. Enter email (must have @)
3. Create impossible password (needs: 8 chars, uppercase, number, "dinosaur" word)
4. Solve CAPTCHA (unanswerable trivia)
5. Confirm password matches
6. Fake loading for 5 seconds
7. Finally access home page

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Steps
```bash
# Clone or download the project
cd "Unhinged UI"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🎬 How to Use

1. **Start the app**: `npm run dev`
2. **Navigate pages**: Use sidebar/nav buttons (some rotate randomly!)
3. **Add items**: Click "ORDER_NOW.EXE" on SAD_MEALS landing or items on Menu
4. **Complete order**: Fill delivery form (3 steps, be patient 😅)
5. **Experience chaos**: Random popups, alerts, fake errors will appear
6. **Success**: See order completion popup after fake loading

---

## 🎨 Design Philosophy

### Retro 1990s Aesthetic
- Windows 95-style UI (beveled buttons, gray backgrounds)
- CRT scanlines overlay
- Terminal-style fonts (Courier New)
- Glitch animations & color shifts
- Fake system monitor bars

### Intentional Bad UX
- ✨ Frustrating but **ALWAYS functional**
- 😤 Confusing navigation flows
- 🔊 Loud, unexpected audio
- 📊 Fake system metrics that change randomly
- ⚠️ Misleading error messages
- ⏳ Progress bars that don't progress
- 🎯 Pop-ups blocking important content

### Still Completable
- Users CAN finish the order
- All buttons work (even if confusing)
- No hard crashes or freezes
- Forms are fillable and submittable

---

## 📊 Chaos Statistics

| Element | Count |
|---------|-------|
| **Pages** | 5 |
| **Components** | 8+ chaos components |
| **Food Items** | 8 hilariously bad options |
| **Fake Popups** | 6+ random types |
| **Notification Types** | 10+ random messages |
| **Loading States** | 3 different fake loaders |
| **System Errors** | 8+ random warnings |
| **Audio Triggers** | 15+ events |

---

## 🎁 Features Breakdown

### SAD_MEALS Landing Page
- Retro terminal header with glitch animation
- Sidebar navigation with .EXE files
- 8-item food grid with RGB status colors
- System warning box
- Error section with fake diagnostics
- Billing breakdown that updates with cart
- Action buttons (Checkout, Proceed to Menu, Exit)
- Working add-to-cart for each item

### Home Page (Stone Age Feast)
- Hero section with CTA
- Featured items (no add-to-cart here - intentionally confusing!)
- Rotating navigation buttons
- Random redirect button
- Decorative floating alerts
- About section

### Menu Page
- Multi-category selector (Meat, Veg, Drinks)
- 10+ items with descriptions
- Working add-to-cart on each
- Multiple confirmation popups
- Chaos animations

### Delivery Page
- 3-step form (Name, Phone → Address, Tribe → Confirm)
- Fake loading screen after submission
- Order completed popup with success animation
- Redirect to home after completion

### Login Page
- Email step
- Impossible password requirements display
- CAPTCHA verification (unanswerable questions)
- Confirmation dialog
- Fake loading before entry

---

## 🔊 Audio

- **File**: `public/song.mp3` (retro chiptune/80s style)
- **Triggers**: Popups, alerts, notifications, loading screens
- **Volume**: Varies (0.3 - 0.5) depending on event importance
- **Auto-plays**: Never blocks user (uses `.catch()`)

---

## 🎯 Competition Criteria Met

### ✨ Creativity
- Unique retro 1990s food delivery theme
- Hilariously bad food items (Cold Fries, Soggy Napkins, Grease Trap, etc.)
- Custom chaos components and animations
- Multiple layers of frustration (visual + functional)

### 😤 User Frustration
- Confusing navigation flows
- Impossible password requirements
- Moving buttons
- Random popup interruptions
- Fake loading screens stuck at 87%
- Excessive notifications
- System alerts for no reason

### 😂 Humor & Execution
- Funny food names and descriptions
- Retro 90s jokes and references
- Self-aware error messages
- Sarcastic buttons and warnings
- Playful chaos (not mean-spirited)

### 🏆 Overall Experience
- Fully functional despite chaos
- Cohesive visual theme
- Well-organized code
- Smooth animations and transitions
- Multiple working user flows

---

## ⚙️ Key Components Explained

### ChaosPopup
Random fake ads and warnings that appear at intervals. Has moving YES button.

### PageLoader
Retro 56k modem-style loader shown between page transitions. Stuck at 87%.

### FakeNavBar
System monitor bar showing fake CPU/RAM/HDD usage and random notifications.

### DecorativeElements
Floating alerts in bottom-right that auto-close. Include memory leaks, disk errors, etc.

### OrderCompletedPopup
Success card styled like modern design (Uiverse), includes Zomato-style comment section.

### ChaosCaptcha
Unanswerable CAPTCHA trivia questions during login.

---

## 🛠️ Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (responsive)

---

## 📝 Notes

- **No malicious code**: This is purely UX chaos, no actual harmful scripts
- **Fully reversible**: All chaos is cosmetic and state-based
- **Performance**: Despite the chaos, app runs smoothly
- **Accessibility**: While chaotic visually, structure is semantic

---

## 🏅 Competition Submission Info

**Project**: Unhinged UI/UX Crimes - SAD_MEALS  
**Category**: Most Evil UX / Funniest Interface / Most Creative Chaos  
**Team**: Solo  
**Tech Stack**: React 18 + Vite + Pure CSS  

---

## 🎬 Demo Features to Highlight

1. **Complete the order flow** from start to finish
2. **Try the login** with password "Dinosaur123" (includes the word dinosaur!)
3. **Add items** from SAD_MEALS landing and watch the cart update
4. **Observe the chaos**: Random popups, floating alerts, status changes
5. **Wait for loading screens** to see the retro 56k modem aesthetic
6. **Check the FakeNavBar** for changing system metrics
7. **Notice the glitch effects** on titles and animations

---

## 📜 License

Created for **Unhinged UI/UX Crimes Competition** 2026  
Open source for educational/competition purposes

---

**Built with ❤️ and maximum frustration** 🍊

