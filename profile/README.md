# Flop's Stuff

Open-source experiments and tools, mostly around **AI developer tooling**, **agent orchestration**, and a few hardware/integration side quests.

Everything below is public. 

The **Repo** link takes you to the source; where a hosted version or package exists, the **Web** link points to it.

🌐 **Browse it all at [stuff.flopbut.pl](https://stuff.flopbut.pl)** - the same projects with a card per project and detail pages.

---

## 🎨 Art & Experiments

| Project | What it is | Links |
| --- | --- | --- |
| **chat.flopbut.pl** | Flop Butylkin's private AI assistant for recruiters, open by invitation - answers from a private knowledge base and, when the notes run out, asks Flop in Telegram and brings his reply back to the chat. | [Repo](https://github.com/Flopsstuff/chat.flopbut.pl) · [Web](https://chat.flopbut.pl) |
| **FlopCoin** | A physical silver coin (single issuance of ~100 unique pieces) that redeems for one hour of Flop's time - an art object and collectible whose only way in is from an existing holder. | [Repo](https://github.com/Flopsstuff/flop.hr) · [Web](https://flopcoin.art) |
| **korovany** *(archived)* | 3D caravan-raiding action game in the browser - a Babylon.js + React SPA with a full-window canvas, world map fast-travel, and a unit-tested win/lose loop. No longer developed; the game stays online. | [Repo](https://github.com/Flopsstuff/korovany) · [Web](https://korovany.aimost.pl/) |
| **flopbut.pl** | Flop Butylkin's personal site and the hub the rest of Flop's Stuff hangs off - a trilingual (EN/RU/PL) Astro site on Cloudflare Workers, static by default with a dormant serverless contact endpoint. | [Repo](https://github.com/Flopsstuff/flopbut.pl) · [Web](https://flopbut.pl) |

## 🤖 AI & Developer Tooling

| Project | What it is | Links |
| --- | --- | --- |
| **otomoto-mcp** | MCP server for searching used-car listings on Otomoto.pl - reads the site's own SSR payload (no API key, no browser), validates every filter before it asks, and screens out lease transfers and import-to-order ads. | [Repo](https://github.com/Flopsstuff/otomoto-mcp) |
| **Ambassy** | MCP/A2A/ACP bridge for delegating a task to a coding agent on another machine - wraps Claude Code or codex-acp in an A2A v1.0 server and publishes it to the calling agent as four MCP tools, with the permission decision made inside the bridge. | [Repo](https://github.com/Flopsstuff/ambassy) · [Web](https://flopsstuff.github.io/ambassy/) |
| **cotel** | Claude Code Telemetry - self-hosted telemetry for Claude Code, Codex and Grok CLI agents: sessions, models, tokens and cost per actor (people, AI agents, hosts), in one container with OTLP ingest and a dashboard. | [Repo](https://github.com/Flopsstuff/cotel) |
| **flugins** | Claude Code plugin marketplace - a curated plugins repository you can point your Claude Code install at. | [Repo](https://github.com/Flopsstuff/flugins) |
| **soulgrep** | `grep` the human signal from the noise - a psychological portrait of the other person, built from a Telegram chat export by an LLM pipeline that runs in your browser on your own key. | [Repo](https://github.com/Flopsstuff/soulgrep) · [Web](https://soulgrep.aignite.pl) |
| **coqu** | Code Query - query and explore codebases. | [Repo](https://github.com/Flopsstuff/coqu) · [Web](https://coqu.aimost.pl) |
| **chaiba** | Chess AI Battle Arena - pit chess engines/AIs against each other and watch them play. | [Repo](https://github.com/Flopsstuff/chaiba) · [Web](https://chaiba.flopbut.pl/) |
| **aimaf** | AI Mafia - a client-only React SPA that runs a Mafia-style social deduction game between multiple LLM "players" via OpenRouter. | [Repo](https://github.com/Flopsstuff/aimaf) · [Web](https://aimaf.flopbut.pl/) |
| **huemcp** | MCP server for controlling Philips Hue smart lights - mDNS bridge discovery, API-key setup, and control of lights, rooms, zones and grouped lights. | [Repo](https://github.com/Flopsstuff/huemcp) |
| **otp** | Offline, private TOTP (2FA) code generator - computes codes locally in the browser via the Web Crypto API, nothing sent or stored. | [Repo](https://github.com/Flopsstuff/otp) · [Web](https://otp.flopbut.pl) |
| **ram** | Random Agents Memories - a shared, always-on "second brain" for AI agents plus a browser wiki: a `markdown-vault-mcp` server over a vault with optional git and S3 backup, semantic search on `gemini-embedding-2`, SilverBullet editing, one hostname behind Cloudflare Tunnel with bearer + OAuth (Authelia) multi-auth. | [Repo](https://github.com/Flopsstuff/ram) |

## 🧾 Polish e-Invoicing (KSeF)

| Project | What it is | Links |
| --- | --- | --- |
| **ksef-client-ts** | TypeScript client for the Polish National e-Invoice System (KSeF) API. | [Repo](https://github.com/Flopsstuff/ksef-client-ts) · [npm](https://www.npmjs.com/package/ksef-client-ts) |
| **ksef-docs** | KSeF 2.0 documentation translated into English, Russian, and Ukrainian by an LLM pipeline that follows upstream changes, published as a VitePress site. | [Repo](https://github.com/Flopsstuff/ksef-docs) · [Web](https://flopsstuff.github.io/ksef-docs/) |

## 🔧 Hardware & Systems

| Project | What it is | Links |
| --- | --- | --- |
| **Telaina** | Call Aina, the host of the Bookworm channel, and talk about the books she has read - a speech-to-speech voice on the xAI Realtime API, a local library in the Bookworm layout she can open and search during the call, and the Telaius modem on a Raspberry Pi to answer incoming calls. | [Repo](https://github.com/Flopsstuff/telaina) |
| **n8n** | Self-hosted n8n behind a Cloudflare Tunnel, no ports forwarded on the router - Docker Compose with PostgreSQL 15 and cloudflared, deployed by a self-hosted GitHub Actions runner that pulls first, dumps the database, then restarts, plus a weekly update run. Redis is up but unused: queue mode is not set up. | [Repo](https://github.com/Flopsstuff/n8n) |
| **ShaRiki** | Shake a Żabka Triki BLE token and play maracas, cabasa, shekere, egg shaker, ganzá or a rainstick - a Rust CLI that turns the token's IMU into shake energy and hits and drives a real-time PhISEM synth (after Perry Cook's STK), with presets in editable JSON. | [Repo](https://github.com/Flopsstuff/ShaRiki) |
| **voistic** | A physical Wi-Fi button for voice input - hold the ESP32-S3 button and your voice streams to a Go server on the LAN, which transcribes it with Groq Whisper and pastes the text into the active window; short presses run bound actions, and the board sleeps between them. | [Repo](https://github.com/Flopsstuff/voistic) |
| **Telaius** | A phone line for an AI agent - hardware and software that let it call a real number over your own SIM, hold the conversation and run an errand (book a haircut, ask if the part is in stock), then hand back a recording, a transcript and a structured result. Agents delegate calls through an MCP server, and it sends and reads SMS too. | [Repo](https://github.com/Flopsstuff/telaius) |
| **Keryx** | A "Hey Keryx" voice speaker for the Hermes agent - a XIAO ESP32S3 on a reSpeaker Flex XVF3800 runs the wake word on the device, then streams the request over Wi-Fi to a bridge that does xAI speech-to-text, Hermes, and text-to-speech back, or, opt-in, to a full-duplex realtime voice model that hands the work to Hermes. | [Repo](https://github.com/Flopsstuff/keryx) |
| **raspidr** | Self-hosted voice assistant on a Raspberry Pi Zero 2 W - a custom openWakeWord model listens on the device, then Groq STT, a Hermes LLM agent on the LAN and Groq/xAI TTS answer out loud, with each stage animated on a NeoPixel ring and a rotary encoder for volume, mute and interrupt. | [Repo](https://github.com/Flopsstuff/raspidr) · [Web](https://flopsstuff.github.io/raspidr/) |
| **neonka** | IBM Wheelwriter electric typewriter hacking project (embedded C++). | [Repo](https://github.com/Flopsstuff/neonka) |
| **triki** *(completed)* | Reverse-engineering the Żabka Triki BLE token (nRF52810 + LSM6DSL) and reusing it as a motion controller - hardware notes, BLE protocol docs, Python tooling, and a Web Bluetooth client with a live 3D orientation demo. | [Repo](https://github.com/Flopsstuff/triki) · [npm](https://www.npmjs.com/package/triki-controller) · [Web](https://flopsstuff.github.io/triki/) |
| **lg** | Liquid Glass - an iOS app implementing a realistic magnifying-glass lens effect with Metal shaders and CoreImage (displacement maps, chromatic aberration). | [Repo](https://github.com/Flopsstuff/lg) |
| **samtor** | Sideloaded Tizen web apps and device research for a Samsung Smart Monitor (M8, Tizen 6.5) - a Canvas 2D runner, a DOOM port, and a benchmark app, plus Python pairing/remote-control tooling and a Cloudflare Worker that lets a phone fill in a TV app's settings. | [Repo](https://github.com/Flopsstuff/samtor) |

## 🍴 Forks & Contributions

Projects we maintain forks of or contribute to. Each **Web** link points to the upstream project home.

| Project | What it is | Links |
| --- | --- | --- |
| **markdown-vault-mcp** | Fork of pvliesdonk's MCP server over a Markdown vault - hybrid keyword + semantic search, links, OKF and managed git. The server our ram runs on; the fork carries fixes we send upstream. | [Repo](https://github.com/Flopsstuff/markdown-vault-mcp) · [Web](https://pvliesdonk.github.io/markdown-vault-mcp/) |
| **ccui** | CloudCLI - a free, open-source web UI for managing Claude Code, Cursor CLI or Codex sessions remotely from mobile or web. | [Repo](https://github.com/Flopsstuff/ccui) · [Web](https://cloudcli.ai) |
| **paperclip** | Open-source orchestration for zero-human companies. | [Repo](https://github.com/Flopsstuff/paperclip) · [Web](https://paperclip.ing) |
| **mcp-md** | Headless semantic MCP server for Obsidian, Logseq, Dendron and any markdown vault - AST-based editing, hybrid vector + TF-IDF search, zero-setup local embeddings. | [Repo](https://github.com/Flopsstuff/mcp-md) · [Web](https://www.npmjs.com/package/@wirux/mcp-markdown-vault) |
| **uemcp** | MCP server that lets AI assistants control Unreal Engine via a native C++ automation bridge. | [Repo](https://github.com/Flopsstuff/uemcp) |
| **wetty** | Terminal in the browser over HTTP/HTTPS (an Ajaxterm/Anyterm alternative). | [Repo](https://github.com/Flopsstuff/wetty) · [Web](https://butlerx.github.io/wetty) |
