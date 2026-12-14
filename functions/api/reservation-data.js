// Reservation calendar management
// --------------------------------
// Miya can update the calendar by editing only this list.
//
// status: "open" | "full" | "cancelled"
// private: true prevents anyone else from joining the class.
// bookedGuests and capacity control the remaining-seat count.
// artwork.image may be left blank until an image is ready.
// Add only classes that have been confirmed as held. The image is optional.
// Use imageType: "sample" when the image is a sample instead of a guest photo.
export const HELD_CLASSES = [
  {
    id: "2026-11-15-1000-sunset-paradise",
    date: "2026-11-15",
    startTime: "10:00",
    artwork: {
      name: { en: "Sunset Paradise", ja: "Sunset Paradise" }
    },
    image: "/images/sunset-paradise-nov-15-2026-held-class.jpg?v=20261122-01",
    imageAlt: {
      en: "Guests holding their completed Sunset Paradise paintings at Pinto Beetle",
      ja: "Pinto Beetleで完成したSunset Paradiseの作品を持つゲスト"
    },
    imageType: "guest"
  }
];

export const RESERVATION_SESSIONS = [
  {
    id: "2026-11-26-1000-artwork-tbd",
    date: "2026-11-26",
    startTime: "10:00",
    endTime: "12:30",
    artwork: {
      name: { en: "Painting TBD", ja: "作品未定" },
      image: ""
    },
    capacity: 6,
    bookedGuests: 2,
    private: false,
    status: "open"
  },
  {
    id: "2026-12-19-1300-under-the-sea-pair",
    date: "2026-12-19",
    startTime: "13:00",
    artwork: {
      name: { en: "Under the Sea – Pair Painting", ja: "Under the Sea – Pair Painting" },
      image: "/images/under-the-sea-for-pair-paint-design.jpg?v=20260716-01"
    },
    flyer: "/images/under-the-sea-dec-19-2026-flyer.jpg",
    flyerDimensions: [1254, 1254],
    description: {
      ja: "2枚のキャンバスをつなげて、ひとつの海の世界を完成させよう！\n親子やお友達、カップルで楽しむペアペインティング。初めての方も大歓迎です。",
      en: "Create a beautiful underwater world together with two canvases!\nPerfect for families, friends, and couples. Beginners are welcome!"
    },
    capacity: 6,
    bookedGuests: 2,
    private: false,
    status: "open"
  }
];

export function findReservationSession(sessionId) {
  return RESERVATION_SESSIONS.find((session) => session.id === sessionId) || null;
}

export function remainingSeats(session) {
  if (!session || session.private || session.status === "cancelled") {
    return 0;
  }

  if (session.status === "full") {
    return 0;
  }

  return Math.max(0, Number(session.capacity || 0) - Number(session.bookedGuests || 0));
}
