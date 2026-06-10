import type { AppDefinition } from "./types";

/**
 * An array of application definitions.
 * This is the central configuration for all the apps displayed on the homepage.
 * To add a new app, simply add a new object to this array following the AppDefinition interface.
 */
export const BASE_URL = "https://problembuddy.com";

export const APPS: AppDefinition[] = [
  {
    id: "dramaverse",
    title: "Dramaverse",
    description: "Track, rate, and explore top K-dramas and C-dramas.",
    longDescription:
      "Explore a vast universe of television dramas from across Asia and beyond. Get recommendations, read reviews, and find your next binge-worthy show with Dramaverse.",
    iconUrl: BASE_URL + "/dramaverse/pwa-512x512.webp",
    href: "/dramaverse/",
  },
  {
    id: "novel-finder-pro",
    title: "Novel Finder Pro",
    description: "Your personal web novel discovery tool.",
    longDescription:
      "Discover your next favorite read with Novel Finder Pro. Our advanced algorithm helps you find hidden gems and popular web novels tailored to your unique taste.",
    iconUrl: BASE_URL + "/novel-finder-pro/pwa-512x512.webp",
    href: "/novel-finder-pro/",
  },
  {
    id: "novel-finder-lite",
    title: "Novel Finder Lite",
    description: "Lightweight web novel discovery tool.",
    longDescription:
      "A streamlined version of Novel Finder Pro. Search and discover web novels from Novelfire with a clean, fast interface.",
    iconUrl: BASE_URL + "/novel-finder-lite/pwa-512x512.webp",
    href: "/novel-finder-lite/",
  },
  {
    id: "asset-generator",
    title: "Asset Generator Pro",
    description: "One-click icon generation for web apps.",
    longDescription:
      "Streamline your development workflow by generating complete icon sets for Progressive Web Apps (PWAs) and browser extensions from a single image. This tool automatically removes white backgrounds, previews the result, and generates all the necessary icon sizes in a downloadable zip file.",
    iconUrl: BASE_URL + "/asset-generator/pwa-512x512.webp",
    href: "/asset-generator/",
  },
  {
    id: "ai-powered-task-manager",
    title: "AI-Powered Task Manager",
    description:
      "AI-powered task manager with auto sub-tasks.",
    longDescription:
      "Organize your workflow with an intelligent task management application. This app allows you to create, track, and prioritize tasks across different statuses like 'To Do', 'In Progress', and 'Done'. Its standout feature is an AI-powered capability, which leverages the Gemini API to analyze complex tasks and automatically suggest smaller, manageable sub-tasks, helping you improve productivity and tackle big projects with ease.",
    iconUrl: BASE_URL + '/ai-powered-task-manager/pwa-512x512.webp',
    href: "/ai-powered-task-manager/",
  },
  {
    id: "deploy-helper",
    title: "Deploy Helper",
    description:
      "CI/CD guide with zero-downtime and instant rollbacks.",
    longDescription:
      "This application is a comprehensive, interactive guide to a production-grade CI/CD pipeline. It showcases a robust architecture using GitHub Actions for automation, Nginx with a symbolic link strategy for zero-downtime deployments, and security best practices. Explore step-by-step guides for automated CI/CD, server-side scripting, or one-click Windows deployment, all designed for reliability and instant rollbacks.",
    iconUrl: BASE_URL + "/deploy-helper/pwa-512x512.png",
    href: "/deploy-helper/",
  },
  {
    id: "tutorial",
    title: "Tutorial Generator",
    description:
      "Multi-agent AI that builds tutorials in real time.",
    longDescription:
      "This application leverages a simulated multi-agent system to automatically generate detailed tutorials. Simply provide a topic, and the AI agents will collaborate: Agent 1 creates a logical outline, Agent 4 researches current information if needed, Agent 2 writes the content for each section, and Agent 3 assembles and formats the final tutorial. Watch the process unfold in real-time through the activity log.",
    iconUrl: BASE_URL + "/tutorial/pwa-512x512.webp",
    href: "/tutorial/",
  },
  {
    id: "epub-tagger",
    title: "Epub Tagger",
    description: "Smart tagging for your digital book collection.",
    longDescription:
      "Organize your digital library effortlessly. Upload your epub files and let our powerful algorithm analyze the content to assign relevant and accurate tags automatically.",
    iconUrl: BASE_URL + "/epub-tagger/pwa-512x512.webp",
    href: "/epub-tagger/",
  },
  {
    id: "epub-search",
    title: "Epub Search",
    description: "Instantly locate keywords inside your EPUB books.",
    longDescription:
      "Quickly locate specific information within your epub collection. Upload a book and search for keywords or phrases to find exactly what you're looking for in seconds.",
    iconUrl: BASE_URL + "/epub-search/pwa-512x512.webp",
    href: "/epub-search/",
  },
  {
    id: "oald-dictionary",
    title: "OALD Dictionary",
    description:
      "Offline Oxford Advanced Learner's Dictionary (9th ed).",
    longDescription:
      "A seamless offline PWA dictionary based on OALD 9. Converted from LSD to DSL to JSON format for smooth, instant lookups without an internet connection. Perfect for English learners and language enthusiasts.",
    iconUrl: BASE_URL + "/dict/icon-512x512.png",
    href: "/dict/",
  },
  {
    id: "diary",
    title: "Diary",
    description:
      "Capture quick thoughts and daily life with encrypted backend.",
    longDescription:
      "A private, encrypted diary for capturing fleeting moments and daily reflections. Every entry is securely stored with end-to-end encryption, ensuring your thoughts remain yours alone. Simple, fast, and always available.",
    iconUrl: BASE_URL + "/diary/icon-512x512.png",
    href: "/diary/",
  },
  {
    id: "zenith",
    title: "Zenith",
    description:
      "All-in-one productivity suite with 10+ modular tools.",
    longDescription:
      "A comprehensive productivity powerhouse inspired by modern productivity methodologies. Includes fleeting notes, zettelkasten, budget tracker, social tracker, habit tracker, journal, task manager, pomodoro timer, goal planner, and more — all in one modular, privacy-first PWA.",
    iconUrl: BASE_URL + "/zenith/pwa-512x512.webp",
    href: "/zenith/",
  },
  {
    id: "maths",
    title: "Maths",
    description:
      "Arithmetic training with 40 progressive stages.",
    longDescription:
      "A progressive arithmetic training game with 40 stages covering addition, subtraction, multiplication, and division. Start with numbers 1–10, advance to 2–100, and tackle countdown challenges. Login to track your progress across all stages.",
    iconUrl: BASE_URL + "/maths/pwa-512x512.png",
    href: "/maths/",
  },
  {
    id: "speed",
    title: "Speed",
    description:
      "RSVP speed reading tool that plays books like movies.",
    longDescription:
      "A rapid serial visual presentation (RSVP) speed reading tool that lets you breeze through books at your own pace. Upload any ebook and experience it like a movie — words flash one at a time at your chosen speed, eliminating the need for eye movement and boosting reading speed dramatically.",
    iconUrl: BASE_URL + "/speed/pwa-512x512.webp",
    href: "/speed/",
  },
];
