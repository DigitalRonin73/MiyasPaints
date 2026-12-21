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

// Upcoming classes. Add each class between the [ ] below, copying this example:
//   {
//     id: "2027-01-16-1000-sunset-paradise",
//     date: "2027-01-16",
//     startTime: "10:00",
//     endTime: "12:30",
//     artwork: {
//       name: { en: "Sunset Paradise", ja: "Sunset Paradise" },
//       image: ""
//     },
//     capacity: 6,
//     bookedGuests: 0,
//     private: false,
//     status: "open"
//   }
export const RESERVATION_SESSIONS = [];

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
