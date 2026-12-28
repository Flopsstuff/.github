export type ProjectCategory =
  | "ai-dev-tooling"
  | "ksef"
  | "hardware"
  | "art"
  | "forks";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  /** 1200x675 card/hero image in `public/projects/`. */
  image?: string;
  /** Omitted for projects whose source is private: the card and page then show no repo link. */
  repoUrl?: string;
  webUrl?: string;
  npmUrl?: string;
  status?: "active" | "experimental" | "fork" | "completed" | "archived";
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "ai-dev-tooling": "AI & Developer Tooling",
  ksef: "Polish e-Invoicing (KSeF)",
  hardware: "Hardware & Systems",
  art: "Art & Experiments",
  forks: "Forks & Contributions",
};

export const CATEGORY_ORDER: ProjectCategory[] = [
  "art",
  "ai-dev-tooling",
  "ksef",
  "hardware",
  "forks",
];

// Newest first. The home page renders each category in this array's order
// (`getProjectsByCategory` only filters), so a new project goes at the TOP of its
// category block, not at the end - and gets the same treatment in the matching
// `profile/README.md` table. See "Adding a project" in README.md.
export const projects: Project[] = [
  {
    slug: "bookworm",
    name: "Bookworm",
    category: "ai-dev-tooling",
    tagline:
      "A pipeline that turns a book into a post and a one-minute video with a virtual host.",
    description:
      "Bookworm turns a book into a post and a one-minute video: book, then summary and key points, then a post in the Telegram channel, then a video with a presenter, published to Telegram and Instagram. The presenter is a virtual character, Aina, and she is always the same person - the background and the words change from book to book, her face and voice do not. An AI agent reads each book in full and writes the summary, the spoken key points, the scene and the storyboard; image and video models draw the scene and bring Aina to life in it; n8n runs the steps and hands the thinking ones to the agent through Ambassy. Books are already coming out in the channel.",
    image: "/projects/bookworm.jpg",
    webUrl: "https://t.me/bookworm_flopbut",
    status: "active",
  },
  {
    slug: "otomoto-mcp",
    name: "otomoto-mcp",
    category: "ai-dev-tooling",
    tagline:
      "MCP server for searching used-car listings on Otomoto.pl - no API key, no browser.",
    description:
      "An MCP server that lets an AI agent search used-car listings on Otomoto.pl and read individual offers. Otomoto has no public API, so the server fetches the same public pages a browser would and reads the Next.js SSR payload embedded in them, exposing four stdio tools: search, one listing in full, price and mileage statistics over a bounded sample, and the filter vocabulary. Two decisions shape it. Filters are validated against Otomoto's own vocabulary before any request, because the site answers an unrecognised filter with HTTP 200 and quietly ignores it; and ads that are not a car for sale - lease transfers, brokers advertising cars they do not have - are recognised and dropped, with the evidence for every verdict returned alongside the results. An unofficial research project, not affiliated with Otomoto or OLX Group.",
    image: "/projects/otomoto-mcp.jpg",
    repoUrl: "https://github.com/Flopsstuff/otomoto-mcp",
    status: "experimental",
  },
  {
    slug: "ambassy",
    name: "Ambassy",
    category: "ai-dev-tooling",
    tagline:
      "MCP/A2A/ACP bridge - delegate a task to a coding agent on another machine.",
    description:
      "A bridge that lets one agent hand a task to a coding agent living somewhere else. Ambassy wraps an ACP agent (Claude Code or codex-acp) in an A2A v1.0 server, so the agent gains a network address and a task with a real lifecycle you can resume, answer, or cancel by id, and publishes it to the calling agent as four MCP tools (a2a_ask, a2a_task, a2a_cancel, a2a_card). The permission decision is made inside the bridge and never handed to the caller, because the caller is the party that wants the work done. v0.1 is an MVP: tasks live in memory and the A2A side has no authentication yet.",
    image: "/projects/ambassy.jpg",
    repoUrl: "https://github.com/Flopsstuff/ambassy",
    webUrl: "https://flopsstuff.github.io/ambassy/",
    status: "experimental",
  },
  {
    slug: "cotel",
    name: "cotel",
    category: "ai-dev-tooling",
    tagline:
      "Self-hosted telemetry for Claude Code, Codex and Grok CLI - sessions, tokens and spend per actor.",
    description:
      "Self-hosted telemetry for coding agents: sessions, models, tokens and cost from Claude Code, Codex and Grok CLI, for every sender - people, AI agents and hosts, each an actor with its own page and spend. One ingest key serves a whole agent fleet while actor tokens say who is who, and Paperclip agents are attributed natively by their agent id. One Docker container: OTLP ingest plus a dashboard, no cloud dependencies.",
    image: "/projects/cotel.jpg",
    repoUrl: "https://github.com/Flopsstuff/cotel",
    status: "active",
  },
  {
    slug: "flugins",
    name: "flugins",
    category: "ai-dev-tooling",
    tagline: "Claude Code plugin marketplace - curated plugins repository.",
    description:
      "A curated plugins repository you can point your Claude Code install at. Browse, install, and manage community plugins for Claude Code.",
    image: "/projects/flugins.jpg",
    repoUrl: "https://github.com/Flopsstuff/flugins",
    status: "active",
  },
  {
    slug: "soulgrep",
    name: "soulgrep",
    category: "ai-dev-tooling",
    tagline:
      "A psychological portrait of the other person, built from a Telegram chat export by an LLM in your browser.",
    description:
      "grep the human signal from the noise. Load a one-on-one Telegram Desktop export (result.json) and soulgrep cleans it, strips names and system noise, splits it into chunks, and runs a parallel LLM pipeline that extracts signals and synthesizes a portrait of one chosen participant: behavioral patterns, communication style, emotional dynamics, with quotes and confidence. There is no backend - everything runs in the browser, and the chat goes only to the LLM provider you pick (OpenAI, Anthropic, or OpenRouter) under your own key.",
    image: "/projects/soulgrep.jpg",
    repoUrl: "https://github.com/Flopsstuff/soulgrep",
    webUrl: "https://soulgrep.aignite.pl",
    status: "experimental",
  },
  {
    slug: "coqu",
    name: "coqu",
    category: "ai-dev-tooling",
    tagline: "Code Query - query and explore codebases.",
    description:
      "Code Query: query and explore codebases with a structured query interface. Designed for fast, targeted code navigation.",
    image: "/projects/coqu.jpg",
    repoUrl: "https://github.com/Flopsstuff/coqu",
    webUrl: "https://coqu.aimost.pl",
    status: "experimental",
  },
  {
    slug: "chaiba",
    name: "chaiba",
    category: "ai-dev-tooling",
    tagline: "Chess AI Battle Arena - pit chess engines and AIs against each other.",
    description:
      "Chess AI Battle Arena: pit chess engines and AIs against each other and watch them play. A playground for evaluating chess AI performance.",
    image: "/projects/chaiba.jpg",
    repoUrl: "https://github.com/Flopsstuff/chaiba",
    webUrl: "https://chaiba.flopbut.pl/",
    status: "experimental",
  },
  {
    slug: "aimaf",
    name: "aimaf",
    category: "ai-dev-tooling",
    tagline: "AI Mafia - a social-deduction game played between LLMs.",
    description:
      "A client-only React SPA that runs a Mafia-style social deduction game between multiple LLM 'players' via OpenRouter. Assign roles (Mafia, Detective, Doctor), then watch the models bluff, vote, and deduce through each game phase.",
    image: "/projects/aimaf.jpg",
    repoUrl: "https://github.com/Flopsstuff/aimaf",
    webUrl: "https://aimaf.flopbut.pl/",
    status: "experimental",
  },
  {
    slug: "huemcp",
    name: "huemcp",
    category: "ai-dev-tooling",
    tagline: "MCP server for controlling Philips Hue smart lights.",
    description:
      "An MCP server that lets Claude (and other MCP clients) control Philips Hue lights: automatic bridge discovery via mDNS, API-key setup, on/off/brightness/color control, zone/room/grouped-light management, and control of rooms, zones, lights and scenes by name in one call, made for voice assistants. Ships as an MCPB bundle for Claude Desktop, and as an HTTP server behind a token that several clients on the network share - also a single static Go binary with no Node.js, for boards such as a Raspberry Pi Zero.",
    image: "/projects/huemcp.jpg",
    repoUrl: "https://github.com/Flopsstuff/huemcp",
    status: "active",
  },
  {
    slug: "otp",
    name: "otp",
    category: "ai-dev-tooling",
    tagline:
      "Offline, private TOTP (2FA) code generator that runs entirely in your browser.",
    description:
      "A secure, offline TOTP (Time-based One-Time Password) generator for two-factor authentication and trusted identity verification. All codes are computed locally in the browser with the Web Crypto API - nothing is sent to a server or stored. Generate Base32 secrets, tune algorithm/digits/period, copy codes, or scan a QR into any standard authenticator app.",
    image: "/projects/otp.jpg",
    repoUrl: "https://github.com/Flopsstuff/otp",
    webUrl: "https://otp.flopbut.pl",
    status: "active",
  },
  {
    slug: "ram",
    name: "ram",
    category: "ai-dev-tooling",
    tagline:
      "Random Agents Memories - a shared, always-on \"second brain\" for AI agents across machines, with a wiki for the human who owns it.",
    description:
      "One always-on shared memory for AI agents running on different machines, plus a wiki in the browser for the person who owns it. A single markdown-vault-mcp server owns a Markdown vault on a Docker volume - optionally committed and pushed to git and mirrored to an S3-compatible bucket with automatic restore - and finds a note from a question asked in plain language with semantic search on Google's gemini-embedding-2; keyword mode stays for exact identifiers. The same notes are editable in SilverBullet, the vault follows Open Knowledge Format v0.2 with a daily in-stack job that keeps it valid, and everything is served from one hostname, routed by path through nginx, behind one Cloudflare Tunnel with no published ports and one Authelia login: a bearer token for headless agents, OAuth 2.1 for GUI clients. An INSTALL.md walks through standing up your own instance.",
    image: "/projects/ram.jpg",
    repoUrl: "https://github.com/Flopsstuff/ram",
    status: "active",
  },
  {
    slug: "ksef-client-ts",
    name: "ksef-client-ts",
    category: "ksef",
    tagline: "TypeScript client for the Polish National e-Invoice System (KSeF) API.",
    description:
      "A TypeScript client for the Polish National e-Invoice System (KSeF) API. Covers the full KSeF interface for issuing, querying, and managing e-invoices.",
    image: "/projects/ksef-client-ts.jpg",
    repoUrl: "https://github.com/Flopsstuff/ksef-client-ts",
    npmUrl: "https://www.npmjs.com/package/ksef-client-ts",
    status: "active",
  },
  {
    slug: "ksef-docs",
    name: "ksef-docs",
    category: "ksef",
    tagline:
      "KSeF 2.0 documentation translated into English, Russian, and Ukrainian.",
    description:
      "LLM translations of the official KSeF 2.0 documentation into English, Russian, and Ukrainian, published next to the Polish original as a VitePress site. A lock file tracks which upstream commit each file was translated from, and a scheduled workflow syncs the upstream docs and re-translates whatever changed, OpenAPI spec included.",
    image: "/projects/ksef-docs.jpg",
    repoUrl: "https://github.com/Flopsstuff/ksef-docs",
    webUrl: "https://flopsstuff.github.io/ksef-docs/",
    status: "active",
  },
  {
    slug: "telaina",
    name: "Telaina",
    category: "hardware",
    tagline:
      "Aina, the host of the Bookworm channel, answers a phone call and talks about the books she has read.",
    description:
      "Telaina gives Aina, the virtual host of the Bookworm channel, a telephone number. You call it, she picks up, and you talk with her about the books she has read. The voice is a speech-to-speech realtime model; the books are a local library in the Bookworm layout, built into a catalogue that she can open, search and quote from during the call; the telephone is the 4G modem from Telaius on a Raspberry Pi. The conversation works today on a computer with a microphone and headphones, and the service that answers incoming calls is running on the Pi; a real incoming call has not been tested yet.",
    image: "/projects/telaina.jpg",
    repoUrl: "https://github.com/Flopsstuff/telaina",
    status: "experimental",
  },
  {
    slug: "n8n",
    name: "n8n",
    category: "hardware",
    tagline:
      "Self-hosted n8n behind a Cloudflare Tunnel - no ports forwarded on the router.",
    description:
      "The deployment for one self-hosted n8n instance: Docker Compose runs n8n, PostgreSQL 15 and cloudflared, and the public hostname reaches the editor and webhooks through a Cloudflare Tunnel, so nothing is forwarded on the router. A push to master deploys: a self-hosted GitHub Actions runner on the production host pulls the new images while the old stack is still serving, dumps the database, then restarts the stack, and a Saturday cron runs the same pipeline to pick up new n8n releases. Redis is in the compose file too, but nothing uses it - queue mode and a worker were never set up, so executions run in regular mode inside the main n8n container, and the README says so.",
    image: "/projects/n8n.jpg",
    repoUrl: "https://github.com/Flopsstuff/n8n",
    status: "active",
  },
  {
    slug: "shariki",
    name: "ShaRiki",
    category: "hardware",
    tagline:
      "Shake a Żabka Triki token and play maracas, cabasa or a rainstick in real time.",
    description:
      "Digital shaker instruments played by shaking a Żabka Triki BLE token. A Rust CLI connects to the token, reads its IMU at up to 416 Hz, turns the stream into shake energy and per-hit impulses, and drives a physically informed stochastic synth - PhISEM, ported from Perry Cook's STK Shakers - so the sound follows how hard and how sharply you shake: a sharp stop clicks loudly, a slow sweep rattles softly. Six presets ship (maracas, cabasa, shekere, egg shaker, ganzá, rainstick), each a JSON model you can edit while playing and reload with one key. A demo mode plays a synthetic gesture without a token, and a render command writes a WAV without an audio device. Runs on macOS and Linux.",
    image: "/projects/shariki.jpg",
    repoUrl: "https://github.com/Flopsstuff/ShaRiki",
    status: "experimental",
  },
  {
    slug: "voistic",
    name: "voistic",
    category: "hardware",
    tagline:
      "A physical Wi-Fi button for voice input - hold it, speak, and the text appears.",
    description:
      "A battery-powered Wi-Fi button that types what you say. Hold it and the ESP32-S3 streams your voice to a single Go binary on your LAN, which saves the recording, transcribes it with Groq Whisper and pastes the text into whatever window has focus; short presses run whatever you bind to them, Enter, Tab and Esc by default, as a command or an HTTP call. The board sleeps between presses and starts recording the moment it wakes, before it knows which gesture you meant, so nothing said while Wi-Fi comes up is lost. Requests are signed with HMAC-SHA256 under a per-device key, and five presses pull a new firmware over the air. The server ships as a prebuilt archive for macOS, Windows and Linux in GitHub Releases. The image above is a concept render; the real button lives in a 3D-printed case, 22 x 18 x 80 mm, photographed further down this page.",
    image: "/projects/voistic.jpg",
    repoUrl: "https://github.com/Flopsstuff/voistic",
    status: "experimental",
  },
  {
    slug: "telaius",
    name: "Telaius",
    category: "hardware",
    tagline:
      "Hardware plus software that let an AI agent call a real number and run the errand.",
    description:
      "A telephone an AI agent can actually use, running on hardware you own. Hand it an errand in plain words - book a haircut on Saturday after 12:00, ask whether the part is in stock - and it calls the number, holds the conversation itself, and hands back the recording, a transcript and a structured result. Other agents hand it calls through an MCP server, by a name from its contact book rather than a number, and the same modem sends and reads SMS.",
    image: "/projects/telaius.jpg",
    repoUrl: "https://github.com/Flopsstuff/telaius",
    status: "experimental",
  },
  {
    slug: "keryx",
    name: "Keryx",
    category: "hardware",
    tagline:
      "\"Hey Keryx\" voice speaker for the Hermes agent - ESP32-S3 wake word plus a Wi-Fi speech bridge.",
    description:
      "A voice speaker for the Hermes agent. A XIAO ESP32S3 on a Seeed reSpeaker Flex XVF3800 four-microphone array recognizes \"Hey Keryx\" on the device, so nothing leaves the room until the wake word is said; the request then streams over Wi-Fi to a small Python bridge next to Hermes, which runs xAI speech-to-text, asks Hermes over its OpenAI-compatible API, and streams the spoken answer back; an opt-in full-duplex live mode instead lets one realtime xAI voice model hold the conversation, answering small talk, looking up current facts and working MCP tools such as the lights itself, and handing the rest of the work to Hermes. Conversation continues without the wake word, talking over an answer stops it, a stop phrase or the end command closes it, a wake that turns out to be noise is ended after a second check by xAI, Hermes can speak first for reminders and timers, and other agents can make it speak through an ntfy topic. The first unit is built into an Edifier R1100 speaker.",
    image: "/projects/keryx.jpg",
    repoUrl: "https://github.com/Flopsstuff/keryx",
    status: "active",
  },
  {
    slug: "raspidr",
    name: "raspidr",
    category: "hardware",
    tagline:
      "Self-hosted voice assistant on a Raspberry Pi Zero 2 W, with its own wake word.",
    description:
      "A smart speaker built from a Raspberry Pi Zero 2 W, a WM8960 audio HAT, a NeoPixel ring and a rotary encoder. A custom-trained openWakeWord model listens on the device, so nothing is sent anywhere until the speaker is addressed; the question then goes to Groq for transcription, to a self-hosted Hermes LLM agent on the LAN for the answer, and back out through Groq or xAI text-to-speech, with every stage of the loop animated on the ring. A token-guarded /say endpoint lets other agents speak through the same speaker.",
    image: "/projects/raspidr.jpg",
    repoUrl: "https://github.com/Flopsstuff/raspidr",
    webUrl: "https://flopsstuff.github.io/raspidr/",
    status: "experimental",
  },
  {
    slug: "neonka",
    name: "neonka",
    category: "hardware",
    tagline: "IBM Wheelwriter electric typewriter hacking project (embedded C++).",
    description:
      "An IBM Wheelwriter electric typewriter hacking project written in embedded C++. Connects classic electromechanical hardware to modern interfaces, and is growing an offline LLM, the \"heuristic machine\" of the Strugatskys' Tale of the Troika, for the typewriter to answer questions through.",
    image: "/projects/neonka.jpg",
    repoUrl: "https://github.com/Flopsstuff/neonka",
    status: "experimental",
  },
  {
    slug: "triki",
    name: "triki",
    category: "hardware",
    tagline:
      "Reverse-engineering the Żabka Triki BLE token and reusing it as a motion controller.",
    description:
      "Notes, tooling, and a Web Bluetooth client for the Żabka Triki - a collectible BLE token (nRF52810 + LSM6DSL IMU) shaped like a bottle cap. Reads the token's accelerometer/gyroscope over BLE and reuses it as a motion controller, with a live in-browser 3D orientation demo and a published dependency-free TypeScript client package.",
    image: "/projects/triki.jpg",
    repoUrl: "https://github.com/Flopsstuff/triki",
    webUrl: "https://flopsstuff.github.io/triki/",
    npmUrl: "https://www.npmjs.com/package/triki-controller",
    status: "completed",
  },
  {
    slug: "lg",
    name: "Liquid Glass",
    category: "hardware",
    tagline: "iOS magnifying-glass lens effect built with Metal shaders.",
    description:
      "An iOS app implementing a realistic magnifying-glass / liquid-glass lens effect using custom Metal shaders and CoreImage: displacement-map distortion, chromatic aberration, and live-tunable lens parameters.",
    image: "/projects/lg.jpg",
    repoUrl: "https://github.com/Flopsstuff/lg",
    status: "experimental",
  },
  {
    slug: "samtor",
    name: "samtor",
    category: "hardware",
    tagline:
      "Sideloaded Tizen web apps and device research for a Samsung Smart Monitor.",
    description:
      "Custom web applications for Samsung Tizen TV hardware, built and measured on a Smart Monitor M8 (Tizen 6.5, Chromium 85): a Canvas 2D runner, a DOOM port, and a benchmark app that maps what the panel can actually do. Around them sits the tooling the work needed - pairing and remote control over the Samsung WebSocket API, Developer Mode and sdb helpers, Chrome DevTools Protocol probes - plus a Cloudflare Worker rendezvous service that lets a phone fill in a TV app's settings instead of typing them with the remote.",
    image: "/projects/samtor.jpg",
    repoUrl: "https://github.com/Flopsstuff/samtor",
    status: "experimental",
  },
  {
    slug: "chat-flopbut-pl",
    name: "chat.flopbut.pl",
    category: "art",
    tagline:
      "Flop Butylkin's private AI assistant for recruiters - open by invitation only.",
    description:
      "An invitation-only chat where recruiters and hiring managers ask an AI assistant about Flop Butylkin. Visitors sign in with Google, and an invite link with a limited number of places lets them in; each member gets one conversation and a spending allowance. The bot answers from a private knowledge base of notes and photos about Flop, read with file tools, and speaks first in the visitor's language. When the notes have no answer and it matters, it asks Flop himself in Telegram and brings his reply back to the chat, at once or later. A Node and Hono server with a React client on Google Cloud Run, Firebase Authentication and Realtime Database, the model reached through OpenRouter with the Vercel AI SDK. The code is open; the knowledge base is not.",
    image: "/projects/chat-flopbut-pl.jpg",
    repoUrl: "https://github.com/Flopsstuff/chat.flopbut.pl",
    webUrl: "https://chat.flopbut.pl",
    status: "active",
  },
  {
    slug: "flopcoin",
    name: "FlopCoin",
    category: "art",
    tagline:
      "A physical silver coin redeemable for an hour of Flop's time - art object and collectible in one.",
    description:
      "A FlopCoin is a physical silver coin, minted as a single issuance of around 100 unique pieces. Holding one is a public promise of one hour of Flop's time, spent on whatever the owner asks for; each coin is also an art object in its own right, and the only way to get one is from someone who already has it. The accompanying site - a static Next.js export on Cloudflare Workers - explains what a FlopCoin is, how to redeem it, its limits, and who currently owns one.",
    image: "/projects/flopcoin.jpg",
    repoUrl: "https://github.com/Flopsstuff/flop.hr",
    webUrl: "https://flopcoin.art",
    status: "active",
  },
  {
    slug: "korovany",
    name: "korovany",
    category: "art",
    tagline:
      "3D caravan-raiding action game in the browser, built with Babylon.js.",
    description:
      "A browser-based 3D action game: raid caravans through a forest with a full-window Babylon.js canvas, a world map with fast-travel, and a dismemberment/bleeding health system. Built as a React 19 SPA where the objective is to raid three caravans, tracked by a unit-tested win/lose state machine, with saved progress you can continue.",
    image: "/projects/korovany.jpg",
    repoUrl: "https://github.com/Flopsstuff/korovany",
    webUrl: "https://korovany.aimost.pl",
    status: "archived",
  },
  {
    slug: "flopbut-pl",
    name: "flopbut.pl",
    category: "art",
    tagline:
      "Flop Butylkin's personal site - the hub the rest of Flop's Stuff hangs off.",
    description:
      "The personal site of Flop Butylkin: a trilingual (English/Russian/Polish) Astro site on Cloudflare Workers, static by default with a single dormant serverless contact endpoint. It introduces Flop - twenty years in software, AI agent orchestration and developer tooling now, iOS/Android/React Native delivery behind it - and the crew of AI agents that run the shop. This catalogue is its `stuff.` subdomain.",
    image: "/projects/flopbut-pl.jpg",
    repoUrl: "https://github.com/Flopsstuff/flopbut.pl",
    webUrl: "https://flopbut.pl",
    status: "active",
  },
  {
    slug: "markdown-vault-mcp",
    name: "markdown-vault-mcp",
    category: "forks",
    tagline: "MCP server over a Markdown vault with hybrid search - the memory server behind ram.",
    description:
      "Our fork of pvliesdonk's markdown-vault-mcp, an MCP server that lets Claude or any MCP client search, read and write a folder of Markdown notes, with hybrid keyword and semantic search, links and git. It is the server ram runs on; the fork carries the fixes we send upstream.",
    image: "/projects/markdown-vault-mcp.jpg",
    repoUrl: "https://github.com/Flopsstuff/markdown-vault-mcp",
    webUrl: "https://pvliesdonk.github.io/markdown-vault-mcp/",
    status: "fork",
  },
  {
    slug: "ccui",
    name: "ccui",
    category: "forks",
    tagline: "CloudCLI - open-source web UI for managing Claude Code / Cursor CLI sessions.",
    description:
      "CloudCLI: a free, open-source web UI for managing Claude Code, Cursor CLI, or Codex sessions remotely from mobile or web.",
    image: "/projects/ccui.jpg",
    repoUrl: "https://github.com/Flopsstuff/ccui",
    webUrl: "https://cloudcli.ai",
    status: "fork",
  },
  {
    slug: "paperclip",
    name: "paperclip",
    category: "forks",
    tagline: "Open-source orchestration for zero-human companies.",
    description:
      "Open-source orchestration for zero-human companies. Paperclip lets AI agents coordinate, plan, and execute complex multi-step work autonomously.",
    image: "/projects/paperclip.jpg",
    repoUrl: "https://github.com/Flopsstuff/paperclip",
    webUrl: "https://paperclip.ing",
    status: "fork",
  },
  {
    slug: "mcp-md",
    name: "mcp-md",
    category: "forks",
    tagline: "Headless semantic MCP server for Obsidian, Logseq, Dendron, and markdown vaults.",
    description:
      "A headless semantic MCP server for Obsidian, Logseq, Dendron, and any markdown vault. AST-based editing, hybrid vector + TF-IDF search, zero-setup local embeddings.",
    image: "/projects/mcp-md.jpg",
    repoUrl: "https://github.com/Flopsstuff/mcp-md",
    webUrl: "https://www.npmjs.com/package/@wirux/mcp-markdown-vault",
    status: "fork",
  },
  {
    slug: "uemcp",
    name: "uemcp",
    category: "forks",
    tagline: "MCP server that lets AI assistants control Unreal Engine.",
    description:
      "An MCP server that lets AI assistants control Unreal Engine via a native C++ automation bridge. Bridge between AI tooling and UE's editor and runtime.",
    image: "/projects/uemcp.jpg",
    repoUrl: "https://github.com/Flopsstuff/uemcp",
    status: "fork",
  },
  {
    slug: "wetty",
    name: "wetty",
    category: "forks",
    tagline: "Terminal in the browser over HTTP/HTTPS.",
    description:
      "Terminal in the browser over HTTP/HTTPS - an Ajaxterm/Anyterm alternative. Provides full terminal access through any modern browser.",
    image: "/projects/wetty.jpg",
    repoUrl: "https://github.com/Flopsstuff/wetty",
    webUrl: "https://butlerx.github.io/wetty",
    status: "fork",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(
  category: ProjectCategory
): Project[] {
  return projects.filter((p) => p.category === category);
}
