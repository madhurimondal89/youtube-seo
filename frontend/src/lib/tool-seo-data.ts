import type { Metadata } from "next";

export type ToolSlug =
  | "keywords"
  | "video-audit"
  | "outliers"
  | "competitors"
  | "content-gaps"
  | "thumbnail-analyzer"
  | "growth-coach"
  | "ai-studio"
  | "calendar"
  | "reports"
  | "topics"
  | "channel-audit";

export interface ToolSeoEntry {
  slug: ToolSlug;
  name: string;
  metaTitle: string; // <= 45 chars so "| TubePilot AI" stays <= 60 chars
  metaDescription: string; // 135-158 chars
  whatIsTitle: string;
  directAnswer: string;
  methodology: string[];
  howToTitle: string;
  howToSteps: { name: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

export const TOOL_SEO_DATA: Record<ToolSlug, ToolSeoEntry> = {
  keywords: {
    slug: "keywords",
    name: "YouTube Keyword Research",
    metaTitle: "Free YouTube Keyword Research Tool",
    metaDescription:
      "Discover high-opportunity YouTube keywords with A-Z autocomplete expansion, 9-category search intent, relative demand, and competition scores.",
    whatIsTitle: "What Is YouTube Keyword Intelligence?",
    directAnswer:
      "YouTube Keyword Intelligence is a multi-vector autocomplete and SERP analysis engine that discovers long-tail search queries and scores each keyword from 0 to 100 using deterministic demand, competition, and specificity formulas.",
    methodology: [
      "Unlike paid extensions that hide data behind proprietary estimates, TubePilot AI queries live public YouTube autocomplete suggestions across A-Z alphabet expansions and high-intent modifiers such as 'how to', 'best', 'vs', and 'tutorial'. Every phrase is classified into 9 search intents so you can match content format to viewer expectations.",
      "Each keyword's Opportunity Score combines 10 transparent signals: Relative Demand Index (RDI), Estimated Competition among top-15 SERP results, Long-Tail Specificity, Search Intent, Velocity Momentum, Title Match Exactness, Saturation Penalty, Channel Diversity, Video Freshness, and Top-10 Dispersion.",
    ],
    howToTitle: "How to Find Low-Competition YouTube Keywords",
    howToSteps: [
      {
        name: "Enter a broad seed topic",
        text: "Type a 1-3 word niche topic such as 'python automation' or 'home workout' into the Keyword Intelligence search bar.",
      },
      {
        name: "Enable A-Z and modifier expansion",
        text: "Keep alphabet and modifier expansion active to uncover dozens of long-tail phrases real viewers type into YouTube Search.",
      },
      {
        name: "Sort by Opportunity Score",
        text: "Filter results by Opportunity Score (70+ indicates strong demand with manageable competition) and check the Search Intent badge.",
      },
      {
        name: "Send winning keywords to AI Studio or Video Audit",
        text: "Use your chosen long-tail keyword to generate high-CTR titles or audit your draft metadata before publishing.",
      },
    ],
    faqs: [
      {
        question: "How does TubePilot AI calculate YouTube keyword competition?",
        answer:
          "Estimated Competition (0-100) is computed deterministically from the top 15 YouTube search results for your query, weighing exact-match title density, channel authority, average view velocity, and content freshness.",
      },
      {
        question: "Are search volume numbers fabricated?",
        answer:
          "No. TubePilot AI never invents fake monthly search volumes. Instead, it reports a transparent Relative Demand Index (0-100) derived from live autocomplete ranking and SERP signals.",
      },
      {
        question: "Is this YouTube keyword tool free without login?",
        answer:
          "Yes, you can run unlimited keyword research queries directly in your browser without creating an account or paying for a subscription.",
      },
    ],
  },
  "video-audit": {
    slug: "video-audit",
    name: "18-Point Video SEO Audit",
    metaTitle: "18-Point YouTube Video SEO Checker",
    metaDescription:
      "Audit any YouTube video URL or draft across 18 deterministic ranking signals including title length, keyword placement, chapters, and tags.",
    whatIsTitle: "What Is the 18-Point Video SEO Audit?",
    directAnswer:
      "The 18-Point Video SEO Audit is a deterministic checklist that grades YouTube titles, descriptions, keyword alignment, tags, chapters, and metadata on a 0-100 scale with actionable fixes before or after publishing.",
    methodology: [
      "Ranking in YouTube Search and Google Key Moments requires clear semantic signals. This tool inspects 6 weighted categories: Title Optimization (20%), Description Quality (20%), Keyword Alignment (20%), Tag Strategy (15%), Engagement & Retention Features (15%), and Metadata Quality (10%).",
      "You can paste any live YouTube video URL to fetch public metadata automatically, or switch to Manual Metadata Input to test draft titles, descriptions, timestamps, and tags before uploading to YouTube Studio.",
    ],
    howToTitle: "How to Audit a YouTube Video for SEO",
    howToSteps: [
      {
        name: "Paste a YouTube URL or enter draft metadata",
        text: "Provide a live video link or type your planned title, description, and tags into the manual audit form.",
      },
      {
        name: "Specify your target keyword",
        text: "Enter the primary search phrase you want the video to rank for so the engine can check exact and partial placement.",
      },
      {
        name: "Review the 6 category scores",
        text: "Inspect Title, Description, Keyword Alignment, Tags, Engagement, and Metadata scores to spot weak areas.",
      },
      {
        name: "Apply the prioritized recommendations",
        text: "Add 00:00 chapter timestamps, place your keyword in the first 150 characters of the description, and trim titles to 45-70 characters.",
      },
    ],
    faqs: [
      {
        question: "What is a good YouTube Video SEO score?",
        answer:
          "A score of 75 or higher indicates strong metadata optimization. Scores above 85 mean your title length, early keyword placement, chapter timestamps, and tag diversity are all aligned.",
      },
      {
        question: "Do timestamps in descriptions help YouTube SEO?",
        answer:
          "Yes. Properly formatted timestamps starting with 00:00 unlock YouTube Chapters and Google Video Key Moments, improving both viewer retention and search click-through rate.",
      },
      {
        question: "Can I audit an unpublished video draft?",
        answer:
          "Yes. Use the Manual Metadata Input mode to test and refine your title, description, and tags before publishing your video.",
      },
    ],
  },
  outliers: {
    slug: "outliers",
    name: "Viral Video Outlier Finder",
    metaTitle: "YouTube Viral Video Outlier Finder",
    metaDescription:
      "Spot breakout YouTube videos performing 3x to 30x above channel baselines using Median Absolute Deviation (MAD) statistical analysis.",
    whatIsTitle: "What Is YouTube Outlier Detection?",
    directAnswer:
      "YouTube Outlier Detection uses Median Absolute Deviation (MAD) statistics to identify videos that earned 2.5x to 30x more views than a channel's typical median performance, revealing proven viral topics.",
    methodology: [
      "Simple view averages are easily skewed by a single viral hit or channel size. By calculating a channel's median view baseline across recent uploads, TubePilot AI isolates true breakout topics—videos that succeeded because of packaging, hook, or topic demand rather than subscriber count.",
      "Outlier multipliers categorize performance cleanly: 0.5x-1.8x is baseline, 1.8x-2.9x is mild outperformance, 3.0x-7.9x is a strong outlier, and 8.0x+ is a viral breakout worth modeling in your own niche.",
    ],
    howToTitle: "How to Find Viral Video Outliers",
    howToSteps: [
      {
        name: "Enter a niche channel handle or ID",
        text: "Input any creator's @handle or channel ID to analyze their recent upload view distribution.",
      },
      {
        name: "Compare views against the channel median",
        text: "Let the MAD engine compute the historical median baseline without distortion from extreme spikes.",
      },
      {
        name: "Filter for 3.0x+ Outlier Multipliers",
        text: "Focus on videos with multipliers of 3.0x or higher to uncover topics with disproportionate viewer demand.",
      },
      {
        name: "Adapt the winning angle",
        text: "Analyze the outlier's title structure and thumbnail promise, then create a fresh, higher-value version for your audience.",
      },
    ],
    faqs: [
      {
        question: "Why use Median Absolute Deviation instead of average views?",
        answer:
          "Averages get inflated by one or two lucky viral videos. Median-based MAD statistics provide a stable baseline so genuine breakout videos stand out accurately.",
      },
      {
        question: "What outlier multiplier should creators target?",
        answer:
          "Look for videos scoring 3.0x or higher. Those topics consistently prove strong audience curiosity beyond the creator's regular subscriber base.",
      },
      {
        question: "How can small channels benefit from outlier research?",
        answer:
          "Studying outliers on small-to-mid-sized channels reveals topics where the YouTube algorithm actively pushed content to new viewers regardless of channel size.",
      },
    ],
  },
  competitors: {
    slug: "competitors",
    name: "YouTube Competitor Analysis",
    metaTitle: "YouTube Competitor Analysis Tool",
    metaDescription:
      "Compare multiple YouTube channels side-by-side on upload cadence, median views, engagement rate, and top-performing topic clusters.",
    whatIsTitle: "What Is YouTube Competitor Analysis?",
    directAnswer:
      "YouTube Competitor Analysis benchmarks your channel against up to 4 rival creators using median views, upload consistency, engagement ratios, and shared vs. unique topic performance.",
    methodology: [
      "Growing faster on YouTube requires knowing what already works for audiences in your niche. TubePilot AI evaluates each competitor's recent video catalog to calculate realistic median views, average engagement rates, and recurring high-performing themes.",
      "Instead of guessing what competitors are doing differently, you get a side-by-side matrix highlighting shared topics where you compete directly and unique angles that drive their best traffic.",
    ],
    howToTitle: "How to Compare YouTube Competitors",
    howToSteps: [
      {
        name: "Enter your YouTube channel",
        text: "Paste your channel @handle or UC channel ID as the primary benchmark.",
      },
      {
        name: "Add competitor channels",
        text: "Enter 1 to 4 competitor handles in your exact niche or adjacent content categories.",
      },
      {
        name: "Compare median views and cadence",
        text: "Review how upload frequency and median view velocity differ across the channels.",
      },
      {
        name: "Identify winning topic clusters",
        text: "Spot unique topics your competitors rank for and prioritize them in your upcoming content calendar.",
      },
    ],
    faqs: [
      {
        question: "How many competitors should I benchmark?",
        answer:
          "Tracking 2 to 4 channels—a mix of peers at your size and aspirational leaders—gives the clearest picture of achievable topics and packaging trends.",
      },
      {
        question: "Why compare median views instead of subscriber counts?",
        answer:
          "Subscriber count reflects past growth, whereas median views on recent uploads show current algorithmic momentum and active audience demand.",
      },
      {
        question: "Does competitor analysis work without a paid API?",
        answer:
          "Yes, TubePilot AI supports public channel metadata and optional official YouTube Data API v3 integration.",
      },
    ],
  },
  "content-gaps": {
    slug: "content-gaps",
    name: "YouTube Content Gap Finder",
    metaTitle: "YouTube Content Gap Analysis Tool",
    metaDescription:
      "Uncover high-demand video topics your competitors cover that your channel is missing, ranked by opportunity and audience demand.",
    whatIsTitle: "What Is YouTube Content Gap Analysis?",
    directAnswer:
      "YouTube Content Gap Analysis compares your video library against competitor channels to surface high-performing topics your rivals get views on that you have not covered yet.",
    methodology: [
      "One of the fastest ways to capture existing niche traffic is publishing videos on proven topics your subscribers already watch elsewhere. TubePilot AI cross-references topic clusters across your channel and competitor uploads to isolate missing opportunities.",
      "Each detected gap is evaluated against competitor view baselines so you can prioritize topics with validated demand rather than shooting in the dark.",
    ],
    howToTitle: "How to Discover Content Gaps on YouTube",
    howToSteps: [
      {
        name: "Input your channel identifier",
        text: "Provide your @handle or channel ID so the engine can index your existing video topics.",
      },
      {
        name: "Add niche competitor channels",
        text: "Include creators targeting the same audience demographic.",
      },
      {
        name: "Scan the Content Gap Matrix",
        text: "Review topics where competitors achieved above-median views while your channel has zero coverage.",
      },
      {
        name: "Queue top gaps into your calendar",
        text: "Take the highest-potential missing topics and plan a superior, more up-to-date video.",
      },
    ],
    faqs: [
      {
        question: "What makes a good content gap on YouTube?",
        answer:
          "The best content gaps are topics where a competitor's video outperformed their median views, especially if their upload is over 12 months old and ready for an updated guide.",
      },
      {
        question: "Should I copy competitor titles directly?",
        answer:
          "No. Model the underlying topic and viewer intent, then improve the hook, pacing, and value proposition to stand out in suggested feeds.",
      },
      {
        question: "How often should I run a content gap audit?",
        answer:
          "Running a gap check once a month keeps your upload roadmap aligned with emerging trends in your niche.",
      },
    ],
  },
  "thumbnail-analyzer": {
    slug: "thumbnail-analyzer",
    name: "YouTube Thumbnail Analyzer",
    metaTitle: "YouTube Thumbnail Analyzer & Preview",
    metaDescription:
      "Evaluate YouTube thumbnail contrast, readability, 16:9 composition, and mobile preview legibility before publishing your video.",
    whatIsTitle: "What Is the YouTube Thumbnail Analyzer?",
    directAnswer:
      "The YouTube Thumbnail Analyzer evaluates thumbnail clarity, text contrast, focal composition, and mobile readability across dark and light YouTube feeds to help boost video click-through rate (CTR).",
    methodology: [
      "Over 70% of YouTube watch time happens on mobile devices where thumbnails appear tiny. Even great content fails if the thumbnail text is unreadable or blends into YouTube's dark or light interface.",
      "TubePilot AI helps you inspect aspect ratio (16:9), visual hierarchy, word count discipline (3-5 words max), and emotional contrast alongside your video title so both elements work together as a single curiosity package.",
    ],
    howToTitle: "How to Optimize YouTube Thumbnails for Higher CTR",
    howToSteps: [
      {
        name: "Upload or link your thumbnail image",
        text: "Load your 1280x720 (16:9) thumbnail design into the analyzer workspace.",
      },
      {
        name: "Test mobile and dark-mode contrast",
        text: "Preview how your focal subject and text read at small feed sizes against dark and light backgrounds.",
      },
      {
        name: "Check text-to-title synergy",
        text: "Ensure thumbnail text complements your title rather than repeating the exact same words.",
      },
      {
        name: "Refine focal points",
        text: "Simplify cluttered backgrounds and increase contrast around faces, arrows, or key numbers.",
      },
    ],
    faqs: [
      {
        question: "What is the best resolution for YouTube thumbnails?",
        answer:
          "Use 1280x720 pixels (16:9 aspect ratio) under 2 MB in PNG or JPG format for crisp rendering across TV, desktop, and mobile.",
      },
      {
        question: "How many words should be on a YouTube thumbnail?",
        answer:
          "Keep thumbnail text to 2-4 high-impact words in bold sans-serif typography so viewers can read it in under half a second.",
      },
      {
        question: "Why should thumbnail text differ from the video title?",
        answer:
          "Viewers read the thumbnail first and the title second. Using complementary phrases doubles your storytelling hook instead of wasting space.",
      },
    ],
  },
  "growth-coach": {
    slug: "growth-coach",
    name: "YouTube Growth Coach",
    metaTitle: "YouTube Channel Growth Coach & Playbook",
    metaDescription:
      "Actionable YouTube growth diagnostics, retention strategies, CTR benchmarks, and channel scaling playbooks tailored for creators.",
    whatIsTitle: "What Is the YouTube Growth Coach?",
    directAnswer:
      "The YouTube Growth Coach provides structured channel diagnostics, packaging benchmarks, and retention playbooks that help creators diagnose low impressions, weak CTR, or early audience drop-off.",
    methodology: [
      "Channel growth stalls for predictable reasons: poor topic-market fit, weak title-thumbnail packaging (low CTR), or slow first-30-second intros (low retention). TubePilot AI organizes proven creator workflows into actionable checklists.",
      "By combining deterministic SEO metrics with audience psychology principles, Growth Coach guides you from zero to 1,000 subscribers and beyond without relying on clickbait or unsustainable trends.",
    ],
    howToTitle: "How to Use the YouTube Growth Coach",
    howToSteps: [
      {
        name: "Select your current channel stage",
        text: "Choose whether you are launching from scratch, scaling past 1,000 subscribers, or optimizing an established channel.",
      },
      {
        name: "Diagnose your primary bottleneck",
        text: "Identify whether your main constraint is search discoverability, click-through rate, or average view duration.",
      },
      {
        name: "Follow the recommended workflow",
        text: "Apply targeted fixes using Keyword Intelligence, Video Audit, and AI Studio hooks.",
      },
      {
        name: "Track improvements across uploads",
        text: "Measure how packaging and retention updates impact your next 5-10 videos.",
      },
    ],
    faqs: [
      {
        question: "What CTR is considered good on YouTube?",
        answer:
          "For broad browse traffic, 4% to 8% CTR is healthy, while niche search-focused videos often achieve 6% to 12% depending on competition.",
      },
      {
        question: "How important are the first 30 seconds of a YouTube video?",
        answer:
          "Crucial. Confirming the title's promise immediately in the first 10-30 seconds prevents early drop-off and signals YouTube to recommend the video wider.",
      },
      {
        question: "How often should a new channel upload?",
        answer:
          "Consistency matters more than volume. Publishing one high-effort, well-researched video per week outperforms daily rushed uploads.",
      },
    ],
  },
  "ai-studio": {
    slug: "ai-studio",
    name: "AI Creator Studio",
    metaTitle: "YouTube Title, Tag & Hook Generator",
    metaDescription:
      "Generate high-CTR YouTube titles, SEO descriptions with chapters, targeted tags, and retention hooks with offline heuristic or AI support.",
    whatIsTitle: "What Is TubePilot AI Creator Studio?",
    directAnswer:
      "TubePilot AI Creator Studio generates high-CTR YouTube titles, structured SEO descriptions with chapter timestamps, long-tail tags, and opening retention hooks—working 100% offline via deterministic templates or optionally with LLMs.",
    methodology: [
      "Great packaging blends search relevance with human curiosity. AI Studio scores and structures title variations across proven archetypes—How-to, Contrarian, Numbered Lists, and Case Studies—while keeping character counts within YouTube's display limits.",
      "Even with AI disabled, the built-in deterministic heuristic engine crafts complete descriptions, hashtag sets, and 10-second opening hooks so creators never face a blank page.",
    ],
    howToTitle: "How to Generate YouTube Titles, Descriptions & Hooks",
    howToSteps: [
      {
        name: "Enter your video topic and target keyword",
        text: "Specify what your video teaches and the primary keyword you discovered in Keyword Intelligence.",
      },
      {
        name: "Generate and compare title archetypes",
        text: "Review curiosity and SEO relevance scores across How-to, Contrarian, and Listicle title ideas.",
      },
      {
        name: "Build an SEO-ready description and tags",
        text: "Generate a structured description complete with 00:00 chapter placeholders, CTAs, and long-tail tags.",
      },
      {
        name: "Pick an opening retention hook",
        text: "Choose a curiosity, story, or data-backed hook for the first 10 seconds of your script.",
      },
    ],
    faqs: [
      {
        question: "Does AI Studio work without an OpenAI or Gemini API key?",
        answer:
          "Yes. TubePilot AI includes a full deterministic heuristic template engine that works offline at zero cost, with optional support for local Ollama, OpenAI, or Gemini.",
      },
      {
        question: "How long should a YouTube video title be?",
        answer:
          "Aim for 45 to 65 characters so your entire hook remains visible on mobile and desktop search results without truncation.",
      },
      {
        question: "Do YouTube tags still matter in 2026?",
        answer:
          "Tags carry less weight than titles and thumbnails, but adding 10-15 accurate long-tail tags helps YouTube disambiguate spelling variations and niche context.",
      },
    ],
  },
  calendar: {
    slug: "calendar",
    name: "YouTube Content Calendar",
    metaTitle: "YouTube Content Calendar Generator",
    metaDescription:
      "Plan a 30-day YouTube upload roadmap with structured video topics, target keywords, and consistent publishing cadences.",
    whatIsTitle: "What Is the YouTube Content Calendar?",
    directAnswer:
      "The YouTube Content Calendar builds a structured 30-day publishing roadmap around your niche, assigning balanced topic formats, target keywords, and upload dates to keep your channel consistent.",
    methodology: [
      "Inconsistency is the top reason creator channels stall. Planning 4 weeks ahead removes decision fatigue and ensures a healthy mix of searchable evergreen tutorials, comparison videos, and trend-driven topics.",
      "TubePilot AI organizes your niche into sequenced weekly themes so each upload reinforces your channel's topical authority in the YouTube recommendation engine.",
    ],
    howToTitle: "How to Plan Your 30-Day YouTube Calendar",
    howToSteps: [
      {
        name: "Set your niche and upload cadence",
        text: "Enter your channel topic and choose how many videos per week you can realistically produce.",
      },
      {
        name: "Generate your 30-day schedule",
        text: "Create a balanced roadmap mixing foundational tutorials, listicles, and deep-dive guides.",
      },
      {
        name: "Validate each topic in Keyword Intelligence",
        text: "Check opportunity scores for each scheduled title before scripting.",
      },
      {
        name: "Export and execute",
        text: "Track production milestones from scripting to thumbnail design and final SEO audit.",
      },
    ],
    faqs: [
      {
        question: "How far in advance should YouTubers plan content?",
        answer:
          "Planning 30 days (4 weeks) ahead gives enough structure to batch-film efficiently while leaving room for timely industry trends.",
      },
      {
        question: "What mix of video formats works best?",
        answer:
          "Combining 60% evergreen search tutorials with 40% broader interest or comparison videos builds both steady search traffic and browse spikes.",
      },
      {
        question: "Can I adjust the publishing frequency?",
        answer:
          "Yes, you can tailor the calendar for 1, 2, 3, or more uploads per week depending on your production capacity.",
      },
    ],
  },
  reports: {
    slug: "reports",
    name: "YouTube SEO Reports & Exports",
    metaTitle: "YouTube SEO Reports & Data Exports",
    metaDescription:
      "Generate and export structured YouTube keyword research and SEO audit reports in JSON, CSV, and Markdown formats.",
    whatIsTitle: "What Are TubePilot SEO Reports?",
    directAnswer:
      "TubePilot SEO Reports compile your keyword research, competition metrics, and video audit findings into clean, client-ready summaries that you can export as JSON, CSV, or Markdown.",
    methodology: [
      "Whether you manage your own channel or run SEO audits for clients, having portable, transparent data matters. TubePilot AI operates statelessly with client-side exports so your research never gets locked inside a proprietary cloud.",
      "Every exported report preserves full data provenance labels—distinguishing live public signals from calculated indices—so teams and clients can trust every number.",
    ],
    howToTitle: "How to Generate and Export SEO Reports",
    howToSteps: [
      {
        name: "Run keyword or video research",
        text: "Enter a seed keyword or video target to compile fresh opportunity and competition data.",
      },
      {
        name: "Review the structured summary",
        text: "Inspect top opportunities, intent breakdowns, and score justifications.",
      },
      {
        name: "Choose your export format",
        text: "Download your findings as CSV for spreadsheets, Markdown for Notion/docs, or JSON for pipelines.",
      },
    ],
    faqs: [
      {
        question: "What formats can I export reports in?",
        answer:
          "TubePilot AI supports clean client-side exports in CSV, Markdown, and structured JSON without requiring a database.",
      },
      {
        question: "Are these reports suitable for agency clients?",
        answer:
          "Yes. Clear score breakdowns and transparent provenance badges make the reports easy to present to YouTube clients and stakeholders.",
      },
    ],
  },
  topics: {
    slug: "topics",
    name: "YouTube Topic Cluster Explorer",
    metaTitle: "YouTube Topic Cluster & Niche Explorer",
    metaDescription:
      "Group YouTube keywords into semantic topic clusters to build channel authority and plan multi-video content series.",
    whatIsTitle: "What Is the YouTube Topic Cluster Explorer?",
    directAnswer:
      "The YouTube Topic Cluster Explorer automatically groups related long-tail keywords into semantic pillar themes, helping creators build topical authority and interconnected video playlists.",
    methodology: [
      "YouTube's algorithm rewards channels that demonstrate deep authority on a specific subject rather than random one-off uploads. Grouping keywords into clusters reveals how a single broad theme breaks down into 5-15 complementary videos.",
      "Linking videos within the same topic cluster via playlists, end screens, and pinned comments increases session watch time—one of YouTube's strongest ranking signals.",
    ],
    howToTitle: "How to Build YouTube Topic Clusters",
    howToSteps: [
      {
        name: "Enter a core niche keyword",
        text: "Start with a broad theme you want your channel to own in YouTube search.",
      },
      {
        name: "Inspect automatically grouped clusters",
        text: "See how modifiers and user intents naturally split into beginner guides, comparisons, and advanced tutorials.",
      },
      {
        name: "Turn each cluster into a playlist",
        text: "Publish videos covering every angle of the cluster and link them together in a dedicated playlist.",
      },
    ],
    faqs: [
      {
        question: "Why do topic clusters help YouTube channels grow faster?",
        answer:
          "When viewers watch one video in a cluster, YouTube is much more likely to recommend your related videos next, boosting session duration and channel authority.",
      },
      {
        question: "How many videos should be in a topic cluster?",
        answer:
          "A strong starter cluster typically includes 4 to 8 focused videos covering beginner questions, how-to steps, tools, and common mistakes.",
      },
    ],
  },
  "channel-audit": {
    slug: "channel-audit",
    name: "YouTube Channel SEO Audit",
    metaTitle: "YouTube Channel SEO Audit & Health",
    metaDescription:
      "Analyze any YouTube channel's SEO health, metadata consistency, title patterns, and optimization score in seconds.",
    whatIsTitle: "What Is a YouTube Channel SEO Audit?",
    directAnswer:
      "A YouTube Channel SEO Audit evaluates a channel's overall metadata hygiene, title formatting consistency, keyword focus, and engagement signals to produce a comprehensive channel health score.",
    methodology: [
      "Optimizing individual videos is important, but channel-level consistency determines long-term discoverability. TubePilot AI inspects channel metadata, branding clarity, and recent upload patterns to spot systemic weaknesses.",
      "You get clear, prioritized recommendations on fixing inconsistent title lengths, missing keyword focus, and under-optimized video packaging across your catalog.",
    ],
    howToTitle: "How to Audit a YouTube Channel",
    howToSteps: [
      {
        name: "Enter a channel URL or @handle",
        text: "Paste any public YouTube channel handle (e.g., @channelname) or UC channel ID.",
      },
      {
        name: "Run the channel health scan",
        text: "Let TubePilot inspect channel metadata and recent upload optimization patterns.",
      },
      {
        name: "Fix high-impact channel issues",
        text: "Standardize title lengths, strengthen niche keyword focus, and update older high-impression videos.",
      },
    ],
    faqs: [
      {
        question: "What does a YouTube channel audit check?",
        answer:
          "It evaluates channel metadata completeness, title consistency across recent uploads, keyword alignment, and overall SEO hygiene.",
      },
      {
        question: "How often should I audit my YouTube channel?",
        answer:
          "A quarterly channel audit helps ensure your older evergreen videos stay competitive and your recent uploads follow consistent packaging standards.",
      },
    ],
  },
};

export function buildToolMetadata(slug: ToolSlug): Metadata {
  const tool = TOOL_SEO_DATA[slug];
  const canonicalPath = `/${tool.slug}`;

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${tool.metaTitle} | TubePilot AI`,
      description: tool.metaDescription,
      url: canonicalPath,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${tool.name} — TubePilot AI`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.metaTitle} | TubePilot AI`,
      description: tool.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}
