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
    description: "Ein umfassender Immobilienmarktplatz und eine PropTech-Plattform.",
  },
  {
    title: "Trường Thành Stationery",
    slug: "bookstore",
    thumbnail: bookstoreThumbnail,
    logo: truongThanhLogo,
    description: "Ein voll ausgestatteter E-Commerce-Buchladen und eine Schreibwarenplattform.",
  },
  {
    title: "HorseTrack",
    slug: "horsetrack",
    thumbnail: horsetrackThumbnail,
    logo: horseTrackLogo,
    description: "Ein dunkles Echtzeit-Analysedashboard für Pferderennen.",
  },
  {
    title: "Edumee.me",
    slug: "edumee",
    thumbnail: edumeeThumbnail,
    logo: edumeeLogo,
    description: "Eine KI-gestützte Plattform zur Berufsorientierung für Schüler und Studenten.",
  },
  {
    title: "FixHome",
    slug: "fixhome",
    thumbnail: fixhomeThumbnail,
    logo: fixhomeLogo,
    description: "Eine Reparaturplattform, die Haushalte mit geprüften Technikern verbindet, inklusive KI-Beratung.",
  },
  {
    title: "Nam Long Living",
    slug: "namlong-living",
    thumbnail: namlongThumbnail,
    logo: namlongLogo,
    description: "App und Webplattform für Bewohner und Hausverwaltung von Nam Long, mit SAP- und TS24-Anbindung.",
  },
] as const satisfies ProjectPreview[];
