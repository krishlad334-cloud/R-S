# Rohit ❤️ Sadhana — Premium Animated Indian Wedding Invitation

A royal, mobile-first digital Indian wedding invitation website built with **Next.js (App Router)**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Designed for sharing directly with guests over WhatsApp with zero backend dependencies.

---

## Key Features

- **Cinematic Royal Gate Opening**: Animated wedding doors, falling rose petals, rotating mandala, golden sparkles, and `"OPEN WEDDING INVITATION"` reveal.
- **Full-Screen Royal Hero & Invitation**: Intertwined gold wedding rings, royal maroon & champagne gold theme, bride & groom introductions, and blessings message.
- **Live Countdown Timer**: Real-time Days, Hours, Minutes, and Seconds countdown targeting **10 December 2026 at 6:00 PM IST** with smooth Framer Motion number transitions.
- **Chronological Two-Day Timeline & Individual Event Themes**:
  - **09 December 2026 — Bride's Home (Girl's House)**: Combined day showcase with dedicated cards for **Haldi Ceremony** (`7:00 PM to 11:00 PM`, marigold/yellow), **Mehndi Ceremony** (`7:00 PM to 11:00 PM`, emerald/henna), and **DJ Night** (`7:00 PM to 11:00 PM`, neon equalizer & party glow).
  - **10 December 2026 — Mantri Pooja**: Devotional saffron-and-gold card (`9:00 AM`, **Bride's Home (Girl's House)**).
  - **10 December 2026 — Wedding Ceremony (Main Highlight)**: Royal maroon, champagne gold & ivory mandap highlight card (`6:00 PM onwards`, **Shiv Party Plot**, `4VRC+MV3, Karadva Rd, Millenium Park, Karadva Gam, Surat, Karadva, Gujarat 394210`) with Google Maps navigation.
- **Our Beautiful Journey**: Illustrated chapter showcase ready for couple photography.
- **WhatsApp Integration (`+91 9510762659`)**:
  - **Share Wedding Invitation**: Pre-filled WhatsApp invitation message including the live site URL and Wedding Venue Google Maps link.
  - **RSVP via WhatsApp**: Simple form collecting Guest Name and an optional message for the couple, opening WhatsApp pre-addressed to `+91 9510762659`.
  - **Guest Visit Notification (Click-to-Chat)**: Static frontends cannot silently send WhatsApp messages without an authorized backend WhatsApp Business API. Guests can tap **Send Visit Ping** to send `"Someone has opened the Rohit & Sadhana Wedding Invitation!"` via WhatsApp.
- **Optional Background Music (`Kudmayi` – *Rocky Aur Rani Kii Prem Kahaani*)**: Preloads the official Saregama Music YouTube stream (`4vFw1dzXQDs`), automatically starts at the 15-second mark (`0:15`) on the visitor's first click on the page or opening button, and provides a clean floating play/pause pill button without any intrusive video overlay. (Optionally supports a local licensed MP3 via `music.customAudioSrc` in `data/weddingData.js`.)
- **Accessible & Mobile-Optimized**: Respects `prefers-reduced-motion`, prevents horizontal overflow, and uses touch-friendly buttons for iOS Safari, Android Chrome, and WhatsApp in-app browsers.

---

## Customizing Wedding Details

All configurable text, dates, timings, wedding venue, Google Maps links, music config, and WhatsApp links live in:

- [`data/weddingData.js`](./data/weddingData.js)

### Quick Checklist Before Sharing With Guests

1. Open `data/weddingData.js` if you want to customize family notes (`couple.groomIntro.familyNote` & `couple.brideIntro.familyNote`) or venue labels.
2. Optionally replace the artwork in `public/images/` (`story-1.jpg`, `story-2.jpg`, `story-3.jpg`, `og-wedding-preview.jpg`) with couple photographs.
3. Music currently uses the official Saregama Music YouTube player for **Kudmayi** (`4vFw1dzXQDs`); to use a local licensed MP3 instead, place it in `public/audio/` and set `music.customAudioSrc` in `data/weddingData.js`.

---

## Project Structure

```text
app/
  layout.js              # Metadata, Open Graph preview tags, Google Fonts
  page.js                # Main client orchestration & audio playback control
  globals.css            # Tailwind v4 tokens, luxury gradients, motion utilities
  icon.svg               # Custom wedding crest favicon
  loading.js             # Route loading state
  error.js               # Error boundary fallback
  components/
    OpeningAnimation.js  # Animated royal gates & opening experience
    HeroSection.js       # Full-screen hero with rings, petals & sparkles
    InvitationSection.js # Invitation card + Bride & Groom introductions
    CountdownTimer.js    # Live Days / Hours / Minutes / Seconds timer
    WeddingEvents.js     # Two-day timeline & themed event cards
    WeddingStory.js      # "Our Beautiful Journey" photo story section
    VenueSection.js      # Venue details & Google Maps directions
    RSVPSection.js       # WhatsApp RSVP form & fallback copy controls
    WhatsAppButton.js    # Share invite, visit ping & family contact cards
    MusicPlayer.js       # Floating optional instrumental audio toggle
    Footer.js            # Animated footer with back-to-top & quick links

components/
  animations/            # Reusable Framer Motion effects & petals
  ui/                    # Ornamental borders, dividers & badges

data/
  weddingData.js         # Centralized static wedding configuration

public/
  images/                # OG preview & story artwork
  audio/                 # Royalty-free Indian wedding instrumental WAV
  decorations/           # Mandala, royal arch & wedding rings SVGs
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Run production server locally
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel

1. Push this project repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js framework preset (`npm run build`).
4. *(Recommended)* Add an environment variable `NEXT_PUBLIC_SITE_URL` set to your live Vercel URL (e.g. `https://rohit-sadhana-wedding.vercel.app`) so Open Graph WhatsApp link previews resolve your exact canonical domain cleanly.
5. Deploy and share the live link on WhatsApp!
# R-S
