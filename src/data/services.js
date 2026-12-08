export const CATEGORIES = [
  { id: "aluminum-glass", label: "Aluminum and Glass Works" },
];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const SERVICE_IMAGES = {
  "Amplemesh Door": "/services/amplemesh-door.png",
  "Screen Door": "/services/screen-door.png",
  "Frameless Door": "/services/frameless-door.png",
  "Patch Fittings Door": "/services/patch-fittings-door.png",
  "Sliding Door": "/services/sliding-door.png",
  "Sliding Window": "/services/sliding-window.png",
  "Shower Enclosure": "/services/shower-enclosure.png",
  "Awning Window": "/services/awning-window.png",
  "Casement Window": "/services/casement-window.png",
  "Partition Glass": "/services/partition-glass.png",
  "Insect Screen": "/services/insect-screen.png",
};
const build = (category, rows) =>
  rows.map(([name, description]) => ({
    id: slug(name),
    name,
    description,
    category,
    image: SERVICE_IMAGES[name] || "",
  }));

export const SERVICES = [
  ...build("aluminum-glass", [
    ["Amplemesh Door", "Aluminum-framed mesh door made to fit your opening."],
    ["Screen Door", "Screen door for ventilation with insect protection."],
    ["Frameless Door", "Clean, frameless glass door for a modern look."],
    ["Patch Fittings Door", "Glass door held by patch fittings for a minimal profile."],
    ["Sliding Door", "Space-saving sliding door in aluminum and glass."],
    ["Sliding Window", "Aluminum sliding window sized to your wall opening."],
    ["Shower Enclosure", "Glass enclosure to define your shower area."],
    ["Awning Window", "Top-hinged window that opens outward."],
    ["Casement Window", "Side-hinged window that swings open fully."],
    ["Partition Glass", "Glass partitions to divide rooms and offices."],
    ["Insect Screen", "Screening for windows and doors."],
  ]),
];

export const GALLERY_CATEGORIES = ["Aluminum Works", "Glass Works", "Doors and Windows"];
const GALLERY_TITLES = [
  "Aluminum-Framed Glass Canopy",
  "Custom Kitchen Cabinet Installation",
  "Custom Kitchen Cabinet Installation",
  "Glass Staircase Railing Installation",
  "Custom Reception Counter",
  "Exterior-Mounted Aluminum Sliding Window",
  "Aluminum-Framed Glass cabinet Installation",
  "Aluminum Screen Security Door",
  "Aluminum Screen Security Door",
  "Black Aluminum Sliding Glass Door",
  "Aluminum-Framed Glass Window",
  "Large Aluminum Glass Window Installation",
  "Aluminum Jalousie Window with Glass Door",
];
export const GALLERY = GALLERY_CATEGORIES.flatMap((category) =>
  (
    category === "Doors and Windows"
      ? [1, 2, 3, 4, 5, 6, 7, 8]
      : category === "Glass Works"
        ? [1, 2]
        : [1, 2, 3]
  ).map((n) => ({
    id: `${slug(category)}-${n}`,
    category,
    photos: category === "Aluminum Works" && n === 1
      ? [
          { src: "/projects/aluminum-works-1-photo-1.jpg" },
          { src: "/projects/aluminum-works-1-photo-2.jpg" },
        ]
      : category === "Aluminum Works" && n === 2
        ? [
            { src: "/projects/aluminum-works-2-photo-1.jpg" },
            { src: "/projects/aluminum-works-2-photo-2.jpg" },
          ]
      : category === "Aluminum Works" && n === 3
        ? [
            { src: "/projects/aluminum-works-3-photo-1.jpg" },
            { src: "/projects/aluminum-works-3-photo-2.jpg" },
            { src: "/projects/aluminum-works-3-photo-3.jpg" },
            { src: "/projects/aluminum-works-3-photo-4.jpg" },
          ]
      : category === "Glass Works" && n === 1
        ? [
            { src: "/projects/glass-works-1-photo-1.jpg" },
            { src: "/projects/glass-works-1-photo-2.jpg" },
            { src: "/projects/glass-works-1-photo-3.jpg" },
          ]
      : category === "Glass Works" && n === 2
        ? [{ src: "/projects/glass-works-2-photo-1.jpg" }]
      : category === "Doors and Windows" && n === 1
        ? [
            { src: "/projects/doors-windows-1-photo-1.jpg" },
            { src: "/projects/doors-windows-1-photo-2.jpg" },
            { src: "/projects/doors-windows-1-photo-3.jpg" },
          ]
      : category === "Doors and Windows" && n === 2
        ? [
            { src: "/projects/doors-windows-2-photo-1.jpg" },
            { src: "/projects/doors-windows-2-photo-2.jpg" },
          ]
      : category === "Doors and Windows" && n === 3
        ? [
            { src: "/projects/doors-windows-3-photo-1.jpg" },
            { src: "/projects/doors-windows-3-photo-2.jpg" },
          ]
      : category === "Doors and Windows" && n === 4
        ? [
            { src: "/projects/doors-windows-4-photo-1.jpg" },
            { src: "/projects/doors-windows-4-photo-2.jpg" },
            { src: "/projects/doors-windows-4-photo-3.jpg" },
          ]
      : category === "Doors and Windows" && n === 5
        ? [
            { src: "/projects/doors-windows-5-photo-1.jpg" },
            { src: "/projects/doors-windows-5-photo-2.jpg" },
            { src: "/projects/doors-windows-5-photo-3.jpg" },
          ]
      : category === "Doors and Windows" && n === 6
        ? [
            { src: "/projects/doors-windows-6-photo-1.jpg" },
            { src: "/projects/doors-windows-6-photo-2.jpg" },
            { src: "/projects/doors-windows-6-photo-3.jpg" },
          ]
      : category === "Doors and Windows" && n === 7
        ? [
            { src: "/projects/doors-windows-7-photo-1.jpg" },
            { src: "/projects/doors-windows-7-photo-2.jpg" },
            { src: "/projects/doors-windows-7-photo-3.jpg" },
          ]
      : category === "Doors and Windows" && n === 8
        ? [
            { src: "/projects/doors-windows-8-photo-1.jpg" },
            { src: "/projects/doors-windows-8-photo-2.jpg" },
          ]
      : [1, 2, 3].map(() => ({ src: "" })),
  }))
).map((project, index) => ({
  ...project,
  title: GALLERY_TITLES[index],
}));
