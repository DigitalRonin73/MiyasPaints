// Smaller picture copies are made when the site publishes (scripts/optimize-images.py).
// setPicture uses them when they exist and keeps the original as the backup.
const PICTURE_SIZES = "auto, (max-width: 700px) 92vw, 600px";
function setPicture(img, url, { sizes = PICTURE_SIZES, original = false } = {}) {
  img.src = url || "";
  img.removeAttribute("srcset");
  img.removeAttribute("sizes");
  const match = !original && /^\/?images\/([^?#]+)(\?[^#]*)?$/.exec(url || "");
  const widths = match && window.IMG_VARIANTS && window.IMG_VARIANTS[match[1]];
  if (widths && widths.length) {
    const base = match[1].replace(/\.[^.]+$/, "");
    img.srcset = widths.map((w) => `/images/${base}.w${w}.webp${match[2] || ""} ${w}w`).join(", ");
    img.sizes = sizes;
  }
}

// Edit all visible English/Japanese text in this translations object.
const translations = {
  en: {
    metaTitle: "Pinto Beetle | Beginner-Friendly Sip & Paint in Okinawa",
    metaDescription: "Relaxed, beginner-friendly sip and paint classes in Yomitan, Okinawa. Small groups up to 6, all materials included, reservations recommended.",
    skipLink: "Skip to content",
    menuToggle: "Open navigation menu",
    languageSelector: "Language selector",
    brandTagline: "Sip & Paint Okinawa",
    navHome: "Home",
    navClasses: "Classes",
    navSchedule: "Sessions / Schedule",
    navAbout: "About",
    navGallery: "Gallery",
    navPrivateEvents: "Private Events",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navContact: "Contact",
    bookNow: "Book Now",
    bookPaintParty: "Request a Session",
    heroViewClasses: "Choose a Painting",
    reserveSeat: "Book a Seat",
    viewClasses: "View Sessions",
    heroEyebrow: "Paint Party Okinawa",
    heroTitle: "Pinto Beetle",
    heroKicker: "Sip. Paint. Unwind.",
    mobileHeroTitle: "Pinto Beetle",
    mobileHeroSubtitle: "No experience needed. Just relax and enjoy painting.",
    heroSubtitle: "No experience needed. Just relax and enjoy painting.",
    heroImageAlt: "Pinto Beetle guests painting together with drinks at a relaxed paint party",
    mobileQuickLinksAria: "Quick links",
    mobileQuickBook: "Book",
    mobileQuickBookAria: "Reserve your seat",
    mobileQuickContact: "Miya",
    mobileQuickContactAria: "Contact Miya",
    perPerson: "per person",
    statLocationMain: "Yomitan",
    statLocationSub: "Okinawa",
    statSuppliesMain: "All",
    supplies: "supplies included",
    quickInfoTitle: "Quick class details",
    reassuranceEyebrow: "Why Pinto Beetle",
    reassuranceTitle: "Why Pinto Beetle?",
    reassuranceIntro: "A relaxed small-group studio where materials, guidance, and a calm pace are prepared for you.",
    experienceEyebrow: "The Experience",
    experienceTitle: "More than just painting",
    experienceIntro: "Take a break from your busy day and enjoy a gentle creative experience in Yomitan.\n\nEach session is guided step by step in a small and friendly setting.\n\nIt is about choosing colors your way, connecting with others, and taking home a painting that feels personal.",
    safeBeginnerTitle: "No experience needed",
    safeBeginnerText: "Beginner friendly",
    safeStepTitle: "Step-by-step guidance",
    safeStepText: "Paint with Miya’s support",
    safeMaterialsTitle: "All materials included",
    safeMaterialsText: "Canvas, paints and tools",
    safeApronText: "Aprons provided",
    safeTakeHomeTitle: "Take your painting home",
    safeTakeHomeText: "Leave with your artwork",
    safeAgesTitle: "Kids and adults welcome",
    safeAgesText: "Families, friends and adults",
    safeSmallTitle: "Small and personal sessions",
    safeSmallText: "A calm setting up to 6 guests",
    infoBeginnerTitle: "Beginner Friendly",
    infoBeginnerText: "Step-by-step guidance, from start to finish.",
    infoBeginnerMain: "Step-by-step guidance,\nfrom start to finish.",
    infoBeginnerBodyOne: "No need to paint exactly like the sample.",
    infoBeginnerClosing: "Take your time,\nand make it your own.",
    infoSmallTitle: "Small Groups",
    infoSmallText: "A calm home studio for up to 6 guests.",
    infoCreativeTitle: "Come As You Are",
    infoCreativeText: "Canvas, paints, brushes, and aprons are ready for you.",
    infoCreativeTagline: "Just bring your “Let’s give it a try!” spirit",
    infoCustomTitle: "Private Events & Parties",
    infoCustomText: "Art experiences for birthdays, gatherings, mobile events, and other special moments.",
    infoSuppliesTitle: "Private Events",
    infoSuppliesText: "Birthdays, gatherings, family time, and small team events are welcome.",
    paintPartyEyebrow: "Gallery",
    paintPartyTitle: "Painting Designs",
    paintPartyIntro: "See something you would love to paint? Choose a design and send your preferred date.",
    christmasPaintingsTitle: "Christmas Paintings",
    newYearPaintingsTitle: "New Year Paintings",
    newYearSheepAlt: "A smiling sheep in a striped scarf under a pastel sky",
    newYearSheepDescription: "Paint a fluffy sheep in a colorful scarf as snow falls over the hills.",
    newYearLambDescription: "A cheerful little lamb welcomes the New Year in a soft, colorful dream.",
    newYearLambAlt: "A smiling little lamb dreaming among white and golden bubbles against a blue, peach, and pink sky",
    christmasFlexibleIntro: "These paintings can also be arranged on your preferred date. Choose a design and ask us about availability.",
    christmasPrevious: "Previous flyer", christmasNext: "Next flyer", christmasClose: "Close",
    christmasView: "Enlarge", christmasUnavailable: "Booking unavailable",

    christmasBookingLink: "Book a Christmas Painting",
    christmasBeachTitle: "Christmas on the Beach",
    christmasBeachDescription: "A pink sunset, a palm tree strung with lights, and a Christmas tree on an Okinawa beach.",
    christmasBeachAlt: "A Christmas tree and a palm tree with lights on a beach at sunset",
    christmasWreathTitle: "Christmas Wreath",
    christmasWreathDescription: "Have fun dabbing on colorful, round ornaments with a sponge brush as you paint your Christmas wreath.",
    christmasEmilyCredit: "Design by Emily Seilhamer",
    christmasWreathAlt: "A green Christmas wreath with a red bow and round red, blue, and yellow ornaments",
    christmasJoyDescription: "A Christmas tree decorated with colorful ornaments. Add a word you love, or let the tree shine on its own.",
    christmasJoyAlt: "The finished JOY painting on an easel, with colorful ornaments on a Christmas tree",
    christmasStarryTitle: "A Starry Christmas Night",
    christmasStarryDescription: "Paint a deep blue sky filled with swirling starlight, then give your Christmas tree a finishing touch with a little golden star.",
    christmasStarryAlt: "A painted Christmas tree with a golden star under swirling starlight in a deep blue sky",
    christmasCocoaDescription: "A red mug of cocoa by a snowy window. Paint a little warmth into winter with heart-shaped steam and marshmallows.",
    christmasCocoaAlt: "A red mug of hot cocoa with heart-shaped steam beside a snowy window and evergreen trees",
    christmasOrnamentsTitle: "Christmas Ornaments",
    christmasOrnamentsDescription: "Three red ornaments hanging from an evergreen branch. Add softly glowing lights and a delicate snowflake for a festive finish.",
    christmasOrnamentsAlt: "Three red Christmas ornaments hanging from an evergreen branch against a green background with softly glowing lights",
    viewGalleryButton: "View the Gallery",
    experienceTypesEyebrow: "For Your Moment",
    experienceTypesTitle: "Choose your experience",
    typeCoupleTitle: "Couple Date",
    typeCoupleText: "A creative date for two",
    typeFamilyTitle: "Family Time",
    typeFamilyText: "Make memories together",
    typeFriendsTitle: "Friends",
    typeFriendsText: "Relaxed time with friends",
    typePrivateTitle: "Private Event",
    typePrivateText: "Birthdays and private gatherings",
    typeTeamTitle: "Team Building",
    typeTeamText: "Small team events",
    typeSoloTitle: "Solo Time",
    typeSoloText: "Join on your own",
    processEyebrow: "How it works",
    processTitle: "Before Your Session",
    processOneTitle: "Choose a painting",
    processOneText: "Pick a design you would like to try.",
    processTwoTitle: "Share your preferred date",
    processTwoText: "Send your preferred date, time range, and group size.",
    processThreeTitle: "Reservation confirmed",
    processThreeText: "We will confirm availability and send the details.",
    processFourTitle: "Come as you are",
    processFourText: "All materials and aprons are prepared for you.",
    processFiveTitle: "Take your artwork home",
    processFiveText: "Leave with your finished painting.",
    partyTropicalTitle: "Tropical Sunset",
    partyTropicalPairTitle: "Tropical Sunset – Pair Painting",
    partyTurtleTitle: "Sea Turtle",
    partyMoonlitTitle: "Moonlit Getto",
    partyFireworksTitle: "Firefly Forest",
    partyCoffeeTitle: "Sunset Paradise",
    partyUnderSeaTitle: "Under The Sea",
    partyUnderSeaPairTitle: "Under the Sea – Pair Painting",
    partyPastelPalmsTitle: "Pastel Palms",
    partyCherryMoonTitle: "Sakura",
    partyMoonlitSakuraTitle: "Moonlit Sakura",
    partyOceanGlowTitle: "Ocean Friends",
    partyMoonlitPalmsTitle: "Moonlit Palm",
    partyEmeraldMoonTitle: "Emerald Moon",
    moonlightSeriesLabel: "Moonlight Series",
    moonlitPalmsNote: "Classic tropical moonlight",
    emeraldMoonNote: "Dreamy emerald moonlit ocean",
    partyTahitiBeachTitle: "Tahiti Beach",
    partySunnyCrabTitle: "Sunny Crab",
    partyPalmCrabTitle: "Palm tree & Little Crab",
    partyPinkPalmsTitle: "Pink Palms",
    partyGoldenBloomsTitle: "Golden Blooms",
    partyHappyBlossomsTitle: "Happy Blossoms",
    partyFinnishNightTitle: "Finnish Night",
    partyVanGoghSunflowersTitle: "Van Gogh Sunflowers",
    partySunsetBreezeTitle: "Sunset Breeze",
    partyBeginner: "Beginner Friendly",
    partyConfidentBeginner: "Confident Beginner",
    partyEasy: "Beginner Friendly",
    viewAllPaintParties: "View the Gallery",
    experienceStoryTitle: "Unwind. Create. Connect.",
    experienceStoryText: "At Pinto Beetle, painting is more than art — it is a gentle creative experience in Yomitan, Okinawa. Slow down, connect with others, and enjoy making something that feels like you.",
    aboutPintoButton: "Meet Your Host",
    hostProfileMessageFirstLine: "May your time painting become",
    hostProfileMessageSecondLine: "a little moment of joy!",
    hostProfileReadMore: "Read more",
    hostProfileShowLess: "Show less",
    hostProfileAlt: "Miya, host of Pinto Beetle",
    classesEyebrow: "Join us for",
    classesTitle: "Upcoming Sessions",
    viewAllClasses: "View Upcoming Sessions",
    pricingEyebrow: "Pricing",
    pricingTitle: "Pricing",
    pricingAdultLabel: "Adults",
    pricingAdultPrice: "¥4,500 / $30",
    pricingKidsLabel: "Kids (Under 12)",
    pricingKidsPrice: "¥3,500 / $25",
    pricingPackageLabel: "Parent & Child Package",
    pricingPackageNote: "1 Adult + 1 Child",
    pricingPackagePrice: "¥7,000 / $45",
    pricingMaterialsNote: "✓ Materials, aprons, and all necessary tools are included.",
    sessionRequestEyebrow: "Choose Your Date",
    sessionRequestTitle: "Prefer another date?",
    sessionRequestBody: "Choose a painting from the gallery and send a date that works for you.",
    sessionRequestButton: "Choose a Date",
    sessionRequestSelected: "Painting and date",
    sessionRequestMessage: "I’d like to choose a painting and date.\n\nPainting idea:\nPreferred date:\nPreferred time:",
    seatsLeft: "{count} seats left",
    calendarAvailable: "New requests",
    calendarJoinable: "Spots available",
    calendarFull: "Full",
    fullDateMessage: "{date} is fully booked. Please choose another date.",
    calendarPrivate: "Private",
    calendarClose: "Closed",
    calendarHeld: "Class held",
    samplePainting: "Sample painting",
    christmasBreak: "🎄 Christmas Break · Dec 22–28",
    newYearBreak: "🎍 New Year Break · Dec 31–Jan 6",
    classBooked: "{count} booked",
    classCapacity: "Capacity {capacity} · {remaining} seats left",
    joinThisClass: "Join this class",
    artworkLocked: "Painting is set for this class and cannot be changed.",
    artworkComingSoon: "Artwork details coming soon",
    openTimeFrom: "{time} or later — new booking",
    availabilityLabel: "Availability",
    dateLabel: "Date",
    timeLabel: "Time",
    locationLabel: "Location",
    priceLabel: "Price",
    materialsLabel: "Materials",
    materialsIncluded: "Materials included",
    durationLabel: "Duration",
    levelLabel: "Level",
    bookClass: "Book now",
    scheduledAlternativeText: "Prefer another date?\nChoose your favorite painting and send a date that works for you.",
    scheduledAlternativeButton: "Choose a Painting",
    stepsEyebrow: "How It Works",
    stepsTitle: "Create something beautiful",
    stepOneTitle: "Choose a painting",
    stepOneText: "Pick the design you would like to paint.",
    stepTwoTitle: "Share your date",
    stepTwoText: "Tell us your preferred date, time range, and group size.",
    stepThreeTitle: "Create Your Way",
    stepThreeText: "Paint, connect, and take home a piece that feels like you.",
    aboutEyebrow: "About the Host",
    aboutTitle: "Warm guidance, playful creativity",
    aboutText: "I create beginner-friendly painting experiences where guests can slow down, connect, and enjoy making something personal.",
    instructorTitle: "Miya",
    instructorIntro: "I create relaxed, beginner-friendly painting experiences where everyone can enjoy the process.",
    instructorClosing: "No pressure, no perfection. Just time to slow down, create, and have fun.",
    instructorLanguageNote: "English is not my first language, but I’ll do my best to make your experience enjoyable.",
    miyaAlt: "Pinto Beetle guests painting together in an ocean-view room",
    seeGallery: "View Gallery",
    galleryEyebrow: "Moments from Pinto Beetle",
    galleryTitle: "Moments from Pinto Beetle",
    galleryIntro: "A glimpse of our painting sessions, from the creative process to the finished artwork and happy moments.",
    galleryViewMore: "View More",
    galleryShowLess: "Show Less",
    viewAllDesigns: "View More Designs",
    showFewerDesigns: "Show Less",
    galleryPaintAlt: "Pinto Beetle class guests painting together by the ocean-view windows",
    galleryStudentAlt: "Pinto Beetle guests smiling during an ocean-view painting class",
    galleryGroupAlt: "Two Pinto Beetle guests painting together at the class table",
    gallerySuppliesAlt: "Pinto Beetle guests smiling with finished blue night paintings",
    galleryKidsAlt: "Guest painting cherry blossoms during a Pinto Beetle class",
    gallerySakuraAlt: "Paint tubes, candles, pineapple, and coffee ready for a creative class",
    galleryTurtleAlt: "Finished tropical fireworks painting displayed in the Pinto Beetle studio",
    gallerySunsetAlt: "Guest smiling while painting during a Pinto Beetle class",
    joinEyebrow: "Who Can Join",
    joinTitle: "Everyone is welcome",
    joinKidsAdults: "Kids & adults",
    joinBeginners: "Beginners welcome",
    joinExperience: "No experience needed",
    joinNote: "Couples / Friends / Families",
    includedEyebrow: "What's Included",
    includedTitle: "Everything is ready for you",
    includedCanvas: "Canvas",
    includedPaints: "Paints",
    includedBrushes: "Brushes",
    includedPalette: "Palette",
    includedCanvasPaints: "Canvas & paints",
    includedBrushesSupplies: "Brushes & supplies",
    includedApron: "Apron",
    includedDrink: "Drink",
    includedInstruction: "Step-by-step guidance",
    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "What Our Guests Say",
    testimonialOne: "“It felt like more than just painting.”",
    testimonialOneSummary: "I enjoyed chatting, quietly focusing, and spending time at my own pace. I felt proud of the painting I finished.",
    testimonialTwo: "“I wish to draw more with you.”",
    testimonialTwoSummary: "A simple note from a guest who wanted to keep creating after class.",
    testimonialThree: "“God blessed you with a great talent. Your paintings are so beautiful.”",
    testimonialThreeSummary: "A warm message about Miya's paintings and the creative time shared together.",
    testimonialFour: "“It felt like more than just painting.”",
    testimonialFourSummary: "I enjoyed chatting, focusing quietly, and spending time at my own pace.",
    testimonialFive: "“We laughed a lot and took home beautiful artwork.”",
    testimonialFiveSummary: "It was a relaxed creative experience, and we left with finished paintings to remember the day.",
    testimonialSix: "“While I was painting, I could fully focus and forget everything else.”",
    testimonialSixSummary: "I still look at the painting I made every day.",
    testimonialSeven: "“Thank you for a wonderful parent-child experience.”",
    testimonialSevenSummary: "A warm message from a family who enjoyed creating together.",
    testimonialEight: "“It felt therapeutic in a way that was different from a massage.”",
    testimonialNine: "“As I held the brush and added color to the canvas, my heart somehow became brighter too.”",
    notesEyebrow: "Before You Book",
    notesTitle: "A few helpful notes",
    noteCatsTitle: "Cat-friendly home studio",
    noteCatsText: "There is a cat in the home. If you have cat allergies, please keep this in mind before booking.",
    noteBookingTitle: "About reservations",
    noteBookingText: "Advance booking is recommended.\nLast-minute bookings are welcome if space is available.",
    noteGroupTitle: "Up to 6 guests",
    noteGroupText: "The studio is cozy and best for small groups, with a maximum of 6 guests per session.",
    notePaintTitle: "Paint and clothing",
    notePaintText: "Aprons are provided, but guests are responsible for any paint that gets on clothing or personal belongings. Please wear something relaxed and paint-friendly.",
    noteArrivalTitle: "Arrive on time",
    noteArrivalText: "Please arrive on time so everyone can start together and enjoy the full painting experience.",
    noteChangesTitle: "Changes and cancellations",
    noteChangesText: "If you need to change or cancel your reservation, please message as early as possible so the seat and supplies can be adjusted.",
    faqEyebrow: "FAQ",
    faqTitle: "Before You Book",
    faqExperienceQ: "Is it really okay if I have no artistic talent?",
    faqExperienceA: "Yes. We are not here to create perfect Picassos. You will be guided step by step, and most of all, the process gently brings out your creativity. By the end, you may surprise yourself with a painting you are proud of.",
    faqKidsQ: "Can I join with my child?",
    faqKidsA: "Yes! Children are welcome to join. Many kids create amazing artwork, and painting together can be a fun family experience.",
    faqPriceQ: "How much is the class?",
    faqPriceA: "Adults are ¥4,500 / $30. Kids under 12 are ¥3,500 / $25. The Parent & Child Package (1 Adult + 1 Child) is ¥7,000 / $45. All materials included.",
    faqPaymentQ: "How does payment work?",
    faqPaymentA: "Payment: Cash or credit card (contactless payment available).",
    faqWhereQ: "Where are classes held?",
    faqWhereA: "Classes are held in Yomitan, Okinawa. Exact details are confirmed after reservation.",
    faqDrinksQ: "Can I bring my own drinks?",
    faqDrinksA: "Yes! BYOB is welcome. Feel free to bring your favorite beer, wine, or other alcoholic beverages if you'd like. Tea, water, and soft drinks are provided.",
    faqClothesQ: "What if I am worried about getting paint on my clothes?",
    faqClothesA: "Aprons are provided, but we recommend wearing clothes that you do not mind getting a little paint on.",
    faqBringQ: "What should I bring?",
    faqBringA: "All painting materials are prepared for you. You can bring your favorite drink if you would like.",
    faqDurationQ: "How long does a session take?",
    faqDurationA: "Most painting designs are about 1 to 2.5 hours. Please check the design or session details when booking.",
    faqParkingQ: "Is parking available?",
    faqParkingA: "Parking details are not listed on the website yet. Please ask when you make your reservation.",
    faqBookingQ: "How do I book?",
    faqBookingA: "Choose a painting, preferred date, and time range from the form. Open classes with set dates may also appear when available.",
    faqPrivateQ: "Do you offer private events or mobile workshops?",
    faqPrivateA: "Yes! I’d love to help make your gathering extra special.\n\nI can bring all painting supplies to your location for birthdays, family celebrations, private gatherings, and small group experiences.\n\nIf you already have a venue in mind, simply let me know your preferred date, location, and group size, and we’ll create something memorable together.",
    faqCancelQ: "What about cancellations or date changes?",
    faqCancelA: "If you need to change or cancel your reservation, please message as early as possible so seats and supplies can be adjusted.",
    finalCtaEyebrow: "",
    finalCtaTitle: "Ready to paint? 🎨",
    finalCtaText: "Found a painting you’d love to try?\nLet us know what day works for you.",
    contactUs: "Contact Us",
    reserveEyebrow: "Reservation",
    reserveTitle: "Let’s Paint Together!",
    reserveSubtitle: "Pick a painting and a day that works for you.",
    reserveIntro: "Choose a painting you’d like to try from the gallery and let us know your preferred date and time.",
    formName: "Name",
    formEmail: "Email",
    formContact: "Instagram or phone",
    formEmailLabel: "Email (for your confirmation)",
    designNoteSingle: "Single canvas design.",
    formSentSummary: "Request: {painting}, {date} ({time}), {guests} guest(s).",
    formSentEmailNote: "A copy was sent to your email (check your spam folder if you don't see it).",
    formSentNoEmailNote: "Miya will contact you using the details you provided.",
    formContactHint: "Enter an email, Instagram, or phone number. Add an email to receive a confirmation.",
    formEmailSuggestion: "Did you mean {email}?",
    formEmailInvalid: "Please check your email address. It should look like name@example.com.",
    formSessionExpired: "That class is no longer available. Please choose a date from the calendar.",
    formSelectedClass: "Painting",
    formSelectedClassPlaceholder: "Choose a painting",
    formDate: "Preferred date",
    formDatePlaceholder: "Choose a date",
    formPreferredTime: "Preferred time",
    formPreferredTimePlaceholder: "Choose a time range",
    formPreferredTimeMorning: "Morning",
    formPreferredTimeAfternoon: "Afternoon",
    formPreferredTimeOther: "Other / flexible",
    formTimeUnavailable: "This time is not accepting additional guests.",
    formParticipants: "Number of participants",
    formAdultParticipants: "Adults",
    formKidParticipants: "Kids",
    formCanvasSize: "Canvas size",
    canvasF4Size: "Approx. 33 × 24 cm",
    canvasF6Size: "Approx. 41 × 32 cm",
    canvasF6Fee: "+¥500 per canvas",
    pricingF6Canvas: "F6 canvas (approx. 41 × 32 cm) · +¥500 per canvas",
    formF6Quantity: "How many F6 canvases?",
    formF6QuantityNote: "The other guests will use the standard canvas.",
    formLargeCanvasLimit: "Choose between 1 and {count} F6 canvases.",
    formLargeCanvasSummary: "F6 canvases: {count} (+¥{fee}).",
    standardCanvasSize: "Standard canvas (F4) · approx. 33 × 24 cm",
    standardCanvasSquare: "Square designs use a different standard canvas.",
    bookingBaseTotal: "Class subtotal",
    formGroup: "Adults/Kids",
    formGroupChoose: "Choose one",
    formGroupAdults: "Adults",
    formGroupKids: "Kids",
    formGroupMixed: "Mixed group",
    formParticipantsError: "Please enter at least one participant, with a maximum of 6 total guests.",
    formSeatsError: "Please enter 1 to {count} total participants for this class.",
    formMessage: "Message (optional)",
    formMessagePlaceholder: "Questions or notes for Miya.",
    formContactError: "Please enter an email, Instagram ID, or phone number.",
    bookingMessage: "I’d like to join {classTitle} on {classDate} at {classTime}.",
    requestReservation: "Send",
    formSubmitting: "Sending...",
    formSuccess: "Thanks! Your message was sent. Miya will follow up soon.",
    formError: "Sorry, something went wrong. Please try again or message Miya on Instagram.",
    formVerificationError: "Please complete the verification and try again.",
    formVerificationLoading: "The verification check is still loading. Please wait a moment, check the box, then press Send.",
    formDateRequired: "Please choose a date from the calendar.",
    formClosedDateError: "Pinto Beetle is closed on {date}. Please choose another date.",
    closedDateNoticeTitle: "Closed",
    closedDateNoticeText: "Pinto Beetle is closed on {date}. Reservation requests are not accepted for this date.",
    contactEyebrow: "Contact",
    contactTitle: "Questions? Message Miya anytime",
    contactLocationLabel: "Location:",
    contactLocationValue: "Yomitan, Okinawa",
    messageInstagram: "Message on Instagram",
    messageEmail: "Send an Email",
    footerTagline: "Sip & Paint Okinawa",
    footerCopy: "Pinto Beetle is a sip & paint studio in Okinawa.\nBring your favorite drink, relax, and create something beautiful together.",
    footerLinksAria: "Footer links",
    footerTop: "Back to top",
    footerReserve: "Reserve",
    footerFaq: "FAQ",
    footerContact: "Contact",
    galleryFilterAria: "Filter painting designs",
    filterAll: "All",
    filterBeginner: "Beginner",
    filterConfidentBeginner: "Confident Beginner",
    filterPair: "Pair Painting",
    filterSeasonal: "Seasonal",
    filterOcean: "Ocean",
    filterFlowers: "Flowers",
    filterKids: "Kids",
    modalClose: "Close painting details",
    modalRequestButton: "Share Preferred Date",
    modalPairYes: "Pair painting available",
    modalPairNo: "Single canvas design",
    copyright: "© 2026 Pinto Beetle. All rights reserved."
  },
  ja: {
    metaTitle: "Pinto Beetle | 沖縄・読谷の初心者歓迎ペイント体験",
    metaDescription: "沖縄県読谷村の少人数制ペイント体験。初心者歓迎、画材込み、最大6名。事前予約がおすすめです。",
    skipLink: "本文へスキップ",
    menuToggle: "ナビゲーションメニューを開く",
    languageSelector: "言語を選択",
    brandTagline: "Sip & Paint Okinawa",
    navHome: "ホーム",
    navClasses: "クラス",
    navSchedule: "日程",
    navAbout: "ホスト",
    navGallery: "ギャラリー",
    navPrivateEvents: "貸切イベント",
    navReviews: "レビュー",
    navFaq: "FAQ",
    navContact: "お問い合わせ",
    bookNow: "予約する",
    bookPaintParty: "予約をリクエスト",
    heroViewClasses: "作品を見る",
    reserveSeat: "参加する",
    viewClasses: "OPEN CLASSを見る",
    heroEyebrow: "Paint Party Okinawa",
    heroTitle: "Pinto Beetle",
    heroKicker: "Sip. Paint. Unwind.",
    mobileHeroTitle: "Pinto Beetle",
    mobileHeroSubtitle: "初めてでも大丈夫。リラックスして絵を楽しむだけ。",
    heroSubtitle: "初めてでも大丈夫。リラックスして絵を楽しむだけ。",
    heroImageAlt: "Pinto Beetleで一緒に絵を描く参加者",
    mobileQuickLinksAria: "クイックリンク",
    mobileQuickBook: "予約",
    mobileQuickBookAria: "席を予約する",
    mobileQuickContact: "Miyaへ",
    mobileQuickContactAria: "Miyaへ問い合わせる",
    perPerson: "おひとり",
    statLocationMain: "読谷",
    statLocationSub: "沖縄",
    statSuppliesMain: "すべて",
    supplies: "画材込み",
    quickInfoTitle: "クラス概要",
    reassuranceEyebrow: "Why Pinto Beetle",
    reassuranceTitle: "選ばれる理由",
    reassuranceIntro: "初めての方も、少人数でゆっくり楽しめるように。画材の準備から当日のサポートまで、安心して創る時間を整えています。",
    experienceEyebrow: "The Experience",
    experienceTitle: "絵を描くだけではない、心地よい時間",
    experienceIntro: "沖縄・読谷で、日常を少し離れて筆を動かす時間を楽しみませんか。\n\nPinto Beetleでは、少人数で一つひとつの工程をご案内します。\n\n自分らしく色を選び、人とつながり、思い出に残る一枚を完成させることを大切にしています。",
    safeBeginnerTitle: "初心者歓迎",
    safeBeginnerText: "No experience needed",
    safeStepTitle: "ステップごとにご案内",
    safeStepText: "Step-by-step guidance",
    safeMaterialsTitle: "キャンバス・絵の具・筆をご用意",
    safeMaterialsText: "All materials included",
    safeApronText: "Aprons provided",
    safeTakeHomeTitle: "完成作品はお持ち帰り",
    safeTakeHomeText: "Take your painting home",
    safeAgesTitle: "お子さまから大人まで歓迎",
    safeAgesText: "Kids and adults welcome",
    safeSmallTitle: "最大6名の少人数制",
    safeSmallText: "Small groups of up to 6",
    infoBeginnerTitle: "初心者でも安心",
    infoBeginnerText: "最初から完成まで、迷わないように。",
    infoBeginnerMain: "最初から完成まで、\n迷わないように。",
    infoBeginnerBodyOne: "一つずつステップに分けて、\nゆっくり一緒に進めていきます。\n\nお手本と同じじゃなくて大丈夫。",
    infoBeginnerClosing: "自分のペースで、\n自分らしい一枚を。",
    infoSmallTitle: "少人数制",
    infoSmallSubtitle: "Miya’s table（最大6名様まで）",
    infoSmallText: "最大6名まで。ゆっくり過ごせるホームスタジオです。",
    infoCreativeTitle: "手ぶらOK",
    infoCreativeText: "キャンバス・絵の具・筆・エプロンをご用意しています。",
    infoCreativeTagline: "持ち物は「やってみよう！」の気持ちだけ",
    infoCustomTitle: "貸切イベント・パーティー",
    infoCustomText: "お誕生日会、お仲間との集まり、出張イベントなど、特別なひとときを彩るアート体験をお手伝いします。",
    infoSuppliesTitle: "プライベートイベント対応",
    infoSuppliesText: "誕生日会やご家族、ご友人との集まり、小規模なイベントにも対応しています。",
    paintPartyEyebrow: "ギャラリー",
    paintPartyTitle: "ペイントデザイン",
    paintPartyIntro: "描いてみたい作品を選び、開催希望日を相談できます。",
    christmasPaintingsTitle: "Christmas Paintings",
    newYearPaintingsTitle: "New Year Paintings",
    newYearSheepAlt: "パステルカラーの空の下で、しましまのマフラーを巻いてほほえむ羊の絵",
    newYearSheepDescription: "雪が舞う丘に、カラフルなマフラーを巻いたふわふわの羊を描きます。",
    newYearLambDescription: "やさしい色の夢の中で、笑顔の子羊が新しい年を迎えるペイントです。",
    newYearLambAlt: "青・ピーチ・ピンクの空と白や金色の泡に囲まれ、夢を見る笑顔の子羊の絵",
    christmasFlexibleIntro: "こちらの作品は、ご希望の日程でも開催できます。作品を選んで、希望日をご相談ください。",
    christmasPrevious: "前のフライヤー", christmasNext: "次のフライヤー", christmasClose: "閉じる",
    christmasView: "拡大表示", christmasUnavailable: "現在予約できません",

    christmasBookingLink: "Book a Christmas Painting",
    christmasBeachTitle: "ビーチでクリスマス",
    christmasBeachDescription: "ピンクに染まる夕空と、ライトをまとったヤシの木。沖縄のビーチを舞台にしたクリスマスペイントです。",
    christmasBeachAlt: "夕暮れのビーチに立つクリスマスツリーと、ライトをまとったヤシの木",
    christmasWreathTitle: "クリスマスリース",
    christmasWreathDescription: "スポンジブラシでポンポンと丸いオーナメントを描くのが楽しい、クリスマスリースです。",
    christmasEmilyCredit: "デザイン：Emily Seilhamer",
    christmasWreathAlt: "赤いリボンと、赤・青・黄色の丸いオーナメントを飾った緑のクリスマスリース",
    christmasJoyDescription: "色とりどりのオーナメントを飾ったクリスマスツリー。好きな言葉を添えても、ツリーだけでも素敵な一枚です。",
    christmasJoyAlt: "イーゼルに載せた完成作品「JOY」。色とりどりのオーナメントを飾ったクリスマスツリー",
    christmasStarryTitle: "星降るクリスマスの夜",
    christmasStarryDescription: "深い青の夜空に、星の光がくるくると流れるクリスマスの夜。ツリーのてっぺんには、小さな金色の星を灯します。",
    christmasStarryAlt: "深い青の夜空に星の光が渦を描き、金色の星を飾ったクリスマスツリーが立つ絵",
    christmasCocoaDescription: "雪景色の窓辺に置いた、赤いマグカップのココア。ハートの湯気とマシュマロで、冬のひとときにぬくもりを添えます。",
    christmasCocoaAlt: "雪景色ともみの木が見える窓辺で、ハート形の湯気が立つ赤いマグカップのココア",
    christmasOrnamentsTitle: "クリスマスオーナメント",
    christmasOrnamentsDescription: "もみの枝から下がる、3つの赤いオーナメント。やわらかな光と繊細な雪の結晶を添えて、華やかなクリスマスの一枚に。",
    christmasOrnamentsAlt: "緑の背景とやわらかな光の中、もみの枝から下がる3つの赤いクリスマスオーナメント",
    viewGalleryButton: "作品を見る",
    experienceTypesEyebrow: "For Your Moment",
    experienceTypesTitle: "体験スタイルを選ぶ",
    typeCoupleTitle: "Couple Date",
    typeCoupleText: "カップルでのデート",
    typeFamilyTitle: "Family Time",
    typeFamilyText: "親子での思い出づくり",
    typeFriendsTitle: "Friends",
    typeFriendsText: "お友達との心地よい時間",
    typePrivateTitle: "Private Event",
    typePrivateText: "誕生日やプライベートイベント",
    typeTeamTitle: "Team Building",
    typeTeamText: "少人数のチームイベント",
    typeSoloTitle: "Solo Time",
    typeSoloText: "お一人での参加",
    processEyebrow: "How it works",
    processTitle: "体験までの流れ",
    processOneTitle: "描きたい作品を選ぶ",
    processOneText: "ギャラリーから、描いてみたい作品を選びます。",
    processTwoTitle: "予約または希望日を相談",
    processTwoText: "固定日程のクラスは予約、ギャラリー作品は希望日を相談できます。",
    processThreeTitle: "ご予約確定",
    processThreeText: "空き状況を確認し、詳細をご案内します。",
    processFourTitle: "手ぶらでご参加",
    processFourText: "画材はすべてこちらでご用意します。",
    processFiveTitle: "完成作品をお持ち帰り",
    processFiveText: "完成した一枚をお持ち帰りいただけます。",
    partyTropicalTitle: "Tropical Sunset",
    partyTropicalPairTitle: "Tropical Sunset – Pair Painting",
    partyTurtleTitle: "Sea Turtle",
    partyMoonlitTitle: "Moonlit Getto",
    partyFireworksTitle: "Firefly Forest",
    partyCoffeeTitle: "Sunset Paradise",
    partyUnderSeaTitle: "Under The Sea",
    partyUnderSeaPairTitle: "Under the Sea – Pair Painting",
    partyPastelPalmsTitle: "Pastel Palms",
    partyCherryMoonTitle: "Sakura",
    partyMoonlitSakuraTitle: "Moonlit Sakura",
    partyOceanGlowTitle: "Ocean Friends",
    partyMoonlitPalmsTitle: "Moonlit Palm",
    partyEmeraldMoonTitle: "Emerald Moon",
    moonlightSeriesLabel: "Moonlight Series",
    moonlitPalmsNote: "Classic tropical moonlight",
    emeraldMoonNote: "Dreamy emerald moonlit ocean",
    partyTahitiBeachTitle: "Tahiti Beach",
    partySunnyCrabTitle: "Sunny Crab",
    partyPalmCrabTitle: "Palm tree & Little Crab",
    partyPinkPalmsTitle: "Pink Palms",
    partyGoldenBloomsTitle: "Golden Blooms",
    partyHappyBlossomsTitle: "Happy Blossoms",
    partyFinnishNightTitle: "フィンランドの夜",
    partyVanGoghSunflowersTitle: "ゴッホのひまわり",
    partySunsetBreezeTitle: "Sunset Breeze",
    partyBeginner: "Beginner Friendly",
    partyConfidentBeginner: "Confident Beginner",
    partyEasy: "Beginner Friendly",
    viewAllPaintParties: "作品一覧を見る",
    experienceStoryTitle: "Unwind. Create. Connect.",
    experienceStoryText: "Pinto Beetleでのペイントは、ただ絵を描くだけではありません。沖縄・読谷でゆっくり過ごし、人とつながり、自分らしい一枚をつくる心地よいクリエイティブ体験です。",
    aboutPintoButton: "ホストについて",
    hostProfileMessageFirstLine: "絵を描く時間が、",
    hostProfileMessageSecondLine: "ちょっとした楽しみになりますように。",
    hostProfileReadMore: "続きを読む",
    hostProfileShowLess: "閉じる",
    hostProfileBody: `こんにちは、ミヤコです！

22年にわたり、東京のブライダルサロンや外資系ホテルスパ、客船「飛鳥II」の専属セラピスト、そしてザ・リッツ・カールトン沖縄でのスパセラピストとして、目の前のお客様の「心」と「体」を癒すことに没頭してきました。施術を終えたお客様がほっとした表情で「ありがとう」と言ってくださる瞬間が大好きで、その笑顔を見るたびに、私のほうが毎回幸せな気持ちになっていました。

Sip & Paintに初めて参加したのは、10年ほど前、休暇で訪れた12月のサンディエゴでした。ワインを片手に描いたのは、クリスマスツリーの絵。教わった手順に沿って筆を進めるうちに、真っ白なキャンバスに少しずつツリーができあがっていきました。描き上がった絵を見て「私にも描けた！」と嬉しくなったことを、今でもよく覚えています。

あのときの喜びと楽しさをいつか誰かに伝えたいと思っていました。数年後、息子を妊娠して産休に入ったときにインストラクター資格を取得しました。

育児と仕事の両立が難しくなった頃、今の暮らしの中で自分にできることは何だろうと考え、思い出したのがサンディエゴでのあの体験です。セラピストの仕事が大好きだったので迷いもありましたが、ふとした瞬間に「新たな挑戦をするなら今かもしれない」という力強い確信が湧いてきたんです。

これまで誰かを癒してきたこの手で、今度は筆を持ち、みなさんと一緒に絵を描く。長年培ってきたおもてなしの心を大切に、日々の忙しさを忘れて心地よく過ごせる時間をお届けしたいと思っています。

キャンバスに向かう約2時間。同じテーブルを囲み、言葉を交わしながら思い思いに色を重ねていくと、気がつけば時間を忘れて夢中になっていることも。「絵は苦手」「センスがないから…」と思っている方にこそ、ぜひ体験していただきたい時間です。年齢や性別を問わず、キッズからシニアまで、初めての方もご自分のペースで描けるようそばで丁寧にお手伝いします。

上手に描くことよりも、自分らしく表現することを楽しむのがこの場所のルール。誰の中にもあるクリエイティブな一面が、筆を持つことで自然と引き出されていきます。同じお手本でも、できあがる作品は一枚ずつ違うからこそ面白い。完成した絵を見せ合い、自然と笑顔がこぼれるあの瞬間が私は大好きです。

描き上げた達成感が、絵と一緒に持ち帰れる小さな自信になったら嬉しいです。

みなさまと一緒に絵を描ける日を、心から楽しみにしています。`,
    hostProfileAlt: "Pinto Beetleのホスト、Miya",
    classesEyebrow: "Next Session",
    classesTitle: "Upcoming Sessions",
    viewAllClasses: "OPEN CLASSを見る",
    pricingEyebrow: "Pricing",
    pricingTitle: "料金",
    pricingAdultLabel: "大人",
    pricingAdultPrice: "¥4,500 / $30",
    pricingKidsLabel: "子ども（12歳未満）",
    pricingKidsPrice: "¥3,500 / $25",
    pricingPackageLabel: "親子パッケージ",
    pricingPackageNote: "（大人1名＋子ども1名）",
    pricingPackagePrice: "¥7,000 / $45",
    pricingMaterialsNote: "✓ 画材・エプロン・必要な道具はすべて料金に含まれます。",
    seatsLeft: "残り{count}席",
    calendarAvailable: "新規リクエスト可",
    calendarJoinable: "空きあり",
    calendarFull: "満席",
    fullDateMessage: "{date}は満席です。別の日をお選びください。",
    calendarPrivate: "Private",
    calendarClose: "休業",
    calendarHeld: "開催済み",
    samplePainting: "見本作品",
    christmasBreak: "🎄 クリスマス休業 · 12月22日〜28日",
    newYearBreak: "🎍 年末年始休業 · 12月31日〜1月6日",
    classBooked: "{count}名予約済み",
    classCapacity: "定員{capacity}名・残り{remaining}席",
    joinThisClass: "Join this class（このクラスに参加）",
    artworkLocked: "このクラスの作品は決定済みのため変更できません。",
    artworkComingSoon: "作品詳細は後日掲載します",
    openTimeFrom: "{time}〜 新規予約受付可能",
    availabilityLabel: "残席状況",
    dateLabel: "日付",
    timeLabel: "時間",
    locationLabel: "場所",
    priceLabel: "料金",
    materialsLabel: "画材",
    materialsIncluded: "画材込み",
    durationLabel: "所要時間",
    levelLabel: "対象",
    bookClass: "予約する",
    scheduledAlternativeText: "ほかの日程をご希望ですか？\nお好きな作品を選んで、希望日を相談できます。",
    scheduledAlternativeButton: "作品を選ぶ",
    stepsEyebrow: "参加の流れ",
    stepsTitle: "かんたんに素敵な作品を作れます",
    stepOneTitle: "作品を選ぶ",
    stepOneText: "描いてみたい作品をギャラリーから選びます。",
    stepTwoTitle: "希望日時を送る",
    stepTwoText: "ご希望の日付・時間帯・人数をお知らせください。",
    stepThreeTitle: "自分らしく描く",
    stepThreeText: "自分らしく描いて、思い出に残る作品を持ち帰りましょう。",
    aboutEyebrow: "ホストについて",
    aboutTitle: "楽しく、クリエイティブに",
    aboutText: "ペイント体験を通して、日常から少し離れ、人とつながり、自分らしいクリエイティブを楽しめる空間をつくっています。",
    instructorTitle: "Miya",
    instructorIntro: "初めての方でも安心して楽しめる、心地よいペイント体験をお届けしています。\n\n完成した作品はもちろん、自分らしいアイデアや色選びを楽しむ時間も大切にしています。\n\nその日に集まったメンバーとの一期一会のひとときも、この体験の魅力のひとつです。",
    instructorClosing: "自分らしく過ごし、クリエイティブな時間を楽しんでいただけたら嬉しいです。",
    miyaAlt: "海の見える部屋で一緒に絵を描くPinto Beetleの参加者",
    seeGallery: "ギャラリーを見る",
    galleryEyebrow: "クラスの様子",
    galleryTitle: "Moments from Pinto Beetle",
    galleryIntro: "描いている時間から、完成した作品と笑顔まで。\nPinto Beetleでのクラスの様子をご覧ください。",
    galleryViewMore: "View More",
    galleryShowLess: "Show Less",
    viewAllDesigns: "View More Designs",
    showFewerDesigns: "Show Less",
    galleryPaintAlt: "海の見える窓のそばで一緒に絵を描くPinto Beetleの参加者",
    galleryStudentAlt: "海の見える教室で笑顔のPinto Beetleの参加者",
    galleryGroupAlt: "Pinto Beetleのクラスで一緒に絵を描く2人の参加者",
    gallerySuppliesAlt: "青い夜の絵を持って笑うPinto Beetleの参加者の皆さん",
    galleryKidsAlt: "Pinto Beetleのクラスで桜の絵を描く参加者",
    gallerySakuraAlt: "クラスのために用意された絵の具、キャンドル、パイナップル、コーヒー",
    galleryTurtleAlt: "Pinto Beetleのスタジオに飾られた完成した花火の絵",
    gallerySunsetAlt: "Pinto Beetleのクラスで笑顔で絵を描く参加者",
    joinEyebrow: "参加対象",
    joinTitle: "どなたでも大歓迎",
    joinKidsAdults: "キッズ＆大人",
    joinBeginners: "はじめてでも安心",
    joinExperience: "経験不要",
    joinNote: "カップル / 友人 / ファミリー",
    includedEyebrow: "料金に含まれるもの",
    includedTitle: "必要なものはこちらでご用意します",
    includedCanvas: "キャンバス",
    includedPaints: "絵の具",
    includedBrushes: "筆",
    includedPalette: "パレット",
    includedCanvasPaints: "キャンバス＆絵の具",
    includedBrushesSupplies: "筆＆道具",
    includedApron: "エプロン",
    includedDrink: "ドリンク",
    includedInstruction: "ステップごとのサポート",
    testimonialsEyebrow: "お客様の声",
    testimonialsTitle: "レビュー",
    testimonialOne: "「絵を描くだけの時間じゃないって思いました。」",
    testimonialOneSummary: "おしゃべりを楽しんだり、静かに集中したり。自分のペースで過ごせて、完成した作品にも自信が持てました。",
    testimonialTwo: "“I wish to draw more with you.”",
    testimonialTwoSummary: "レッスンの後も、もっと描きたいという気持ちが残る時間になりました。",
    testimonialThree: "“God blessed you with a great talent. Your paintings are so beautiful.”",
    testimonialThreeSummary: "Miyaの作品や、一緒に過ごしたクリエイティブな時間への温かいメッセージです。",
    testimonialFour: "“絵を描くだけの時間じゃないって思いました。”",
    testimonialFourSummary: "おしゃべりを楽しんだり、静かに集中したり。自分のペースで過ごせました。",
    testimonialFive: "“たくさん笑って、素敵な作品を持ち帰れました。”",
    testimonialFiveSummary: "リラックスしながら作品づくりを楽しみ、完成した絵を持ち帰れる時間になりました。",
    testimonialSix: "「絵を描いている時間は、本当に他のことを考えずに夢中になれて、とても心地よかったです。」",
    testimonialSixSummary: "今でも、自分が描いた絵を毎日眺めています。",
    testimonialSeven: "「親子で素敵な体験をさせていただき、ありがとうございました。」",
    testimonialSevenSummary: "親子で一緒に楽しめる、思い出に残るペイント体験になりました。",
    testimonialEight: "「マッサージとは違うセラピーな側面があるなと感じました。」",
    testimonialNine: "「ブラシを持って色をキャンバスにのせていくと不思議と心まで鮮やかになりました。」",
    notesEyebrow: "ご予約前に",
    notesTitle: "ご参加前に",
    noteCatsTitle: "猫がいるホームスタジオです",
    noteCatsText: "自宅スタジオには猫がいます。猫アレルギーがある方は、ご予約前にご確認ください。",
    noteBookingTitle: "予約について",
    noteBookingText: "事前のご予約をおすすめしています。\n空きがある場合は直前のご予約も歓迎です。",
    noteGroupTitle: "最大6名様まで",
    noteGroupText: "少人数でゆったり楽しめるスタジオです。1回のクラスは最大6名様までです。",
    notePaintTitle: "汚れてもよい服装がおすすめです",
    notePaintText: "エプロンはご用意していますが、服や持ち物についた絵の具については責任を負いかねます。汚れても気にならない服装でお越しください。",
    noteArrivalTitle: "時間通りにお越しください",
    noteArrivalText: "みなさん一緒にスタートできるよう、開始時間に間に合うようにお越しください。",
    noteChangesTitle: "変更・キャンセルについて",
    noteChangesText: "予約の変更やキャンセルが必要な場合は、できるだけ早めにご連絡ください。お席や画材の準備を調整します。",
    faqEyebrow: "FAQ",
    faqTitle: "ご予約前に",
    faqExperienceQ: "本当に絵心がなくても大丈夫ですか？",
    faqExperienceA: "大丈夫です、私たちは完璧なピカソを目指しているわけではありません（笑）。ステップに沿って一歩ずつガイドしますし、何より描いているうちに、あなたのクリエイティビティをそっと引き出してくれるはずです。最後には、ご自身でも驚くような素敵な作品が完成しますよ！",
    faqKidsQ: "子どもと一緒に参加してもいい？",
    faqKidsA: "はい、お子さまもご参加いただけます。子どもたちは素晴らしい作品を生み出します。ご家族で一緒に描く楽しい時間をお過ごしください。",
    faqPriceQ: "料金はいくらですか？",
    faqPriceA: "大人は¥4,500 / $30、12歳未満のお子さまは¥3,500 / $25です。親子パッケージ（大人1名 + 子ども1名）は¥7,000 / $45です。画材はすべて料金に含まれます。",
    faqPaymentQ: "支払いはどのように行いますか？",
    faqPaymentA: "お支払い：現金・クレジットカード（タッチ決済対応）",
    faqWhereQ: "クラスはどこで開催されますか？",
    faqWhereA: "沖縄県読谷村で開催します。詳しい場所は予約確認後にお知らせします。",
    faqDrinksQ: "飲み物を持ち込めますか？",
    faqDrinksA: "はい、お好きなドリンクをお持ち込みいただけます。お酒をご希望の場合はビールやワインなども可能です。お茶・お水・ソフトドリンクもご用意しています。",
    faqClothesQ: "服が汚れるのが心配です。",
    faqClothesA: "エプロンをご用意していますが、少し絵の具がついても気にならない服装でお越しいただくことをおすすめします。",
    faqBringQ: "何を持っていけばいいですか？",
    faqBringA: "画材はすべてこちらでご用意します。お好きなドリンクを持参することもできます。",
    faqDurationQ: "所要時間はどのくらいですか？",
    faqDurationA: "作品によって異なりますが、目安は約1〜2.5時間です。作品ごとの詳細をご確認ください。",
    faqParkingQ: "駐車場はありますか？",
    faqParkingA: "駐車場の詳細は現在サイト上に掲載していません。ご予約時にお問い合わせください。",
    faqBookingQ: "どのように予約しますか？",
    faqBookingA: "参加したい固定日程のクラスを選び、予約フォームを送信してください。ギャラリー作品は希望日を相談できます。",
    faqPrivateQ: "特別なイベントや出張ペイントはできますか？",
    faqPrivateA: "はい、喜んでお手伝いします！\n\nお誕生日会や記念日、親子会などの特別なイベントはもちろん、カフェやレストラン、ご希望の会場への出張ペイントも承っています。\n\n画材や道具はすべてこちらで準備してお持ちしますので、会場をご用意いただくだけで大丈夫です。\n\n人数や内容によってご案内が異なりますので、ご希望の日時・場所・人数をお気軽にご相談ください。",
    faqCancelQ: "キャンセルや日程変更について教えてください",
    faqCancelA: "予約の変更やキャンセルが必要な場合は、できるだけ早めにご連絡ください。お席や画材の準備を調整します。",
    finalCtaEyebrow: "",
    finalCtaTitle: "Ready to paint? 🎨",
    finalCtaText: "気になる作品が見つかったら、\nご希望の日時をお知らせください。",
    contactUs: "お問い合わせ",
    reserveEyebrow: "Reservation",
    reserveTitle: "Let’s Paint Together!",
    reserveSubtitle: "好きな作品を、好きな日に。",
    reserveIntro: "ギャラリーから描いてみたい作品を選び、ご希望の日時をお知らせください。",
    formName: "お名前",
    formEmail: "メール",
    formContact: "Instagram または電話番号",
    formEmailLabel: "メール（確認メール用）",
    designNoteSingle: "1枚のキャンバスで描くデザインです。",
    formSentSummary: "内容：{painting}、{date}（{time}）、{guests}名。",
    formSentEmailNote: "確認メールをお送りしました（届かない場合は迷惑メールフォルダをご確認ください）。",
    formSentNoEmailNote: "ご入力いただいた連絡先へMiyaよりご連絡いたします。",
    formContactHint: "メール、Instagram、電話番号のいずれかをご入力ください。メールを入力すると確認メールが届きます。",
    formEmailSuggestion: "{email} ではありませんか？",
    formEmailInvalid: "メールアドレスをご確認ください（例：name@example.com）。",
    formSessionExpired: "このクラスは受付を終了しました。カレンダーから日付をお選びください。",
    formSelectedClass: "描きたい作品",
    formSelectedClassPlaceholder: "作品を選択してください",
    formDate: "参加希望日",
    formDatePlaceholder: "日付を選択してください",
    formPreferredTime: "希望時間帯",
    formPreferredTimePlaceholder: "時間帯を選択してください",
    formPreferredTimeMorning: "午前",
    formPreferredTimeAfternoon: "午後",
    formPreferredTimeOther: "その他・相談したい",
    formTimeUnavailable: "この時間帯は追加参加を受け付けていません。",
    formParticipants: "参加人数",
    formAdultParticipants: "大人の人数",
    formKidParticipants: "子どもの人数",
    formCanvasSize: "キャンバスのサイズ",
    canvasF4Size: "約33 × 24 cm",
    canvasF6Size: "約41 × 32 cm",
    canvasF6Fee: "＋¥500／枚",
    pricingF6Canvas: "F6キャンバス（約41 × 32 cm）は1枚につき＋¥500",
    formF6Quantity: "F6の希望枚数",
    formF6QuantityNote: "ほかの方は作品の通常サイズで描いていただけます。",
    formLargeCanvasLimit: "F6の希望枚数は1〜{count}枚で入力してください。",
    formLargeCanvasSummary: "F6キャンバスは{count}枚（＋¥{fee}）です。",
    standardCanvasSize: "通常サイズ（F4） 約33 × 24 cm",
    standardCanvasSquare: "正方形の作品は通常のキャンバスサイズが異なります。",
    bookingBaseTotal: "クラス料金の小計",
    formGroup: "大人/子ども",
    formGroupChoose: "選択してください",
    formGroupAdults: "大人",
    formGroupKids: "子ども",
    formGroupMixed: "混合グループ",
    formParticipantsError: "参加人数は大人・子どもを合わせて1名以上、最大6名までで入力してください。",
    formSeatsError: "このクラスは大人・子どもを合わせて1〜{count}名で入力してください。",
    formMessage: "メッセージ（任意）",
    formMessagePlaceholder: "ご質問やMiyaへのメモがあればご記入ください。",
    formContactError: "メール、Instagramアカウント、または電話番号のいずれかを入力してください。",
    bookingMessage: "{classDate} {classTime} の「{classTitle}」に参加したいです。",
    sessionRequestEyebrow: "希望日を相談",
    sessionRequestTitle: "ほかの日程をご希望ですか？",
    sessionRequestBody: "ギャラリー作品やオリジナル作品の希望日もお気軽にご相談ください。",
    sessionRequestButton: "希望日を相談する",
    sessionRequestSelected: "ペイントのご相談",
    sessionRequestMessage: "作品と希望日を相談したいです。\n\n描きたい作品：\n希望日：\n希望時間帯：",
    requestReservation: "送信する",
    formSubmitting: "送信しています...",
    formSuccess: "ありがとうございます。送信しました。Miyaよりご連絡いたします。",
    formError: "申し訳ありません。送信できませんでした。もう一度お試しいただくか、InstagramでMiyaへご連絡ください。",
    formVerificationError: "確認チェックを完了して、もう一度お試しください。",
    formVerificationLoading: "確認チェックを読み込み中です。少し待ってからチェックを入れて、送信してください。",
    formDateRequired: "カレンダーから日付を選んでください。",
    formClosedDateError: "{date}はPinto Beetleの休業日です。別の日をお選びください。",
    closedDateNoticeTitle: "休業",
    closedDateNoticeText: "{date}はPinto Beetleの休業日のため、予約リクエストを受け付けていません。",
    contactEyebrow: "お問い合わせ",
    contactTitle: "お問い合わせはこちら",
    contactLocationLabel: "場所:",
    contactLocationValue: "沖縄県読谷村",
    messageInstagram: "Instagramで相談する",
    messageEmail: "メールで問い合わせる",
    footerTagline: "Sip & Paint Okinawa",
    footerCopy: "Pinto Beetleは沖縄の少人数制ペイントスタジオです。\nお好きなドリンクを持って、ゆっくり絵を描く時間をお楽しみください。",
    footerLinksAria: "フッターリンク",
    footerTop: "トップへ戻る",
    footerReserve: "予約する",
    footerFaq: "FAQ",
    footerContact: "お問い合わせ",
    galleryFilterAria: "作品カテゴリーで絞り込む",
    filterAll: "All",
    filterBeginner: "Beginner",
    filterConfidentBeginner: "Confident Beginner",
    filterPair: "Pair Painting",
    filterSeasonal: "Seasonal",
    filterOcean: "Ocean",
    filterFlowers: "Flowers",
    filterKids: "Kids",
    modalClose: "作品詳細を閉じる",
    modalRequestButton: "希望日を相談する",
    modalPairYes: "ペア作品として相談できます",
    modalPairNo: "1枚のキャンバス作品です",
    copyright: "© 2026 Pinto Beetle. All rights reserved."
  }
};

const languageStorageKey = "pintoBeetleLanguage";
const fallbackLanguage = "en";
const savedLanguage = getSavedLanguage();
let activeLanguage = savedLanguage;
const hostProfileIntro = document.querySelector(".host-profile-intro");
const hostProfileStory = document.querySelector(".host-profile-story");
const englishHostProfileIntro = [...document.querySelectorAll(".host-profile-intro > p")];
const englishHostProfileStory = [...document.querySelectorAll(".host-profile-story > p")];
const japaneseHostProfile = translations.ja.hostProfileBody.split("\n\n").map((text) => {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  return paragraph;
});

// Edit upcoming class details here. The cards and booking form both pull from
// this data, so changing a date, title, time, price, image, or seats is one edit.
// Later, seatsLeft can be replaced by live availability from a booking backend.
const classEvents = {};

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navActions = document.querySelector(".nav-actions");
const languageButtons = document.querySelectorAll(".language-option");
const reservationForm = document.querySelector("#reservation-form");
const formStatus = document.querySelector("#form-status");
const bookClassButtons = document.querySelectorAll(".book-class-button");
const requestSessionButton = document.querySelector(".request-session-button");
const selectedClassSummary = document.querySelector("#selected-class-summary");
const classDateInput = reservationForm.elements["class-date"];
const closedDateNotice = document.querySelector("#reservation-closed-notice");
const closedDateNoticeTitle = closedDateNotice?.querySelector("[data-reservation-closed-title]");
const closedDateNoticeMessage = closedDateNotice?.querySelector("[data-reservation-closed-message]");
const preferredTimeInput = reservationForm.elements["preferred-time"];
const adultParticipantsInput = reservationForm.elements["adult-participants"];
const kidParticipantsInput = reservationForm.elements["kid-participants"];
const canvasSizeInput = reservationForm.elements["canvas-size"];
const largeCanvasesInput = reservationForm.elements["large-canvases"];
const canvasQuantityField = reservationForm.querySelector("[data-canvas-f6-quantity]");
const photoPermissionTemplate = document.querySelector("#photo-permission-participant");
const photoPermissionSection = photoPermissionTemplate.closest(".photo-permission");
const photoPermissionSoloAge = reservationForm.elements["photo-permission-solo-age"];
const photoPermissionConfirmation = reservationForm.elements["photo-permission-confirmed"];
const sessionIdInput = reservationForm.elements["session-id"];
const lockedArtworkNote = reservationForm.querySelector("[data-locked-artwork-note]");
const turnstileContainer = document.querySelector("#reservation-turnstile");
const galleryFilterButtons = document.querySelectorAll(".gallery-filter");
const pastEventsGallery = document.querySelector("#past-events-gallery");
const galleryToggleButton = document.querySelector("[data-gallery-toggle]");
const designGallery = document.querySelector("#gallery");
const designToggleButton = document.querySelector("[data-design-toggle]");
function paintingGalleryGroup(title) {
  const value = title.toLowerCase();

  if (value.includes("pumpkin")) {
    return "pumpkin";
  }

  if (/(octopus|ocean|sea|turtle|tropical|sunset|wave|palm|tahiti|crab|emerald moon)/.test(value)) {
    return "ocean";
  }

  if (/(flower|blossom|sakura|sunflower|bloom|lily|lilies|ginkgo|getto)/.test(value)) {
    return "flowers";
  }

  return "other";
}

// Keep seasonal pumpkin designs after the regular year-round painting designs.
const paintingGroupRank = { ocean: 0, flowers: 1, other: 2, pumpkin: 3 };
const paintingSeriesRank = new Map([
  ["floral pumpkin", 0],
  ["moonlit pumpkin stack", 1],
  ["fall pumpkins", 2],
  ["fall pumpkins — pair", 3],
  ["ocean friends", 0],
  ["ocean friends – dolphins", 1],
  ["ocean friends – sea turtles", 2],
  ["octopus’s garden", 3],
  ["under the sea", 10],
  ["under the sea – pair painting", 11],
  ["tropical sunset", 20],
  ["tropical sunset – pair painting", 21],
  ["sunny crab", 30],
  ["palm tree & little crab", 31],
  ["moonlit palm", 40],
  ["emerald moon", 41],
  ["pastel palms", 50],
  ["pink palms", 51],
  ["pink moon wave -beginner friendly-", 70],
  ["sea turtle", 80],
  ["sunset paradise", 90],
  ["sunset glow", 100],
  ["tahiti beach", 110],
  ["sunset breeze", 120],
  ["sakura", 0],
  ["sakura - pair painting", 1],
  ["moonlit sakura", 2],
  ["moonlit ginkgo", 10],
  ["moonlit getto", 11],
  ["golden blooms", 20],
  ["happy blossoms", 21],
  ["monet’s water lilies", 22],
  ["van gogh sunflowers", 23],
  ["make a wish!", 0],
  ["cupcake party – pair painting", 1]
]);

function normalizePaintingTitle(title) {
  return title.replace(/\s+/g, " ").trim().toLowerCase();
}

const paintingCards = Array.from(document.querySelectorAll(".paint-party-card"));
const paintingDesignGrid = document.querySelector("#paint-party-designs");

paintingCards.sort((cardA, cardB) => {
  const titleA = cardA.querySelector("h3")?.textContent.trim() || "";
  const titleB = cardB.querySelector("h3")?.textContent.trim() || "";
  const groupDifference = paintingGroupRank[paintingGalleryGroup(titleA)] - paintingGroupRank[paintingGalleryGroup(titleB)];

  if (groupDifference !== 0) {
    return groupDifference;
  }

  const seriesRankA = paintingSeriesRank.get(normalizePaintingTitle(titleA)) ?? 1000;
  const seriesRankB = paintingSeriesRank.get(normalizePaintingTitle(titleB)) ?? 1000;
  return seriesRankA - seriesRankB;
});

paintingCards.forEach((card) => paintingDesignGrid?.append(card));
const paintingModal = document.querySelector("#painting-modal");
const paintingModalImage = document.querySelector("#painting-modal-image");
const paintingModalTitle = document.querySelector("#painting-modal-title");
const paintingModalTags = document.querySelector("#painting-modal-tags");
const paintingModalPair = document.querySelector("#painting-modal-pair");
const paintingModalDescription = document.querySelector("#painting-modal-description");
const paintingModalCredit = document.querySelector("#painting-modal-credit");
const paintingModalRequest = document.querySelector("#painting-modal-request");
const selectedClassSelect = reservationForm.elements["selected-class"];
const emailInput = reservationForm.elements.email;
const contactInput = reservationForm.elements.contact;
const testimonialCarousel = document.querySelector("[data-testimonial-carousel]");
const testimonialSlides = testimonialCarousel ? Array.from(testimonialCarousel.querySelectorAll("[data-testimonial-slide]")) : [];
const testimonialDots = testimonialCarousel ? Array.from(testimonialCarousel.querySelectorAll("[data-testimonial-dot]")) : [];
const testimonialPrevButton = testimonialCarousel?.querySelector("[data-testimonial-prev]");
const testimonialNextButton = testimonialCarousel?.querySelector("[data-testimonial-next]");
let selectedClassEventId = null;
let turnstileWidgetId = null;
let lastModalTrigger = null;
let activePaintingFilter = "all";
let isDesignExpanded = false;
let activeClosedDateNotice = null;
const closedReservationDates = new Map();
const heldClassesByDate = new Map();
const reservationSessionsByDate = new Map();
const reservationSessionsById = new Map();
let reservationCalendarMonth = null;
let reservationCalendar = null;
let activeHeldClassDate = null;
const mobileDesignLimit = 4;
const mobileDesignQuery = window.matchMedia("(max-width: 619px)");

let activeChristmasPreview = null;
let christmasSlideIndex = 0;

function getSavedLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");

  if (requestedLanguage === "ja" || requestedLanguage === "en") {
    return requestedLanguage;
  }

  // The /ja/ address always opens in Japanese.
  if (/^\/ja(\/|$)/.test(window.location.pathname)) {
    return "ja";
  }

  // A language the visitor picked before.
  try {
    const stored = window.localStorage.getItem(languageStorageKey);
    if (stored === "ja" || stored === "en") {
      return stored;
    }
  } catch {
    // Storage blocked (private browsing); fall through.
  }

  // First visit: match the browser's language.
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  return browserLanguages.some((lang) => String(lang).toLowerCase().startsWith("ja")) ? "ja" : "en";
}

function saveLanguage(language) {
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    // Some private browser contexts block storage. The toggle still works for this visit.
  }
}

function localizedValue(value, language = activeLanguage) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[language] || value[fallbackLanguage] || "";
  }

  return value || "";
}

function applyReservationConfig(config = {}) {
  closedReservationDates.clear();
  heldClassesByDate.clear();
  reservationSessionsByDate.clear();
  reservationSessionsById.clear();

  (config.closedDates || []).forEach((closedDate) => {
    if (closedDate?.date) {
      closedReservationDates.set(closedDate.date, closedDate);
    }
  });

  (config.heldClasses || []).forEach((heldClass) => {
    if (!heldClass?.id || !heldClass?.date) {
      return;
    }

    const classes = heldClassesByDate.get(heldClass.date) || [];
    classes.push(heldClass);
    classes.sort((a, b) => String(a.startTime).localeCompare(String(b.startTime)));
    heldClassesByDate.set(heldClass.date, classes);
  });

  (config.reservationSessions || []).forEach((session) => {
    if (!session?.id || !session?.date) {
      return;
    }

    reservationSessionsById.set(session.id, session);
    const dateSessions = reservationSessionsByDate.get(session.date) || [];
    dateSessions.push(session);
    dateSessions.sort((a, b) => String(a.startTime).localeCompare(String(b.startTime)));
    reservationSessionsByDate.set(session.date, dateSessions);
  });

  validateReservationDate({ showMessage: false });
  updateTimeOptionsForDate();
  renderReservationCalendar();
  renderEventCards();
  renderEventStructuredData(config.reservationSessions || []);
}

// Tells search engines about upcoming open classes (shown as events in Google results).
function renderEventStructuredData(sessions) {
  document.querySelector("#class-events-ld")?.remove();
  const events = sessions
    .filter((session) => session.status === "open" && !session.private && session.date >= todayDateValue())
    .map((session) => {
      const name = session.artwork?.name?.en || "Sip & Paint class";
      const start = `${session.date}T${session.startTime || "10:00"}:00+09:00`;
      const event = {
        "@type": "Event",
        name: `${name} | Pinto Beetle Sip & Paint`,
        startDate: start,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: "Pinto Beetle (Miya's Table)",
          address: { "@type": "PostalAddress", addressLocality: "Yomitan", addressRegion: "Okinawa", addressCountry: "JP" }
        },
        organizer: { "@type": "Organization", name: "Pinto Beetle", url: "https://miyaspaints.com/" },
        url: `https://miyaspaints.com/?session=${encodeURIComponent(session.id)}#reservation-form`,
        offers: {
          "@type": "Offer",
          price: String(session.pricing?.adult || 4500),
          priceCurrency: session.pricing?.currency || "JPY",
          availability: sessionRemainingSeats(session) > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
          url: `https://miyaspaints.com/?session=${encodeURIComponent(session.id)}#reservation-form`
        }
      };
      if (session.endTime) event.endDate = `${session.date}T${session.endTime}:00+09:00`;
      if (session.artwork?.image) event.image = new URL(session.artwork.image, "https://miyaspaints.com/").href;
      const description = session.description?.en;
      if (description) event.description = description.replace(/\n/g, " ");
      return event;
    });

  if (!events.length) return;
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "class-events-ld";
  script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": events });
  document.head.append(script);
}

function formatClosedDateLabel(closedDate) {
  const dateLabel = localizedValue(closedDate?.label);
  const reason = localizedValue(closedDate?.reason, "en");
  return [dateLabel, reason].filter(Boolean).join(" - ");
}

function fullDateMessage(closedDate, dictionary) {
  return dictionary.fullDateMessage.replace("{date}", localizedValue(closedDate.label));
}

function renderClosedDateNotice(closedDate) {
  if (!closedDateNotice || !closedDate) {
    return;
  }

  const dictionary = translations[activeLanguage] || translations.en;
  const dateLabel = formatClosedDateLabel(closedDate);

  const isFull = closedDate.status === "full";
  closedDateNoticeTitle.textContent = isFull ? dictionary.calendarFull : dictionary.closedDateNoticeTitle;
  closedDateNoticeMessage.textContent = isFull
    ? fullDateMessage(closedDate, dictionary)
    : dictionary.closedDateNoticeText.replace("{date}", dateLabel);
  closedDateNotice.hidden = false;
}

function hideClosedDateNotice() {
  activeClosedDateNotice = null;

  if (closedDateNotice) {
    closedDateNotice.hidden = true;
  }
}

function dateValueFromParts(year, monthIndex, day) {
  return [
    String(year),
    String(monthIndex + 1).padStart(2, "0"),
    String(day).padStart(2, "0")
  ].join("-");
}

function parseDateValue(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, monthIndex, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== monthIndex ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function monthStartFromDate(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function selectedOrTodayMonth() {
  return monthStartFromDate(parseDateValue(classDateInput.value) || parseDateValue(todayDateValue()) || new Date());
}

function reservationWeekdayLabels() {
  return activeLanguage === "ja"
    ? ["日", "月", "火", "水", "木", "金", "土"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
}

function reservationMonthLabel(date) {
  return new Intl.DateTimeFormat(activeLanguage === "ja" ? "ja-JP" : "en-US", {
    month: "long",
    year: "numeric"
  }).format(date);
}

function ensureReservationCalendar() {
  if (reservationCalendar || !classDateInput) {
    return reservationCalendar;
  }

  reservationCalendar = document.createElement("div");
  reservationCalendar.className = "reservation-date-picker full-field";
  reservationCalendar.hidden = true;
  reservationCalendar.setAttribute("aria-label", "Reservation date calendar");
  classDateInput.closest("label")?.after(reservationCalendar);
  reservationCalendar.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  document.addEventListener("click", (event) => {
    if (
      reservationCalendar.hidden ||
      reservationCalendar.contains(event.target) ||
      event.target === classDateInput
    ) {
      return;
    }

    closeReservationCalendar();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeReservationCalendar();
    }
  });

  return reservationCalendar;
}

function openReservationCalendar() {
  const calendar = ensureReservationCalendar();
  if (!calendar) {
    return;
  }

  activeHeldClassDate = null;
  reservationCalendarMonth = selectedOrTodayMonth();
  renderReservationCalendar();
  calendar.hidden = false;
}

function closeReservationCalendar() {
  if (reservationCalendar) {
    reservationCalendar.hidden = true;
  }
}

function changeReservationCalendarMonth(offset) {
  activeHeldClassDate = null;
  reservationCalendarMonth = new Date(
    reservationCalendarMonth.getFullYear(),
    reservationCalendarMonth.getMonth() + offset,
    1
  );
  renderReservationCalendar();
}

function sessionRemainingSeats(session) {
  if (!session || session.private || session.status === "full" || session.status === "cancelled") {
    return 0;
  }

  return Math.max(0, Number(session.capacity || 0) - Number(session.bookedGuests || 0));
}

function sessionTimeValue(session) {
  return session.endTime ? `${session.startTime}-${session.endTime}` : session.startTime;
}

function sessionTimeLabel(session) {
  return session.endTime ? `${session.startTime}–${session.endTime}` : session.startTime;
}

function firstOpenTimeAfter(sessions) {
  const latestTime = sessions.reduce((latest, session) => {
    const value = session.endTime || session.startTime || "";
    return value > latest ? value : latest;
  }, "");
  const match = /^(\d{2}):(\d{2})$/.exec(latestTime);
  if (!match) {
    return "13:00";
  }

  const totalMinutes = Number(match[1]) * 60 + Number(match[2]) + 30;
  return `${String(Math.floor(totalMinutes / 60) % 24).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}`;
}

function setArtworkLock(session = null) {
  const dictionary = translations[activeLanguage] || translations.en;
  selectedClassSelect.disabled = Boolean(session);
  lockedArtworkNote.hidden = !session;
  lockedArtworkNote.textContent = session ? dictionary.artworkLocked : "";
  sessionIdInput.value = session?.id || "";
  renderReservationPricing(session);

  if (!session) {
    setParticipantLimit();
    selectedClassSummary.hidden = true;
    return;
  }

  const artworkName = localizedValue(session.artwork?.name) || dictionary.artworkComingSoon;
  ensureSelectOption(selectedClassSelect, artworkName, artworkName);
  setParticipantLimit({ availableSeats: sessionRemainingSeats(session) });
  showReservationSessionSummary(session);
  renderReservationPricing(session);
}

function sessionPriceLabel(session) {
  if (!session?.pricing) return "";
  const { adult, child, currency } = session.pricing;
  const format = (value) => new Intl.NumberFormat(activeLanguage === "ja" ? "ja-JP" : "en-US", {
    style: "currency", currency, maximumFractionDigits: 0
  }).format(value);
  return activeLanguage === "ja"
    ? `大人：${format(adult)}・子ども：${format(child)}`
    : `Adult: ${format(adult)} · Child: ${format(child)}`;
}

function renderReservationPricing(session = selectedTimeSession()) {
  let panel = reservationForm.querySelector("[data-reservation-pricing]");
  if (!panel && !session?.pricing) return;
  if (!panel) {
    panel = document.createElement("div");
    panel.className = "selected-class-summary full-field";
    panel.dataset.reservationPricing = "";
    panel.setAttribute("aria-live", "polite");
    kidParticipantsInput.closest("label").after(panel);
  }
  panel.hidden = !session?.pricing;
  panel.replaceChildren();
  if (!session?.pricing) return;
  const pricing = session.pricing;
  const adults = Math.max(0, Number(adultParticipantsInput.value) || 0);
  const children = Math.max(0, Number(kidParticipantsInput.value) || 0);
  const total = adults * pricing.adult + children * pricing.child;
  const amount = new Intl.NumberFormat(activeLanguage === "ja" ? "ja-JP" : "en-US", {
    style: "currency", currency: pricing.currency, maximumFractionDigits: 0
  }).format(total);
  const dictionary = translations[activeLanguage] || translations.en;
  const largeCanvases = Number(largeCanvasesInput.value);
  const hasUpgrade = Number.isInteger(largeCanvases) && largeCanvases > 0 && largeCanvases <= adults + children;
  const totalLabel = hasUpgrade ? dictionary.bookingBaseTotal : activeLanguage === "ja" ? "合計" : "Total";
  const guestLabel = activeLanguage === "ja" ? `大人${adults}名・子ども${children}名` : `${adults} adults · ${children} children`;
  const lines = [
    sessionPriceLabel(session),
    `${totalLabel}: ${amount} (${guestLabel})`,
    hasUpgrade ? dictionary.formLargeCanvasSummary
      .replace("{count}", String(largeCanvases)).replace("{fee}", (largeCanvases * 500).toLocaleString()) : "",
    localizedValue(session.details)
  ];
  lines.filter(Boolean).forEach((text) => {
    const line = document.createElement("p");
    line.className = "summary-detail";
    line.textContent = text;
    panel.append(line);
  });
}

function selectedTimeSession() {
  const option = preferredTimeInput.selectedOptions?.[0];
  return reservationSessionsById.get(option?.dataset.sessionId || "") || null;
}

function updateTimeOptionsForDate({ preserveSelection = false } = {}) {
  const dictionary = translations[activeLanguage] || translations.en;
  const previousSessionId = preserveSelection ? sessionIdInput.value : "";
  const previousValue = preserveSelection ? preferredTimeInput.value : "";
  const sessions = (reservationSessionsByDate.get(classDateInput.value) || [])
    .filter((session) => session.status !== "cancelled");

  preferredTimeInput.replaceChildren(new Option(dictionary.formPreferredTimePlaceholder, ""));

  if (sessions.length === 0) {
    preferredTimeInput.add(new Option(dictionary.formPreferredTimeMorning, "Morning"));
    preferredTimeInput.add(new Option(dictionary.formPreferredTimeAfternoon, "Afternoon"));
    preferredTimeInput.add(new Option(dictionary.formPreferredTimeOther, "Other / flexible"));
  } else {
    sessions.forEach((session) => {
      const status = calendarStatusForSession(session);
      const option = new Option(`${sessionTimeLabel(session)} — ${status}`, sessionTimeValue(session));
      option.dataset.sessionId = session.id;
      option.disabled = sessionRemainingSeats(session) === 0;
      preferredTimeInput.add(option);
    });

    if (sessions.every((session) => session.acceptsOtherTimes !== false)) {
      const openTime = firstOpenTimeAfter(sessions);
      preferredTimeInput.add(new Option(
        dictionary.openTimeFrom.replace("{time}", openTime),
        `${openTime} or later`
      ));
    }
  }

  if (previousSessionId) {
    const option = Array.from(preferredTimeInput.options).find((item) => item.dataset.sessionId === previousSessionId);
    if (option && !option.disabled) preferredTimeInput.value = option.value;
  } else if (previousValue && Array.from(preferredTimeInput.options).some((item) => item.value === previousValue && !item.disabled)) {
    preferredTimeInput.value = previousValue;
  }

  setArtworkLock(selectedTimeSession());
}

function selectReservationCalendarDate(dateValue) {
  activeHeldClassDate = null;
  classDateInput.value = dateValue;
  classDateInput.setCustomValidity("");
  hideClosedDateNotice();
  setFormStatus("");
  updateTimeOptionsForDate();
  renderReservationCalendar();

  if (!reservationSessionsByDate.has(dateValue)) {
    closeReservationCalendar();
  }
}

function calendarStatusForSession(session) {
  const dictionary = translations[activeLanguage] || translations.en;
  const remaining = sessionRemainingSeats(session);
  if (session.private) return dictionary.calendarPrivate;
  if (session.status === "full" || remaining === 0) return dictionary.calendarFull;
  return dictionary.seatsLeft.replace("{count}", String(remaining));
}

function calendarStateForSession(session) {
  if (session.private) return "is-private";
  return sessionRemainingSeats(session) > 0 ? "is-joinable" : "is-booked";
}

function localizedReservationDate(dateValue) {
  const date = parseDateValue(dateValue);
  if (!date) return dateValue;
  return new Intl.DateTimeFormat(activeLanguage === "ja" ? "ja-JP" : "en-US", {
    year: "numeric",
    month: activeLanguage === "ja" ? "long" : "short",
    day: "numeric",
    weekday: "short"
  }).format(date);
}

function showReservationSessionSummary(session) {
  if (!selectedClassSummary || !session) return;
  const dictionary = translations[activeLanguage] || translations.en;
  const remaining = sessionRemainingSeats(session);
  const fields = {
    title: localizedValue(session.artwork?.name) || dictionary.artworkComingSoon,
    datetime: `${localizedReservationDate(session.date)} · ${sessionTimeLabel(session)}`,
    availability: dictionary.classCapacity
      .replace("{capacity}", String(session.capacity || 0))
      .replace("{remaining}", String(remaining))
  };

  Object.entries(fields).forEach(([field, value]) => {
    selectedClassSummary.querySelectorAll(`[data-selected-class-field="${field}"]`).forEach((element) => {
      element.textContent = value;
    });
  });
  selectedClassSummary.hidden = false;
}

function joinReservationSession(session) {
  const option = Array.from(preferredTimeInput.options).find((item) => item.dataset.sessionId === session.id);
  if (!option || option.disabled) return;
  preferredTimeInput.value = option.value;
  setArtworkLock(session);
  closeReservationCalendar();
  preferredTimeInput.focus({ preventScroll: true });
}

function createReservationSessionDetails(sessions) {
  const dictionary = translations[activeLanguage] || translations.en;
  const wrapper = document.createElement("div");
  wrapper.className = "reservation-session-details";

  sessions.filter((session) => session.status !== "cancelled").forEach((session) => {
    const remaining = sessionRemainingSeats(session);
    const canJoin = remaining > 0;
    const card = document.createElement("article");
    card.classList.add("reservation-session-card", calendarStateForSession(session));

    if (session.artwork?.image) {
      const image = document.createElement("img");
      image.loading = "lazy";
      setPicture(image, session.artwork.image);
      image.alt = localizedValue(session.artwork?.name) || dictionary.artworkComingSoon;
      card.append(image);
    }

    const content = document.createElement("div");
    content.className = "reservation-session-card-content";
    const time = document.createElement("p");
    time.className = "reservation-session-time";
    time.textContent = sessionTimeLabel(session);
    const title = document.createElement("h3");
    title.textContent = localizedValue(session.artwork?.name) || dictionary.artworkComingSoon;
    content.append(time, title);
    [session.format, localizedValue(session.description)].filter(Boolean).forEach((text) => {
      const line = document.createElement("p");
      line.textContent = text;
      content.append(line);
    });
    if (session.pricing) {
      const price = document.createElement("p");
      price.textContent = sessionPriceLabel(session);
      const details = document.createElement("p");
      details.textContent = localizedValue(session.details);
      content.append(price, details);
    }
    if (session.status !== "full") {
      const booked = document.createElement("p");
      booked.textContent = dictionary.classBooked.replace("{count}", String(session.bookedGuests || 0));
      const capacity = document.createElement("p");
      capacity.textContent = dictionary.classCapacity
        .replace("{capacity}", String(session.capacity || 0))
        .replace("{remaining}", String(remaining));
      content.append(booked, capacity);
    }
    const action = document.createElement("button");
    action.type = "button";
    action.className = "button button-primary reservation-session-join";
    action.textContent = canJoin ? dictionary.joinThisClass : calendarStatusForSession(session);
    action.disabled = !canJoin;
    if (canJoin) action.addEventListener("click", () => joinReservationSession(session));

    content.append(action);
    card.append(content);
    if (session.flyer) {
      const link = document.createElement("a");
      link.href = session.flyer;
      link.target = "_blank";
      link.rel = "noopener";
      link.style.gridColumn = "1 / -1";
      const flyer = document.createElement("img");
      flyer.loading = "lazy";
      setPicture(flyer, session.flyer);
      flyer.alt = `${localizedValue(session.artwork?.name)} — ${localizedReservationDate(session.date)} ${sessionTimeLabel(session)}`;
      flyer.loading = "lazy";
      [flyer.width, flyer.height] = session.flyerDimensions || [1024, 1280];
      flyer.style.height = "auto";
      flyer.style.minHeight = "0";
      flyer.style.objectFit = "contain";
      link.append(flyer);
      card.append(link);
    }
    wrapper.append(card);
  });

  return wrapper;
}

function createHeldClassDetails(classes) {
  const dictionary = translations[activeLanguage] || translations.en;
  const wrapper = document.createElement("div");
  wrapper.className = "held-class-details";
  wrapper.setAttribute("aria-live", "polite");

  classes.forEach((heldClass) => {
    const card = document.createElement("article");
    card.className = "held-class-card";

    if (heldClass.image) {
      const imageWrap = document.createElement("div");
      imageWrap.className = "held-class-photo";
      const image = document.createElement("img");
      image.loading = "lazy";
      setPicture(image, heldClass.image);
      image.alt = localizedValue(heldClass.imageAlt) || localizedValue(heldClass.artwork?.name);
      imageWrap.append(image);

      if (heldClass.imageType === "sample") {
        const caption = document.createElement("small");
        caption.textContent = dictionary.samplePainting;
        imageWrap.append(caption);
      }

      card.append(imageWrap);
    }

    const content = document.createElement("div");
    content.className = "held-class-card-content";
    const status = document.createElement("p");
    status.className = "held-class-status";
    status.textContent = dictionary.calendarHeld;
    const title = document.createElement("h3");
    title.textContent = localizedValue(heldClass.artwork?.name);
    const dateTime = document.createElement("p");
    dateTime.textContent = `${localizedReservationDate(heldClass.date)} · ${heldClass.startTime}`;
    content.append(status, title, dateTime);
    card.append(content);
    wrapper.append(card);
  });

  return wrapper;
}

function renderReservationCalendar() {
  const calendar = ensureReservationCalendar();
  if (!calendar || !reservationCalendarMonth) {
    return;
  }

  const dictionary = translations[activeLanguage] || translations.en;
  const selectedValue = classDateInput.value;
  const todayValue = todayDateValue();
  const monthDate = reservationCalendarMonth;
  const firstWeekday = monthDate.getDay();
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  const previousMonthButtonDisabled = dateValueFromParts(monthDate.getFullYear(), monthDate.getMonth() + 1, 0) < todayValue;

  calendar.textContent = "";

  const header = document.createElement("div");
  header.className = "reservation-date-picker-header";

  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.className = "reservation-date-picker-nav";
  previousButton.textContent = "<";
  previousButton.disabled = previousMonthButtonDisabled;
  previousButton.setAttribute("aria-label", activeLanguage === "ja" ? "前の月" : "Previous month");
  previousButton.addEventListener("click", () => changeReservationCalendarMonth(-1));

  const title = document.createElement("p");
  title.className = "reservation-date-picker-title";
  title.textContent = reservationMonthLabel(monthDate);

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "reservation-date-picker-nav";
  nextButton.textContent = ">";
  nextButton.setAttribute("aria-label", activeLanguage === "ja" ? "次の月" : "Next month");
  nextButton.addEventListener("click", () => changeReservationCalendarMonth(1));

  header.append(previousButton, title, nextButton);

  const legend = document.createElement("ul");
  legend.className = "reservation-date-picker-legend";
  [
    ["is-available", dictionary.calendarAvailable],
    ["is-joinable", dictionary.calendarJoinable],
    ["is-booked", dictionary.calendarFull],
    ["is-closed", dictionary.calendarClose],
    ["is-held", dictionary.calendarHeld]
  ].forEach(([state, text]) => {
    const item = document.createElement("li");
    item.className = state;
    item.textContent = text;
    legend.append(item);
  });

  const grid = document.createElement("div");
  grid.className = "reservation-date-picker-grid";

  reservationWeekdayLabels().forEach((label) => {
    const weekday = document.createElement("span");
    weekday.className = "reservation-date-picker-weekday";
    weekday.textContent = label;
    grid.append(weekday);
  });

  for (let i = 0; i < firstWeekday; i += 1) {
    const empty = document.createElement("span");
    empty.className = "reservation-date-picker-empty";
    grid.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateValue = dateValueFromParts(monthDate.getFullYear(), monthDate.getMonth(), day);
    const closedDate = closedReservationDates.get(dateValue);
    const heldClasses = heldClassesByDate.get(dateValue) || [];
    const sessions = (reservationSessionsByDate.get(dateValue) || []).filter((session) => session.status !== "cancelled");
    const isClosed = Boolean(closedDate);
    const isHeld = heldClasses.length > 0;
    const isPast = dateValue < todayValue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reservation-date-picker-day";
    button.disabled = isClosed || (isPast && !isHeld);
    button.dataset.date = dateValue;
    button.setAttribute("aria-pressed", String(dateValue === selectedValue || dateValue === activeHeldClassDate));

    const number = document.createElement("span");
    number.textContent = String(day);
    button.append(number);

    if (isClosed) {
      const isFull = closedDate.status === "full";
      const label = document.createElement("small");
      label.textContent = isFull ? dictionary.calendarFull : dictionary.calendarClose;
      button.append(label);
      button.classList.add(isFull ? "is-booked" : "is-closed");
      button.title = isFull
        ? fullDateMessage(closedDate, dictionary)
        : dictionary.formClosedDateError.replace("{date}", formatClosedDateLabel(closedDate));
    } else if (isHeld) {
      const label = document.createElement("small");
      label.textContent = dictionary.calendarHeld;
      button.append(label);
      button.classList.add("is-held");
      button.title = `${dictionary.calendarHeld}: ${heldClasses.map((heldClass) => localizedValue(heldClass.artwork?.name)).join(", ")}`;
    } else if (!isPast && sessions.length > 0) {
      const startTimes = [...new Set(sessions.map((session) => session.startTime))];
      startTimes.forEach((startTime) => {
        const label = document.createElement("small");
        label.className = "reservation-date-picker-time";
        label.textContent = startTime;
        button.append(label);
        const session = sessions.find((item) => item.startTime === startTime);
        if (session.bookedGuests > 0 && sessionRemainingSeats(session) > 0) {
          const availability = document.createElement("small");
          availability.textContent = calendarStatusForSession(session);
          button.append(availability);
        }
      });
      const states = sessions.map(calendarStateForSession);
      if (states.includes("is-joinable")) {
        button.classList.add("is-joinable");
      } else if (states.includes("is-booked")) {
        button.classList.add("is-booked");
      }
    }

    if (dateValue === selectedValue) {
      button.classList.add("is-selected");
    }

    if (isPast) {
      button.classList.add("is-past");
    }

    button.addEventListener("click", () => {
      if (isHeld) {
        activeHeldClassDate = activeHeldClassDate === dateValue ? null : dateValue;
        renderReservationCalendar();
        return;
      }

      selectReservationCalendarDate(dateValue);
    });
    grid.append(button);
  }

  calendar.append(header);
  if (monthDate.getFullYear() === 2026 && monthDate.getMonth() === 11) {
    const notice = document.createElement("p");
    notice.className = "reservation-date-picker-break";
    notice.textContent = dictionary.christmasBreak;
    calendar.append(notice);
  }
  if (
    (monthDate.getFullYear() === 2026 && monthDate.getMonth() === 11) ||
    (monthDate.getFullYear() === 2027 && monthDate.getMonth() === 0)
  ) {
    const notice = document.createElement("p");
    notice.className = "reservation-date-picker-break reservation-date-picker-break-new-year";
    notice.textContent = dictionary.newYearBreak;
    calendar.append(notice);
  }
  calendar.append(legend, grid);
  const activeHeldClasses = heldClassesByDate.get(activeHeldClassDate) || [];
  if (activeHeldClasses.length > 0) {
    calendar.append(createHeldClassDetails(activeHeldClasses));
  }
  const selectedSessions = (reservationSessionsByDate.get(selectedValue) || []).filter((session) => session.status !== "cancelled");
  if (selectedSessions.length > 0) {
    calendar.append(createReservationSessionDetails(selectedSessions));
  }
}

function validateReservationDate({ showMessage = true } = {}) {
  if (!classDateInput) {
    return true;
  }

  const closedDate = closedReservationDates.get(classDateInput.value);
  if (!closedDate) {
    classDateInput.setCustomValidity("");
    hideClosedDateNotice();
    return true;
  }

  const dictionary = translations[activeLanguage] || translations.en;
  const message = closedDate.status === "full"
    ? fullDateMessage(closedDate, dictionary)
    : dictionary.formClosedDateError.replace("{date}", formatClosedDateLabel(closedDate));

  activeClosedDateNotice = closedDate;
  classDateInput.setCustomValidity(message);
  renderClosedDateNotice(closedDate);

  if (showMessage) {
    setFormStatus(message, "error");
    classDateInput.reportValidity();
  }

  return false;
}

function rejectClosedReservationDate() {
  if (!validateReservationDate()) {
    classDateInput.value = "";
    classDateInput.setCustomValidity("");
  }
}

function renderPriceAmount(element, amount) {
  const [yenAmount, dollarAmount] = amount.split(" / ");
  element.textContent = "";

  const yen = document.createElement("span");
  yen.className = "pricing-amount-yen";
  yen.textContent = yenAmount;
  element.append(yen);

  if (dollarAmount) {
    const dollar = document.createElement("span");
    dollar.className = "pricing-amount-usd";
    dollar.textContent = ` / ${dollarAmount}`;
    element.append(dollar);
  }
}

function renderStaticPricingAmounts() {
  document.querySelectorAll(".pricing-card p").forEach((element) => {
    renderPriceAmount(element, element.textContent.trim());
  });
}

function pricingOptions() {
  return [
    {
      type: "adult",
      label: activeLanguage === "ja" ? "大人" : "Adults",
      price: "¥4,500 / $30"
    },
    {
      type: "kids",
      label: activeLanguage === "ja" ? "子ども（12歳未満）" : "Kids (Under 12)",
      price: "¥3,500 / $25"
    },
    {
      type: "package",
      label: activeLanguage === "ja" ? "親子パッケージ" : "Parent & Child Package",
      note: activeLanguage === "ja" ? "（大人1名＋子ども1名）" : "(1 Adult + 1 Child)",
      price: "¥7,000 / $45"
    }
  ];
}

function pricingIncludedNote() {
  return activeLanguage === "ja"
    ? "✓ 画材・エプロン・必要な道具はすべて料金に含まれます。"
    : "✓ Materials, aprons, and all necessary tools are included.";
}

function pricingIconSvg(type) {
  const icons = {
    adult: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.2"></circle><path d="M5.6 20c.7-4.1 3-6.2 6.4-6.2s5.7 2.1 6.4 6.2"></path></svg>',
    kids: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.4" cy="9.4" r="1.2"></circle><circle cx="15.6" cy="9.4" r="1.2"></circle><path d="M6.2 8.2c1.4-3 4.4-4.2 5.8-4.2s4.4 1.2 5.8 4.2"></path><path d="M5.8 12.4c.8 4 3.2 6.1 6.2 6.1s5.4-2.1 6.2-6.1"></path><path d="M9.2 14.2c1.6 1 4 1 5.6 0"></path></svg>',
    package: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="2.6"></circle><circle cx="16" cy="8" r="2.6"></circle><path d="M3.8 20c.5-3.6 2-5.4 4.2-5.4s3.7 1.8 4.2 5.4"></path><path d="M11.8 20c.5-3.6 2-5.4 4.2-5.4s3.7 1.8 4.2 5.4"></path></svg>'
  };

  return icons[type] || icons.adult;
}

function renderPricingTable(target) {
  target.textContent = "";

  const table = document.createElement("div");
  table.className = "pricing-table";

  pricingOptions().forEach((option) => {
    const item = document.createElement("span");
    item.className = `pricing-row pricing-row-${option.type}`;

    const icon = document.createElement("span");
    icon.className = "pricing-row-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = pricingIconSvg(option.type);
    item.append(icon);

    const label = document.createElement("span");
    label.className = "pricing-row-label";
    label.textContent = option.label;
    item.append(label);

    if (option.note) {
      const optionNote = document.createElement("span");
      optionNote.className = "pricing-row-subtitle";
      optionNote.textContent = option.note;
      item.append(optionNote);
    }

    const price = document.createElement("span");
    price.className = "pricing-row-price";
    renderPriceAmount(price, option.price);
    item.append(price);

    table.append(item);
  });

  const note = document.createElement("span");
  note.className = "pricing-table-note";
  note.textContent = pricingIncludedNote();

  const dictionary = translations[activeLanguage] || translations.en;
  const standard = document.createElement("div");
  standard.className = "pricing-canvas-standard";
  const standardSize = document.createElement("strong");
  standardSize.textContent = dictionary.standardCanvasSize;
  const squareNote = document.createElement("small");
  squareNote.textContent = dictionary.standardCanvasSquare;
  standard.append(standardSize, squareNote);

  const upgrade = document.createElement("div");
  upgrade.className = "pricing-canvas-upgrade";
  upgrade.textContent = dictionary.pricingF6Canvas;

  target.append(standard, table, upgrade, note);
}

function renderSharedPricingSections() {
  document.querySelectorAll("[data-pricing-table]").forEach(renderPricingTable);
}

function renderPriceFields(card, event, isPrivateEvent) {
  card.querySelectorAll('[data-event-field="price"]').forEach((element) => {
    element.textContent = "";
    element.parentElement?.classList.toggle("event-price-detail", !isPrivateEvent);

    if (isPrivateEvent) {
      element.textContent = localizedValue(event.price);
      return;
    }

    renderPricingTable(element);
  });
}

function seatsLabel(seatsLeft, language = activeLanguage) {
  if (seatsLeft && typeof seatsLeft === "object" && !Array.isArray(seatsLeft)) {
    return localizedValue(seatsLeft, language);
  }

  const dictionary = translations[language] || translations[fallbackLanguage];
  return dictionary.seatsLeft.replace("{count}", String(seatsLeft));
}

function currentBookingsLabel(event, language = activeLanguage) {
  if (event.currentBookings) {
    return localizedValue(event.currentBookings, language);
  }

  const bookedGuests = Number(event.bookedGuests || 0);

  if (language === "ja") {
    return `💛 現在${bookedGuests}名が参加予定です`;
  }

  return bookedGuests === 1
    ? "💛 1 guest is already joining!"
    : `💛 ${bookedGuests} guests are already joining!`;
}

function maxGuestsLabel(event, language = activeLanguage) {
  const maxGuests = Number(event.maxGuests || 6);

  if (language === "ja") {
    return `👥 最大${maxGuests}名まで`;
  }

  return maxGuests === 1 ? "👥 Up to 1 guest" : `👥 Up to ${maxGuests} guests`;
}

function getOkinawaDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

function eventHasEnded(event, today = getOkinawaDate()) {
  const session = reservationSessionsById.get(event.sessionId);
  if (session?.endTime) return Date.now() >= Date.parse(`${session.date}T${session.endTime}:00+09:00`);
  return event.isoDate < today;
}

function renderEventCard(card, event) {
  const image = card.querySelector('[data-event-field="image"]');
  const dateCard = card.querySelector('[data-event-field="dateCard"]');
  const isPrivateEvent = event.seatsLeft && typeof event.seatsLeft === "object" && !Array.isArray(event.seatsLeft);
  const showAvailability = event.showAvailabilityNote || isPrivateEvent || event.bookedSeats > 0 || (typeof event.seatsLeft === "number" && event.seatsLeft <= 3);
  const isUrgentAvailability = !isPrivateEvent && typeof event.seatsLeft === "number" && event.seatsLeft <= 2;
  const fields = {
    month: localizedValue(event.month),
    day: event.day,
    weekday: localizedValue(event.weekday),
    title: localizedValue(event.title),
    availabilityNote: showAvailability ? localizedValue(event.availabilityNote) : "",
    description: localizedValue(event.description),
    date: localizedValue(event.date),
    time: localizedValue(event.time),
    location: localizedValue(event.location),
    sessionPrice: localizedValue(event.price),
    materialsIncluded: dictionaryMaterialsIncluded(),
    currentBookings: currentBookingsLabel(event),
    maxGuests: maxGuestsLabel(event),
    duration: localizedValue(event.duration) || (activeLanguage === "ja" ? "約2時間" : "About 2 hrs"),
    level: localizedValue(event.level) || (activeLanguage === "ja" ? "初心者歓迎" : "Beginner Friendly"),
    seatsLeft: seatsLabel(event.seatsLeft)
  };

  if (image) {
    setPicture(image, event.image, { original: image.loading !== "lazy" });
    image.alt = localizedValue(event.imageAlt);
  }

  if (dateCard) {
    dateCard.dateTime = event.isoDate;
  }

  Object.entries(fields).forEach(([field, value]) => {
    card.querySelectorAll(`[data-event-field="${field}"]`).forEach((element) => {
      element.textContent = value;
    });
  });

  renderPriceFields(card, event, isPrivateEvent);

  card.querySelectorAll('[data-event-field="availabilityNote"]').forEach((element) => {
    element.hidden = !showAvailability;
    element.classList.toggle("urgent-availability", isUrgentAvailability || Boolean(event.isFullyBooked));
  });

  card.querySelectorAll('[data-event-field="currentBookings"]').forEach((element) => {
    element.hidden = Boolean(event.isFullyBooked) || Boolean(event.hideCurrentBookings);
  });

  card.querySelectorAll(".event-booking-status").forEach((element) => {
    element.classList.toggle("has-single-status", Boolean(event.isFullyBooked) || Boolean(event.hideCurrentBookings));
  });

  card.querySelectorAll(".book-class-button").forEach((button) => {
    if (event.isFullyBooked) {
      button.textContent = localizedValue(event.currentBookings);
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("tabindex", "-1");
      button.removeAttribute("href");
      button.classList.add("is-disabled");
      return;
    }

    button.textContent = translations[activeLanguage]?.bookClass || translations[fallbackLanguage].bookClass;
    button.removeAttribute("aria-disabled");
    button.removeAttribute("tabindex");
    button.href = "#reserve";
    button.classList.remove("is-disabled");
  });

  card.dataset.seatsLeft = seatsLabel(event.seatsLeft);
}

function dictionaryMaterialsIncluded() {
  const dictionary = translations[activeLanguage] || translations[fallbackLanguage];
  return dictionary.materialsIncluded || translations[fallbackLanguage].materialsIncluded;
}

function updateClassesSectionHeading(hasUpcomingEvents) {
  const dictionary = translations[activeLanguage] || translations[fallbackLanguage];
  if (!hasUpcomingEvents) {
    return;
  }

  const values = {
    classesEyebrow: dictionary.classesEyebrow,
    classesTitle: dictionary.classesTitle
  };

  Object.entries(values).forEach(([key, value]) => {
    document.querySelectorAll(`#classes [data-i18n="${key}"]`).forEach((element) => {
      element.textContent = value;
    });
  });
}

function renderEventCards() {
  let visibleEventCount = 0;
  const classesSection = document.querySelector("#classes");

  document.querySelectorAll(".event-card[data-event-id]").forEach((card) => {
    const event = classEvents[card.dataset.eventId];
    if (event) {
      card.hidden = Boolean(event.hidden) || eventHasEnded(event);

      if (card.hidden) {
        return;
      }

      visibleEventCount += 1;
      renderEventCard(card, event);
    }
  });

  const christmasCount = renderChristmasSessions();
  const hasSessions = visibleEventCount + christmasCount > 0;
  updateClassesSectionHeading(hasSessions);

  document.querySelectorAll("[data-no-upcoming-heading]").forEach((element) => {
    element.hidden = !hasSessions;
  });

  document.querySelectorAll("#classes .event-grid").forEach((element) => {
    element.hidden = visibleEventCount === 0;
  });

  if (classesSection) {
    classesSection.hidden = !hasSessions;
  }
}

function updatePastEventsGalleryToggle() {
  if (!pastEventsGallery || !galleryToggleButton) {
    return;
  }

  const dictionary = translations[activeLanguage] || translations[fallbackLanguage];
  const isExpanded = pastEventsGallery.classList.contains("is-gallery-expanded");
  galleryToggleButton.textContent = isExpanded ? dictionary.galleryShowLess : dictionary.galleryViewMore;
  galleryToggleButton.setAttribute("aria-expanded", String(isExpanded));
}

function applyMobileFirstUxFlow() {
  const main = document.querySelector("#main");
  const hero = document.querySelector("#home");

  if (!main || !hero) {
    return;
  }

  const removeFromFlow = [
    ".safe-points",
    "#experience",
    "#private-events",
    "#about-pinto-beetle",
    ".steps-section",
    "#about-details",
    ".reassurance-details",
    "#faq",
    ".request-painting-section"
  ];

  removeFromFlow.forEach((selector) => {
    document.querySelector(selector)?.remove();
  });

  const orderedSections = [
    "#classes",
    "#about",
    ".quick-info",
    "#gallery",
    "#pricing",
    ".process-section",
    "#reviews",
    ".notes-section",
    "#reserve",
    "#past-events-gallery",
    "#contact",
    ".final-cta-section",
  ];

  let anchor = hero;
  orderedSections.forEach((selector) => {
    const section = document.querySelector(selector);
    if (!section) {
      return;
    }

    main.insertBefore(section, anchor.nextSibling);
    anchor = section;
  });
}

function paintingCardMatchesFilter(card, filter = activePaintingFilter) {
  const categories = card.dataset.categories || "all";
  return filter === "all" || categories.split(" ").includes(filter);
}

function matchingPaintingCards(filter = activePaintingFilter) {
  return Array.from(paintingCards).filter((card) => paintingCardMatchesFilter(card, filter));
}

function setDesignGridHeightForTransition(nextUpdate, preserveTogglePosition = false) {
  const grid = document.querySelector("#paint-party-designs");
  if (!grid) {
    nextUpdate();
    return;
  }

  const toggleTopBefore = preserveTogglePosition ? designToggleButton?.getBoundingClientRect().top : null;
  const startHeight = grid.getBoundingClientRect().height;
  grid.style.maxHeight = `${startHeight}px`;
  grid.style.overflow = "hidden";
  grid.offsetHeight;

  nextUpdate();

  const endHeight = grid.scrollHeight;
  grid.style.maxHeight = `${endHeight}px`;

  if (preserveTogglePosition && typeof toggleTopBefore === "number") {
    const toggleTopAfter = designToggleButton?.getBoundingClientRect().top;
    if (typeof toggleTopAfter === "number") {
      window.scrollBy({ top: toggleTopAfter - toggleTopBefore, left: 0, behavior: "auto" });
    }
  }

  window.setTimeout(() => {
    grid.style.maxHeight = "";
    grid.style.overflow = "";
  }, 360);
}

function applyDesignGalleryState({ animate = false, preserveTogglePosition = false } = {}) {
  const isMobile = mobileDesignQuery.matches;
  const matches = matchingPaintingCards();
  const shouldLimit = isMobile && !isDesignExpanded;

  const updateCards = () => {
    paintingCards.forEach((card) => {
      const matchesFilter = paintingCardMatchesFilter(card);
      const matchIndex = matches.indexOf(card);
      const hiddenByLimit = shouldLimit && matchIndex >= mobileDesignLimit;
      card.hidden = !matchesFilter || hiddenByLimit;
    });
  };

  if (animate) {
    setDesignGridHeightForTransition(updateCards, preserveTogglePosition);
  } else {
    updateCards();
  }

  updateDesignGalleryToggle();
}

function updateDesignGalleryToggle() {
  if (!designGallery || !designToggleButton) {
    return;
  }

  const dictionary = translations[activeLanguage] || translations[fallbackLanguage];
  const isMobile = mobileDesignQuery.matches;
  const shouldShowToggle = isMobile && matchingPaintingCards().length > mobileDesignLimit;

  designToggleButton.hidden = !shouldShowToggle;
  designToggleButton.textContent = isDesignExpanded ? dictionary.showFewerDesigns : dictionary.viewAllDesigns;
  designToggleButton.setAttribute("aria-expanded", String(isDesignExpanded));
}

function setupDesignGalleryToggle() {
  if (!designGallery || !designToggleButton) {
    return;
  }

  isDesignExpanded = false;
  applyDesignGalleryState();
}

function applyLanguage(language) {
  activeLanguage = translations[language] ? language : fallbackLanguage;
  const dictionary = translations[activeLanguage] || translations[fallbackLanguage];

  document.documentElement.lang = activeLanguage;

  const isJapanese = activeLanguage === "ja";
  hostProfileIntro?.replaceChildren(...(isJapanese ? japaneseHostProfile.slice(0, 2) : englishHostProfileIntro));
  hostProfileStory?.replaceChildren(...(isJapanese ? japaneseHostProfile.slice(2) : englishHostProfileStory));

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (dictionary[key]) {
      element.placeholder = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (dictionary[key]) {
      element.alt = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    const key = element.dataset.i18nContent;
    if (dictionary[key]) {
      element.setAttribute("content", dictionary[key]);
      if (element.tagName.toLowerCase() === "title") {
        element.textContent = dictionary[key];
      }
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === activeLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderEventCards();
  renderStaticPricingAmounts();
  renderSharedPricingSections();
  if (selectedClassEventId && classEvents[selectedClassEventId]) {
    showSelectedClassSummary(classEvents[selectedClassEventId]);
  }
  hydratePaintingCards();
  populatePaintingSelect();
  updateTimeOptionsForDate({ preserveSelection: true });
  renderClosedDateNotice(activeClosedDateNotice);
  renderReservationCalendar();
  updatePastEventsGalleryToggle();
  applyDesignGalleryState();
  validateContactMethod();
  validateParticipantCounts();
  updateChristmasGalleryLabels();
  if (activeChristmasPreview) renderChristmasPreview();
  saveLanguage(activeLanguage);
}

function setupTestimonialCarousel() {
  if (!testimonialCarousel || testimonialSlides.length <= 1) {
    return;
  }

  let activeIndex = 0;
  let timerId = null;
  const intervalMs = 5200;

  const showSlide = (index) => {
    activeIndex = (index + testimonialSlides.length) % testimonialSlides.length;

    testimonialSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    testimonialDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  };

  const stop = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const start = () => {
    stop();
    timerId = window.setInterval(() => showSlide(activeIndex + 1), intervalMs);
  };

  testimonialPrevButton?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    start();
  });

  testimonialNextButton?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    start();
  });

  testimonialDots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      showSlide(dotIndex);
      start();
    });
  });

  testimonialCarousel.addEventListener("mouseenter", stop);
  testimonialCarousel.addEventListener("mouseleave", start);
  testimonialCarousel.addEventListener("focusin", stop);
  testimonialCarousel.addEventListener("focusout", start);

  testimonialCarousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
      start();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
      start();
    }
  });

  showSlide(testimonialSlides.length - 1);
  start();
}

function paintingCategories(title, difficulty) {
  const value = `${title} ${difficulty}`.toLowerCase();
  const categories = ["all"];

  if (difficulty.toLowerCase().includes("beginner") || /\beasy(?!\+)/i.test(difficulty)) {
    categories.push("beginner");
  }
  if (difficulty.toLowerCase().includes("confident") || difficulty.toLowerCase().includes("easy+")) {
    categories.push("confident-beginner");
  }
  if (value.includes("pair")) {
    categories.push("pair");
  }
  if (paintingGalleryGroup(value) === "ocean") {
    categories.push("ocean");
  }
  if (/(tropical|palm|sunset|paradise|tahiti)/.test(value)) {
    categories.push("tropical");
  }
  if (/(flower|floral|blossom|sakura|sunflower|bloom|lily|lilies|ginkgo|getto)/.test(value)) {
    categories.push("flowers");
  }
  if (/(crab|sunny|turtle|octopus|kingyo|goldfish|cupcake|wish|tropical sunset|sunset paradise|cherry blossom moon|moonlit palm|ocean friends|firefly forest|pastel palms)/.test(value)) {
    categories.push("kids");
  }
  if (/(moon|moonlit|firefly|night|kingyo|goldfish|pumpkin|cupcake|wish|cozy cocoa)/.test(value)) {
    categories.push("seasonal");
  }

  return categories;
}

function ensureSelectOption(select, value, label = value) {
  if (!select || !value) {
    return;
  }

  const exists = Array.from(select.options).some((option) => option.value === value);
  if (!exists) {
    select.add(new Option(label, value));
  }
  select.value = value;
}

function populatePaintingSelect() {
  if (!selectedClassSelect) {
    return;
  }

  const currentValue = selectedClassSelect.value;
  const placeholder = selectedClassSelect.querySelector("option[value='']");
  selectedClassSelect.replaceChildren();
  selectedClassSelect.append(placeholder || new Option("", ""));

  const newYearOptions = document.createElement("optgroup");
  newYearOptions.label = translations[activeLanguage].newYearPaintingsTitle;
  document.querySelectorAll("#new-year-paintings .painting-collection-card h4").forEach((heading) => {
    const title = heading.textContent.replace(/\s+/g, " ").trim();
    newYearOptions.append(new Option(title, title));
  });
  selectedClassSelect.append(newYearOptions);

  Object.values(classEvents)
    .filter((event) => !event.sessionId && !event.hidden && !event.isFullyBooked && !eventHasEnded(event))
    .forEach((event) => {
      const title = localizedValue(event.title);
      const date = localizedValue(event.date);
      const value = `${title} — ${date}`;
      selectedClassSelect.add(new Option(value, value));
    });

  paintingCards.forEach((card) => {
    const title = card.dataset.title || card.querySelector("h3")?.textContent.trim();
    if (title && !Array.from(selectedClassSelect.options).some((option) => option.value === title)) {
      selectedClassSelect.add(new Option(title, title));
    }
  });

  ensureSelectOption(selectedClassSelect, currentValue, currentValue);
}

const paintingDetails = {
  "cozy cocoa": {
    description: {
      en: translations.en.christmasCocoaDescription,
      ja: translations.ja.christmasCocoaDescription
    }
  },
  "octopus’s garden": {
    designType: {
      en: "Single canvas",
      ja: "シングルキャンバス"
    },
    description: {
      en: "A playful octopus drifting through a glowing turquoise underwater garden.",
      ja: "光が差し込むターコイズブルーの海を泳ぐ、楽しいタコの作品。"
    }
  },
  "ocean friends – dolphins": {
    designType: {
      en: "Single canvas",
      ja: "シングルキャンバス"
    },
    description: {
      en: "Two playful dolphins swimming through bright turquoise water.",
      ja: "鮮やかなターコイズブルーの海を泳ぐ、2頭のイルカを描く作品。"
    }
  },
  "tropical sunset": {
    description: {
      en: "A bright island sunset with relaxed brushwork.",
      ja: "南国の夕焼けを楽しく描く作品。"
    }
  },
  "sunset glow": {
    description: {
      en: "Warm sunset colors with gentle ocean reflections.",
      ja: "あたたかな夕焼けと海のきらめき。"
    }
  },
  "pink moon wave –beginner friendly–": {
    description: {
      en: "An easy pastel wave with a soft pink moon.",
      ja: "やさしいピンクの月と波を描く、初めての方にもおすすめの作品。"
    }
  },
  "kingyo": {
    difficulty: "easyPlus",
    description: {
      en: "A cheerful goldfish design with your choice of background color.",
      ja: "背景色を自由に選べる、かわいい金魚の作品。"
    }
  },
  "floral pumpkin": {
    difficulty: "easyPlus",
    description: {
      en: "A soft seasonal pumpkin with cheerful floral details.",
      ja: "季節感のあるパンプキンに、かわいい花を添えて描く作品。"
    }
  },
  "moonlit pumpkin stack": {
    credit: {
      en: "Inspired by Emily Seilhamer Art",
      ja: "Inspired by Emily Seilhamer Art"
    },
    description: {
      en: "Paint warm autumn pumpkins under a deep navy night sky, finished with touches of gold.",
      ja: "深いネイビーの夜空と、温かみのあるパンプキンを描く秋のペイント。ゴールドのアクセントがポイントです。"
    },
    modalDescription: {
      en: "Paint warm autumn pumpkins under a deep navy night sky, finished with touches of gold.",
      ja: "深いネイビーの夜空と、温かみのあるパンプキンを描く秋のペイント。ゴールドのアクセントがポイントです。"
    }
  },
  "fall pumpkins": {
    designType: {
      en: "Single canvas",
      ja: "シングルキャンバス"
    },
    credit: {
      en: "Original design & tutorial by Emily Seilhamer",
      ja: "Original design & tutorial by Emily Seilhamer"
    },
    description: {
      en: "A cozy fall painting with two pumpkins.",
      ja: "2つのパンプキンを描く秋のデザイン。"
    },
    modalDescription: {
      en: "A cozy fall painting with two pumpkins. Beginner friendly.",
      ja: "2つのパンプキンを描く秋のデザイン。初心者の方にもおすすめです。"
    }
  },
  "fall pumpkins — pair": {
    pairAvailable: true,
    designType: {
      en: "Pair painting",
      ja: "ペアペイント"
    },
    credit: {
      en: "Original design & tutorial by Emily Seilhamer",
      ja: "Original design & tutorial by Emily Seilhamer"
    },
    description: {
      en: "Two canvases designed to be displayed together.",
      ja: "2枚を並べて楽しめるパンプキンデザイン。"
    },
    modalDescription: {
      en: "Two canvases designed to be displayed together. Perfect for painting with a partner.",
      ja: "2枚を並べて楽しめるパンプキンデザイン。ご家族やお友達、カップルでのペイントにもおすすめです。"
    }
  },
  "cupcake party – pair painting": {
    difficulty: "easyPlus",
    description: {
      en: "A beginner-friendly pair painting where two canvases create one connected cupcake party design.",
      ja: "2枚のキャンバスでひとつにつながる、初めての方にもおすすめのカップケーキ作品。"
    }
  },
  "make a wish!": {
    difficulty: "easyPlus",
    description: {
      en: "A beginner-friendly single canvas cupcake design with bright party colors.",
      ja: "明るいパーティーカラーで描く、初めての方にもおすすめのカップケーキ作品。"
    }
  },
  "tropical sunset – pair painting": {
    description: {
      en: "A shared sunset scene for two canvases.",
      ja: "2枚でつながる夕焼けのペア作品。"
    }
  },
  "sea turtle": {
    description: {
      en: "Layer ocean blues around a graceful turtle.",
      ja: "海の青とウミガメをじっくり描く作品。"
    }
  },
  "moonlit getto": {
    description: {
      en: "Moonlight, flowers, and calm island air.",
      ja: "月明かりと月桃を静かに描く作品。"
    }
  },
  "firefly forest": {
    description: {
      en: "Glowing lights over a quiet night forest.",
      ja: "夜の森に光るホタルを描く作品。"
    }
  },
  "sunset paradise": {
    description: {
      en: "A colorful sunset with tropical palms.",
      ja: "カラフルな夕焼けと南国のパーム。"
    }
  },
  "under the sea": {
    description: {
      en: "Coral, fish, and ocean life in bright colors.",
      ja: "サンゴや魚を明るい色で描く海の作品。"
    }
  },
  "under the sea – pair painting": {
    description: {
      en: "A playful ocean scene shared across two canvases.",
      ja: "2枚で楽しむ海のペア作品。"
    }
  },
  "pastel palms": {
    description: {
      en: "Soft sky colors with breezy palm silhouettes.",
      ja: "やさしい空色とパームを描く作品。"
    }
  },
  "sakura": {
    description: {
      en: "Cherry blossoms under a glowing moon.",
      ja: "月明かりの下に咲く桜を描く作品。"
    }
  },
  "sakura – pair painting": {
    description: {
      en: "A two-canvas sakura scene under peaceful moonlight.",
      ja: "2枚でつながる月夜の桜を描くペア作品。"
    }
  },
  "moonlit sakura": {
    description: {
      en: "Sakura reflections in peaceful moonlight.",
      ja: "月夜に映る桜をやさしく描く作品。"
    }
  },
  "moonlit ginkgo": {
    description: {
      en: "Paint a glowing crescent moon and golden ginkgo leaves against a deep blue night sky.",
      ja: "三日月と金色の銀杏を描く、幻想的な夜のペイントです。"
    },
    modalDescription: {
      en: "Paint a glowing crescent moon and golden ginkgo leaves against a deep blue night sky. Beginner friendly and guided step by step. No painting experience needed.",
      ja: "三日月と金色の銀杏を描く、幻想的な夜のペイントです。初心者の方もステップごとに一緒に描いていきます。絵の経験は必要ありません。"
    }
  },
  "ocean friends": {
    description: {
      en: "Friendly ocean silhouettes in glowing water.",
      ja: "海の仲間たちを幻想的に描く作品。"
    }
  },
  "ocean friends – sea turtles": {
    designType: {
      en: "Single canvas design",
      ja: "1枚のキャンバス作品です"
    },
    description: {
      en: "A gentle Ocean Friends variation with sea turtles, fish, and glowing blue water.",
      ja: "ウミガメや魚を、幻想的な青い海の中に描くOcean Friendsのアレンジ作品。"
    },
    modalDescription: {
      en: "A beginner-friendly Ocean Friends variation with sea turtles, fish, and glowing blue water. Single canvas design.",
      ja: "ウミガメや魚を、幻想的な青い海の中に描くOcean Friendsのアレンジ作品です。1枚のキャンバスで楽しめます。"
    }
  },
  "moonlit palm": {
    description: {
      en: "A calm tropical moon over the sea.",
      ja: "静かな海と南国の月を描く作品。"
    }
  },
  "emerald moon": {
    description: {
      en: "Dreamy emerald light over a quiet ocean.",
      ja: "エメラルド色の月夜の海。"
    }
  },
  "tahiti beach": {
    description: {
      en: "A bright beach scene with tropical details.",
      ja: "明るいビーチと南国らしいモチーフ。"
    }
  },
  "sunny crab": {
    description: {
      en: "A cheerful beach crab with sunny colors.",
      ja: "明るい色で描くかわいいビーチのカニ。"
    }
  },
  "palm tree & little crab": {
    description: {
      en: "A playful beach scene with a small crab.",
      ja: "小さなカニとパームの楽しいビーチ。"
    }
  },
  "pink palms": {
    description: {
      en: "Pink sky, palm trees, and a relaxed island mood.",
      ja: "ピンクの空とパームを楽しむ作品。"
    }
  },
  "golden blooms": {
    description: {
      en: "Bold golden flowers with lively brushwork.",
      ja: "鮮やかなゴールドの花を描く作品。"
    }
  },
  "monet’s water lilies": {
    description: {
      en: "Water lilies floating on deep blue water.",
      ja: "青い水面に浮かぶ睡蓮を描く作品。"
    }
  },
  "happy blossoms": {
    description: {
      en: "Simple cheerful flowers in a bright cup.",
      ja: "明るいカップに咲く花を楽しく描く作品。"
    }
  },
  "finnish night": {
    description: {
      en: "Quiet reflections and a northern night sky.",
      ja: "静かな水面と北欧の夜空。"
    }
  },
  "van gogh sunflowers": {
    difficulty: "intermediate",
    description: {
      en: "Expressive sunflowers with detailed brushwork.",
      ja: "筆づかいを楽しむ、表情豊かなひまわり。"
    }
  },
  "sunset breeze": {
    description: {
      en: "Turquoise water and a breezy sunset sky.",
      ja: "ターコイズの海と夕暮れの風を描く作品。"
    }
  }
};

function normalizeTitleKey(title) {
  return title
    .toLowerCase()
    .replace(/\u00a0/g, " ")
    .replace(/-/g, "–")
    .replace(/\s+/g, " ")
    .trim();
}

function difficultyLevel(title, difficulty) {
  const details = paintingDetails[normalizeTitleKey(title)];
  if (details?.difficulty) {
    return details.difficulty;
  }

  if (/intermediate/i.test(difficulty)) {
    return "intermediate";
  }

  if (/confident|easy\+/i.test(difficulty)) {
    return "easyPlus";
  }

  return "easy";
}

function difficultyLabel(level) {
  if (level === "intermediate") {
    return "Intermediate";
  }
  if (level === "easyPlus") {
    return "Easy+";
  }
  return "Easy";
}

function difficultyDescription(level) {
  const descriptions = {
    easy: {
      en: "Perfect for first-time painters",
      ja: "初めての方におすすめ"
    },
    easyPlus: {
      en: "Beginner-friendly with a little more detail and brushwork",
      ja: "初めての方も楽しめますが、少し描きごたえがあります"
    },
    intermediate: {
      en: "A more detailed painting for those who enjoy a creative challenge",
      ja: "細かな工程があり、じっくり楽しみたい方向け"
    }
  };

  return descriptions[level]?.[activeLanguage] || descriptions[level]?.en || descriptions.easy.en;
}

function localizedDuration(duration) {
  const normalizedDuration = duration.replace(/\s+/g, " ").trim();
  const rangeMatch = normalizedDuration.match(/([\d.]+)\s*[–-]\s*([\d.]+)/);
  if (rangeMatch) {
    return activeLanguage === "ja" ? `約${rangeMatch[1]}〜${rangeMatch[2]}時間` : `${rangeMatch[1]}–${rangeMatch[2]} hrs`;
  }

  const match = normalizedDuration.match(/([\d.]+)/);
  if (!match) {
    return duration;
  }

  return activeLanguage === "ja" ? `約${match[1]}時間` : `${match[1]} hrs`;
}

function paintingDescription(title) {
  const details = paintingDetails[normalizeTitleKey(title)];
  if (details?.description) {
    return localizedValue(details.description);
  }

  return activeLanguage === "ja"
    ? "色を楽しみながら描く作品。"
    : "A relaxed painting with playful colors.";
}

function paintingCredit(title) {
  const details = paintingDetails[normalizeTitleKey(title)];
  if (details?.credit) {
    return localizedValue(details.credit);
  }

  return "";
}

function paintingDetailDescription(title) {
  const details = paintingDetails[normalizeTitleKey(title)];
  if (details?.modalDescription) {
    return localizedValue(details.modalDescription);
  }

  return "";
}

function paintingDesignType(title) {
  const details = paintingDetails[normalizeTitleKey(title)];
  if (details?.designType) {
    return localizedValue(details.designType);
  }

  return "";
}

function paintingPairAvailable(title) {
  return Boolean(paintingDetails[normalizeTitleKey(title)]?.pairAvailable);
}

function hydratePaintingCards() {
  paintingCards.forEach((card) => {
    const title = card.querySelector("h3")?.textContent.trim() || "";
    const originalTitle = card.dataset.originalTitle || title;
    const tagElements = card.querySelectorAll("p span");
    const rawDifficulty = card.dataset.rawDifficulty || tagElements[0]?.textContent.trim() || "";
    const rawDuration = card.dataset.rawDuration || tagElements[1]?.textContent.trim() || "";
    const level = difficultyLevel(originalTitle, rawDifficulty);
    const difficulty = difficultyLabel(level);
    const duration = localizedDuration(rawDuration);
    const description = paintingDescription(originalTitle);
    const durationMarkup = duration
      ? `<span class="duration-pill"><span aria-hidden="true">⏱</span>${duration}</span>`
      : "";

    card.dataset.originalTitle = originalTitle;
    card.dataset.rawDifficulty = rawDifficulty;
    card.dataset.rawDuration = rawDuration;
    card.dataset.title = title;
    card.dataset.difficulty = difficulty;
    card.dataset.duration = duration;
    card.dataset.difficultyLevel = level;
    card.dataset.description = description;
    const categories = paintingCategories(`${originalTitle} ${title}`, `${rawDifficulty} ${difficulty}`);
    if (paintingPairAvailable(originalTitle) && !categories.includes("pair")) {
      categories.push("pair");
    }
    card.dataset.categories = categories.join(" ");
    // Focusable and opens with Enter/Space. No role="button" (not allowed on <article>),
    // and the visible text is read as-is so the spoken label matches what is shown.
    card.tabIndex = 0;
    card.setAttribute("aria-haspopup", "dialog");

    const meta = card.querySelector("p");
    if (meta) {
      meta.className = "painting-card-meta";
      meta.innerHTML = `
        <span class="difficulty-pill difficulty-${level}" title="${difficultyDescription(level)}">
          <span class="difficulty-dot" aria-hidden="true"></span>${difficulty}
        </span>
        ${durationMarkup}
        <small class="painting-card-description">${description}</small>
      `;
    }
  });
}

function filterPaintings(filter) {
  activePaintingFilter = filter;
  isDesignExpanded = false;

  galleryFilterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  applyDesignGalleryState({ animate: mobileDesignQuery.matches });
}

function openPaintingModal(card) {
  if (!paintingModal || !paintingModalImage || !paintingModalTitle || !paintingModalTags) {
    return;
  }

  const image = card.querySelector("img");
  const dictionary = translations[activeLanguage] || translations.en;
  const title = card.dataset.title || card.querySelector("h3")?.textContent.trim() || "";
  const difficulty = card.dataset.difficulty || "";
  const duration = card.dataset.duration || "";
  const originalTitle = card.dataset.originalTitle || title;
  const description = paintingDetailDescription(originalTitle);
  const designType = paintingDesignType(originalTitle);
  const credit = paintingCredit(originalTitle);
  const isPair = (card.dataset.categories || "").includes("pair") || paintingPairAvailable(originalTitle);

  lastModalTrigger = card;
  setPicture(paintingModalImage, image?.getAttribute("src") || "", { original: true }); // big view: full picture
  paintingModalImage.alt = image?.alt || title;
  paintingModalTitle.textContent = title;
  paintingModalTags.textContent = [difficulty, duration].filter(Boolean).join(" · ");
  paintingModalPair.textContent = designType || (isPair ? dictionary.modalPairYes : dictionary.modalPairNo);
  if (paintingModalDescription) {
    paintingModalDescription.textContent = description;
    paintingModalDescription.hidden = !description;
  }
  if (paintingModalCredit) {
    paintingModalCredit.textContent = credit;
    paintingModalCredit.hidden = !credit;
  }
  paintingModalRequest.dataset.paintingTitle = title;
  paintingModal.hidden = false;
  document.body.classList.add("modal-open");
  paintingModal.querySelector(".painting-modal-close")?.focus();
}

function closePaintingModal() {
  if (!paintingModal) {
    return;
  }

  paintingModal.hidden = true;
  document.body.classList.remove("modal-open");
  lastModalTrigger?.focus();
}

function showSelectedClassSummary(event) {
  if (!selectedClassSummary) {
    return;
  }

  const fields = {
    title: localizedValue(event.title),
    datetime: `${localizedValue(event.date)} ${localizedValue(event.time)}`,
    availability: seatsLabel(event.seatsLeft)
  };

  Object.entries(fields).forEach(([field, value]) => {
    selectedClassSummary.querySelectorAll(`[data-selected-class-field="${field}"]`).forEach((element) => {
      element.textContent = value;
    });
  });

  selectedClassSummary.hidden = false;
}

function setParticipantLimit(event) {
  const availableSeats = Number.isFinite(Number(event?.availableSeats))
    ? Number(event.availableSeats)
    : typeof event?.seatsLeft === "number" ? event.seatsLeft : 6;
  const maxGuests = String(Math.min(6, availableSeats));
  adultParticipantsInput.max = maxGuests;
  kidParticipantsInput.max = maxGuests;

  if (Number(adultParticipantsInput.value) > availableSeats) {
    adultParticipantsInput.value = String(availableSeats);
  }

  if (Number(kidParticipantsInput.value) > availableSeats) {
    kidParticipantsInput.value = String(availableSeats);
  }

  validateParticipantCounts();
  syncPhotoPermissionParticipants();
}

function syncPhotoPermissionParticipants() {
  const adults = photoPermissionParticipantCount(adultParticipantsInput);
  const kids = photoPermissionParticipantCount(kidParticipantsInput);
  const multipleParticipants = adults + kids > 1;
  const parentAndChild = adults === 1 && kids === 1;
  const groups = [
    { type: "adult", count: adults, ja: "大人", en: "Adult" },
    { type: "kid", count: kids, ja: "子ども", en: "Child" }
  ];

  for (const { type, count, ja, en } of groups) {
    const list = photoPermissionSection.querySelector(`[data-photo-participants="${type}"]`);
    if (list.childElementCount !== count) {
      photoPermissionConfirmation.checked = false;
    }

    while (list.childElementCount > count) {
      list.lastElementChild.remove();
    }

    for (let index = list.childElementCount + 1; index <= count; index += 1) {
      const person = photoPermissionTemplate.content.firstElementChild.cloneNode(true);
      const fieldName = `photo-permission-${type}-${index}`;
      person.querySelector('input[type="text"]').name = `${fieldName}-name`;
      person.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.name = fieldName;
      });
      list.append(person);
    }

    const needsName = type === "kid" || multipleParticipants;
    Array.from(list.children).forEach((person, index) => {
      const legend = person.querySelector("legend");
      const suffix = parentAndChild ? "" : ` ${index + 1}`;
      legend.hidden = !multipleParticipants;
      legend.querySelector('[lang="ja"]').textContent = ja + suffix;
      legend.querySelector('[lang="en"]').textContent = en + suffix;

      const label = person.querySelector(".photo-permission-name");
      const input = label.querySelector("input");
      label.hidden = !needsName;
      input.disabled = !needsName;
      input.required = needsName;
    });
  }

  if (!photoPermissionSoloAge) {
    return;
  }

  const needsAge = adults === 1 && kids === 0;
  photoPermissionSoloAge.closest("label").hidden = !needsAge;
  photoPermissionSoloAge.disabled = !needsAge;
  if (!needsAge) {
    photoPermissionSoloAge.value = "";
  }

  const needsConfirmation = multipleParticipants || kids > 0 || photoPermissionSoloAge.value === "minor";
  photoPermissionConfirmation.closest("label").hidden = !needsConfirmation;
  photoPermissionConfirmation.disabled = !needsConfirmation;
  if (!needsConfirmation) {
    photoPermissionConfirmation.checked = false;
  }
}

function photoPermissionParticipantCount(input) {
  const count = Number(input.value);
  return Number.isInteger(count) && count >= 0 && count <= 6 ? count : 0;
}

function todayDateValue() {
  return getOkinawaDate();
}

function setupReservationDateField() {
  if (!classDateInput) {
    return;
  }

  classDateInput.min = todayDateValue();
  classDateInput.type = "text";
  classDateInput.inputMode = "none";
  classDateInput.readOnly = true;
  classDateInput.autocomplete = "off";
  classDateInput.addEventListener("input", rejectClosedReservationDate);
  classDateInput.addEventListener("focus", openReservationCalendar);
  classDateInput.addEventListener("click", openReservationCalendar);
  ensureReservationCalendar();
}

function validateParticipantCounts() {
  const dictionary = translations[activeLanguage] || translations.en;
  const adults = Number(adultParticipantsInput.value || 0);
  const kids = Number(kidParticipantsInput.value || 0);
  const total = adults + kids;
  const maxGuests = Math.min(Number(adultParticipantsInput.max || 6), Number(kidParticipantsInput.max || 6), 6);
  const isValid = Number.isInteger(adults) && Number.isInteger(kids) && adults >= 0 && kids >= 0 && total >= 1 && total <= maxGuests;

  const errorMessage = maxGuests < 6
    ? dictionary.formSeatsError.replace("{count}", String(maxGuests))
    : dictionary.formParticipantsError;
  kidParticipantsInput.setCustomValidity(isValid ? "" : errorMessage);

  const wantsF6 = canvasSizeInput.value === "f6";
  canvasQuantityField.hidden = !wantsF6 || total <= 1;
  largeCanvasesInput.disabled = canvasQuantityField.hidden;
  largeCanvasesInput.max = String(Math.max(1, Math.min(total || 1, maxGuests)));
  if (!wantsF6) {
    largeCanvasesInput.value = "0";
  } else if (total <= 1) {
    largeCanvasesInput.value = "1";
  }

  const largeCanvases = Number(largeCanvasesInput.value);
  const canvasCountValid = largeCanvasesInput.disabled ||
    (Number.isInteger(largeCanvases) && largeCanvases >= 1 && largeCanvases <= total);
  largeCanvasesInput.setCustomValidity(canvasCountValid ? "" : dictionary.formLargeCanvasLimit.replace("{count}", largeCanvasesInput.max));
  return isValid && canvasCountValid;
}

// Common email domain typos and their likely fixes.
const EMAIL_DOMAIN_FIXES = {
  "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com", "gmail.co": "gmail.com",
  "gmail.con": "gmail.com", "gmai.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmail.co": "hotmail.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.con": "yahoo.com", "icloud.co": "icloud.com",
  "iclod.com": "icloud.com", "outlok.com": "outlook.com", "docomo.ne": "docomo.ne.jp", "ezweb.ne": "ezweb.ne.jp",
  "softbank.ne": "softbank.ne.jp", "i.softbank.jp.com": "i.softbank.jp"
};

function checkEmailInput() {
  const dictionary = translations[activeLanguage] || translations.en;
  const hint = document.querySelector("[data-email-hint]");
  const value = emailInput?.value.trim() || "";
  let message = "";
  let suggestion = "";

  if (value) {
    const match = /^([^\s@]+)@([^\s@]+)$/.exec(value);
    if (!match || !/\.[a-z]{2,}$/i.test(match[2])) {
      message = dictionary.formEmailInvalid;
    } else if (EMAIL_DOMAIN_FIXES[match[2].toLowerCase()]) {
      suggestion = `${match[1]}@${EMAIL_DOMAIN_FIXES[match[2].toLowerCase()]}`;
    }
  }

  emailInput?.setCustomValidity(message);
  if (hint) {
    hint.textContent = suggestion ? dictionary.formEmailSuggestion.replace("{email}", suggestion) : "";
    hint.hidden = !suggestion;
  }
}

function validateContactMethod() {
  const dictionary = translations[activeLanguage] || translations.en;
  checkEmailInput();
  const hasEmail = Boolean(emailInput?.value.trim());
  const hasContact = Boolean(contactInput?.value.trim());
  const isValid = hasEmail || hasContact;

  contactInput?.setCustomValidity(isValid ? "" : dictionary.formContactError);
  return isValid;
}

function setFormStatus(message, type = "info") {
  if (!formStatus) {
    return;
  }

  formStatus.textContent = message;
  formStatus.dataset.status = type;
}

function resetTurnstile() {
  if (window.turnstile && turnstileWidgetId !== null) {
    window.turnstile.reset(turnstileWidgetId);
  }
}

function getTurnstileToken() {
  if (window.turnstile && turnstileWidgetId !== null) {
    return window.turnstile.getResponse(turnstileWidgetId);
  }

  const tokenInput = reservationForm.querySelector('[name="cf-turnstile-response"]');
  return tokenInput ? tokenInput.value : "";
}

const TURNSTILE_SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let turnstileSiteKey = "";
let turnstileLoadPromise = null;

function waitForTurnstile(timeoutMs = 8000) {
  return new Promise((resolve) => {
    if (window.turnstile) {
      resolve(window.turnstile);
      return;
    }

    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      if (window.turnstile || Date.now() - startedAt > timeoutMs) {
        window.clearInterval(interval);
        resolve(window.turnstile || null);
      }
    }, 100);
  });
}

// Loads the Turnstile script again if the first load failed (slow or dropped connection).
function loadTurnstileScript() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (!turnstileLoadPromise) {
    turnstileLoadPromise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT_URL;
      script.async = true;
      script.onload = () => waitForTurnstile(5000).then(resolve);
      script.onerror = () => resolve(null);
      document.head.append(script);
    }).then((turnstile) => {
      if (!turnstile) {
        turnstileLoadPromise = null; // allow another try later
      }
      return turnstile;
    });
  }

  return turnstileLoadPromise;
}

// Shows the "Verify you are human" box. Safe to call more than once, even at the same time.
let turnstileRenderPromise = null;
function ensureTurnstileWidget() {
  if (!turnstileRenderPromise) {
    turnstileRenderPromise = renderTurnstileWidget().finally(() => {
      turnstileRenderPromise = null;
    });
  }
  return turnstileRenderPromise;
}

async function renderTurnstileWidget() {
  if (!turnstileContainer || !turnstileSiteKey) {
    return false;
  }

  if (turnstileWidgetId !== null) {
    return true;
  }

  // The verification script is loaded only when needed (see setupTurnstile), and retried if it fails.
  const turnstile = window.turnstile || (await loadTurnstileScript());
  if (!turnstile || turnstileWidgetId !== null) {
    return turnstileWidgetId !== null;
  }

  turnstileWidgetId = turnstile.render(turnstileContainer, {
    sitekey: turnstileSiteKey,
    "refresh-expired": "auto",
    "expired-callback": () => resetTurnstile(),
    "timeout-callback": () => resetTurnstile()
  });
  return true;
}

async function fetchReservationConfig() {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch("/api/config", { cache: "no-store" });
      if (response.ok) {
        return await response.json();
      }
    } catch {
      // Try again below.
    }

    await new Promise((resolve) => window.setTimeout(resolve, attempt * 1500));
  }

  return null;
}

async function setupTurnstile() {
  if (!turnstileContainer) {
    return;
  }

  const config = await fetchReservationConfig();
  if (!config) {
    setFormStatus(translations[activeLanguage].formError, "error");
    return;
  }

  applyReservationConfig(config);
  selectLinkedReservationSession();
  alignDirectReservationAnchor();
  turnstileSiteKey = config.turnstileSiteKey || "";

  // Load the "Verify you are human" check only when the visitor gets near the booking form.
  // This keeps about 1.5 MB off the first page load.
  const startVerification = () => ensureTurnstileWidget();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        startVerification();
      }
    }, { rootMargin: "800px 0px" });
    observer.observe(reservationForm);
  } else {
    startVerification();
  }
  // Also start as soon as someone begins filling in the form.
  reservationForm.addEventListener("focusin", startVerification, { once: true });
}

function closeMobileMenu() {
  document.body.classList.remove("nav-open");
  navMenu.classList.remove("is-open");
  navActions.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  document.body.classList.toggle("nav-open", !isOpen);
  navMenu.classList.toggle("is-open", !isOpen);
  navActions.classList.toggle("is-open", !isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll(".nav-menu a, .nav-actions a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

function selectScheduledClass(eventId) {
  const dictionary = translations[activeLanguage] || translations.en;
  const classEvent = classEvents[eventId];

  if (!classEvent || classEvent.isFullyBooked) {
    return false;
  }

  if (classEvent.sessionId) {
    const session = reservationSessionsById.get(classEvent.sessionId);
    if (!sessionRemainingSeats(session) || closedReservationDates.has(session.date) || session.date < todayDateValue()) {
      return false;
    }

    selectReservationCalendarDate(session.date);
    joinReservationSession(session);
    return true;
  }

  const classTitle = localizedValue(classEvent.title);
  const classDate = localizedValue(classEvent.date);
  const classTime = localizedValue(classEvent.time);

  ensureSelectOption(selectedClassSelect, `${classTitle} — ${classDate}`);
  classDateInput.value = classEvent.isoDate;
  ensureSelectOption(preferredTimeInput, classTime, classTime);
  reservationForm.elements.message.value = "";
  reservationForm.elements.message.placeholder = dictionary.bookingMessage
    .replace("{classTitle}", classTitle)
    .replace("{classDate}", classDate)
    .replace("{classTime}", classTime);
  selectedClassEventId = eventId;
  showSelectedClassSummary(classEvent);
  setParticipantLimit(classEvent);

  setFormStatus("");
  window.setTimeout(() => {
    reservationForm.elements.name.focus({ preventScroll: true });
  }, 350);

  return true;
}

bookClassButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const classEvent = classEvents[button.dataset.eventId];

    if (!classEvent || classEvent.isFullyBooked) {
      event.preventDefault();
      return;
    }

    selectScheduledClass(button.dataset.eventId);
  });
});

document.querySelectorAll(".event-card[data-event-id]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a, button, input, select, textarea")) {
      return;
    }

    if (selectScheduledClass(card.dataset.eventId)) {
      document.querySelector("#reserve")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

requestSessionButton?.addEventListener("click", () => {
  const dictionary = translations[activeLanguage] || translations.en;

  setArtworkLock();
  ensureSelectOption(selectedClassSelect, dictionary.sessionRequestSelected);
  classDateInput.value = "";
  preferredTimeInput.value = "";
  reservationForm.elements.message.value = dictionary.sessionRequestMessage;
  selectedClassEventId = null;
  selectedClassSummary.hidden = true;
  setParticipantLimit();

  setFormStatus("");
  setTimeout(() => {
    reservationForm.elements.name.focus({ preventScroll: true });
  }, 350);
});

galleryFilterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
  button.addEventListener("click", () => {
    filterPaintings(button.dataset.filter || "all");
  });
});

galleryToggleButton?.addEventListener("click", () => {
  if (!pastEventsGallery) {
    return;
  }

  const isExpanded = pastEventsGallery.classList.toggle("is-gallery-expanded");
  updatePastEventsGalleryToggle();

  if (!isExpanded) {
    pastEventsGallery.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

designToggleButton?.addEventListener("click", () => {
  if (!designGallery) {
    return;
  }

  isDesignExpanded = !isDesignExpanded;
  applyDesignGalleryState({
    animate: mobileDesignQuery.matches,
    preserveTogglePosition: !isDesignExpanded
  });
});

mobileDesignQuery.addEventListener("change", () => {
  isDesignExpanded = false;
  applyDesignGalleryState();
});

paintingCards.forEach((card) => {
  card.addEventListener("click", () => openPaintingModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPaintingModal(card);
    }
  });
});

document.querySelectorAll("[data-close-painting-modal]").forEach((button) => {
  button.addEventListener("click", closePaintingModal);
});

paintingModalRequest?.addEventListener("click", () => {
  const dictionary = translations[activeLanguage] || translations.en;
  const title = paintingModalRequest.dataset.paintingTitle || "";

  setArtworkLock();
  ensureSelectOption(selectedClassSelect, title);
  classDateInput.value = "";
  preferredTimeInput.value = "";
  reservationForm.elements.message.value = dictionary.sessionRequestMessage.replace(
    activeLanguage === "ja" ? "描きたい作品：" : "Painting idea:",
    activeLanguage === "ja" ? `描きたい作品：${title}` : `Painting idea: ${title}`
  );
  selectedClassEventId = null;
  selectedClassSummary.hidden = true;
  setParticipantLimit();
  closePaintingModal();
});

[adultParticipantsInput, kidParticipantsInput].forEach((input) => {
  input.addEventListener("input", () => {
    validateParticipantCounts();
    renderReservationPricing();
    syncPhotoPermissionParticipants();
  });
});

Array.from(canvasSizeInput).forEach((option) => {
  option.addEventListener("change", () => {
    largeCanvasesInput.value = option.value === "f6" ? "1" : "0";
    validateParticipantCounts();
    renderReservationPricing();
  });
});

largeCanvasesInput.addEventListener("input", () => {
  validateParticipantCounts();
  renderReservationPricing();
});

photoPermissionSection.addEventListener("input", (event) => {
  if (event.target !== photoPermissionConfirmation) {
    photoPermissionConfirmation.checked = false;
  }
});

photoPermissionSoloAge?.addEventListener("change", syncPhotoPermissionParticipants);

preferredTimeInput.addEventListener("change", () => {
  const hadScheduledSession = Boolean(sessionIdInput.value);
  const session = selectedTimeSession();
  if (!session && hadScheduledSession) {
    selectedClassSelect.value = "";
  }
  setArtworkLock(session);
  validateParticipantCounts();
});

[emailInput, contactInput].forEach((input) => {
  input?.addEventListener("input", validateContactMethod);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && paintingModal && !paintingModal.hidden) {
    closePaintingModal();
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

reservationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const dictionary = translations[activeLanguage] || translations.en;
  const submitButton = reservationForm.querySelector('[type="submit"]');

  validateParticipantCounts();
  validateContactMethod();

  // The date field is read-only (it uses the calendar), so the browser skips its
  // "required" check. Check it here instead.
  if (!classDateInput.value) {
    setFormStatus(dictionary.formDateRequired, "error");
    classDateInput.scrollIntoView({ behavior: "smooth", block: "center" });
    openReservationCalendar();
    return;
  }

  if (!validateReservationDate()) {
    classDateInput.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (!reservationForm.checkValidity()) {
    reservationForm.reportValidity();
    return;
  }

  const formData = new FormData(reservationForm);
  formData.set("selected-class", selectedClassSelect.value);
  formData.set("session-id", sessionIdInput.value);
  formData.set("large-canvases", largeCanvasesInput.value);
  const turnstileToken = getTurnstileToken();
  if (!turnstileToken) {
    // If the check never appeared (slow or blocked connection), try to load it now.
    turnstileContainer?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (turnstileWidgetId === null) {
      setFormStatus(dictionary.formVerificationLoading, "info");
      const widgetReady = await ensureTurnstileWidget();
      setFormStatus(widgetReady ? dictionary.formVerificationError : dictionary.formVerificationLoading, "error");
    } else {
      setFormStatus(dictionary.formVerificationError, "error");
    }
    return;
  }

  formData.set("cf-turnstile-response", turnstileToken);
  setFormStatus(dictionary.formSubmitting);
  submitButton.disabled = true;

  try {
    const response = await fetch(reservationForm.action, {
      method: "POST",
      body: formData
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.success) {
      throw new Error(result.message || dictionary.formError);
    }

    // Show what was sent, so the customer knows exactly what Miya received.
    const guests = Number(formData.get("adult-participants") || 0) + Number(formData.get("kid-participants") || 0);
    const summary = dictionary.formSentSummary
      .replace("{painting}", formData.get("selected-class") || "")
      .replace("{date}", localizedReservationDate(formData.get("class-date") || ""))
      .replace("{time}", formData.get("preferred-time") || "")
      .replace("{guests}", String(guests));
    const followUp = formData.get("email") ? dictionary.formSentEmailNote : dictionary.formSentNoEmailNote;
    const largeCanvases = Number(formData.get("large-canvases"));
    const canvasSummary = largeCanvases > 0
      ? dictionary.formLargeCanvasSummary.replace("{count}", String(largeCanvases)).replace("{fee}", (largeCanvases * 500).toLocaleString())
      : "";
    setFormStatus([dictionary.formSuccess, summary, canvasSummary, followUp].filter(Boolean).join(" "), "success");
    reservationForm.reset();
    setArtworkLock();
    updateTimeOptionsForDate();
    validateParticipantCounts();
    selectedClassSummary.hidden = true;
    resetTurnstile();
  } catch (error) {
    setFormStatus(error.message || dictionary.formError, "error");
    resetTurnstile();
  } finally {
    submitButton.disabled = false;
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

setupChristmasExperience();
applyMobileFirstUxFlow();
setupDesignGalleryToggle();

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

function alignDirectReservationAnchor() {
  if (window.location.hash !== "#reservation-form") {
    return;
  }

  window.requestAnimationFrame(() => {
    reservationForm.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

function selectLinkedReservationSession() {
  const sessionId = new URLSearchParams(window.location.search).get("session");
  if (!sessionId) return;

  const session = reservationSessionsById.get(sessionId);
  if (!session || !bookChristmasSession(session)) {
    const dictionary = translations[activeLanguage] || translations.en;
    setFormStatus(dictionary.formSessionExpired, "error");
  }
}

// External links (for example Instagram Stories) can arrive before the page's
// responsive layout is settled. Re-align briefly so the form starts onscreen.
alignDirectReservationAnchor();
window.addEventListener("load", alignDirectReservationAnchor, { once: true });
window.addEventListener("hashchange", alignDirectReservationAnchor);
window.setTimeout(alignDirectReservationAnchor, 250);
window.setTimeout(alignDirectReservationAnchor, 1000);

setupTestimonialCarousel();
setupReservationDateField();
applyLanguage(savedLanguage);
setupTurnstile();


// Scheduled cards use the same source as the calendar and reservation validation.
function christmasSessions() {
  return Array.from(reservationSessionsById.values())
    .filter(session => session.flyer && session.date >= getOkinawaDate() && session.status !== "cancelled")
    .sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
}

function renderChristmasSessions() {
  const section = document.querySelector(".christmas-sessions");
  const track = section.querySelector(".christmas-track");
  const sessions = christmasSessions();
  const dictionary = translations[activeLanguage];
  section.hidden = sessions.length === 0;
  track.replaceChildren();
  section.querySelector(".christmas-dots").replaceChildren();
  sessions.forEach((session, index) => {
    const card = document.createElement("article");
    card.className = "christmas-session-card";
    const enlarge = document.createElement("button");
    enlarge.type = "button";
    enlarge.className = "christmas-flyer-button";
    enlarge.setAttribute("aria-label", `${dictionary.christmasView}: ${localizedValue(session.artwork.name)}`);
    const image = document.createElement("img");
    image.loading = "lazy";
    // Keep the natural flyer height on mobile. sizes="auto" imposes a 150px fallback height.
    setPicture(image, session.flyer, { sizes: "(max-width: 767px) min(75vw, 330px), 360px" });
    image.alt = localizedValue(session.artwork.name);
    [image.width, image.height] = session.flyerDimensions || [1024, 1280];
    enlarge.append(image);
    enlarge.addEventListener("click", () => openChristmasPreview({ session }));
    const content = document.createElement("div");
    content.className = "christmas-session-copy";
    const title = document.createElement("h4");
    title.textContent = localizedValue(session.artwork.name);
    const date = document.createElement("p");
    date.textContent = `${localizedReservationDate(session.date)} · ${sessionTimeLabel(session)}`;
    content.append(title, date);
    const copyLines = [
      [session.format, ""],
      [localizedValue(session.description), "christmas-session-description"],
      [sessionPriceLabel(session), ""]
    ];
    copyLines.forEach(([text, className]) => {
      if (!text) return;
      const line = document.createElement("p");
      line.className = className;
      line.textContent = text;
      content.append(line);
    });
    const canBook = canBookChristmasSession(session);
    if (canBook && session.bookedGuests > 0) {
      const availability = document.createElement("p");
      availability.className = "christmas-session-availability";
      const booked = dictionary.classBooked.replace("{count}", String(session.bookedGuests));
      availability.textContent = `${booked} · ${calendarStatusForSession(session)}`;
      content.append(availability);
    }
    const book = document.createElement("a");
    book.className = "button button-primary";
    book.href = "#reserve";
    book.textContent = dictionary.bookClass;
    if (!canBook) {
      book.removeAttribute("href"); book.setAttribute("aria-disabled", "true");
      book.textContent = dictionary.christmasUnavailable;
    }
    book.addEventListener("click", event => {
      if (!bookChristmasSession(session)) event.preventDefault();
    });
    content.append(book);
    card.append(enlarge, content); track.append(card);
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `${index + 1}: ${title.textContent}`);
    dot.addEventListener("click", () => scrollChristmasSlide(index));
    section.querySelector(".christmas-dots").append(dot);
  });
  christmasSlideIndex = Math.min(christmasSlideIndex, Math.max(0, sessions.length - 1));
  requestAnimationFrame(() => scrollChristmasSlide(christmasSlideIndex, "instant"));
  return sessions.length;
}

function canBookChristmasSession(session) {
  return sessionRemainingSeats(session) > 0 && !closedReservationDates.has(session.date) && session.date >= getOkinawaDate();
}

function bookChristmasSession(session) {
  if (!canBookChristmasSession(session)) return false;
  selectedClassEventId = null;
  selectReservationCalendarDate(session.date);
  joinReservationSession(session);
  setFormStatus("");
  return sessionIdInput.value === session.id;
}

function scrollChristmasSlide(index, behavior = "smooth") {
  const track = document.querySelector(".christmas-track");
  const card = track.children[index];
  if (!card) return;
  christmasSlideIndex = index;
  track.scrollTo({ left: card.offsetLeft - track.firstElementChild.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : behavior });
  updateChristmasPosition();
}

function updateChristmasPosition() {
  const dots = document.querySelectorAll(".christmas-dots button");
  dots.forEach((dot, index) => dot.setAttribute("aria-current", String(index === christmasSlideIndex)));
  document.querySelector('[data-christmas-direction="-1"]').disabled = christmasSlideIndex === 0;
  document.querySelector('[data-christmas-direction="1"]').disabled = christmasSlideIndex >= dots.length - 1;
  document.querySelector(".christmas-position").textContent = dots.length ? `${christmasSlideIndex + 1} / ${dots.length}` : "";
}

function updateChristmasGalleryLabels() {
  document.querySelectorAll(".painting-collection-card").forEach(card => {
    // Spoken label starts with the painting's visible title, so it matches what is shown.
    card.setAttribute("aria-label", `${card.querySelector("h4").textContent} (${translations[activeLanguage].christmasView})`);
  });
}

function openChristmasPreview(preview) {
  activeChristmasPreview = preview;
  renderChristmasPreview();
  const dialog = document.querySelector(".christmas-preview");
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("modal-open");
}

function renderChristmasPreview() {
  const { session, card } = activeChristmasPreview;
  const dialog = document.querySelector(".christmas-preview");
  dialog.toggleAttribute("data-session-preview", Boolean(session));
  const image = dialog.querySelector("img");
  const title = session ? localizedValue(session.artwork.name) : card.querySelector("h4").textContent;
  setPicture(image, session ? session.flyer : card.querySelector("img").getAttribute("src"), { original: true }); // big view: full picture
  image.alt = session ? title : card.querySelector("img").alt;
  dialog.querySelector("h2").textContent = title;
  dialog.querySelector(".christmas-preview-description").textContent = session
    ? [localizedReservationDate(session.date), sessionTimeLabel(session), session.format, sessionPriceLabel(session)].filter(Boolean).join(" · ")
    : card.querySelector("figcaption > p").textContent;
  const sessionDescription = dialog.querySelector(".christmas-preview-session-description");
  sessionDescription.textContent = localizedValue(session?.description);
  sessionDescription.hidden = !sessionDescription.textContent;
  dialog.querySelector(".christmas-preview-credit").textContent = card?.querySelector(".painting-collection-credit")?.textContent || "";
  dialog.querySelector("a").textContent = session ? translations[activeLanguage].bookClass : translations[activeLanguage].modalRequestButton;
  dialog.querySelector("a").hidden = Boolean(session && !canBookChristmasSession(session));
}

function setupChristmasExperience() {
  const dialog = document.querySelector(".christmas-preview");
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    activeChristmasPreview = null;
    document.body.classList.remove("modal-open");
  });
  dialog.querySelector("a").addEventListener("click", event => {
    const { session, card } = activeChristmasPreview;
    if (session) {
      if (!bookChristmasSession(session)) { event.preventDefault(); return; }
    } else {
      setArtworkLock();
      classDateInput.value = "";
      updateTimeOptionsForDate();
      ensureSelectOption(selectedClassSelect, card.querySelector("h4").textContent);
      selectedClassEventId = null;
    }
    dialog.close();
  });
  document.querySelectorAll(".painting-collection-actions a").forEach((button) => {
    button.addEventListener("click", () => {
      setArtworkLock();
      selectedClassEventId = null;
      classDateInput.value = "";
      updateTimeOptionsForDate();
      selectedClassSelect.value = "";
      setFormStatus("");
    });
  });
  document.querySelectorAll(".painting-collection-card").forEach(card => {
    card.tabIndex = 0; card.setAttribute("aria-haspopup", "dialog");
    card.addEventListener("click", () => openChristmasPreview({ card }));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openChristmasPreview({ card }); }
    });
  });
  document.querySelectorAll("[data-christmas-direction]").forEach(button => {
    button.addEventListener("click", () => scrollChristmasSlide(christmasSlideIndex + Number(button.dataset.christmasDirection)));
  });
  const track = document.querySelector(".christmas-track");
  track.addEventListener("scroll", () => {
    const cards = Array.from(track.children);
    if (!cards.length) return;
    const origin = cards[0].offsetLeft;
    christmasSlideIndex = cards.reduce((best, card, index) => Math.abs(card.offsetLeft - origin - track.scrollLeft) < Math.abs(cards[best].offsetLeft - origin - track.scrollLeft) ? index : best, 0);
    updateChristmasPosition();
  }, { passive: true });
  window.addEventListener("resize", () => scrollChristmasSlide(christmasSlideIndex, "instant"));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) renderEventCards(); });
  // Refresh expiry while the page remains open; this does not advance slides.
  window.setInterval(renderEventCards, 60000);
}
