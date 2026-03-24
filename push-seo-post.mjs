#!/usr/bin/env node

import fs from 'fs';
import { createClient } from '@sanity/client';

const filePath = process.argv[2];

if (!filePath || !fs.existsSync(filePath)) {
    console.error("❌ Usage: SANITY_API_TOKEN=<token> node scripts/push-seo-post.mjs <path-to-post-json>");
    process.exit(1);
}

const client = createClient({
    projectId: "viv277so",
    dataset: "production",
    apiVersion: "2024-01-01",
    token: process.env.SANITY_API_TOKEN,
    useCdn: false,
});

if (!process.env.SANITY_API_TOKEN) {
    console.error("❌ Missing SANITY_API_TOKEN. Set it as an environment variable.");
    process.exit(1);
}

const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// Convert to portable text blocks
const toBlocks = (text) => {
    return text.split('\\n\\n').filter(Boolean).map(paragraph => {
        const cleaned = paragraph.trim();
        if (cleaned.startsWith('### ')) {
            return { _type: 'block', style: 'h3', children: [{ _type: 'span', text: cleaned.replace('### ', '') }] };
        } else if (cleaned.startsWith('## ')) {
            return { _type: 'block', style: 'h2', children: [{ _type: 'span', text: cleaned.replace('## ', '') }] };
        } else {
            return { _type: 'block', style: 'normal', children: [{ _type: 'span', text: cleaned }] };
        }
    });
};

const slugStr = content.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const doc = {
    _type: 'post',
    _id: \`drafts.post-\${Date.now()}\`,
    title: content.title,
    titleNl: content.titleNl,
    excerpt: content.excerpt,
    excerptNl: content.excerptNl,
    slug: { _type: 'slug', current: slugStr },
    author: "AntiGravity AI",
    publishedAt: new Date().toISOString(),
    pillar: content.pillar || "education",
    seo: {
        _type: 'object',
        metaTitle: content.seoTitle,
        metaTitleNl: content.seoTitleNl,
        metaDescription: content.seoDesc,
        metaDescriptionNl: content.seoDescNl
    },
    body: toBlocks(content.bodyText),
    bodyNl: toBlocks(content.bodyTextNl)
};

async function pushToSanity() {
    try {
        console.log(\`🚀 Pushing "\${content.title}" to Sanity Studio...\`);
        const response = await client.create(doc);
        console.log(\`✅ Success! Draft created with ID: \${response._id}\`);
        console.log(\`Open https://viv277so.sanity.studio to review and add a Cover Image.\`);
    } catch (err) {
        console.error(\`❌ Failed to push to Sanity:\`, err.message);
    }
}

pushToSanity();
