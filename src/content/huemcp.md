## Overview

**huemcp** is a Model Context Protocol (MCP) server that enables AI assistants-such as Claude Desktop or Cursor-to control Philips Hue smart lighting systems. It acts as a bridge between high-level natural language instructions and the physical Hue ecosystem, allowing AI agents to "see" your home's lighting layout and interact with it directly over your local network. It runs next to one client over stdio, or over HTTP as one server shared by several clients on the network.

## Why it exists

While smart home integration is common, it usually requires platform-specific apps or heavy automation suites like Home Assistant. For developers and users working within AI-augmented environments, these extra layers are often overkill.

**huemcp** exists to make smart home control a first-class citizen for LLMs. By exposing Philips Hue controls as standardized MCP tools, it allows you to say "dim the office lights to 20%" or "set the living room to a warm sunset color" and have the AI execute it immediately. It eliminates the manual friction of bridge discovery and API key management by automating the local pairing process.

## How it works

1. **Automatic Discovery** - The server utilizes **mDNS (Multicast DNS)** to scan the local network for Philips Hue Bridges. This removes the need for users to manually identify and provide bridge IP addresses.
2. **Secure Pairing** - It implements the standard Hue authentication flow through two dedicated tools: `discover_bridge` to find available hardware, and `complete_bridge_setup` to finalize the API key generation once the physical link button on the bridge is pressed.
3. **MCP Tool Exposure** - Once authorized, the server registers a suite of tools with the host AI client. These tools allow for toggling power, adjusting brightness, and setting XY or RGB colors across individual bulbs, rooms, zones, or grouped lights.
4. **Control by name** - Three tools are built for voice assistants: `get_home` lists the rooms, zones, lights and scenes, `set_light` switches, dims or colors a room, zone or light by its name, and `activate_scene` starts a scene by name. One call does the job, with no IDs to look up first.
5. **Local Execution** - All commands are translated into local HTTP requests sent directly to the Hue Bridge API. This ensures low-latency response times and keeps your smart home data private within your local network.

## Over the network

By default the server talks to one local client over stdio. `serve` offers the same light control as MCP Streamable HTTP at `http://<host>:4830/mcp`, so several clients - a voice speaker, an agent on another machine - share one server. Every request carries a bearer token (`HUEMCP_HTTP_TOKEN`), and the server keeps no session, so a restart loses nothing. The setup tools are not served over HTTP, because pairing needs a person at the bridge.

The HTTP mode also exists as a **single static Go binary** with no Node.js, made for small boards such as a Raspberry Pi Zero. It serves the same endpoints and the same tools with the same replies, and a parity test in CI runs both versions against one fake bridge to keep them alike. Releases carry binaries for Linux (32-bit ARM, ARM64, x86-64), macOS (Apple silicon, Intel) and Windows, with SHA-256 checksums.

## Technical details

| Aspect       | Detail                                                                 |
| ------------ | ---------------------------------------------------------------------- |
| Language     | TypeScript; the HTTP mode also in Go                                   |
| Runtime      | Node.js 22 or 24; the Go binary needs no runtime                       |
| Transport    | stdio, or MCP Streamable HTTP on port 4830 behind a bearer token       |
| Hue API      | Direct HTTP implementation of Hue API v1                               |
| Discovery    | mDNS (Multicast DNS) via `bonjour-service`                             |
| Distribution | `mcpb` (MCP Bundle) for one-click Claude Desktop install; static Go binaries for Linux, macOS and Windows in the releases |

The project is structured for stability, with a focus on core lighting primitives. The future roadmap includes a transition to the `node-hue-api` library to leverage **Hue API v2**, which will enable faster state updates and support for advanced features like Entertainment zones and dynamic scenes.

## Links

- [Repository](https://github.com/Flopsstuff/huemcp)
- [Releases](https://github.com/Flopsstuff/huemcp/releases)
- [HTTP mode](https://github.com/Flopsstuff/huemcp/blob/main/docs/http-mode.md)
- [Go service](https://github.com/Flopsstuff/huemcp/blob/main/docs/go-service.md)
- [Philips Hue Developer Portal](https://developers.meethue.com/)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/)
