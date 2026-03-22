import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { brandName, influencerName, platform, deliverableType, compensation, usageRights, exclusivityPeriod, campaignDuration, FTCCompliant } = await req.json();
    if (!brandName?.trim() || !influencerName?.trim()) return NextResponse.json({ error: "Brand name and influencer name are required." }, { status: 400 });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert influencer marketing attorney and campaign manager. Generate comprehensive, legally-sound influencer partnership contracts." },
        { role: "user", content: `Generate a comprehensive influencer partnership contract/agreement.

**Brand Name:** ${brandName || "Brand Inc."}
**Influencer Name:** ${influencerName || "Creator Name"}
**Platform:** ${platform || "Instagram"}
**Deliverable Type:** ${deliverableType || "Sponsored post / Reel"}
**Compensation:** ${compensation || "$2,500 + product"}
**Usage Rights:** ${usageRights || "Brand rights for 6 months"}
**Exclusivity Period:** ${exclusivityPeriod || "No exclusivity"}
**Campaign Duration:** ${campaignDuration || "4 weeks"}
**FTC Compliant:** ${FTCCompliant || "Yes - disclosure required"}

Generate:

## Contract Title & Parties
Formal contract title and party identification (brand entity, influencer entity).

## Scope of Partnership
Detailed description of deliverables, posting requirements, and content guidelines.

## Compensation & Payment Terms
Payment amount, timing, method, product shipment details, and any performance bonuses.

## Content Requirements
- Number of posts/revisions allowed
- Approval process and timeline
- Caption requirements and must-include elements
- Minimum posting time before post goes live

## Usage Rights & License Grant
${usageRights || "6 months"} rights for brand to use content. Scope of licensed uses (ads, website, paid social).

## Exclusivity Terms
${exclusivityPeriod || "No exclusivity"} - specify competitor restrictions.

## FTC/Disclosure Requirements
Required #ad #sponsored hashtag disclosure language and placement.

## Intellectual Property
Who owns the content, IP warranties, and moral rights waivers.

## Confidentiality
Campaign details confidentiality terms.

## Termination Clauses
Termination for cause and convenience provisions.

## Liability & Indemnification
Standard indemnification language.

## Governing Law
Applicable jurisdiction.

## Signature Block
Both parties' signature lines.

Format with ### headers. This is a formal legal document - be thorough and professional.` },
      ],
      max_tokens: 3000, temperature: 0.6,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch (err) { console.error(err); return NextResponse.json({ error: "Generation failed." }, { status: 500 }); }
}
