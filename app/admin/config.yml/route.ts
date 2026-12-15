// The admin page's settings. The GitHub repository and sign-in come from environment variables,
// so the same code works on your computer and on the live site.
export const dynamic = 'force-dynamic';

const collections = `
collections:
  - name: work
    label: Work & projects
    label_singular: Project
    description: Products, research and films. Each one appears on the Work page and in the home page carousel.
    folder: content/work
    create: true
    slug: "{{slug}}"
    extension: md
    format: frontmatter
    sortable_fields: [order, title]
    summary: "{{order}}. {{title}} ({{area}})"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Area, name: area, widget: select, options: [Founder, Business, Academic, Creative, Studio] }
      - { label: Years, name: years, widget: string, hint: "For example 2026, 2025–26 or Ongoing" }
      - { label: Short summary, name: summary, widget: text, hint: "One or two sentences. Shown on the cards." }
      - { label: Position, name: order, widget: number, value_type: int, default: 10, hint: "Lower numbers come first" }
      - { label: Cover image, name: cover, widget: image, required: false }
      - { label: Video, name: video, widget: file, required: false, hint: "An MP4 file, ideally under 50 MB. Creative projects with a video also appear under Films on the Creative page." }
      - { label: Video still, name: poster, widget: image, required: false, hint: "The picture shown before the video plays" }
      - { label: Subtitles, name: captions, widget: file, required: false, hint: "Optional .vtt subtitle file" }
      - { label: Outside link, name: link, widget: string, required: false, hint: "For example https://dormdrop.cz" }
      - { label: Button text, name: cta, widget: string, required: false, hint: "Leave empty for 'View the project' (or 'Watch' for videos)" }
      - { label: Existing page, name: page, widget: string, required: false, hint: "Leave empty to give this project its own page. Or send the card to a page that already exists, such as /business" }
      - { label: Hide from the site, name: draft, widget: boolean, required: false, default: false }
      - { label: Write-up, name: body, widget: markdown, required: false }

  - name: essays
    label: Essays
    label_singular: Essay
    folder: content/essays
    create: true
    slug: "{{slug}}"
    extension: md
    format: frontmatter
    sortable_fields: [date, title]
    summary: "{{title}} ({{date}})"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Type, name: kind, widget: select, options: [Essay, Prologue], default: Essay }
      - { label: Date, name: date, widget: datetime, date_format: "YYYY-MM-DD", time_format: false, format: "YYYY-MM-DD", picker_utc: true, hint: "The newest essay appears on the home page" }
      - { label: Standfirst, name: dek, widget: text, hint: "The line under the title" }
      - { label: Category, name: category, widget: string, required: false, hint: "For example Literary Philosophy. Shown above the title." }
      - { label: Editorial reference, name: reference, widget: string, required: false, hint: "For example LY-L01" }
      - { label: Show the full date, name: exact_date, widget: boolean, required: false, default: false }
      - { label: Featured quotation, name: quote, widget: text, required: false, hint: "Used for the social sharing card. Also turns on the share links." }
      - { label: Search title, name: seo_title, widget: string, required: false }
      - { label: Search description, name: meta_description, widget: text, required: false }
      - { label: Card text, name: card, widget: text, required: false, hint: "Shown on the home page and in the writing list. Leave empty to use the standfirst." }
      - { label: Reading length, name: length, widget: string, required: false, hint: "For example ~1,200 words" }
      - { label: Tags, name: tags, widget: list, required: false }
      - label: Key concepts
        name: concepts
        widget: list
        required: false
        fields:
          - { label: Term, name: term, widget: string }
          - { label: Meaning, name: text, widget: text }
      - { label: Substack link, name: substack, widget: string, required: false }
      - { label: Hide from the site, name: draft, widget: boolean, required: false, default: false }
      - { label: Text, name: body, widget: markdown, hint: "A quote whose first line is in bold becomes a definition card." }

  - name: poems
    label: Poems
    label_singular: Poem
    folder: content/poems
    create: true
    slug: "{{slug}}"
    extension: md
    format: frontmatter
    sortable_fields: [number, title]
    summary: "{{number}}. {{title}}"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Number in the collection, name: number, widget: number, value_type: int }
      - { label: Subtitle, name: subtitle, widget: string, required: false }
      - { label: Date and place, name: date, widget: string, hint: "As it should read, for example: November 26, 2023 · Prague" }
      - { label: City, name: city, widget: string }
      - { label: Themes, name: themes, widget: string, required: false, hint: "For example Longing · Devotion · Intimacy" }
      - { label: Opening lines, name: excerpt, widget: text, required: false, hint: "Shown in the list. Leave empty to use the first stanza." }
      - { label: Hide from the site, name: draft, widget: boolean, required: false, default: false }
      - { label: Poem, name: body, widget: text, hint: "Line breaks are kept exactly as typed" }

  - name: settings
    label: Site settings
    editor: { preview: false }
    files:
      - name: settings
        label: Announcement bar and talks
        file: content/settings.json
        fields:
          - label: Announcement bar
            name: announcement
            widget: object
            fields:
              - { label: Show it, name: show, widget: boolean, default: true }
              - { label: Text, name: text, widget: string }
              - { label: Link text, name: linkText, widget: string, required: false }
              - { label: Link, name: link, widget: string, required: false, hint: "For example /writing" }
          - label: Talks
            name: talks
            widget: list
            required: false
            summary: "{{date}}: {{title}}"
            fields:
              - { label: Date, name: date, widget: string, hint: "As it should read, for example 17 June 2026" }
              - { label: Title, name: title, widget: string }
              - { label: Place, name: place, widget: string }
              - { label: Label, name: kind, widget: string, hint: "For example Talk, Talk · given, Webinar" }
`;

export function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const repo = process.env.DECAP_GITHUB_REPO || 'ellesjr16-a11y/letteredyoel-site';
  const branch = process.env.DECAP_GITHUB_BRANCH || 'main';
  const yml = `backend:
  name: github
  repo: ${repo}
  branch: ${branch}
  base_url: ${origin}
  auth_endpoint: api/decap/auth
local_backend: true
site_url: ${origin}
display_url: ${origin}
locale: en
media_folder: public/uploads
public_folder: /uploads
publish_mode: simple
${collections}`;
  return new Response(yml, { headers: { 'content-type': 'text/yaml; charset=utf-8', 'cache-control': 'no-store' } });
}
