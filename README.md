# GTM SEO Bridge for Sanity CMS 🌉

A lightweight, secure bridge script that connects your local AI Agents (like Claude Code, Cursor, or AntiGravity) directly to your Sanity CMS.

## Why this exists
Stop paying for generic "AI Marketing SaaS" wrappers that dilute your brand voice and force you to copy-paste generated content. With this script, your local AI Agent can locally research, generate, format, and push completely customized SEO articles directly into your CMS as Drafts. 

## Features
- **Local Context**: Keep your AI Agent in your workspace so it knows your codebase and brand natively.
- **Bilingual Support**: Formats English and Dutch content simultaneously into Sanity's complex \`block\` array schema.
- **Zero Copy-Paste**: Pushes the generated markdown/JSON payload directly to Sanity using \`@sanity/client\`.

## Prerequisites
- A Sanity.io project.
- A local AI Assistant capable of generating JSON and executing CLI scripts (AntiGravity, Cursor, Claude Code, etc).
- Node.js installed locally.

## Setup Instructions
1. Install the Sanity Client in your local CMS or website repository:
   \`npm install @sanity/client\`
2. Save \`push-seo-post.mjs\` in your \`scripts/\` folder.
3. Make it executable:
   \`chmod +x scripts/push-seo-post.mjs\`
4. Set your Sanity Provider Token using your environment:
   \`export SANITY_API_TOKEN="your_token_here"\`

## The Master Prompt
Feed this exact Master Prompt to your local AI Agent to generate the correct JSON payload for the bridge script:

\`\`\`text
You are an expert SEO copywriter and marketing strategist for my brand. 
Your goal is to write a highly-optimized, bilingual (English and Dutch) blog post about the following topic:
[INSERT TOPIC/KEYWORD HERE]

MANDATORY RULES:
1. Brand Voice: Warm, empowering, and educational.
2. Bilingual: You must generate the exact same content in both English and Dutch.
3. Formatting: Use clear markdown headers (## and ###), short paragraphs, and highly actionable tips.

YOUR OUTPUT MUST BE EXCLUSIVELY VALID JSON MATCHING THIS EXACT SCHEMA FOR MY CMS:
{
  "title": "Engaging Title in English",
  "titleNl": "Engaging Title in Dutch",
  "excerpt": "Short 2-sentence excerpt in English",
  "excerptNl": "Short 2-sentence excerpt in Dutch",
  "seoTitle": "SEO Title EN (max 60 chars)",
  "seoTitleNl": "SEO Title NL (max 60 chars)",
  "seoDesc": "SEO Meta Description EN (max 160 chars)",
  "seoDescNl": "SEO Meta Description NL (max 160 chars)",
  "pillar": "education",
  "bodyText": "The full blog post in English, formatted purely with markdown headers",
  "bodyTextNl": "The full blog post in Dutch, formatted purely with markdown headers"
}

Do not include any conversational text outside of the JSON object. Just return the raw JSON payload.
\`\`\`

## The Execution Commands
Once the AI generates the JSON, simply tell it:
> "Save this output specifically to \`/tmp/seo-post.json\` and run \`node scripts/push-seo-post.mjs /tmp/seo-post.json\`."

It will handle the upload automatically. Go to your Sanity Studio and add your Cover Image!
