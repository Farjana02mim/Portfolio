import { GalleryItem } from "../types";

/**
 * Memory & Certificate Book Gallery Data
 * -------------------------------------
 * Photos live in:  public/images/Gallery/<folder>/<file>
 * (Note the capital "G": Vercel/Linux paths are case-sensitive.)
 *
 *   02_Batchmates
 *   03_Certificates_and_Awards
 *   04_Department_Events
 *   05_Trips_and_Other_Memories
 *
 * You do NOT need 01_Best_Picks or 06_Removed_Duplicates_and_Blurry in public/.
 * The best photos are marked with `featured: true` below and appear first in
 * "All" and in the "Best Picks" tab.
 *
 * IMPORTANT: rename this file before deploying (spaces + apostrophe break URLs):
 *   05_Trips_and_Other_Memories/Experience of Hall's Market.jpg
 *   -> 05_Trips_and_Other_Memories/Memory_01_Experience_of_Halls_Market.jpg
 *
 * Tip: `fit: 'cover'` fills the frame (good for 4:3 landscape photos),
 * `fit: 'contain'` shows the whole photo (good for portrait, wide and screenshot images).
 */
const GALLERY_BASE = "/images/Gallery";
const photo = (folder: string, file: string) =>
  encodeURI(`${GALLERY_BASE}/${folder}/${file}`);

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-batch-shaheed-minar",
    title: "University Group Photo at Shaheed Minar",
    caption: "A big group photo with VC Sir in front of the Shaheed Minar.",
    category: "memories",
    categoryLabel: "Memories",
    date: "Memories",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "02_Batchmates",
      "Batchmates_01_Big_Group_at_Shaheed_Minar.png",
    ),
    fit: "contain",
    featured: true,
  },
  {
    id: "gal-batch-lawn-large",
    title: "Campus Lawn Group Photo",
    caption:
      "Batchmates together on the green campus lawn, one of those days that is better remembered with a photo.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Campus Life",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_02_Campus_Lawn_Group_Photo.jpg"),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-batch-field",
    title: "Group Photo on the Field",
    caption:
      "Crouching and smiling together on the open field with the department building behind us.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Campus Life",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_03_Field_Group_Photo.jpg"),
    fit: "cover",
  },
  {
    id: "gal-batch-cafe",
    title: "Cafe Get-Together",
    caption: "A warm cafe gathering with friends and batchmates.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Get-Together",
    image: photo("02_Batchmates", "Batchmates_04_Cafe_Gathering.jpg"),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-batch-steps",
    title: "First Year Memories",
    caption: "Sitting together on the steps at sunset with my closest friends.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Campus Life",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_05_Friends_on_Campus_Steps.jpg"),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-batch-lab-1",
    title: "CSE Lab Group Photo",
    caption:
      "The whole class together in the CSE computer lab with Toukir Sir.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "CSE Lab",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_06_CSE_Lab_Group_Photo_1.jpg"),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-batch-lab-2",
    title: "CSE Lab Group Photo II",
    caption:
      "Another class photo in the lab, with classmates and Mahfuz Reza Sir.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "CSE Lab",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_07_CSE_Lab_Group_Photo_2.jpg"),
    fit: "cover",
  },
  {
    id: "gal-batch-night",
    title: "Night Group Photo on Campus",
    caption:
      "A night-time group photo around the colourful floor art outside the department building with all CSE Family members.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Campus Night",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_08_Night_Group_Photo_Campus.jpg"),
    fit: "contain",
  },
  {
    id: "gal-batch-line",
    title: "Line Formation on the Field",
    caption:
      "Everyone gathered on the field for a group photo in honour of the martyred intellectuals.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Campus Life",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_09_Field_Line_Formation.jpg"),
    fit: "contain",
  },
  {
    id: "gal-batch-office",
    title: "Office Get-Together",
    caption:
      "A small celebration together with batchmates and Chairman Sir in the department office.",
    category: "batchmates",
    categoryLabel: "Batchmates",
    date: "Get-Together",
    location: "Jamalpur Science & Technology University",
    image: photo("02_Batchmates", "Batchmates_10_Office_Get_Together.png"),
    fit: "cover",
  },
  {
    id: "gal-cert-handover-wide",
    title: "Certificate Handover in the Office",
    caption: "Receiving a certificate in the office for innovative work.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "Certificate Handover",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_01_Handover_Office_Wide.jpg",
    ),
    highlightBadge: "Certificate",
    fit: "cover",
  },
  {
    id: "gal-cert-channel24",
    title: "Featured on Channel 24",
    caption:
      "News coverage of the one-day inter-university programming contest organised by the JSTU Programming Club, published on Channel 24 in July 2025.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "July 2025",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_03_Channel24_IUPC_News_July_2025.jpg",
    ),
    highlightBadge: "In the News",
    fit: "contain",
  },
  {
    id: "gal-cert-iupc-prize",
    title: "IUPC 2025 Prize Receiving",
    caption:
      "Receiving the prize at the Inter-University Programming Contest 2025 hosted by JSTU.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "IUPC 2025",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_05_IUPC_2025_Prize_Receiving.jpg",
    ),
    highlightBadge: "Contest Prize",
    fit: "cover",
  },
  {
    id: "gal-cert-award-stage",
    title: "Award Ceremony on Stage",
    caption:
      "Receiving my scholarship certificate on stage at the award ceremony.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "Award Ceremony",
    location: "JSTU",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_06_Award_Ceremony_Stage.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-cert-robotics-award",
    title: "Robotics & IoT Conference Award",
    caption:
      "Receiving an award on stage at the National Conference on Robotics & IoT.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "Robotics & IoT Conference",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_07_Robotics_IoT_Stage_Award.jpg",
    ),
    highlightBadge: "Conference Award",
    fit: "cover",
  },
  {
    id: "gal-top_girls-team-award",
    title: "Top Girls Team Prize Money",
    caption:
      "Receiving Top Girls Team Prize Money.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "Top Girls Team Prize Money",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Blurry_Top_Girls_Envelope_1.jpg",
    ),
    highlightBadge: "Prize Money",
    fit: "cover",
  },
  {
    id: "gal-cert-july-trophy",
    title: "July Uprising Day 2025 Trophy",
    caption: "The trophy from the July Uprising Day 2025 programme.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "July Uprising Day 2025",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_08_July_Uprising_Day_2025_Trophy.jpg",
    ),
    highlightBadge: "Trophy",
    fit: "contain",
  },
  {
    id: "gal-cert-friends",
    title: "Friends with Certificates",
    caption: "Holding our certificates in front of the department building.",
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "Certificate Day",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_09_Friends_With_Certificates.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-cert-top-girls",
    title: "Top Girls Team Envelope",
    caption:
      'The envelope marked "Top Girls Team" in hand, from November 2023.',
    category: "certificates",
    categoryLabel: "Certificates & Awards",
    date: "2023-11-16",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "03_Certificates_and_Awards",
      "Certificate_10_Top_Girls_Team_Envelope.jpg",
    ),
    highlightBadge: "Top Girls Team",
    fit: "contain",
  },
  {
    id: "gal-dept-robotics-stage",
    title: "National Conference on Robotics & IoT",
    caption:
      "The conference stage with the seminar, poster presentation and robot exhibition banner.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Robotics & IoT Conference",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_01_Robotics_IoT_Conference_Stage_Banner.jpg",
    ),
    highlightBadge: "Robotics & IoT",
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-dept-robotics-podium",
    title: "The Robot Podium",
    caption:
      "The decorated podium with the robot design at the Robotics & IoT conference.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Robotics & IoT Conference",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_02_Robotics_IoT_Conference_Robot_Podium.jpg",
    ),
    fit: "contain",
    featured: true,
  },
  {
    id: "gal-dept-robotics-banner",
    title: "Robot Banner",
    caption: "The hand-painted robot banner beside the conference stage.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Robotics & IoT Conference",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_03_Robotics_IoT_Conference_Robot_Banner.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-dept-iupc-frame",
    title: "Brain Battle Photo Frame",
    caption:
      "Photo frame at the JSTU Programming Club IUPC, Code. Compete. Conquer.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "IUPC 2025",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_04_IUPC_Brain_Battle_Photo_Frame.jpg",
    ),
    highlightBadge: "Programming Club",
    fit: "contain",
    featured: true,
  },
  {
    id: "gal-dept-iupc-hall",
    title: "IUPC 2025 Contest Hall",
    caption: "Contestants working on the problem sets inside the contest hall.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "IUPC 2025",
    location: "Jamalpur Science & Technology University",
    image: photo("04_Department_Events", "Dept_05_IUPC_2025_Contest_Hall.jpg"),
    fit: "cover",
  },
  {
    id: "gal-dept-iupc-lab",
    title: "Contest Participants in the Lab",
    caption:
      "Participants focused during the programming contest in the computer lab.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "IUPC 2025",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_06_IUPC_Contest_Participants_Lab.jpg",
    ),
    fit: "cover",
  },
  {
    id: "gal-dept-july-ceremony",
    title: "July Uprising Day 2025 Ceremony",
    caption:
      "The ceremony stage with the guests and students holding certificates and crests.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "July Uprising Day 2025",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_07_July_Uprising_Day_2025_Ceremony.jpg",
    ),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-dept-wreaths",
    title: "Memorial Wreaths Collage",
    caption: "Wreaths and the decorated stage from the memorial programme.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Memorial Programme",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_08_Memorial_Wreaths_Collage.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-dept-university-day",
    title: "University Day with CSE Alpona",
    caption:
      "Students holding letters spelling out University Day on the alpona painted by the CSE department.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "University Day",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_09_University_Day_CSE_Alpona.jpg",
    ),
    fit: "cover",
    featured: true,
  },
  {
    id: "gal-dept-seminar-group",
    title: "Group Photo",
    caption: "Group photo with Resister Sir.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Seminar",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_11_Seminar_Group_Photo_Flower_Decoration.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-dept-seminar-hall",
    title: "Seminar Hall",
    caption: "A presentation in progress inside the decorated seminar hall.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Seminar",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_12_Seminar_Hall_Presentation.png",
    ),
    fit: "contain",
  },
  {
    id: "gal-dept-poster-decor",
    title: "Decorated Poster Board",
    caption: "A poster board decorated with flowers and papers outdoors.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Poster Presentation",
    location: "Jamalpur Science & Technology University",
    image: photo("04_Department_Events", "Dept_13_Poster_Board_Decoration.png"),
    fit: "contain",
  },
  {
    id: "gal-dept-poster-2023",
    title: "Poster Board, 15 November 2023",
    caption: "A poster presentation board photographed on 15 November 2023.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "2023-11-15",
    location: "Jamalpur Science & Technology University",
    image: photo("04_Department_Events", "Dept_14_Poster_Board_2023-11-15.jpg"),
    fit: "cover",
  },
  {
    id: "gal-dept-lab-speaker",
    title: "Lab Session with a Guest Speaker",
    caption: "A guest speaker addressing students in the computer lab.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Lab Session",
    location: "Jamalpur Science & Technology University",
    image: photo(
      "04_Department_Events",
      "Dept_15_Lab_Session_Guest_Speaker.jpg",
    ),
    fit: "cover",
  },
  {
    id: "gal-dept-workshop",
    title: "Presentation: Colour Models",
    caption: "Presenting colour models.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Workshop",
    location: "Jamalpur Science & Technology University",
    image: photo("04_Department_Events", "Dept_16_Workshop_Colour_Models.jpg"),
    fit: "cover",
  },
  {
    id: "gal-dept-podium",
    title: "Flower-Decorated Podium",
    caption: "This is a beautiful memory from my college life.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "Event Setup",
    location: "Govt. Ashek Mahmud College, Jamalpur.",
    image: photo(
      "04_Department_Events",
      "Dept_17_Event_Podium_With_Flowers.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-dept-rangoli-1",
    title: "CSE Rangoli Floor Art",
    caption: "The CSE emblem painted as floor art.",
    category: "department",
    categoryLabel: "Department & Events",
    date: "CSE Floor Art",
    location: "Jamalpur Science & Technology University",
    image: photo("04_Department_Events", "Dept_18_CSE_Rangoli_Floor_Art_1.jpg"),
    fit: "contain",
  },

  // ---- 05_Trips_and_Other_Memories ----
  // FIXED: the old Memory_01_Rickshaw_Van_Journey.jpg is not in your Gallery folder.
  // The actual photo is "Experience of Hall's Market.jpg". Rename it to the filename below.
  {
    id: "gal-mem-halls-market",
    title: "Experience of Hall's Market",
    caption:
      "Riding back on a van with the groceries from the hall market, one of the small everyday memories of hostel life.",
    category: "memories",
    categoryLabel: "Memories",
    date: "Hostel Life",
    image: photo(
      "05_Trips_and_Other_Memories",
      "Memory_01_Experience_of_Halls_Market.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-mem-craft",
    title: "Craft Materials Workspace",
    caption:
      "Craft materials, papers and laptops laid out while preparing for an event.",
    category: "memories",
    categoryLabel: "Memories",
    date: "Preparation",
    image: photo(
      "05_Trips_and_Other_Memories",
      "Memory_02_Craft_Materials_Workspace.jpg",
    ),
    fit: "contain",
  },
  {
    id: "gal-mem-choices",
    title: '"You Make Your Own Choices"',
    caption: "It's not a framed quote on the wall , it's means Be the Author of Your Own Story..",
    category: "memories",
    categoryLabel: "Memories",
    date: "Memories",
    image: photo(
      "05_Trips_and_Other_Memories",
      "Memory_03_You_Make_Your_Own_Choices_Frame.png",
    ),
    fit: "contain",
  },
];
