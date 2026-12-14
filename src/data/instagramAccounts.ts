import type { ImageMetadata } from "astro";
import yellowStar from "../assets/images/star-3.png";
import greenStar from "../assets/images/star-4.png";
import redStar from "../assets/images/star-5.png";
import rumahPhone from "../assets/images/ig-rai/phone-mockup.png";
import sabukLawu from "../assets/images/ig-rai/sabuk-lawu-tour.png";
import fromAbove from "../assets/images/ig-rai/rumah-atsiri-from-above.png";
import fromOneMoment from "../assets/images/ig-rai/from-one-moment-to-another.png";
import aromatesInfluence from "../assets/images/ig-rai/aromates-influence-banda-neira.png";
import valentine from "../assets/images/ig-rai/valentine-at-rumah-atsiri.png";
import shopPhone from "../assets/images/ig-atsiri-shop/phone-mockup.png";
import bodyMist from "../assets/images/ig-atsiri-shop/new-release-body-mist.png";
import staffGrip from "../assets/images/ig-atsiri-shop/the-power-of-atsiri-staff-grip.png";
import wangiLahirBatin from "../assets/images/ig-atsiri-shop/campaign-wangi-lahir-batin.png";
import newTshirtDesigns from "../assets/images/ig-atsiri-shop/new-tshirt-design-from-rumah-atsiri.png";
import evolusiAroma from "../assets/images/ig-atsiri-shop/di-balik-evolusi-aroma-rumah-atsiri.png";
import glampingPhone from "../assets/images/ig-atsiri-glamping/phone-mockup.png";
import facialAcupressure from "../assets/images/ig-atsiri-glamping/wellness-program-facial-accupressure.png";
import glampingHost from "../assets/images/ig-atsiri-glamping/9-to-5-episode-atsiri-glamping-host.png";
import glampingItinerary from "../assets/images/ig-atsiri-glamping/2-days-1-night-at-atsiri-glamping.png";
import presentInRealTime from "../assets/images/ig-atsiri-glamping/how-to-be-present-in-real-time.png";
import momentMemory from "../assets/images/ig-atsiri-glamping/the-moment-the-memory.png";

export interface InstagramAccount {
    slug: string;
    name: string;
    handle: string;
    star: ImageMetadata;
    phone: ImageMetadata;
    results: {
        follows: string;
        views: string;
        viewsSource: "across Instagram and Facebook" | "on Instagram";
        reach?: string;
        interactions: string;
        profileVisits: string;
        linkClicks: string;
    };
    reels: {
        title: string;
        category?: string;
        href?: string;
        image: ImageMetadata;
        alt: string;
        description?: string;
        stats?: string;
    }[];
}

export const rumahAtsiri: InstagramAccount = {
    slug: "rumah-atsiri",
    name: "Rumah Atsiri Indonesia",
    handle: "rumahatsiri",
    star: redStar,
    phone: rumahPhone,
    results: {
        follows: "23.2K",
        views: "15.3M",
        viewsSource: "across Instagram and Facebook",
        interactions: "228.6K",
        profileVisits: "739.7K",
        linkClicks: "3.8K",
    },
    reels: [
        {
            title: "Valentine at Rumah Atsiri",
            href: "https://www.instagram.com/reel/DFxNUcQyR63/",
            image: valentine,
            alt: "A couple among the flowers and trees at Rumah Atsiri",
            description: "Filmed and edited a Valentine's Day video showcasing romantic activities couples can enjoy at Rumah Atsiri, creating engaging content that encouraged audiences to visit with their partners.",
            stats: "43.6K views · 41.6K viewers · 1.2K likes · 71 comments · 748 shares · 194 saves · 4 reposts · 30 follows",
        },
        {
            title: "Aromates Influence: Banda Neira",
            href: "https://www.instagram.com/p/DVLcYV1D7yy/?img_index=1",
            image: aromatesInfluence,
            alt: "Aromates Influence Vol. 6 cover featuring Banda Neira's Ananda Badudu and Sasha",
            description: "Assisted the team in capturing photo and video content for the Aromates Influence: Banda Neira collaboration, helping produce visuals for Rumah Atsiri's social media.",
            stats: "26K views · 12.7K viewers · 1.1K likes · 4 comments · 43 shares · 36 saves · 13 reposts · 5 follows · 110 profile visits",
        },
        {
            title: "Sabuk Lawu Tour",
            category: "Wellness Program",
            href: "https://www.instagram.com/reel/DA5pHhCArQR/",
            image: sabukLawu,
            alt: "The Sabuk Lawu Tour group beside a yellow van",
            description: "Co-produced a promotional Reel with the social media team, filming and editing highlights of a temple, a tea industry destination, and Rumah Atsiri.",
            stats: "24.5K views · 589 likes · 17 comments · 7 shares · 110 saves",
        },
        {
            title: "Rumah Atsiri from Above",
            category: "Ambience",
            href: "https://www.instagram.com/reel/DECjc6BPOTB/",
            image: fromAbove,
            alt: "An overhead view of a circular roof and the surrounding gardens at Rumah Atsiri",
            description: "Shot and edited drone footage into a Reel capturing the New Year's morning crowd.",
            stats: "23.7K views · 9.5K viewers · 490 likes · 14 comments · 70 shares · 25 saves · 7 follows",
        },
        {
            title: "From One Moment to Another",
            category: "Ambience",
            href: "https://www.instagram.com/reel/DTILzIkDx8Q/",
            image: fromOneMoment,
            alt: "Three aerial views of the paths and gardens at Rumah Atsiri",
            description: "Shot and edited a drone journey through Rumah Atsiri using seamless transitions.",
            stats: "10.4K views · 8.9K viewers · 152 likes · 18 shares · 27 saves · 5 reposts · 2 follows",
        },
    ],
};

export const atsiriShop: InstagramAccount = {
    slug: "atsiri-shop",
    name: "Atsiri Shop",
    handle: "atsirishop",
    star: yellowStar,
    phone: shopPhone,
    results: {
        follows: "3.1K",
        views: "3.9M",
        viewsSource: "across Instagram and Facebook",
        interactions: "50.2K",
        profileVisits: "104.4K",
        linkClicks: "3.7K",
    },
    reels: [
        {
            title: "New Release Body Mist",
            href: "https://www.instagram.com/reel/Dc8Y8CZJFJA/",
            image: bodyMist,
            alt: "A nine-image collage of Pestapora body mists and citrus fruit",
            description: "Filmed and edited a nine-grid video concept introducing the Pestapora body mist.",
            stats: "94.9K views · 70K viewers · 483 likes · 7 comments · 47 shares · 12 saves · 8 reposts",
        },
        {
            title: "New T-Shirt Designs from Rumah Atsiri",
            href: "https://www.instagram.com/p/DKrWE0ohJCl/?img_index=1",
            image: newTshirtDesigns,
            alt: "Two people wearing the new black Rumah Atsiri T-shirts with botanical illustrations",
            description: "Photographed the new Rumah Atsiri T-shirt designs and directed the models' poses.",
            stats: "61.5K views · 61.5K viewers · 519 likes · 29 comments · 35 shares · 44 saves · 2 reposts · 87 profile visits · 6 follows",
        },
        {
            title: "The Power of ATSIRI Staff Grip",
            href: "https://www.instagram.com/reel/Ddd6Cz1y4bd/",
            image: staffGrip,
            alt: "A staff member holding several ATSIRI products in one hand",
            description: "Filmed and edited a grid-style video of staff holding ATSIRI products, highlighting the people behind the brand.",
            stats: "12.1K views · 7.8K viewers · 431 likes · 2 comments · 69 shares · 46 saves · 9 reposts · 2 follows",
        },
        {
            title: "Campaign Wangi Lahir Batin",
            href: "https://www.instagram.com/reel/DG5TnbwPEVR/",
            image: wangiLahirBatin,
            alt: "A monochrome nine-image collage for the Wangi Lahir Batin campaign",
            description: "Filmed and edited a storytelling video for the Ramadan hamper campaign with the social media team.",
            stats: "11.7K views · 11.4K viewers · 361 likes · 6 comments · 26 shares · 17 saves · 2 follows",
        },
        {
            title: "Di Balik Evolusi Aroma Rumah Atsiri",
            href: "https://www.instagram.com/p/DBJGQX-Tk10/?img_index=1",
            image: evolusiAroma,
            alt: "A person walking through grass on the Di Balik Evolusi Aroma Rumah Atsiri cover",
            description: "Filmed a video about the roadmap of Rumah Atsiri's 100ml perfume.",
            stats: "345 likes · 15 comments · 5 shares · 2 reposts",
        },
    ],
};

export const atsiriGlamping: InstagramAccount = {
    slug: "atsiri-glamping",
    name: "Atsiri Glamping",
    handle: "atsiriglamping",
    star: greenStar,
    phone: glampingPhone,
    results: {
        follows: "3.9K",
        views: "2.2M",
        viewsSource: "on Instagram",
        reach: "210.9K",
        interactions: "40.2K",
        profileVisits: "145.6K",
        linkClicks: "409",
    },
    reels: [
        {
            title: "Atsiri Glamping Host",
            category: "9 to 5 episode",
            href: "https://www.instagram.com/reel/DD1nxyDPIof/",
            image: glampingHost,
            alt: "An Atsiri Glamping host pulling a wagon along a tree-lined path",
            description: "Filmed and edited a behind-the-scenes Reels episode following a glamping host's daily routine.",
            stats: "35.4K views · 12K viewers · 934 likes · 15 comments · 102 shares · 113 saves · 1 repost · 7 follows",
        },
        {
            title: "Facial Acupressure",
            category: "Wellness Program",
            href: "https://www.instagram.com/reel/DBdsaYZg7ZR/",
            image: facialAcupressure,
            alt: "Hands applying a facial acupressure treatment",
            description: "Filmed and edited a promotional video introducing ATSIRI's facial acupressure treatment.",
            stats: "18.6K views · 115 likes · 5 comments · 1 share · 9 saves · 1 repost",
        },
        {
            title: "How to Be Present in Real Time",
            href: "https://www.instagram.com/p/DVgBZdFErcL/?img_index=1",
            image: presentInRealTime,
            alt: "A timber walkway with text about taking off headphones and listening to the surroundings",
            description: "Conceptualized, filmed, and edited the video.",
            stats: "17.4K views · 8.6K viewers · 486 likes · 106 shares · 127 saves · 13 reposts · 6 follows · 52 profile visits",
        },
        {
            title: "2 Days & 1 Night at Atsiri Glamping",
            href: "https://www.instagram.com/reels/DGvFzZFS3it/",
            image: glampingItinerary,
            alt: "A notebook showing a two-day itinerary for Atsiri Glamping",
            description: "Developed the concept, designed the layout, and filmed the background video.",
            stats: "15.2K views · 13.9K viewers · 150 likes · 1 comment · 158 shares · 112 saves · 1 repost · 15 follows",
        },
        {
            title: "The Moment, The Memory",
            href: "https://www.instagram.com/p/DWV-EgyFBox/?img_index=1",
            image: momentMemory,
            alt: "A split aerial view of a pool with the words The Moment and The Memory",
            description: 'Came up with the concept and edited a post pairing photos ("The Moment") with video ("The Memory").',
            stats: "6.7K views · 3.1K viewers · 153 likes · 11 shares · 8 saves · 1 repost · 16 profile visits",
        },
    ],
};

export const accounts = [rumahAtsiri, atsiriShop, atsiriGlamping];
