/**
 * Centralized Wedding Configuration for Rohit & Sadhana
 * ----------------------------------------------------
 * Single source of truth for couple details, dates, events,
 * venues, Google Maps links, music configuration, and WhatsApp links.
 */

export const SHIV_PARTY_PLOT_MAPS_URL =
  "https://maps.google.com/maps?cs=0&hl=en-GB&sca_esv=8402370938308d0a&client=ms-android-oppo-terr1-rso2&udm&fvr=1&pvq=Cg0vZy8xMW4zbGxtZGtiIhUKD3NoaXYgcGFydHkgcGxvdBACGAOJAT0s_Etd40lL&lqi=ChdzaGl2IHBhcnR5IHBsb3QgYWRkcmVzcyICSAFIquSmqY60gIAIWh0QABABEAIYABgBGAIiD3NoaXYgcGFydHkgcGxvdJIBDGJhbnF1ZXRfaGFsbA&vet=10CAAQoqAOahcKEwj4zOT7jreYAxUAAAAAHQAAAAAQBw..i&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3be051006dbeb1b5:0x4b49e35d4bfc2c3d";

export const SHIV_PARTY_PLOT_EMBED_URL =
  "https://maps.google.com/maps?q=Shiv%20Party%20Plot,%204VRC%2BMV3,%20Karadva%20Rd,%20Millenium%20Park,%20Karadva%20Gam,%20Surat,%20Gujarat%20394210&t=&z=15&ie=UTF8&iwloc=&output=embed";

export const weddingData = {
  couple: {
    groomName: "Rohit",
    brideName: "Sadhana",
    coupleDisplay: "Rohit ❤️ Sadhana",
    coupleCaps: "ROHIT ❤️ SADHANA",
    groomIntro: {
      name: "Rohit",
      role: "The Groom",
      familyNote: "Blessed by Family & Loved Ones",
      description:
        "Stepping into a sacred lifelong partnership rooted in warmth, family values, and joyful celebration.",
    },
    brideIntro: {
      name: "Sadhana",
      role: "The Bride",
      familyNote: "Blessed by Family & Loved Ones",
      description:
        "Embracing a radiant new chapter filled with grace, laughter, cherished traditions, and endless love.",
    },
  },

  dates: {
    day1Label: "09 December 2026",
    day2Label: "10 December 2026",
    shortRange: "9 & 10 December 2026",
    countdownTargetISO: "2026-12-10T18:00:00+05:30",
  },

  openingScreen: {
    eyebrow: "Together With Our Families",
    title: "ROHIT ❤️ SADHANA",
    tagline: "Two Hearts, One Beautiful Journey",
    buttonLabel: "OPEN WEDDING INVITATION",
  },

  hero: {
    heading: "Rohit ❤️ Sadhana",
    subtitle: "Celebrating Love, Togetherness & Forever",
    backdropImage: "/images/og-wedding-preview.jpg",
  },

  invitation: {
    heading: "Wedding Invitation",
    paragraphs: [
      "With the blessings of our families, we joyfully invite you to celebrate the beautiful wedding of Rohit & Sadhana.",
      "Your presence, love, and blessings will make our special moments even more memorable.",
      "We look forward to celebrating this beautiful beginning with you.",
    ],
    signOff: "Warmly awaited by both families",
  },

  whatsapp: {
    phoneDisplay: "+91 9510762659",
    phoneDigits: "919510762659",
    fallbackWebsiteUrl: "[WEBSITE URL]",
    visitNotificationMessage:
      "Someone has opened the Rohit & Sadhana Wedding Invitation!",
    familyContactMessage:
      "Namaste! Reaching out regarding Rohit & Sadhana's wedding invitation.",
  },

  // Wedding Ceremony Venue ONLY (10 December 2026, 6:00 PM onwards)
  weddingVenue: {
    name: "Shiv Party Plot",
    occasion: "Wedding Ceremony • 10 December 2026 • 6:00 PM onwards",
    addressLine1: "4VRC+MV3, Karadva Rd, Millenium Park",
    addressLine2: "Karadva Gam, Surat, Karadva, Gujarat 394210",
    fullAddress:
      "4VRC+MV3, Karadva Rd, Millenium Park, Karadva Gam, Surat, Karadva, Gujarat 394210",
    mapsUrl: SHIV_PARTY_PLOT_MAPS_URL,
    embedUrl: SHIV_PARTY_PLOT_EMBED_URL,
    directionsLabel: "Open in Google Maps",
  },

  timeline: [
    {
      dayId: "day-1",
      dateLabel: "09 DECEMBER 2026",
      venueLabel: "Bride's Home (Girl's House)",
      entries: [
        { time: "7:00 PM", title: "Haldi Ceremony" },
        { time: "7:00 PM", title: "Mehndi Ceremony" },
        { time: "7:00 PM – 11:00 PM", title: "DJ Night" },
      ],
    },
    {
      dayId: "day-2",
      dateLabel: "10 DECEMBER 2026",
      venueLabel: "Bride's Home & Shiv Party Plot",
      entries: [
        {
          time: "9:00 AM",
          title: "Mantri Pooja",
          venue: "Bride's Home (Girl's House)",
        },
        {
          time: "6:00 PM onwards",
          title: "Wedding Ceremony",
          venue: "Shiv Party Plot, Karadva Rd, Surat",
          isHighlight: true,
        },
      ],
    },
  ],

  events: [
    {
      id: "haldi",
      theme: "haldi",
      dayGroup: "day-1",
      date: "09 December 2026",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      description:
        "An auspicious evening bathed in turmeric glow, fresh marigold garlands, joyful folk tunes, and warm family blessings.",
      subtitle: "Golden turmeric blessings & marigold hues",
    },
    {
      id: "mehndi",
      theme: "mehndi",
      dayGroup: "day-1",
      date: "09 December 2026",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      description:
        "Celebrate intricate henna artistry, emerald floral decor, cheerful dholak rhythms, and treasured moments with loved ones.",
      subtitle: "Intricate henna motifs & emerald elegance",
    },
    {
      id: "dj-night",
      theme: "dj",
      dayGroup: "day-1",
      date: "09 December 2026",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      description:
        "Dance the night away under dazzling lights with energetic beats, celebratory moves, and unforgettable festive spirit.",
      subtitle: "Vibrant party lights, music & dance celebration",
    },
    {
      id: "mantri-pooja",
      theme: "pooja",
      dayGroup: "day-2",
      date: "10 December 2026",
      time: "9:00 AM",
      venue: "Bride's Home (Girl's House)",
      description:
        "A serene morning of sacred prayers, saffron marigold offerings, and divine blessings before the grand wedding celebrations.",
      subtitle: "Sacred prayers & devotional morning blessings",
    },
    {
      id: "wedding",
      theme: "wedding",
      dayGroup: "day-2",
      isHighlight: true,
      date: "10 December 2026",
      time: "6:00 PM onwards",
      venue: "Shiv Party Plot",
      address:
        "4VRC+MV3, Karadva Rd, Millenium Park, Karadva Gam, Surat, Karadva, Gujarat 394210",
      mapsUrl: SHIV_PARTY_PLOT_MAPS_URL,
      description:
        "The grand royal celebration uniting Rohit & Sadhana beneath the sacred mandap—celebrating timeless vows, rose petals, and lifelong togetherness.",
      subtitle: "Sacred vows beneath the royal mandap",
    },
  ],

  story: {
    title: "Our Beautiful Journey",
    subtitle:
      "Every milestone brings two families closer together in love, respect, and timeless tradition.",
    chapters: [
      {
        id: "chapter-1",
        step: "Chapter I",
        title: "Two Hearts, One Promise",
        dateLabel: "The Beginning",
        description:
          "What began as a quiet blessing from our families blossomed into warmth, mutual admiration, and a bond built to last a lifetime.",
        image: "/images/story-1.jpg",
        imageAlt:
          "Artistic Indian wedding illustration of mehndi-adorned bride hand reaching toward groom hand over rose petals",
      },
      {
        id: "chapter-2",
        step: "Chapter II",
        title: "Colors, Henna & Celebration",
        dateLabel: "09 December 2026",
        description:
          "From vibrant turmeric and intricate henna to lively music under festive lights, every evening moment draws our loved ones closer.",
        image: "/images/story-2.jpg",
        imageAlt:
          "Luxury illustration of jasmine, crimson rose, and marigold varmala garlands on an ornate brass platter",
      },
      {
        id: "chapter-3",
        step: "Chapter III",
        title: "Forever at the Mandap",
        dateLabel: "10 December 2026",
        description:
          "Surrounded by sacred fire, floral garlands, and your heartfelt blessings, Rohit & Sadhana step hand-in-hand into forever.",
        image: "/images/story-3.jpg",
        imageAlt:
          "Heritage Indian palace courtyard wedding mandap draped in royal maroon and champagne gold with glowing diyas",
      },
    ],
  },

  music: {
    songTitle: "Kudmayi",
    movieTitle: "Rocky Aur Rani Kii Prem Kahaani",
    // Official Saregama Music YouTube video ID for Kudmayi (Film Version)
    youtubeVideoId: "4vFw1dzXQDs",
    // Cut first 15 seconds (Saregama intro) and start cleanly at 0:15
    startSeconds: 15,
    // Optional direct local audio file (e.g. "/audio/kudmayi.mp3") if provided later
    customAudioSrc: "",
  },
};

export function buildWhatsAppShareText(websiteUrl) {
  const safeUrl = websiteUrl || weddingData.whatsapp.fallbackWebsiteUrl;
  return [
    "You're warmly invited to celebrate the wedding of Rohit & Sadhana!",
    "",
    "09 December 2026 – Haldi, Mehndi & DJ Night (Bride's Home)",
    "10 December 2026 – Mantri Pooja (9:00 AM, Bride's Home) & Wedding Ceremony (6:00 PM onwards, Shiv Party Plot)",
    "",
    `Wedding Venue Google Maps: ${SHIV_PARTY_PLOT_MAPS_URL}`,
    "",
    "Please join us and bless the couple.",
    "",
    `Open your wedding invitation here: ${safeUrl}`,
  ].join("\n");
}

export function buildWhatsAppShareUrl(websiteUrl) {
  return `https://wa.me/?text=${encodeURIComponent(
    buildWhatsAppShareText(websiteUrl)
  )}`;
}

export function buildWhatsAppVisitNotificationUrl() {
  return `https://wa.me/${weddingData.whatsapp.phoneDigits}?text=${encodeURIComponent(
    weddingData.whatsapp.visitNotificationMessage
  )}`;
}

export function buildWhatsAppContactUrl() {
  return `https://wa.me/${weddingData.whatsapp.phoneDigits}?text=${encodeURIComponent(
    weddingData.whatsapp.familyContactMessage
  )}`;
}

export function buildWhatsAppRsvpUrl({ guestName, message }) {
  const lines = [
    "🌸 *Wedding RSVP – Rohit ❤️ Sadhana*",
    "",
    `*Name:* ${guestName.trim()}`,
  ];

  if (message && message.trim()) {
    lines.push(`*Message:* ${message.trim()}`);
  }

  lines.push("", "Sent via Rohit & Sadhana's Digital Wedding Invitation");

  return `https://wa.me/${weddingData.whatsapp.phoneDigits}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
