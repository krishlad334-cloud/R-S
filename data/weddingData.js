/**
 * Centralized Wedding Configuration for Rohit & Sadhana
 * ----------------------------------------------------
 * Update dates, event timings, venues, street addresses, Google Maps links,
 * audio source, and WhatsApp details in this single file.
 */

export const weddingData = {
  couple: {
    groomName: "Rohit",
    brideName: "Sadhana",
    coupleDisplay: "Rohit ❤️ Sadhana",
    coupleCaps: "ROHIT ❤️ SADHANA",
    groomIntro: {
      name: "Rohit",
      role: "The Groom",
      familyNote: "With blessings of [Groom's Parents & Family]",
      description:
        "Stepping into a sacred lifelong partnership rooted in warmth, family values, and joyful celebration.",
    },
    brideIntro: {
      name: "Sadhana",
      role: "The Bride",
      familyNote: "With blessings of [Bride's Parents & Family]",
      description:
        "Embracing a radiant new chapter filled with grace, laughter, cherished traditions, and endless love.",
    },
  },

  dates: {
    day1Label: "09 December 2026",
    day2Label: "10 December 2026",
    shortRange: "9 & 10 December 2026",
    month: "December",
    year: "2026",
    // Exact target timestamp for Wedding Ceremony: 10 December 2026 at 6:00 PM IST
    countdownTargetISO: "2026-12-10T18:00:00+05:30",
  },

  openingScreen: {
    eyebrow: "Together With Our Families",
    title: "ROHIT ❤️ SADHANA",
    tagline: "Two Hearts, One Beautiful Journey",
    buttonLabel: "OPEN WEDDING INVITATION",
    blessingsNote: "Shubh Vivah Invitation",
  },

  hero: {
    heading: "Rohit ❤️ Sadhana",
    subtitle: "Celebrating Love, Togetherness & Forever",
    backdropImage: "/images/og-wedding-preview.jpg",
  },

  invitation: {
    badge: "With Divine Blessings",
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

  /**
   * Separate Event Venues
   * Add each location's street address and Google Maps URL once finalized.
   * When `mapsUrl` is populated, a Google Maps Directions button appears automatically.
   */
  venues: {
    bridesHome: {
      id: "brides-home",
      name: "Bride's Home (Girl's House)",
      occasions: "09 December 2026 • Haldi, Mehndi & DJ Night",
      timingNote: "7:00 PM to 11:00 PM",
      address: "", // Add actual address when ready
      mapsUrl: "", // Add Google Maps URL when actual address is provided
    },
    mantriPooja: {
      id: "mantri-pooja-venue",
      name: "To Be Confirmed.", // Editable placeholder until final Mantri Pooja location is provided
      occasions: "10 December 2026 • Mantri Pooja",
      timingNote: "9:00 AM",
      address: "",
      mapsUrl: "",
    },
    weddingPlot: {
      id: "party-c-party-plot",
      name: "Party C Party Plot",
      occasions: "10 December 2026 • Wedding Ceremony",
      timingNote: "6:00 PM onwards",
      address: "", // Add actual street address when ready
      mapsUrl: "", // Add Google Maps URL when actual address is provided
      isMainWeddingVenue: true,
    },
  },

  timeline: [
    {
      dayId: "day-1",
      dateLabel: "09 DECEMBER 2026",
      venueLabel: "Bride's Home (Girl's House)",
      note: "All three evening celebrations take place together at the same venue.",
      entries: [
        { time: "7:00 PM", title: "Haldi Ceremony" },
        { time: "7:00 PM", title: "Mehndi Ceremony" },
        { time: "7:00 PM – 11:00 PM", title: "DJ Night" },
      ],
    },
    {
      dayId: "day-2",
      dateLabel: "10 DECEMBER 2026",
      venueLabel: "Mantri Pooja & Grand Wedding",
      note: "Morning devotional blessings followed by the royal wedding ceremony.",
      entries: [
        {
          time: "9:00 AM",
          title: "Mantri Pooja",
          venue: "To Be Confirmed.",
        },
        {
          time: "6:00 PM onwards",
          title: "Wedding Ceremony",
          venue: "Party C Party Plot",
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
      startTime: "7:00 PM",
      endTime: "11:00 PM",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      address: "",
      mapsUrl: "",
      description:
        "An auspicious evening bathed in turmeric glow, fresh marigold garlands, joyful folk tunes, and warm family blessings.",
      subtitle: "Golden turmeric blessings & marigold hues",
    },
    {
      id: "mehndi",
      theme: "mehndi",
      dayGroup: "day-1",
      date: "09 December 2026",
      startTime: "7:00 PM",
      endTime: "11:00 PM",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      address: "",
      mapsUrl: "",
      description:
        "Celebrate intricate henna artistry, emerald floral decor, cheerful dholak rhythms, and treasured moments with loved ones.",
      subtitle: "Intricate henna motifs & emerald elegance",
    },
    {
      id: "dj-night",
      theme: "dj",
      dayGroup: "day-1",
      date: "09 December 2026",
      startTime: "7:00 PM",
      endTime: "11:00 PM",
      time: "7:00 PM to 11:00 PM",
      venue: "Bride's Home (Girl's House)",
      address: "",
      mapsUrl: "",
      description:
        "Dance the night away under dazzling lights with energetic beats, celebratory moves, and unforgettable festive spirit.",
      subtitle: "Vibrant party lights, music & dance celebration",
    },
    {
      id: "mantri-pooja",
      theme: "pooja",
      dayGroup: "day-2",
      date: "10 December 2026",
      startTime: "9:00 AM",
      endTime: "",
      time: "9:00 AM",
      venue: "To Be Confirmed.", // Editable placeholder until final venue is decided
      address: "",
      mapsUrl: "",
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
      startTime: "6:00 PM onwards",
      endTime: "",
      time: "6:00 PM onwards",
      venue: "Party C Party Plot",
      address: "",
      mapsUrl: "",
      description:
        "The grand royal celebration uniting Rohit & Sadhana beneath the sacred mandap—celebrating timeless vows, rose petals, and lifelong togetherness.",
      subtitle: "The Royal Highlight • Sacred vows beneath the mandap",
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
        dateLabel: "[Milestone Date / Place]",
        caption: "Replace with your favorite couple photograph when ready.",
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
        caption: "Haldi, Mehndi & DJ Night at Bride's Home (Girl's House).",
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
        caption: "Mantri Pooja & Royal Wedding Ceremony at Party C Party Plot.",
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
    /**
     * Replace `/audio/kudmayi-rocky-aur-rani-placeholder.wav` with your legally
     * licensed or personally owned audio file (e.g., `/audio/kudmayi-rocky-aur-rani.mp3`).
     */
    src: "/audio/kudmayi-rocky-aur-rani-placeholder.wav",
    label: "Kudmayi",
    hint: "Tap to play Kudmayi",
  },
};

export function buildWhatsAppShareText(websiteUrl) {
  const safeUrl = websiteUrl || weddingData.whatsapp.fallbackWebsiteUrl;
  return [
    "You're warmly invited to celebrate the wedding of Rohit & Sadhana!",
    "",
    "09 December 2026 – Haldi Ceremony, Mehndi Ceremony & DJ Night",
    "10 December 2026 – Mantri Pooja & Wedding Ceremony (Party C Party Plot)",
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
