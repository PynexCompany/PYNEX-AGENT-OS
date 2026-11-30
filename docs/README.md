# 📚 Javis OS Documentation

**English** · [Tiếng Việt](../vi/README.md)

A comprehensive guide to every feature of Javis OS. Each page is a standalone how-to guide explaining where to find a feature, what to click, and how to use it.

> New to Javis OS? Start with [Installation in the README](../../i18n/vi/README.md#-cài-đặt), then continue with [01 - Getting Started & Initial Setup](01-bat-dau-thiet-lap.md).

The dashboard navigation organizes **19 pages** into **5 groups**: Brain · Capabilities · Tasks · Integrations · System. The table of contents below follows the same structure.

## Table of Contents

### Getting Started

- [01 - Getting Started & Initial Setup](01-bat-dau-thiet-lap.md) - Create an admin account, log in to the Brain, select an engine/model, and configure settings.

### Everyday Use (Assistant & Brain Group)

- [02 - Chat & Voice](02-tro-chuyen-va-giong-noi.md) - Chat, hands-free voice interaction, slash commands, quick-reply buttons, file uploads, and image generation.
- [03 - Knowledge Graph](03-do-thi-tri-thuc.md) - Wikilinks, category colors, timelapse, and graph controls.
- [04 - Conversation Sessions](04-phien-hoi-thoai.md) - Save, reopen, rename, delete, and full-text search conversations, and compress long sessions.
- [05 - File Management](05-quan-ly-tep-tin.md) - Browse the Brain, search files by name or content, edit `.md` and `.txt` files directly, and upload or download files.

### Terminal (Capabilities Group)

- [27 - Terminal](27-tab-code-terminal.md) - Access the actual command-line environment of the machine running Javis directly from the dashboard, without needing SSH.

### Expanding Capabilities (Capabilities Group)

- [06 - Skills](06-skills.md) - Organize, search, enable, disable, add, edit, delete, import, and export skills.
- [07 - Agents & Workflows](07-agents-va-workflows.md) - Create specialized assistants and multi-step automated workflows.
- [20 - Plugins](20-plugins.md) - Add native tools and hooks for every engine using a single Python directory.
- [25 - Chatbot (Dedicated Bot)](25-chatbot.md) - Let your Agent respond to customers through a dedicated Telegram or Zalo bot, with its own Brain and human handoff when needed.
- [28 - Customer Conversations (Inbox)](28-hoi-thoai-khach.md) - View all customer conversations from your bot and personal Zalo account in one place, and take over conversations when human assistance is required.
- [29 - Slack & WhatsApp](29-slack-whatsapp.md) - Chat with Javis and deploy customer-facing bots on Slack (no domain required) and WhatsApp (using Meta's official API).
- [30 - Discord & Lark/Feishu](30-discord-lark.md) - Chat with Javis through Discord and Lark/Feishu from the Admin Channels page, without requiring a domain.
- [31 - Messenger](31-messenger.md) - Deploy a customer-service bot that responds to Facebook Page inbox messages using Meta's official API. Requires an HTTPS domain.
- [36 - WeChat](36-wechat.md) - Deploy a customer-service bot that responds to followers of a WeChat Official Account using the official API. Requires a domain and a verified account.
- [Step-by-Step Messenger Integration](31-messenger-tung-buoc.md) - A click-by-click guide to configuring Meta integration for first-time users.
- [32 - Website Monitoring](32-theo-doi-trang.md) - Monitor prices, text snippets, or changes on web pages on a schedule, without consuming AI tokens.
- [33 - Cookies](33-kho-dang-nhap.md) - Store isolated login sessions (cookies) so Javis can access and monitor pages that require authentication.

### Background Tasks (Tasks & Brain Group)

- [08 - Scheduled Tasks & Reminders](08-viec-dinh-ky.md) - Configure multiple background execution loops and schedule reminders using specific times or cron expressions.
- [21 - Tasks (Kanban)](21-viec-kanban.md) - Describe a goal in natural language and let AI define, organize, and execute background tasks.
- [22 - Self-Learning](22-tu-hoc.md) - Javis extracts memories, builds Wiki content, and develops skills after conversations, with the ability to roll back changes.

### Integrations & Channels (Integrations Group)

- [09 - Integrations & Business Metrics](09-mcp-va-so-lieu.md) - Manage external service integrations across multiple accounts, configure permissions, and access real business metrics.
- [11 - Telegram Channel](11-telegram.md) - Interact with Javis through your phone and send or receive files.
- [26 - Zalo Bot Channel](26-kenh-zalo-bot.md) - Interact with Javis on Zalo through the official API and connect with a single click.
- [12 - Zalo Agent MCP](12-zalo.md) - Log in using a QR code, read and search conversation history, and send messages through the standard MCP interface.
- [24 - Javis CLI (Terminal)](24-cli-terminal.md) - Run `javis "..."` from your terminal, use API tokens, and integrate Javis into scripts.

### Brain & Data

- [13 - Second Brain: Memory, Wiki & INGEST](13-second-brain-bo-nho-wiki.md) - Manage multiple Brains, maintain persistent memory, and process knowledge.
- [34 - GitHub Inside the Chat Interface](34-github-trong-chat.md) - Connect a repository to a conversation and let Javis inspect code, push changes, open pull requests, monitor CI, fix failures, and merge when checks pass.
- [35 - Zalo OA](35-zalo-oa.md) - Deploy a customer-service bot that responds to messages in a Zalo Official Account inbox using the official OA v3 API. Requires an HTTPS domain.
- [18 - Back Up Your Brain to GitHub](18-sao-luu-github.md) - Synchronize your Brain bidirectionally with a private repository and restore it if your machine or VPS is lost.
- [19 - Tasks & Dataview in Notes](19-task-va-dataview.md) - Automatically save checkbox changes in an Obsidian-like manner and execute actual `dataview` code blocks.

### Accounts, Branding & Configuration (System Group)

- [10 - Models & Engines](10-models-va-engine.md) - Switch between Claude Code, ChatGPT/Codex, Antigravity CLI, OpenRouter, OpenAI, Gemini, Anthropic, Groq, and Ollama without losing functionality. Configure reasoning levels and background-task models.
- [14 - Security & Accounts](14-bao-mat-tai-khoan.md) - Mandatory authentication, password management, rate limiting, and encryption of secret keys.
- [15 - Branding & Custom Domains](15-thuong-hieu-ten-mien.md) - Customize the logo and avatar, configure a custom domain, and enable HTTPS.
- [16 - `.env` Configuration](16-cau-hinh-env.md) - Reference guide to all environment variables.
- [23 - Usage: Tokens & Costs](23-muc-dung-token.md) - Track input and output tokens by day, provider, and source.

### Troubleshooting

- [17 - Troubleshooting & FAQ](17-khac-phuc-su-co.md) - Common issues and their solutions.

---

## English Documentation

**The entire documentation is available in English.** Each page includes a language-switching link directly below its title, allowing you to navigate to the corresponding page in the other language.

The English documentation index is available at [docs/en/](README.md). The repository root also contains [README.md](../../README.md), [QUICKSTART.en.md](../../QUICKSTART.en.md), [DEPLOY.en.md](../../DEPLOY.en.md), and [CONTRIBUTING.md](../../CONTRIBUTING.md). The Vietnamese version of the contribution guide is available at [i18n/vi/CONTRIBUTING.md](../../i18n/vi/CONTRIBUTING.md).

The Vietnamese documentation is the original source. When updating documentation, edit the Vietnamese version first, then update the corresponding English version to keep both versions consistent.

**The README follows the opposite convention:** Starting with version 0.66.0, the root-level `README.md` is the English version, while the Vietnamese version is located at [i18n/vi/README.md](../../i18n/vi/README.md).

To add a new language to Javis itself (not just its documentation), follow the [Guide to Adding a New Language](../../dev/them-mot-ngon-ngu.md).

---

> Documentation style guidelines: Use practical, concise, and clear English. Do not use the em dash character (U+2014). Always use a standard hyphen (`-`) instead. See [CLAUDE.md](../../CLAUDE.md) for system conventions intended for AI agents.
