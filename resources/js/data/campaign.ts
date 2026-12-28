export type CommunityCategorySlug =
    | "water-delivery"
    | "youth-motorbikes"
    | "free-church-lunch"
    | "street-support";

export type GalleryCategorySlug = CommunityCategorySlug | "campaign-highlights";

export type HeroSlide = {
    id: string;
    eyebrow: string;
    slogan: string;
    subtext: string;
    imageSrc: string | null;
    imageAlt: string;
    imagePosition?: string;
    placeholderLabel: string;
    placeholderHint: string;
    tone: "navy" | "blue" | "orange";
};

export type AgendaItem = {
    id: string;
    number: string;
    title: string;
    focusArea: string;
    issueType: "insecurity" | "water" | "schools" | "roads" | "other";
    icon:
        | "route"
        | "graduation-cap"
        | "shield-check"
        | "waves"
        | "heart-handshake"
        | "landmark"
        | "droplets"
        | "rocket";
    problem: string;
    commitment: string;
    plannedActions: string[];
    imageSrc: string | null;
    placeholderLabel: string;
};

export type TestimonialItem = {
    id: string;
    category: string;
    quote: string;
    name: string;
    location: string;
    date: string;
    photoSrc: string | null;
    isDraft: boolean;
};

export type CommunityWorkItem = {
    id: string;
    category: CommunityCategorySlug;
    categoryLabel: string;
    title: string;
    location: string;
    date: string;
    shortStory: string;
    photos: {
        id: string;
        src: string | null;
        alt: string;
        placeholderLabel: string;
    }[];
};

export type GalleryItem = {
    id: string;
    type: "photo" | "video";
    category: GalleryCategorySlug;
    categoryLabel: string;
    title: string;
    caption: string;
    location: string;
    date: string;
    mediaSrc: string | null;
    thumbnailSrc: string | null;
    imagePosition?: string;
    placeholderLabel: string;
    placeholderHint: string;
};

export type CampaignEvent = {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
};

export type SocialChannel = {
    id: string;
    name: string;
    handle: string;
    url: string | null;
};

export const CAMPAIGN = {
    candidateName: "HON. VICTOR KANYARI",
    shortName: "Victor Kanyari",
    tagline: "The Voice of Hope",
    office: "Aspiring Member of Parliament • Kasarani, Kenya • 2027",
    electionDateIso: "2027-08-10T00:00:00+03:00",
    electionDateLabel: "10 August 2027",
    emergencyNote: "For emergencies, call 07000000000 or 07111111111.",
    authorisedBy: "Authorised by hon.kanyari office",
    coreMessage:
        "It is emotional to witness the challenges facing the people of Kasarani, and our communities deserve better.",
    portraitPhoto: {
        src: "/images/campaign/portrait-blessed-week.jpg",
        alt: "Hon. Victor Kanyari holding a microphone — 2027 Kasarani MP",
    },
    meetingPhoto: {
        src: "/images/campaign/community-office-meeting.jpg",
        alt: "Hon. Victor Kanyari hosting residents and supporters in an office meeting",
    },
    capWelcomePhoto: {
        src: "/images/campaign/dcp-cap-welcome.jpg",
        alt: "Hon. Victor Kanyari receiving a green DCP cap outdoors",
    },
    homeIntroPlaceholder:
        "Welcome to the official digital platform of Hon. Victor Mwangi Kanyari. This is a space to learn about his background, public journey, leadership vision and proposed development priorities for Kasarani. Explore his profile, follow public engagements and stay informed about important announcements.",
    biographySections: [
        {
            heading: "Youth Empowerment & Mentorship",
            placeholder:
                "Pastor Victor Kanyari has spoken about challenges facing young people in Kasarani, including unemployment, drug abuse and limited economic opportunities. His public agenda highlights mentorship, skills development, sports and support for youth-led businesses.\n\nMedia reports have also covered initiatives supporting young people with business equipment and income-generating opportunities. His proposed youth talent centre is intended to create more opportunities for sports, creative arts and skills development.",
        },
        {
            heading: "Counselling, Rehabilitation & Community Support",
            placeholder:
                "He has highlighted the need to address drug abuse, gender-based violence and challenges affecting vulnerable members of the community. His proposed priorities include counselling and rehabilitation services in Kasarani.\n\nHe has also identified street-connected and vulnerable young people as an area of concern, with a focus on support, mentorship and reintegration. These remain areas for further development, and proposed facilities should not be presented as already established.",
        },

        {
            heading: "Serving the Community",
            placeholder:
                "For many years, Pastor Victor Mwangi Kanyari has served in church leadership through Salvation Healing Ministry, engaging with individuals and families from different backgrounds. His ministry has also been associated with community support beyond the church.\n\nIn February 2026, K24 reported that his ministry provided free meals to elderly members twice a week. Mpasho had also reported on the church’s Christmas food distribution in Njiru. These activities were reported before his entry into party politics.\n\nIn explaining his interest in the Kasarani parliamentary seat, Kanyari has highlighted concerns such as roads, water, education, bursaries and youth employment. These are his publicly stated priorities, not evidence of completed development projects.",
        },
    ],
    nominations: {
        heading: "March Nominations",
        callToAction:
            "We encourage Kasarani residents to take part in the upcoming March nominations.",
        detailsPlaceholder: "[confirm date, party and who can vote]",
    },
    contact: {
        whatsappNumber: null as string | null,
        whatsappPlaceholder: "[Add WhatsApp number, e.g. +254 7XX XXX XXX]",
        phone: "[0711111111]",
        email: "[Add campaign email address]",
        officeAddress: "[Add Kasarani campaign office location & hours]",
    },
};

export const HERO_SLIDES: HeroSlide[] = [
    {
        id: "slide-hope",
        eyebrow: "HON. VICTOR KANYARI • KASARANI 2027",
        slogan: "The Voice of Hope",
        subtext:
            "Aspiring Member of Parliament for Kasarani, Kenya. Standing with young people, families, and every neighbourhood.",
        imageSrc: "/images/campaign/team-walk-dcp.jpg",
        imageAlt:
            "Hon. Victor Kanyari walking outdoors with supporters wearing green DCP caps and scarves",
        imagePosition: "object-[50%_20%]",
        placeholderLabel: "Photo Slot 1 — Hero Banner",
        placeholderHint:
            "[Upload landscape photo: Hon. Victor Kanyari / Kasarani community — recommended 1600×900 WebP]",
        tone: "navy",
    },
    {
        id: "slide-development",
        eyebrow: "AGENDA 2027 • KASARANI CONSTITUENCY",
        slogan: "Kasarani Deserves Attention. Kasarani Deserves Development.",
        subtext:
            "Starting with Kasarani–Mwiki roads, schools with cabros including Chokaa, security in Chieko areas, drainage, and supporting Gitwamba people.",
        imageSrc: "/images/campaign/wamunyoro-group.jpg",
        imageAlt:
            "Hon. Victor Kanyari with supporters standing in front of the Wamunyoro sign",
        imagePosition: "object-[50%_30%]",
        placeholderLabel: "Photo Slot 2 — Hero Banner",
        placeholderHint:
            "[Upload landscape photo: Community engagement in Kasarani — recommended 1600×900 WebP]",
        tone: "blue",
    },
    {
        id: "slide-communities",
        eyebrow: "PEOPLE FIRST • EVERY WARD",
        slogan: "Our Communities Deserve Better",
        subtext:
            "It is emotional to witness the challenges facing the people of Kasarani, and our communities deserve better.",
        imageSrc: "/images/campaign/leadership-conversation.jpg",
        imageAlt:
            "Hon. Victor Kanyari in conversation with a colleague indoors",
        imagePosition: "object-[50%_22%]",
        placeholderLabel: "Photo Slot 3 — Hero Banner",
        placeholderHint:
            "[Upload landscape photo: Residents & youth outreach — recommended 1600×900 WebP]",
        tone: "orange",
    },
];

export const GALLERY_CATEGORIES: {
    slug: GalleryCategorySlug;
    label: string;
    shortLabel: string;
}[] = [
    {
        slug: "campaign-highlights",
        label: "Campaign & Meetings",
        shortLabel: "Campaign & Meetings",
    },
    {
        slug: "water-delivery",
        label: "Water Delivery",
        shortLabel: "Water Delivery",
    },
    {
        slug: "youth-motorbikes",
        label: "Motorbikes for Young People",
        shortLabel: "Youth Motorbikes",
    },
    {
        slug: "free-church-lunch",
        label: "Free Lunch at Church",
        shortLabel: "Free Lunch",
    },
    {
        slug: "street-support",
        label: "Support for Stranded People",
        shortLabel: "Street Support",
    },
];

export const COMMUNITY_CATEGORIES: {
    slug: CommunityCategorySlug;
    label: string;
    shortLabel: string;
}[] = [
    {
        slug: "water-delivery",
        label: "Water Delivery",
        shortLabel: "Water Delivery",
    },
    {
        slug: "youth-motorbikes",
        label: "Motorbikes for Young People",
        shortLabel: "Youth Motorbikes",
    },
    {
        slug: "free-church-lunch",
        label: "Free Lunch at Church",
        shortLabel: "Free Lunch",
    },
    {
        slug: "street-support",
        label: "Support for Stranded People",
        shortLabel: "Street Support",
    },
];

export const AGENDA_ITEMS: AgendaItem[] = [
    {
        id: 'roads-kasarani-mwiki',
        number: '01',
        title: 'Better Roads Across Kasarani',
        focusArea: 'Main roads & feeder roads in Kasarani',
        issueType: 'roads',
        icon: 'route',
        problem:
            'Potholes, unfinished links such as Mwiki–Githurai and poor feeder roads damage vehicles, worsen traffic jams and can expose road users to theft. The Kasarani–Mwiki road is a key concern.',
        commitment:
            'Push for repaired, completed and well-maintained roads across Kasarani, including Kasarani–Mwiki.',
        plannedActions: [
            'Map the worst roads and jam spots with residents, matatu and boda boda operators.',
            'Demand public updates from road agencies on budgets, contractors and completion dates.',
            'Lobby for funding to repair main roads, complete missing links and improve feeder roads.',
        ],
        imageSrc: '/images/campaign/mwikiroad.jpg',
        placeholderLabel: 'Roads in Kasarani',
    },
    {
        id: 'security-chieko',
        number: '02',
        title: 'A Safer Kasarani',
        focusArea: 'Every estate, street & stage in Kasarani',
        issueType: 'insecurity',
        icon: 'shield-check',
        problem:
            'Residents, learners and traders need to move and work without fear, especially early in the morning and at night.',
        commitment:
            'Work with residents and security agencies to make every part of Kasarani safer.',
        plannedActions: [
            'Hold regular community safety forums across Kasarani.',
            'Push for working street lights at insecure spots and bus stages.',
            'Follow up reported hotspots with police and local administration.',
        ],
        imageSrc: '/images/campaign/brightkasarani.png',
        placeholderLabel: 'Community safety in Kasarani',
    },
    {
        id: 'reliable-water',
        number: '03',
        title: 'Reliable Water for Kasarani',
        focusArea: 'All wards of Kasarani',
        issueType: 'water',
        icon: 'droplets',
        problem:
            'Unreliable water forces families and businesses to spend extra time and money looking for it.',
        commitment:
            'Push for a steady, affordable supply of clean water across Kasarani.',
        plannedActions: [
            'Map water shortages ward by ward.',
            'Press water agencies for repairs, pipe extensions and clear supply schedules.',
            'Support water delivery to the hardest-hit areas while long-term solutions are pursued.',
        ],
        imageSrc: '/images/campaign/reliable water.png',
        placeholderLabel: 'Water access in Kasarani',
    },
    {
        id: 'schools-chokaa',
        number: '04',
        title: 'Schools and Education for Every Child',
        focusArea: 'All of Kasarani • A public school for Chokaa',
        issueType: 'schools',
        icon: 'graduation-cap',
        problem:
            'Chokaa does not have a public school, and schools across Kasarani need better classrooms, sanitation and compounds.',
        commitment:
            'Champion a public school for Chokaa and better learning conditions in every Kasarani school.',
        plannedActions: [
            'Work with parents, the county and the Ministry of Education to identify land and funding for a Chokaa school.',
            'Push for cabro paving, classrooms and toilets in schools that need them.',
            'Advocate for fair and transparent bursaries for needy learners.',
        ],
        imageSrc: null,
        placeholderLabel: 'Education in Kasarani',
    },
    {
        id: 'drainage-kasarani',
        number: '05',
        title: 'Drainage That Works',
        focusArea: 'Estates, markets & roads across Kasarani',
        issueType: 'roads',
        icon: 'waves',
        problem:
            'Blocked or missing drainage floods homes, businesses and roads, and creates health risks.',
        commitment:
            'Push for proper drainage across Kasarani, built and maintained alongside roads.',
        plannedActions: [
            'Map flood-prone areas with residents.',
            'Push for drains to be cleared before the rainy seasons.',
            'Insist that road projects include proper drainage.',
        ],
        imageSrc: null,
        placeholderLabel: 'Drainage in Kasarani',
    },
    {
        id: 'youth-opportunity',
        number: '06',
        title: 'Jobs and Opportunity for Youth',
        focusArea: 'Young people across Kasarani',
        issueType: 'other',
        icon: 'rocket',
        problem:
            'Many young people need skills, capital and a fair chance to earn a living.',
        commitment:
            'Open more opportunities for young people in Kasarani.',
        plannedActions: [
            'Connect youth to practical and digital skills training.',
            'Support boda boda riders and small businesses to access training and finance.',
            'Champion sports, talent and mentorship programmes.',
        ],
        imageSrc: null,
        placeholderLabel: 'Youth in Kasarani',
    },
    {
        id: 'support-gitwamba',
        number: '07',
        title: 'No Community Left Behind',
        focusArea: 'Gitwamba & all Kasarani communities',
        issueType: 'other',
        icon: 'heart-handshake',
        problem:
            'Communities such as Gitwamba need their voices heard when development is planned.',
        commitment:
            'Include Gitwamba and every Kasarani community in development decisions.',
        plannedActions: [
            'Hold listening meetings in every ward.',
            'Agree on priority needs with residents.',
            'Report back openly on progress.',
        ],
        imageSrc: null,
        placeholderLabel: 'Communities in Kasarani',
    },
    {
        id: 'banking-njiru',
        number: '08',
        title: 'Access to Financial Services',
        focusArea: 'Residents & traders across Kasarani',
        issueType: 'other',
        icon: 'landmark',
        problem:
            'Some residents and traders have to travel for banking services.',
        commitment:
            'Encourage better access to banking and SACCO services across Kasarani.',
        plannedActions: [
            'Engage banks and SACCOs on services residents need.',
            'Support financial literacy for youth and traders.',
        ],
        imageSrc: null,
        placeholderLabel: 'Financial services in Kasarani',
    },
];

export const TESTIMONIALS: TestimonialItem[] = [
    {
        id: "test-water",
        category: "Water Delivery",
        quote: "Sometimes getting water is a real struggle, especially when you have children at home. Any support that helps families access water is greatly appreciated. We hope this issue can get more attention.",
        name: "Mary Wanjiku",
        location: "Mwiki, Kasarani",
        date: "december",
        photoSrc: null,
        isDraft: false,
    },
    {
        id: "test-motorbikes",
        category: "Motorbikes for Young People",
        quote: "Many young people around here are willing to work but lack the capital to start. Supporting them with motorcycles and other business opportunities can help them become independent and provide for their families.",
        name: "Kevin Mwangi",
        location: "Chokaa, Kasarani",
        date: "december",
        photoSrc: null,
        isDraft: false,
    },
    {
        id: "test-church-lunch",
        category: "Free Lunch at Church",
        quote: "There are families going through difficult times, and even getting a meal can be a challenge. Programmes that bring people together and provide food are important to our community.",
        name: "Grace Njeri",
        location: "Njiru, Kasarani",
        date: "december",
        photoSrc: null,
        isDraft: false,
    },
    {
        id: "test-street-support",
        category: "Support for Stranded People",
        quote: "Some people on the streets have families and stories that many of us do not know. They need someone to listen, guide them and help them find a way back to a better life.",
        name: "Peter Kamau",
        location: "Clay City, Kasarani",
        date: "december",
        photoSrc: null,
        isDraft: false,
    },
    {
        id: "test-gitwamba",
        category: "Supporting Gitwamba People",
        quote: "People in Gitwamba also want to see development and opportunities reaching their area. We hope community concerns will continue to be heard and addressed.",
        name: "Esther Wambui",
        location: "Gitwamba, Kasarani",
        date: "march",
        photoSrc: null,
        isDraft: false,
    },
];

export const COMMUNITY_WORK_ITEMS: CommunityWorkItem[] = [
    {
        id: "work-water",
        category: "water-delivery",
        categoryLabel: "Water Delivery",
        title: "Water Delivery to Areas of Kasarani",
        location: "Kasarani",
        date: "when there is water shortage",
        shortStory:
            "Water is a daily need, and a dry tap affects cooking, cleaning and school mornings. Through water delivery, Hon. Victor Kanyari is helping bring relief to areas of Kasarani while calling for a reliable, long-term supply.",
        photos: [
            {
                id: "cw-water-1",
                src: "/images/campaign/kanyariwatergiving.png",
                alt: "Water delivery in Kasarani",
                placeholderLabel: "Photo: Water delivery",
            },
        ],
    },
    {
        id: "work-motorbikes",
        category: "youth-motorbikes",
        categoryLabel: "Motorbikes for Young People",
        title: "Motorbikes for Young People",
        location: "Kasarani",
        date: "August",
        shortStory:
            "A motorbike can be a starting point for earning a living. Hon. Victor Kanyari’s motorbike support aims to help young people in Kasarani work, gain independence and support their families.",
        photos: [
            {
                id: "cw-moto-1",
                src: "/images/campaign/mortorbikegiving.png",
                alt: "Motorbikes for young people",
                placeholderLabel: "Photo: Motorbike handover",
            },
        ],
    },
    {
        id: "work-lunch",
        category: "free-church-lunch",
        categoryLabel: "Free Lunch at Church",
        title: "Free Lunch at His Church",
        location: "SALVATION HEALING MINISTRY",
        date: "every day",
        shortStory:
            "Sharing a meal brings people together. The free lunch at Hon. Victor Kanyari’s church offers food and fellowship in a welcoming space.",
        photos: [
            {
                id: "cw-lunch-1",
                src: "/images/campaign/freelunch.png",
                alt: "Free lunch at church",
                placeholderLabel: "Photo: Free church lunch",
            },
        ],
    },
    {
        id: "work-street-support",
        category: "street-support",
        categoryLabel: "Support for Stranded People",
        title: "Support for People Lost or Stranded on the Streets",
        location: "Kasarani",
        date: "[Add date]",
        shortStory:
            "Being lost or stranded can leave a person frightened and alone. Hon. Victor Kanyari’s outreach seeks to offer them care, dignity and a helping hand.",
        photos: [
            {
                id: "cw-street-1",
                src: "/images/campaign/streetsupport.png",
                alt: "Street support outreach",
                placeholderLabel: "Photo: Support outreach",
            },
        ],
    },
];

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: "gal-campaign-portrait",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "Hon. Victor Kanyari — 2027 Kasarani MP",
        caption: "Blessed Week ahead — Hon. Victor Kanyari, 2027 Kasarani MP.",
        location: "[Add location]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/portrait-blessed-week.jpg",
        thumbnailSrc: "/images/campaign/portrait-blessed-week.jpg",
        imagePosition: "object-top",
        placeholderLabel: "Candidate Portrait",
        placeholderHint: "",
    },
    {
        id: "gal-campaign-walk",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "Campaign Walk with Supporters",
        caption:
            "Hon. Victor Kanyari walking outdoors with supporters wearing green DCP caps and scarves.",
        location: "Wamunyoro",
        date: "[Add date]",
        mediaSrc: "/images/campaign/team-walk-dcp.jpg",
        thumbnailSrc: "/images/campaign/team-walk-dcp.jpg",
        imagePosition: "object-[50%_20%]",
        placeholderLabel: "Campaign Walk",
        placeholderHint: "",
    },
    {
        id: "gal-campaign-group",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "Supporters Group Photo at Wamunyoro",
        caption:
            "Hon. Victor Kanyari together with supporters in front of the Wamunyoro sign.",
        location: "Wamunyoro [add exact details if needed]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/wamunyoro-group.jpg",
        thumbnailSrc: "/images/campaign/wamunyoro-group.jpg",
        imagePosition: "object-[50%_30%]",
        placeholderLabel: "Wamunyoro Group Photo",
        placeholderHint: "",
    },
    {
        id: "gal-campaign-cap",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "DCP Cap Moment",
        caption:
            "Hon. Victor Kanyari receiving a green DCP cap during an outdoor meeting.",
        location: "[Add location]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/dcp-cap-welcome.jpg",
        thumbnailSrc: "/images/campaign/dcp-cap-welcome.jpg",
        imagePosition: "object-[50%_15%]",
        placeholderLabel: "DCP Cap Moment",
        placeholderHint: "",
    },
    {
        id: "gal-campaign-conversation",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "One-on-One Leadership Discussion",
        caption: "Hon. Victor Kanyari in a warm indoor conversation.",
        location: "Wamunyoro",
        date: "[Add date]",
        mediaSrc: "/images/campaign/leadership-conversation.jpg",
        thumbnailSrc: "/images/campaign/leadership-conversation.jpg",
        imagePosition: "object-[50%_22%]",
        placeholderLabel: "Leadership Discussion",
        placeholderHint: "",
    },
    {
        id: "gal-campaign-meeting",
        type: "photo",
        category: "campaign-highlights",
        categoryLabel: "Campaign & Meetings",
        title: "Office Meeting with Supporters",
        caption:
            "Hon. Victor Kanyari hosting residents and supporters in an office meeting.",
        location: "[Add office / ward location]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/community-office-meeting.jpg",
        thumbnailSrc: "/images/campaign/community-office-meeting.jpg",
        imagePosition: "object-center",
        placeholderLabel: "Office Meeting",
        placeholderHint: "",
    },
    {
        id: "gal-water-1",
        type: "photo",
        category: "water-delivery",
        categoryLabel: "Water Delivery",
        title: "Water Delivery — Kasarani",
        caption: "[Add photo caption — verified details only]",
        location: "[Add location / ward]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/kanyariwatergiving.png",
        thumbnailSrc: null,
        placeholderLabel: "Water Delivery Photo 1",
        placeholderHint: "[Upload photo file]",
    },
    {
        id: "gal-water-2",
        type: "video",
        category: "water-delivery",
        categoryLabel: "Water Delivery",
        title: "Water Delivery Highlight Reel",
        caption: "/images/campaign/kanyariwatergiving.png",
        location: "Kasarani",
        date: "[Add date]",
        mediaSrc: "/images/campaign/kanyariwatergiving.png",
        thumbnailSrc: null,
        placeholderLabel: "Water Delivery Video 1",
        placeholderHint: "[Upload MP4/WebM video or paste video URL]",
    },
    {
        id: "gal-moto-1",
        type: "photo",
        category: "youth-motorbikes",
        categoryLabel: "Motorbikes for Young People",
        title: "Youth Motorbike Support",
        caption: "[Add photo caption — verified details only]",
        location: "[Add location / ward]",
        date: "[Add date]",
        mediaSrc: null,
        thumbnailSrc: null,
        placeholderLabel: "Youth Motorbikes Photo 1",
        placeholderHint: "[Upload photo file]",
    },
    {
        id: "gal-moto-2",
        type: "video",
        category: "youth-motorbikes",
        categoryLabel: "Motorbikes for Young People",
        title: "Motorbike Handover Clip",
        caption: "[Add short video caption — verified details only]",
        location: "[Add location / ward]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/mortorbikegiving.png",
        thumbnailSrc: null,
        placeholderLabel: "Youth Motorbikes Video 1",
        placeholderHint: "[Upload MP4/WebM video or paste video URL]",
    },
    {
        id: "gal-lunch-1",
        type: "photo",
        category: "free-church-lunch",
        categoryLabel: "Free Lunch at Church",
        title: "Free Lunch at Church",
        caption: "[Add photo caption — verified details only]",
        location: "[Add church name / area]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/freelunch.png",
        thumbnailSrc: null,
        placeholderLabel: "Free Church Lunch Photo 1",
        placeholderHint: "[Upload photo file]",
    },
    {
        id: "gal-lunch-2",
        type: "video",
        category: "free-church-lunch",
        categoryLabel: "Free Lunch at Church",
        title: "Community Meal Video",
        caption: "[Add short video caption — verified details only]",
        location: "[Add church name / area]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/freelunch.png",
        thumbnailSrc: null,
        placeholderLabel: "Free Church Lunch Video 1",
        placeholderHint: "[Upload MP4/WebM video or paste video URL]",
    },
    {
        id: "gal-street-1",
        type: "photo",
        category: "street-support",
        categoryLabel: "Support for Stranded People",
        title: "Street Support Outreach",
        caption: "[Add photo caption — confirm consent & privacy first]",
        location: "[Add location / area]",
        date: "[Add date]",
        mediaSrc: null,
        thumbnailSrc: null,
        placeholderLabel: "Street Support Photo 1",
        placeholderHint: "[Upload photo file]",
    },
    {
        id: "gal-street-2",
        type: "video",
        category: "street-support",
        categoryLabel: "Support for Stranded People",
        title: "Outreach Support Clip",
        caption: "[Add video caption — confirm consent & privacy first]",
        location: "[Add location / area]",
        date: "[Add date]",
        mediaSrc: "/images/campaign/streetsupport.png",
        thumbnailSrc: null,
        placeholderLabel: "Street Support Video 1",
        placeholderHint: "[Upload MP4/WebM video or paste video URL]",
    },
];

export const UPCOMING_EVENTS: CampaignEvent[] = [
    {
        id: "event-1",
        title: "[Add Event Title — e.g., Ward Listening Baraza]",
        date: "[Add date]",
        time: "[Add time]",
        location: "[Add venue / ward in Kasarani]",
        description:
            "[Add short event description and who is invited. Do not invent dates or venues.]",
    },
    {
        id: "event-2",
        title: "[Add Event Title — e.g., Youth Forum]",
        date: "[Add date]",
        time: "[Add time]",
        location: "[Add venue / ward in Kasarani]",
        description:
            "[Add short event description and registration info if applicable.]",
    },
    {
        id: "event-3",
        title: "March Nominations Mobilisation",
        date: "[confirm date]",
        time: "[confirm time]",
        location: "[confirm polling / nomination centres]",
        description:
            "Residents are encouraged to take part in the March nominations — [confirm date, party and who can vote].",
    },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
    {
        id: "facebook",
        name: "Facebook",
        handle: "[Add Facebook page link]",
        url: null,
    },
    {
        id: "instagram",
        name: "Instagram",
        handle: "[Add Instagram handle]",
        url: null,
    },
    {
        id: "tiktok",
        name: "TikTok",
        handle: "[Add TikTok handle]",
        url: null,
    },
    {
        id: "x",
        name: "X (Twitter)",
        handle: "[Add X handle]",
        url: null,
    },
    {
        id: "youtube",
        name: "YouTube",
        handle: "[Add YouTube channel link]",
        url: null,
    },
];
