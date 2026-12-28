import type { ProjectContent } from "../../types";
import namlong1 from "../../../assets/images/projects/namlong-living/namlong-living-1.webp";
import namlong2 from "../../../assets/images/projects/namlong-living/namlong-living-2.webp";
import namlong3 from "../../../assets/images/projects/namlong-living/namlong-living-3.webp";
import namlong4 from "../../../assets/images/projects/namlong-living/namlong-living-4.webp";
import namlongLogo from "../../../assets/images/logos/namlong-living-logo.webp";

export default {
  title: "Nam Long Living",
  theme: "light",
  logo: namlongLogo,
  tags: ["next", "sap", "ts24"],
  description:
    "A mobile app and web platform for residents and property managers across Nam Long townships: fees, repair requests, amenity booking and daily operations in one system, integrated with SAP and TS24 for fees, invoices and payments.",
  live: "https://living.namlongvn.com/",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: namlong1,
        alt: "Nam Long Living home page",
        caption: "Nam Long Living Web Portal - Buy, sell, rent and consign property on one platform.",
      },
    },
    {
      type: "text",
      props: {
        title: "Overview",
        text: "In a township, residents need one place to receive notices, pay fees and report issues, while property managers need to follow every request and the project's figures. Nam Long Living connects both sides: residents use the mobile app and managers work on the admin web. A public web portal also covers buying, selling, renting, consignment and the Nam Long Club membership programme.",
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: namlong2,
        alt: "Project overview screen of the Nam Long Living admin web",
        border: true,
        component: {
          type: "list",
          props: {
            title: "Web for Property Managers",
            items: [
              "<strong>Project Overview:</strong> Charts for residents, units, staff and work requests by period, with downloadable reports.",
              "<strong>Resident Interaction:</strong> Manage residents, repair requests, feedback, complaints and visitors.",
              "<strong>Amenities and Fees:</strong> Amenity booking, fees and payments, paid services, parking and e-forms.",
              "<strong>Engineering and Assets:</strong> Plan and follow the project's maintenance schedule.",
            ],
          },
        },
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: namlong3,
        alt: "Four screens of the Nam Long Living resident app",
        caption: "Resident App - Services, bookings and fees on the phone.",
      },
    },
    {
      type: "text",
      props: {
        title: "Resident App & Integrations",
        text: "In the app, residents read township news, follow their fees, send requests with photos, book amenities and pay deposits, register visitors and look up the resident handbook. The system is integrated with SAP and TS24 to handle fee-related work: issuing and importing invoices, and payments.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: namlong4,
        alt: "Nam Long Club page",
        caption: "Nam Long Club - Membership tiers and customer privileges.",
      },
    },
  ],
} as const satisfies ProjectContent;
