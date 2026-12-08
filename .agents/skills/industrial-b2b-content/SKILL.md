---
name: industrial-b2b-content
description: Enforce Malaysian B2B industrial copywriting, factual specification discipline, anti-AI-tells rules, and centralised placeholder standards when editing pages, equipment data, or FAQs in this repository.
---

# Industrial B2B Content Standard

Use this skill whenever adding or revising copy, equipment specifications, service descriptions, or FAQs in `heavy-forklift-rental`.

## Core Rules
1. **Language & Tone:** Natural Malaysian British English (*tonnes*, *tyres*, *specialising*, *enquire*, *warehousing*). Direct, practical tone tailored to factory managers, logistics planners, and procurement leads.
2. **Zero Fabricated Facts:** Never invent company names, SSM numbers, founding years, forklift brands/models, load centres, lift heights, warehouse sizes, prices, or customer testimonials. Pull all facts from `src/data/company.ts`, `src/data/equipment.ts`, and `src/data/services.ts`.
3. **Banned Phrases & AI Tells:**
   - Avoid superlatives without proof: *best*, *#1*, *unbeatable*, *world-class*, *guaranteed availability*, *nationwide*, *24/7*.
   - Avoid AI sentence patterns: *"It's not just X, it's Y"*, *"No X, no Y, no Z"*, *"Whether you're X or Y"*, *"empower"*, *"seamless"*, *"elevate"*.
4. **Forklift Sizing Caveat:** Any mention of rated capacity (6T, 8T, 10T, 15T) must remind buyers that actual unit selection depends on load dimensions, load centre, lifting height, and site conditions.
5. **WhatsApp & Call CTAs:** Every service section must include a direct `tel:` or prefilled `wa.me` CTA routed to the corresponding department key in `src/data/company.ts`.
