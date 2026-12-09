# Mubarak Arabian Mandi House (@Kachiguda, Hyderabad)
### Official Website Architecture & Dine-In Table Booking Portal

A complete, responsive, mobile-first website for **Mubarak Arabian Mandi House**, located at Ganeriwal Complex, Kachiguda, Hyderabad.

---

## 🌟 Brand & Visual Identity
- **Name:** Mubarak Arabian Mandi House (`@Kachiguda`)
- **Logo:** Official cream-and-gold crescent `M` emblem on dark espresso `#0E0500` (`assets/logo.png`)
- **Address:** 2nd Floor, Ganeriwal Complex, Main Rd, opp. Kumar Theater, Railway Quarters, Kachiguda, Hyderabad, Telangana 500027
- **Phone & WhatsApp:** `+91 80968 08181`
- **Hours:** Monday – Sunday, 12:00 PM – 12:30 AM (12.5 hrs daily service)
- **Ratings:** 4.7 / 5 on Justdial (4,034+ reviews) & 4.2 / 5 on Swiggy
- **FSSAI License:** `13625011000313`

### 🎨 Visual Theme & Palette
- **Canvas / Background:** Warm Cream (`#FAF6EE`) & Soft Parchment (`#F2EAE0`)
- **Header, Hero Scrim & Footer:** Deep Espresso (`#1B1410` / `#0E0500`)
- **Primary Accent:** Royal Burgundy (`#7A232E`)
- **Secondary Accent:** Brushed Antique Gold (`#B5892E` / `#C9A24D`)
- **Typography:** Editorial Serif (`Cormorant Garamond` / `Playfair Display`) paired with clean Sans-serif (`Plus Jakarta Sans`)
- **Strict Visual Prohibitions Followed:** NO party lights, NO neon or cyberpunk glows, NO purple SaaS gradients. Surfaces are matte, warm, tactile, and accented with subtle hairline gold borders.

---

## 📂 Project Architecture

```
mubarak-mandi-house/
├── assets/
│   ├── logo.png                   # Official restaurant emblem logo
│   ├── hero_mandi_banquet.png     # Full-bleed lantern-lit Mandi banquet
│   ├── signature_mix_mandi.png    # Mubarak Special Mix Mandi platter
│   └── emblem_badge.png           # Circular emblem badge
├── css/
│   └── styles.css                 # Custom responsive stylesheet & design system
├── js/
│   ├── menu-data.js               # 168+ item structured dine-in menu database
│   └── main.js                    # Filter engine, zero-payment reservation & WhatsApp alert
├── index.html                     # 1. Home Page
├── story.html                     # 2. Our Story Page
├── menu.html                      # 3. Filterable & Interactive Menu Page (168+ Items)
├── reserve.html                   # 4. Zero-Payment Table Booking Page
├── contact.html                   # 5. Contact, Location & Google Map Page
├── booking-sheet-webhook.gs       # Ready-to-deploy Google Apps Script for Google Sheets
└── README.md                      # Documentation
```

---

## 🍽️ Five-Page Architecture Breakdown

### 1. Home (`index.html`)
- Full-bleed lantern-lit Mandi hero with dark scrim.
- Official logo in navbar, hero, and footer.
- Verified 4.7★ Justdial rating badge.
- Live operating hours badge showing whether the restaurant is currently Open.
- Showcase of signature communal platters:
  - **5-Person Mix Mandi** (₹1,650)
  - **8-Person Royal Mandi** (₹2,550)
  - **“Make it a Mandi” upgrade** (+₹249)
- Four Pillars of Mubarak Mandi (Dum Pit Cooking, Private Dining Majlis, Late-Night Hub, Halal & Ghee Roasts).
- Verified patron reviews and primary "Reserve a Table" CTA.

### 2. Our Story (`story.html`)
- Authentic narrative on Yemeni slow-pit Mandi & Khabsa traditions.
- Fusion of Arabian, Royal Nizami, South Indian Ghee Roasts, and Indo-Chinese starters.
- Details on the Private Dining Room (PDR) and floor-carpeted Arabian Majlis.
- Kachiguda midnight food hub narrative (serving until 12:30 AM every night).

### 3. Filterable Menu (`menu.html`)
- Complete **168+ item** dine-in menu categorized into:
  - Chicken Mandi & Khabsa (16 items, ₹270–₹950)
  - Mutton Mandi & Khabsa (13 items, ₹360–₹1,250)
  - Seafood Mandi & Khabsa (12 items, ₹360–₹1,080)
  - Veg Mandi & Khabsa (22 items, ₹260–₹850)
  - Tandoori & Kebabs (18 items, ₹180–₹490)
  - Chinese Starters (28 items: Veg ₹180–₹230, Non-Veg ₹250–₹300, Seafood ₹380)
  - Curries, Breads & Soups (32 items: Curries ₹240–₹450, Breads ₹30–₹70, Soups ₹70–₹150)
  - Desserts & Drinks (24 items: Kunafa ₹250, Double Ka Meetha, Qurbani, Saudi Champagne)
- Real-time search bar across item names, ingredients, and tags.
- Pure Veg / Non-Veg toggle switch.
- **"+ Pre-Select"** action button on dish cards allowing guests to attach their favorite platters to their table booking request.

### 4. Reserve a Table (`reserve.html`)
- **Zero-Payment Feature:** Strictly NO advance deposit, gateway fees, or credit cards required.
- Form fields: Full Name, 10-digit Phone/WhatsApp, Date, Time Slot (12:00 PM – 12:30 AM), Party Size, Seating Preference (Main Hall / Arabian Majlis / Private Dining Room), and Platter Pre-Order notes.
- **On Submit Flow:**
  - Instantly constructs and opens a formatted WhatsApp alert to **+91 80968 08181**.
  - Logs the reservation to `localStorage` (offline backup).
  - Fires an asynchronous payload to the Google Apps Script webhook to record the guest in Google Sheets.
  - Pops open an interactive Confirmation Voucher dialog with print and call buttons.

### 5. Contact & Location (`contact.html`)
- Responsive embedded Google Map for Ganeriwal Complex (opp. Kumar Theater, Kachiguda).
- One-tap directions and live location sharing on WhatsApp.
- Parking guide: free basement & courtyard parking lot + street parking.
- Transit proximity: 700m from Kachiguda Railway Station.
- Amenities list, accepted payment methods (UPI, Cards, NFC, Cash), and social handles.

---

## 🚀 How to Run Locally

You can open any of the HTML files directly in your web browser, or serve them with a lightweight HTTP server:

```powershell
# In PowerShell:
cd "C:\Users\Nikhil\OneDrive\Documents\mubarak-mandi-house"

# Using Node's npx serve or http-server:
npx serve .
# or
npx http-server -p 3000
```

Open [http://localhost:3000](http://localhost:3000) or double click `index.html` to view the website.
