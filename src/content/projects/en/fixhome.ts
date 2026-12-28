import type { ProjectContent } from "../../types";
import fixhome1 from "../../../assets/images/projects/fixhome/fixhome-1.webp";
import fixhome2 from "../../../assets/images/projects/fixhome/fixhome-2.webp";
import fixhome3 from "../../../assets/images/projects/fixhome/fixhome-3.webp";
import fixhome4 from "../../../assets/images/projects/fixhome/fixhome-4.webp";
import fixhomeLogo from "../../../assets/images/logos/fixhome-logo.webp";

export default {
  title: "FixHome",
  theme: "light",
  logo: fixhomeLogo,
  tags: ["ai", "vue", "typescript", "tailwind", "node", "postgresql", "websockets"],
  description:
    "A web and mobile platform connecting homeowners with verified technicians for air conditioning, refrigeration, electrical, plumbing and appliance repairs. An AI assistant recognises the appliance from a photo and suggests likely causes and matching services before the customer books.",
  live: "https://fixhome.sbs/",
  source: "https://github.com/FixHome-SEP490",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome1,
        alt: "FixHome landing page",
        caption: "FixHome Landing Page - Book a repair or ask the AI from the very first screen.",
      },
    },
    {
      type: "text",
      props: {
        title: "The Problem",
        text: "When an air conditioner, fridge or washing machine breaks down, homeowners struggle to find a technician they can trust: prices are unclear, extra costs go unexplained and there is no warranty. FixHome brings the whole process onto one platform: describe the issue, choose a verified technician, approve the quote before work starts, follow progress, pay and claim warranty. This is my capstone project with a team at FPT University, where I focused on the web app and the backend.",
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: fixhome2,
        alt: "FixHome AI issue analysis assistant",
        border: true,
        component: {
          type: "list",
          props: {
            title: "Key Features",
            items: [
              "<strong>AI Issue Advice:</strong> Customers send a photo or a description; the AI recognises 22 appliance types and suggests likely causes, services and an estimated cost.",
              "<strong>Verified Technician Matching:</strong> Suggests technicians by area, skills and working hours; every profile is reviewed before taking jobs.",
              "<strong>Transparent Quotes:</strong> Customers approve quotes and extra costs before work begins, backed by before and after photos.",
              "<strong>Real-time Tracking:</strong> See the technician on the way on a map, then chat or call directly in the app.",
            ],
          },
        },
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome3,
        alt: "FixHome service catalogue",
        caption: "Service Catalogue - Look up services and prices before booking.",
      },
    },
    {
      type: "text",
      props: {
        title: "Technical Architecture",
        text: "The web app uses Vue 3, TypeScript, Pinia and Tailwind CSS to serve customers, technicians and the operations team. The mobile app is built with React Native (Expo). A NestJS backend on PostgreSQL handles business logic, role-based access, Socket.IO chat, VNPay payments and technician payouts through payOS. The self-hosted AI service runs on FastAPI, combining YOLO11s for appliance detection with a Qwen language model for advice. AI suggestions are for reference only: a technician always inspects the issue before quoting.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome4,
        alt: "FixHome mobile app",
        caption: "FixHome App - From request to final sign-off in four steps.",
      },
    },
  ],
} as const satisfies ProjectContent;
