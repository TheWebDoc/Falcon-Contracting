# December website revision: launch requirements

These revisions are staged in Replit for review, not published to Netlify. The three client briefs are the source of approved copy and layout requirements. Individual division/service page redesigns remain out of scope.

## Estimate collection

- Keep Netlify form detection enabled and retain the existing **project-inquiry** form. Do not delete/recreate it or remove historical submissions.
- The central estimate form is on the homepage at `/#estimate`. Other pages direct visitors there and can carry category/service selections.
- The form includes all requested required and optional fields. Photo/plan attachments are restricted in the browser to one JPG, PNG, WebP or PDF, maximum 7 MB, leaving space below Netlify's documented 8 MB entire-request limit. Browser checks are not a substitute for backend security controls.
- Netlify documents a 30-second upload timeout. The form retains input and explains uncertainty when acceptance cannot be confirmed. Preview submissions are intentionally blocked rather than pretending to deliver leads.
- Ordinary Netlify upload links appear in submission records, notifications and exports. Do not use this for sensitive personal files without additional security configuration. Confirm the file handling/privacy policy before launch. Netlify recommends additional protection for uploads containing personal information.
- In Netlify **Forms → Submission notifications**, verify that **info@falconcontractinginc.com** receives notifications for **project-inquiry**. The recipient might need to accept Netlify's confirmation email.
- Test a submission and attachment on a Netlify deploy preview before replacing production. Check stored fields, attachment link, notification delivery, success redirect, and a failure case.

## Automatic customer confirmation email: not activated

Static website files cannot send authenticated email. Netlify's standard notification settings send to configured recipients; they are not a dynamic customer autoresponder.

An approved email provider or existing automation is needed, triggered by a verified Netlify form submission (for example, a form-triggered function, webhook automation, Zapier or n8n). Configure secrets only in the relevant provider's secret settings, never in frontend source. Deduplicate using the Netlify submission ID, validate webhook authenticity and prevent arbitrary public email sending. No provider has been purchased or connected by this revision.

Approved email:

**Subject:** We received your estimate request | Falcon Contracting Inc.

Thank you for contacting Falcon Contracting. We have received your project inquiry and will be in touch within one business day to discuss your requirements and next steps. If you have any questions in the meantime, please call 587-435-7321. We look forward to discussing your project.

Falcon Contracting Inc.

## Analytics and consent: account configuration required

- Website engagement events are separate from the single `falcon_estimate_success` event emitted only after a successful form POST. Refreshing or directly visiting the thank-you page does not emit another lead.
- Configure consent-aware GA4, Google Ads and Meta tags against that success event in the owner's tag manager. Supply actual destination IDs and Google Ads conversion labels through the owner's analytics setup; no invented IDs or automatic paid account changes.
- Map the submission ID to the appropriate deduplication/event/transaction identifier for each platform. Do not mark generic clicks, the old generic conversion event, or thank-you page views as leads.
- Verify event delivery once in the real platform debuggers with approved consent before launch. Email, phone, names, description and file names are not included in the website's analytics success payload.
- Originating page and campaign parameters accompany the submitted lead. They are retained in session storage through internal form navigation. Confirm the site's privacy and cookie/consent requirements with the owner.

## Reviews, legal links and photographs

- Retain the existing isolated Elfsight review integration. Verify plan support for the requested homepage carousel and compact About layout in the owner's Elfsight account; do not invent a star rating, review count or customer quote.
- Confirm the real Google Business Profile/review-writing destinations and Instagram/Facebook URLs before adding any unverified links.
- Privacy Policy and Terms of Use require owner-approved content and real destinations. Do not publish invented legal policies.
- Use actual Falcon project photos. A Calgary skyline photograph needs usage rights; a project-photo substitution must be disclosed if used.
- The About Us community section currently uses an actual Falcon front-landscaping photo instead of an unlicensed skyline photo.
- Two approved service labels currently use the closest existing destinations, pending owner approval: Garage Finishing → `/services/garage-renovations`; Complete Landscaping → `/services/landscaping`.
- The subsequent Home Renovations division brief requires a separate Full Home Renovations destination. The existing detailed renovation content is preserved at `/services/full-home-renovations`, while `/services/home-renovations` remains the division overview. Review this URL mapping with the owner.
- The About Us review section currently retains the full real Elfsight widget; a true compact 2–3-review layout remains an external configuration requirement. The existing Google review search link is retained, not presented as a verified direct review-writing link.
- During the December 4 preview browser check, Elfsight reported `APP_VIEWS_LIMIT_REACHED`. Check the existing account's usage/plan before launch; no upgrade was purchased and the integration was not disabled.

## Factual claims and approval

- All licensing, insurance, warranty and documentation-availability statements in the supplied copy require the client's verification before publication.
- Do not imply that a prepaid contracting licence is currently held.
- Confirm the one-business-day response commitment and the warranty's applicable terms.
- Obtain approval of the homepage, About Us, Services Overview and any disclosed deviations before production deployment.
- Preserve the existing production deployment as a rollback option.

## Potential recurring costs

No paid service or plan upgrade is authorized by this work.

Netlify's current documentation says Forms are free and unlimited on credit-based plans; legacy plans meter verified submissions and file storage and can incur additional usage charges. The actual site's plan and usage must be checked in its dashboard. Customer email automation and different Elfsight layouts may have separate provider costs; these cannot be quoted accurately without the selected provider/plan and owner account access.

## Official references checked

- https://docs.netlify.com/manage/forms/setup/
- https://docs.netlify.com/manage/forms/notifications/
- https://docs.netlify.com/manage/forms/submissions/
- https://docs.netlify.com/manage/forms/usage-and-billing/

## Preview verification completed

- TypeScript check and full static Netlify build passed.
- All 90 previously built pages remained present with their existing title, meta description and canonical values unchanged.
- Static checks passed for the new pages' internal links and images, four division anchors, fifteen service links, ten homepage FAQs, ten Services Overview FAQs and their matching structured data.
- The homepage contains the central estimate form after the FAQs. About Us and Services Overview do not contain duplicate visible forms.
- The thank-you page is excluded from the XML sitemap and marked noindex; simply visiting or refreshing it does not fire a lead event.
- Desktop screenshots of Home and About and a mobile Services screenshot rendered successfully.
- The mobile browser journey verified required-field validation, category-dependent choices, retained input after a preview-blocked submission, originating-page/campaign attribution and zero success-lead events on the blocked submission.
- A focused browser recheck confirmed that direct links and kitchen-page CTAs preselect both category and specific service, and the mobile menu estimate CTA closes the menu without clearing existing selections.
- Actual Netlify submission receipt, attachment handling, company notification emails, automatic customer confirmations and platform conversion delivery were NOT verified from this Replit preview. These remain launch requirements.

## Home Renovations division overview: subsequent brief

- The December 4 Home Renovations brief supplies the nine-section Template B design. It is implemented at the existing `/services/home-renovations` URL; the other three division pages await their own briefs and have not been restyled.
- The new reusable division layout includes the single-photo hybrid hero, five icon anchor links, alternating service sections, process, ten FAQs and closing estimate section. The mobile ordering, sticky-header offsets, reduced-motion behavior and focus handling are implemented.
- The supplied page title is retained and its meta description is updated exactly as requested. Static HTML includes all copy and FAQ answers, FAQ schema, service schema and breadcrumbs. Full Home Renovations links to the preserved detail content rather than looping back to the overview.
- Hero, process and closing estimate links preselect an editable **Home Renovations** category in the existing central form. They do not emit successful-lead events. No new form backend, autoresponder or advertising account configuration was introduced.
- The five service descriptions and capability lists are the supplied copy, not a confirmation that the owner has approved sections 4–6. Obtain that approval and verify the minimum three-year workmanship warranty and current credentials before publishing.
- All six photographs are existing actual Falcon project WebP assets. Review their selection and crops with the owner. Some supplied photographs are lower-resolution or less polished than professional architectural photography; no stock or generated project images were substituted.
- Keyword targeting separates the broad division overview from kitchen, bathroom, whole-home, wall-removal and addition detail pages. Actual search demand and rankings have not been measured; that requires a keyword-data source or owner-authorized Search Console data. No search-volume claims are made.
- TypeScript and static production build passed. Automated checks cover all nine sections, all five service anchors/destinations, six project photos, three category-preselected estimate links, ten crawlable FAQs and matching structured data, canonical/title/description, both sitemaps and image/internal-link resolution.
- The browser journey passed at desktop (1440), tablet (820) and mobile (402) widths: no horizontal overflow, correct image/content ordering, mobile capability and button layouts, working keyboard anchor navigation below the sticky header, all five service destinations, and multi-open FAQs with labelled controls/panels.
- The process estimate button was exercised end-to-end to the central form: category preselection remained editable, Specific Service remained blank, source page and campaign attribution were retained, and no successful-lead event was emitted. The other two overview estimate buttons share the same component and destination and were checked statically rather than clicked separately.
- Reduced-motion handling was checked in source, not successfully emulated in the browser. Accessibility checks covered semantics, focus, labels, keyboard interaction and contrast-safe FAQ text; they are not a real screen-reader certification. Live form submission, email delivery and advertising-platform deduplication remain unverified as described above.

## Basement Development division overview: subsequent brief

- The December 4 Basement Development brief supplies the seven-section Template B design. It is implemented at the existing `/services/basement-development` URL (and `/portfolio/basement-development`); the remaining two division pages (Detached Garages and Landscaping & Outdoor Living) await their own briefs and have not been restyled.
- The reusable division layout now supports dynamic desktop column counts for the hero service navigation (three equal columns on desktop, two columns with the third centered on mobile), with smooth anchor scrolling below the sticky header and accessible labels.
- The three service sections link to the preserved existing service URLs: Basement Finishing (`/services/basement-finishing`), Basement Renovations (`/services/basement-renovations`), and Legal Secondary Suites (`/services/secondary-suites`).
- SEO title (`Basement Development Calgary | Falcon Contracting Inc.`), meta description, canonical URL, BreadcrumbList, Service schema, and FAQPage schema (all ten FAQs in crawlable static HTML) are implemented and verified.
- Hero, process, and closing estimate buttons link to the central homepage form with editable **Basement Development** category preselection (`/?category=Basement%20Development#estimate`), preserving originating page and campaign attribution without emitting premature lead events.
- Four existing actual Falcon basement/suite project WebP photographs are used; review photo selection, crops, permit/code statements, and the minimum three-year workmanship warranty terms with the owner before publishing.

## Detached Garages division overview: subsequent brief

- The December 4 Detached Garages brief supplies the six-section Template B design. It is implemented at the existing `/services/garages` URL (and `/detached-garage-calgary`); the final division page (Landscaping & Outdoor Living) awaits its own brief and has not been restyled.
- The hero displays two equal gold icon jump links in a single row on both desktop and mobile, smooth-scrolling below the sticky header to Detached Garage Construction (`#detached-garage-construction`) and Garage Finishing (`#garage-finishing`).
- The two service sections link to the preserved existing service URLs: Detached Garage Construction (`/services/detached-garage-builds`) and Garage Finishing (`/services/garage-renovations`).
- SEO title (`Detached Garage Builders Calgary | Falcon Contracting Inc.`), meta description, canonical URL, BreadcrumbList, Service schema, and FAQPage schema (all ten FAQs in crawlable static HTML) are implemented and verified.
- Hero, process, and closing estimate buttons link to the central homepage form with editable **Detached Garages** category preselection (`/?category=Detached%20Garages#estimate`), preserving originating page and campaign attribution without emitting premature lead events.
- Three existing actual Falcon garage project WebP photographs are used; review photo selection, crops, Calgary permit/code statements, and the minimum three-year workmanship warranty terms with the owner before publishing.

## Landscaping & Outdoor Living division overview: final Template B brief

- The December 4 Landscaping & Outdoor Living brief supplies the nine-section Template B design, completing all four division overview pages. It is implemented at the existing `/services/landscaping` URL (and `/landscaping-service`).
- To prevent the Complete Landscaping CTA from looping back to the overview, the existing detailed landscaping content is preserved at `/services/complete-landscaping` (mirroring `/services/full-home-renovations`) and included in both HTML and XML sitemaps. Review this URL mapping with the owner.
- The five service sections link to Deck Construction (`/services/deck-building`), Fence Construction (`/services/fence-installations`), Patios & Paving Stones (`/services/paving-stones`), Retaining Walls (`/services/retaining-walls`), and Complete Landscaping (`/services/complete-landscaping`).
- SEO title (`Landscaping & Outdoor Living Calgary | Falcon Contracting Inc.`), meta description, canonical URL, BreadcrumbList, Service schema, and FAQPage schema (all ten FAQs in crawlable static HTML) are implemented and verified.
- Hero, process, and closing estimate buttons link to the central homepage form with editable **Landscaping & Outdoor Living** category preselection (`/?category=Landscaping%20%26%20Outdoor%20Living#estimate`), preserving originating page and campaign attribution without emitting premature lead events.
- Six existing actual Falcon outdoor project WebP photographs are used (Retaining Walls uses the closest existing timber garden retaining-wall photo in the library; confirm if a dedicated concrete block wall photo should be swapped in). Confirm expanded copy and capabilities (including cedar fencing, paving stone driveways, timber walls, planting, and irrigation), Calgary municipal requirements, and warranty exclusions for living materials and natural movement before publishing.

## Home Renovations individual service pages (Template C)

- All five Home Renovations individual service pages now use the standardized four-section Template C layout (Hero, Description & 10 Capabilities, Our Past Projects carousel with full-screen lightbox, and Get a Free Estimate CTA) with no process, FAQ, or review sections:
  - Kitchen Renovations (`/services/kitchen-renovations`, alias `/portfolio/kitchen-renovation`)
  - Bathroom Renovations (`/services/bathroom-renovations`, alias `/portfolio/bathroom-renovation`)
  - Full Home Renovations (`/services/full-home-renovations`)
  - Load-Bearing Wall Removal (`/services/load-bearing-wall-removal`, alias `/portfolio/load-bearing-wall-removal`)
  - Home Additions (`/services/home-additions`, alias `/portfolio/house-addition`)
- Every page has unique title, meta description, self-referencing canonical, unique actual project WebP Open Graph image, four-level `BreadcrumbList` (`Home / Services / Home Renovations / [Service]`), `Service` schema (`Calgary, Alberta, Canada`), and no `FAQPage` schema.
- Both hero and closing estimate CTAs preselect **Home Renovations** and the specific service (`/?category=Home%20Renovations&service=...#estimate`), editable by the user, preserving attribution and UTM parameters.
- Before publishing, confirm photo assignments/rights, advertised capabilities, contextual anchor links, and engineering/permit statements with the owner and SEO team.

## Basement Development individual service pages (Template C)

- All three Basement Development individual service pages now use the standardized four-section Template C layout (no process, FAQ, or review sections):
  - Basement Finishing (`/services/basement-finishing`)
  - Basement Renovations (`/services/basement-renovations`)
  - Legal Secondary Suites (`/services/secondary-suites`)
- Every page has unique title, meta description, self-referencing canonical, unique actual project WebP Open Graph image, four-level `BreadcrumbList` (`Home / Services / Basement Development / [Service]`), `Service` schema (`Calgary, Alberta, Canada`), and no `FAQPage` schema.
- Both hero and closing estimate CTAs preselect **Basement Development** and the specific service (`/?category=Basement%20Development&service=...#estimate`), editable by the user, preserving attribution and UTM parameters.
- Before publishing, confirm photo assignments/rights (including adding authentic before/after pairs for Basement Renovations or separate-entrance/egress photos for Legal Secondary Suites if available), advertised capabilities, current Calgary secondary-suite regulatory/permit requirements, and keyword differentiation with the owner and SEO team.

## Detached Garages individual service pages (Template C) & Template B title revision

- Updated the Detached Garages Overview (`/services/garages`) SEO title to `Detached Garages & Finishing Calgary | Falcon Contracting Inc.` to differentiate it from the construction page.
- Both Detached Garages individual service pages now use the standardized four-section Template C layout (no process, FAQ, or review sections):
  - Detached Garage Construction (`/services/detached-garage-builds`, alias `/portfolio/detached-garage-portfolio`) — SEO title `Detached Garage Builders Calgary | Falcon Contracting Inc.`
  - Garage Finishing (`/services/garage-renovations`) — SEO title `Garage Finishing Calgary | Falcon Contracting Inc.`, positioned for both attached and detached residential garages
- Every page has unique title, meta description, self-referencing canonical, unique actual project WebP Open Graph image, four-level `BreadcrumbList` (`Home / Services / Detached Garages / [Service]`), `Service` schema (`Calgary, Alberta, Canada`), and no `FAQPage` schema.
- Both hero and closing estimate CTAs preselect **Detached Garages** and the specific service (`/?category=Detached%20Garages&service=...#estimate`), editable by the user, preserving attribution and UTM parameters.
- Before publishing, confirm photo assignments/rights (Garage Finishing currently shows 2 existing interior photos — framing and taped drywall/shelving — until insulation, painting, heating, or epoxy floor photos are supplied), advertised capabilities, and keyword differentiation across all three garage pages with the owner and SEO team.

## Our Projects page (`/gallery`, Phase 4)

- Renamed and redesigned the Gallery page as **Our Projects** while preserving the existing `/gallery` URL (and `/projects` alias), standard header (`Our Projects` active), and standard footer.
- Implemented compact dark charcoal text-only hero (`Home / Our Projects`, `OUR WORK SPEAKS FOR ITSELF`, `Our Projects`, `Built with Precision. Designed to Last.`, approved description), five main division filter controls (`All Projects`, `Home Renovations`, `Basement Development`, `Detached Garages`, `Landscaping & Outdoor Living`) with gold icons and mobile full-width All Projects + 2x2 grid, shareable `?category=...` query parameters with browser back/forward restoration, uniform 4/3/2-column 4:3 thumbnail grid with hover zoom & magnifying icon (no visible captions or project cards), 24-photo Load More batching, deduplicated multi-category catalog, accessible full-screen lightbox preserving original proportions with swipe/keyboard/focus/scroll restoration, and dark charcoal closing Estimate CTA with division-only preselection (no preselection on All Projects) and click-to-call phone link.
- Added `CollectionPage` + `BreadcrumbList` JSON-LD structured data, representative actual Falcon project WebP `og:image`, and updated division/service `View Our Projects` / `View All Projects` links to preselect their corresponding main division.
- **Gallery administration infrastructure pending owner decision**: the live site is currently a static Vite build on Netlify (`netlify.toml`) with no backend CMS or media server. Gallery photo data is structured in a CMS-ready module (`src/data/ourProjectsGallery.ts`); confirm the preferred administration approach (e.g., free Git-backed Decap/Sveltia CMS on Netlify vs. cloud media CMS) and any cost/access preferences before implementing the admin UI.

## Landscaping & Outdoor Living individual service pages (Template C — Phase C4)

- All five Landscaping & Outdoor Living individual service pages now use the standardized four-section Template C layout (no process, FAQ, or review sections), completing all 15 Template C individual service pages across all four divisions:
  - Deck Construction (`/services/deck-building`, alias `/portfolio/deck`) — SEO title `Deck Builders Calgary | Falcon Contracting Inc.`
  - Fence Construction (`/services/fence-installations`, alias `/portfolio/fence`) — SEO title `Fence Builders Calgary | Falcon Contracting Inc.`
  - Patios & Paving Stones (`/services/paving-stones`, alias `/portfolio/paving-stone`) — SEO title `Paving Stone Contractors Calgary | Falcon Contracting Inc.`
  - Retaining Walls (`/services/retaining-walls`, alias `/portfolio/retaining-wall`) — SEO title `Retaining Wall Contractors Calgary | Falcon Contracting Inc.`
  - Complete Landscaping (`/services/complete-landscaping`) — SEO title `Landscape Construction Calgary | Falcon Contracting Inc.`
- Retained the Landscaping & Outdoor Living Overview (Template B) SEO title (`Landscaping & Outdoor Living Calgary | Falcon Contracting Inc.`).
- Every page has unique title, meta description, self-referencing canonical, unique actual project WebP Open Graph image, four-level `BreadcrumbList` (`Home / Services / Landscaping & Outdoor Living / [Service]`), `Service` schema (`Calgary, Alberta, Canada`), no `FAQPage` schema, division-preselected `/gallery?category=landscaping` links, and editable `Landscaping & Outdoor Living` + specific service estimate preselection.
- **Review hold noted in brief**: Deck Construction, Fence Construction, and Patios & Paving Stones use the reconstructed scope drafts supplied in the brief; confirm final copy, Shaheen's curated photo placements, and SEO refinements before publishing.








