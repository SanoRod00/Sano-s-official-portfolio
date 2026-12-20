/*
 * Newest first. The first photo of each event is the large one.
 * width and height are the size of the largest file in public/events.
 */
export const events = [
  {
    date: "2026-08-28",
    name: "EjoLabs STP'26, Digital Transformation Center, Kigali",
    photos: [
      {
        file: "ejolabs-stp26-01-sharijavuba-demo",
        width: 1600,
        height: 1066,
        caption: "Demoing SharijaVuba's rider and station apps at demo day",
        alt: "Sano presenting with a microphone next to a large screen showing the SharijaVuba rider app and station queue",
      },
      {
        file: "ejolabs-stp26-02-team-presenting",
        width: 1600,
        height: 1066,
        caption: "The team walking the judges through a live queue call",
        alt: "Sano and three teammates presenting beside a screen showing a called rider plate in the SharijaVuba station app",
      },
      {
        file: "ejolabs-stp26-03-team-dtc",
        width: 1600,
        height: 1200,
        caption: "At the Digital Transformation Center after demo day",
        alt: "Sano and two teammates standing in front of the illuminated Digital Transformation Center Rwanda sign",
      },
    ],
  },
  {
    // Date not confirmed yet
    name: "DevFest Kigali, CMU-Africa",
    photos: [
      {
        file: "devfest-kigali-02-with-speaker",
        width: 1500,
        height: 2000,
        caption: "With a DevFest Kigali speaker",
        alt: "Sano giving a thumbs up next to a speaker wearing a DevFest Kigali badge, in front of the event banner",
      },
      {
        file: "devfest-kigali-01-conversation",
        width: 1500,
        height: 2000,
        caption: "Conversations between sessions at CMU-Africa",
        alt: "Sano talking with another attendee in the CMU-Africa atrium beside a decorated Christmas tree",
      },
    ],
  },
  {
    // Full event name and date not confirmed yet
    name: "MLH hackathon",
    photos: [
      {
        file: "mlh-hackathon-02-team",
        width: 960,
        height: 1280,
        caption: "With my team",
        alt: "Sano standing with three teammates in a hackathon workspace",
      },
      {
        file: "mlh-hackathon-01-room",
        width: 1280,
        height: 960,
        caption: "The room during hacking hours",
        alt: "A large open workspace full of participants working on laptops",
      },
    ],
  },
];
