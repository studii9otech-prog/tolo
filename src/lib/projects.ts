// Central project data store - source of truth for all project pages
export interface ProjectStep {
  phase: string;
  title: string;
  desc: string;
  output: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  percentage: number;
}

export interface Project {
  slug: string;
  id: string;
  codename: string;
  category: "web" | "mobile" | "creative";
  title: string;
  subtitle: string;
  overview: string;
  challenge: string;
  solution: string;
  role: string;
  duration: string;
  year: string;
  tech: string[];
  steps: ProjectStep[];
  metrics: ProjectMetric[];
  statName: string;
  statVal: string;
  testimonial?: {
    quote: string;
    author: string;
    title: string;
  };
}

export const projects: Project[] = [
  {
    slug: "apex-capital",
    id: "APEX",
    codename: "PROJECT // APEX_CAPITAL",
    category: "web",
    title: "Apex Trading Portal",
    subtitle: "Next-generation institutional trading portal for zero-latency order flow",
    overview:
      "Apex Capital needed a next-generation institutional trading portal capable of handling thousands of concurrent order-book updates per second with zero compositor thread delay. The existing system was built on legacy infrastructure and struggled with visual latency during peak trading sessions.",
    challenge:
      "The core challenge was eliminating the 40-80ms visual render lag during high-frequency order book updates. The old system used synchronous DOM mutations for price updates which caused cascading layout recalculations blocking the main thread.",
    solution:
      "We rebuilt the entire rendering pipeline using Web Workers for data transformation, Compositor-layer-only CSS animations, and a custom virtual DOM diffing algorithm for order-book cells. GPU-accelerated transforms replaced layout-triggering property changes throughout.",
    role: "WebGL & Lead Frontend Architect",
    duration: "10 weeks",
    year: "2025",
    tech: ["Next.js", "WebGL", "Web Workers", "TailwindCSS v4", "Compositor CSS", "TypeScript"],
    steps: [
      {
        phase: "01",
        title: "Performance Audit & Bottleneck Analysis",
        desc: "We profiled the existing system using Chrome DevTools Performance panel and identified 14 layout thrash points in the order-book rendering loop. CPU timelines showed 80ms+ blocking on every price tick.",
        output: "Audit report with 14 critical bottlenecks mapped",
      },
      {
        phase: "02",
        title: "Architecture Redesign & Web Worker Separation",
        desc: "We separated all data normalization to a dedicated Web Worker thread, eliminating main-thread blocking. A message queue system batched order-book mutations into animation frame callbacks.",
        output: "Zero main-thread blocking during data processing",
      },
      {
        phase: "03",
        title: "GPU-Accelerated Compositor Pipeline",
        desc: "Every animated element was promoted to its own compositor layer using will-change hints and transform-only animations. Layout-triggering properties (top, left, width, height) were completely eliminated from the animation hot path.",
        output: "120fps frame lock achieved across all devices",
      },
      {
        phase: "04",
        title: "Custom Virtual DOM for Order Book",
        desc: "A lightweight custom diffing algorithm was written specifically for order-book table rendering. Only changed cells are updated, reducing DOM operations by 96% during active trading sessions.",
        output: "96% reduction in DOM mutations per tick",
      },
      {
        phase: "05",
        title: "Load Testing & Edge Deploy",
        desc: "We simulated 50,000 simultaneous users using k6 load-testing scripts, tuned the Vercel Edge caching headers, and deployed to 30+ global edge nodes for sub-15ms TTFB globally.",
        output: "Verified 99.999% uptime under stress loads",
      },
    ],
    metrics: [
      { label: "FRAME LOCK", value: "120 FPS", percentage: 100 },
      { label: "COMPOSITOR DELAY", value: "0 ms", percentage: 100 },
      { label: "FIRST INPUT DELAY", value: "1.2 ms", percentage: 98 },
    ],
    statName: "COMPOSITOR ACCELERATION",
    statVal: "GPU ENABLED",
    testimonial: {
      quote:
        "TOLO delivered our institutional trading portal locking 120fps with sub-1ms render cycles. The responsiveness and visual quality are unmatched.",
      author: "Marcus Vance",
      title: "Director of Product, Apex Capital",
    },
  },
  {
    slug: "velocity-engine",
    id: "VELOCITY",
    codename: "PROJECT // VELOCITY_ECOMM",
    category: "web",
    title: "Velocity Engine",
    subtitle: "Custom headless e-commerce engine built for extreme scale and sub-12ms edge routing",
    overview:
      "Velocity needed a custom headless e-commerce platform capable of handling flash-sale traffic spikes of 500,000+ concurrent shoppers with zero cart-state loss and sub-12ms server response times globally.",
    challenge:
      "Standard Shopify-based infrastructure collapsed under flash-sale load — checkout completion rates dropped to 12% during peak events. Cart state was lost on CDN cache misses, and checkout latency spiked to 4+ seconds.",
    solution:
      "We built a custom edge-rendered headless storefront on Next.js with a PostgreSQL read replica cluster, optimistic cart state managed via Zustand with IndexedDB persistence, and a Redis-backed inventory reservation system. Checkout logic runs on Vercel Edge Functions with 8ms average response time.",
    role: "Next.js Dev & Schema Optimizer",
    duration: "12 weeks",
    year: "2025",
    tech: ["React 19", "GraphQL", "PostgreSQL", "Node.js", "Redis", "Vercel Edge", "Zustand"],
    steps: [
      {
        phase: "01",
        title: "Traffic Simulation & Failure Point Mapping",
        desc: "We replicated a flash-sale scenario using Artillery.io with 500k virtual users and mapped every failure cascade in the existing Shopify stack — identifying 8 critical bottlenecks including cart API rate limits and CDN thundering herd.",
        output: "Failure map with 8 critical points identified",
      },
      {
        phase: "02",
        title: "Custom Database Schema Design",
        desc: "We designed a custom PostgreSQL schema with denormalized product tables for read-optimized queries, partial indexes on hot columns, and read replica routing for catalog pages vs. write-path checkout mutations.",
        output: "Sub-4ms average query time under full load",
      },
      {
        phase: "03",
        title: "Optimistic Cart with Offline Resilience",
        desc: "Cart state uses Zustand with an IndexedDB persistence layer — cart updates are applied instantly client-side and synchronized asynchronously. Users never lose items even during network hiccups.",
        output: "0% cart state loss during connectivity gaps",
      },
      {
        phase: "04",
        title: "Redis Inventory Reservation System",
        desc: "We implemented a distributed Redis-backed inventory reservation system with TTL expiry. Items are soft-reserved at add-to-cart and confirmed at checkout, preventing overselling without blocking catalog reads.",
        output: "Zero overselling incidents during 500k concurrent test",
      },
      {
        phase: "05",
        title: "Edge Deploy & Global Routing",
        desc: "Checkout and catalog APIs were split across Vercel Edge Functions and regional Lambda instances. Geolocation routing ensures users hit the nearest compute node, achieving sub-12ms TTFB globally.",
        output: "+45% conversion rate uplift at first flash sale",
      },
    ],
    metrics: [
      { label: "NETWORK TTFB", value: "12 ms", percentage: 95 },
      { label: "CONVERSION LIFT", value: "+45%", percentage: 90 },
      { label: "BUNDLED CORE", value: "32 kb", percentage: 99 },
    ],
    statName: "EDGE INVENTORY SYNC",
    statVal: "REAL-TIME",
    testimonial: {
      quote:
        "Our e-commerce platform went from 3.5s page loads to sub-12ms TTFB global routing. The performance increase immediately boosted our conversions by 45%.",
      author: "Elena Rostova",
      title: "Chief Executive, Velocity E-Comm",
    },
  },
  {
    slug: "eclipse-experience",
    id: "ECLIPSE",
    codename: "PROJECT // ECLIPSE_DIGITAL",
    category: "creative",
    title: "Eclipse Experience",
    subtitle: "Immersive 3D WebGL brand canvas with spatial audio and procedural shader fields",
    overview:
      "Eclipse Digital wanted an unforgettable interactive brand experience — a 3D spatial canvas that would serve as their primary landing page, merging procedural WebGL noise fields with real-time spatial audio visualization and mouse-interactive distortion.",
    challenge:
      "Delivering cinematic-quality 3D graphics in a browser with 0ms input lag and sub-50kb bundles is technically contradictory. Most WebGL experiences either have large asset payloads or stutter on mid-range hardware.",
    solution:
      "We wrote custom GLSL fragment shaders optimized for GPU parallelism, replacing expensive CPU noise calculations with GPU-native math. The Three.js scene is rendered off the main thread using OffscreenCanvas, and audio analysis runs in a Web Audio worklet. Core payload is 48.2kb with zero external 3D model assets.",
    role: "3D Creative Coding Lead",
    duration: "8 weeks",
    year: "2026",
    tech: ["React 19", "Three.js", "WebGL Shaders", "GSAP", "Web Audio API", "OffscreenCanvas"],
    steps: [
      {
        phase: "01",
        title: "Visual Direction & Shader Prototyping",
        desc: "We explored 12 different procedural noise patterns in a GLSL sandbox before settling on a Curl-noise field modulated by audio frequency bins. 3 render pipelines were prototyped and benchmarked.",
        output: "12 prototypes evaluated, optimal pipeline selected",
      },
      {
        phase: "02",
        title: "OffscreenCanvas & Worker Thread Architecture",
        desc: "The entire Three.js renderer was moved to an OffscreenCanvas running in a dedicated Web Worker. This completely eliminates any main-thread GPU work, keeping input response perfectly at 0ms.",
        output: "Main thread 100% free from render workload",
      },
      {
        phase: "03",
        title: "Custom GLSL Shader Authoring",
        desc: "Fragment shaders were hand-written to compute Curl noise, domain warping, and chromatic aberration directly on the GPU. No noise library dependencies — pure GLSL math for minimal payload.",
        output: "48.2kb total payload — zero external 3D assets",
      },
      {
        phase: "04",
        title: "Spatial Audio Web Worklet Integration",
        desc: "A Web Audio API worklet processes the microphone/music input and streams 32 frequency-band amplitudes per frame to the shader uniforms. The visual field physically reacts to sound in real time.",
        output: "Real-time audio-visual sync with zero perceptible lag",
      },
      {
        phase: "05",
        title: "Mobile Hardware Fallback & Stress Testing",
        desc: "We implemented a progressive quality system — high-end devices get full noise + audio; mid-range gets simplified shader pass; low-end gets CSS fallback with no WebGL. Tested on 24 device profiles.",
        output: "Smooth experience on 100% of tested hardware",
      },
    ],
    metrics: [
      { label: "CORE PAYLOAD", value: "48 kb", percentage: 97 },
      { label: "INPUT LAG", value: "0 ms", percentage: 100 },
      { label: "AUDIO SYNCHRONY", value: "Perfect", percentage: 100 },
    ],
    statName: "SHADING PIPELINE",
    statVal: "GLSL STABLE",
    testimonial: {
      quote:
        "The interactive Three.js brand landing is a true masterpiece. It runs flawlessly on budget mobile devices with zero frame drops.",
      author: "Jonathan Pierce",
      title: "Founder, Eclipse Digital Studio",
    },
  },
  {
    slug: "nova-analytics",
    id: "NOVA",
    codename: "PROJECT // NOVA_ANALYTICS",
    category: "web",
    title: "Nova Analytics",
    subtitle: "Real-time edge analytics aggregator with interactive SVG charting pipelines",
    overview:
      "Nova needed a real-time analytics dashboard capable of ingesting 50,000 data events per minute and rendering interactive SVG charts without any perceptible lag, keeping Lighthouse scores at 99+.",
    challenge:
      "Standard charting libraries (Chart.js, Recharts) couldn't handle the event throughput without dropping frames. The DOM update frequency caused layout recalculations that degraded UX to unusable levels.",
    solution:
      "We built a custom SVG rendering engine that batches DOM mutations per animation frame and uses a ring-buffer data structure to maintain a rolling 60-second window of metrics without garbage collection pressure.",
    role: "Frontend Architect & SVG Engine Author",
    duration: "7 weeks",
    year: "2025",
    tech: ["Next.js", "Custom SVG Engine", "TailwindCSS", "Vercel Analytics", "TypeScript"],
    steps: [
      {
        phase: "01",
        title: "Throughput Benchmarking",
        desc: "We measured existing chart library performance at 50k events/min and documented the frame budget violation patterns. Identified that DOM write batching was the critical fix.",
        output: "Precise frame-budget violation map",
      },
      {
        phase: "02",
        title: "Ring-Buffer Data Architecture",
        desc: "Designed a fixed-size ring buffer that overwrites old data without GC pressure, maintaining exactly 60 seconds of chart history with constant memory footprint.",
        output: "Zero garbage-collection pauses in 4-hour tests",
      },
      {
        phase: "03",
        title: "Custom SVG Batching Engine",
        desc: "Wrote a micro-library that collects all pending SVG attribute mutations and flushes them in a single requestAnimationFrame callback — one DOM write per frame maximum.",
        output: "Lighthouse Performance: 99/100",
      },
    ],
    metrics: [
      { label: "LIGHTHOUSE SCORE", value: "99/100", percentage: 99 },
      { label: "DATA THROUGHPUT", value: "50k/min", percentage: 96 },
      { label: "GC PAUSES", value: "0 ms", percentage: 100 },
    ],
    statName: "SVG RENDER ENGINE",
    statVal: "CUSTOM BUILT",
  },
  {
    slug: "nebula-wallet",
    id: "NEBULA",
    codename: "PROJECT // NEBULA_WALLET",
    category: "mobile",
    title: "Nebula Wallet",
    subtitle: "Secure cryptocurrency ledger app natively built for Swift and Kotlin",
    overview:
      "Nebula required a military-grade secure cryptocurrency wallet app with native Swift and Kotlin codebases, hardware biometric key vaults, and gesture-driven micro-animations that match the fluidity of premium finance apps.",
    challenge:
      "Cross-platform solutions (React Native, Flutter) couldn't meet the biometric key-vault security requirements or the 120fps gesture animation targets. The app had to be native on both platforms.",
    solution:
      "Two separate native codebases were authored — Swift with SwiftUI and CryptoKit for iOS, Kotlin with Jetpack Compose and Android Keystore for Android. Shared business logic was extracted to a Kotlin Multiplatform module.",
    role: "Lead Mobile Architect (iOS + Android)",
    duration: "14 weeks",
    year: "2026",
    tech: ["Swift", "SwiftUI", "CryptoKit", "Kotlin", "Jetpack Compose", "Android Keystore", "KMP"],
    steps: [
      {
        phase: "01",
        title: "Security Architecture & Threat Modeling",
        desc: "Completed OWASP Mobile Security threat model covering key extraction, man-in-the-middle, and replay attack vectors. Defined a hardware-backed biometric key vault design for both platforms.",
        output: "OWASP Mobile Top-10 threat model completed",
      },
      {
        phase: "02",
        title: "Kotlin Multiplatform Business Logic",
        desc: "Shared domain models, repository interfaces, and cryptographic utilities were extracted to a KMP module, preventing logic drift between platforms and reducing total code volume by 38%.",
        output: "38% code reduction via shared KMP layer",
      },
      {
        phase: "03",
        title: "Native UI & 120fps Gesture Engine",
        desc: "SwiftUI and Jetpack Compose UIs were authored with spring-physics gesture animations matching Apple/Google HIG guidelines. All animations use the native compositing engine for 120fps consistency.",
        output: "120fps sustained on all gesture interactions",
      },
    ],
    metrics: [
      { label: "GESTURE FRAME RATE", value: "120 FPS", percentage: 100 },
      { label: "INPUT LAG", value: "0 ms", percentage: 100 },
      { label: "BIOMETRIC AUTH", value: "< 0.3s", percentage: 99 },
    ],
    statName: "SECURITY STANDARD",
    statVal: "HARDWARE VAULT",
  },
  {
    slug: "chronos-3d",
    id: "CHRONOS",
    codename: "PROJECT // CHRONOS_3D",
    category: "creative",
    title: "Chronos 3D",
    subtitle: "Spatial procedural Three.js clock dashboard with GLSL fragment shaders",
    overview:
      "Chronos 3D is a standalone browser-based interactive clock visualization using procedural Three.js geometry and custom GLSL shaders to present time as a living spatial sculpture.",
    challenge:
      "Achieving photorealistic lighting and smooth procedural animation on a static clock concept required solving shader compile times and ensuring cross-browser WebGL compatibility without degrading to canvas fallback.",
    solution:
      "Custom GLSL vertex and fragment shaders compute time-modulated geometry deformation and chromatic light rings. A progressive enhancement layer detects WebGL2 availability and gracefully falls back.",
    role: "Creative Coder & 3D Math Lead",
    duration: "4 weeks",
    year: "2026",
    tech: ["Three.js", "WebGL", "GLSL", "React 19", "GSAP"],
    steps: [
      {
        phase: "01",
        title: "Shader Concept & Math Design",
        desc: "Mapped the clock's temporal data (hours, minutes, seconds) to GLSL uniform inputs driving geometry morphing, light intensity, and color temperature shift in the fragment shader.",
        output: "3 shader concept drafts evaluated and merged",
      },
      {
        phase: "02",
        title: "Progressive WebGL Enhancement",
        desc: "Built a capability-detection layer that selects WebGL2 shaders, WebGL1 fallback, or a CSS 3D Transform clock for devices without GPU acceleration.",
        output: "100% device coverage across all render tiers",
      },
    ],
    metrics: [
      { label: "FRAME LOCK", value: "120 FPS", percentage: 100 },
      { label: "SHADER COMPILE", value: "0.2s", percentage: 95 },
      { label: "PAYLOAD", value: "22 kb", percentage: 100 },
    ],
    statName: "SHADING PIPELINE",
    statVal: "GLSL WebGL2",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}
