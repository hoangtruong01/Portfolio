import type { ProjectPreview } from "../../types";
import edumeeThumbnail from "../../../assets/thumbnails/edumee.png";
import horsetrackThumbnail from "../../../assets/thumbnails/horsetrack.png";
import ihouzzThumbnail from "../../../assets/thumbnails/ihouzz.png";
import bookstoreThumbnail from "../../../assets/thumbnails/bookstore.png";
import fixhomeThumbnail from "../../../assets/thumbnails/fixhome.webp";
import namlongThumbnail from "../../../assets/thumbnails/namlong-living.webp";

import ihouzzLogo from "../../../assets/images/logos/ihouzz-logo.png";
import truongThanhLogo from "../../../assets/images/logos/truong-thanh-logo.png";
import horseTrackLogo from "../../../assets/images/logos/horsetrack-logo.png";
import edumeeLogo from "../../../assets/images/logos/edumee-logo.png";
import fixhomeLogo from "../../../assets/images/logos/fixhome-logo.webp";
import namlongLogo from "../../../assets/images/logos/namlong-living-logo.webp";

export default [
  {
    title: "iHouzz.com",
    slug: "ihouzz",
    thumbnail: ihouzzThumbnail,
    logo: ihouzzLogo,
    description: "A comprehensive real estate marketplace and PropTech platform.",
  },
  {
    title: "Trường Thành Stationery",
    slug: "bookstore",
    thumbnail: bookstoreThumbnail,
    logo: truongThanhLogo,
    description: "A fully featured retail e-commerce bookstore and stationery platform.",
  },
  {
    title: "HorseTrack",
    slug: "horsetrack",
    thumbnail: horsetrackThumbnail,
    logo: horseTrackLogo,
    description: "A dark-themed real-time horse racing analytics dashboard.",
  },
  {
    title: "Edumee.me",
    slug: "edumee",
    thumbnail: edumeeThumbnail,
    logo: edumeeLogo,
    description: "An AI-powered career orientation platform for students.",
  },
  {
    title: "FixHome",
    slug: "fixhome",
    thumbnail: fixhomeThumbnail,
    logo: fixhomeLogo,
    description: "A home repair platform connecting homeowners with verified technicians, with AI issue advice.",
  },
  {
    title: "Nam Long Living",
    slug: "namlong-living",
    thumbnail: namlongThumbnail,
    logo: namlongLogo,
    description: "App and web platform for Nam Long residents and property managers, integrated with SAP and TS24.",
  },
] as const satisfies ProjectPreview[];
