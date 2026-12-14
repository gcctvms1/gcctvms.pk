# Blog setup (Contentful → gcctvmspk.com/blog)

Posts are written in Contentful. Every **30 minutes** a GitHub Action
(`.github/workflows/blog-and-deploy.yml`) runs `scripts/build-blog.mjs`, which turns every
post whose **Publish Date** has arrived into a static page under `gcctvms.pk/blog/`,
commits the result, and publishes the website folder to the `live` branch, which Hostinger
deploys through its Git integration.

To post daily, write posts ahead and give each one a future Publish Date. The next
check after that time publishes it. A post must be **Published** in Contentful; drafts are not read.

## Content model

### `blogPk` ("blogPK", in the shared GCCTVMS space)

| Name | Field ID | Type | Required | Used for |
|---|---|---|---|---|
| Title (entry title) | `title` | Short text | Yes | H1 on the post page |
| Slug | `slug` | Short text | Yes | URL: `/blog/<slug>/` (lowercase-with-hyphens, unique) |
| Card Title | `cardTitle` | Short text | No | Title on the blog listing card (falls back to Title) |
| Excerpt | `excerpt` | Short text | No | Summary on the listing card |
| Cover Image | `coverImage` | Media | Yes | Top of the post and the listing card (1200x675 works best) |
| Cover Image Alt Text | `coverImageAltText` | Short text | No | Image description for accessibility and SEO |
| Publish Date | `publishDate` | Date & time | Yes | Post goes live at the first check after this time |
| Author | `author` | Short text | No | Defaults to "GCCTVMS Editorial Team" |
| Category | `category` | Short text | No | Label above the title and on the card (defaults to "Security Insights") |
| Read Time | `readTime` (or `readTimeMinutes`) | Integer | No | Minutes; calculated from the body when empty |
| Direct Answer | `directAnswer` | Long text | No | "Direct answer" box at the top of the post |
| Body | `body` | Rich text | Yes | The article (Heading 1 is shown as Heading 2) |
| CTA Heading | `ctaHeading` | Short text | No | Call-to-action box at the end (default: "Want your cameras watched live?") |
| CTA Text | `ctaText` | Short text | No | Text in that box |
| SEO Title | `seoTitle` | Short text | No | Browser tab and Google title, max 60 (default: Title + " \| GCCTVMS Pakistan") |
| Meta Description | `metaDescription` | Short text | No | Google snippet, max 160 (falls back to Excerpt) |
| Breadcrumb Label | `breadcrumbLabel` | Short text | No | Last breadcrumb item (falls back to Card Title, then Title) |
| FAQ Title | `faqTitle` | Short text | No | Heading of the FAQ block (default: "Frequently Asked Questions") |
| FAQs | `faQs` (or `faqs`) | References, many (PK FAQ) | No | FAQ block plus FAQ rich-result markup |

### `pkFaq` ("PK FAQ")

| Name | Field ID | Type | Required |
|---|---|---|---|
| Question (entry title) | `question` | Short text | Yes |
| Answer | `answer` | Long text (Rich text also works) | Yes |

The field IDs must match exactly. To create the model automatically:

```
CONTENTFUL_SPACE_ID=<space id> CONTENTFUL_MANAGEMENT_TOKEN=<CFPAT-...> node scripts/create-contentful-model.mjs
```

## Deploying to Hostinger (Git)

The `main` branch holds the website in `gcctvms.pk/` plus these scripts. The workflow copies
just the website folder to the **`live`** branch (site files at the top level), and Hostinger
deploys `live`.

1. hPanel → Websites → gcctvmspk.com → Advanced → **GIT**. Copy the **SSH key** shown there.
2. GitHub → this repo → Settings → **Deploy keys** → Add deploy key. Paste the key, give it a
   name (e.g. "Hostinger"), leave "Allow write access" **off**, and save.
3. Back in hPanel → GIT → Create a new repository:
   - Repository: `git@github.com:gcctvms1/gcctvms.pk.git`
   - Branch: `live`
   - Directory: leave empty (deploys into `public_html`). Hostinger may require the folder to be empty first.
4. Click **Auto Deployment** on the new entry and copy the webhook URL.
5. GitHub → Settings → **Webhooks** → Add webhook: paste the URL, content type
   `application/json`, "Just the push event", save.

From then on, every run of the workflow updates `live` and Hostinger deploys it automatically.

## GitHub settings (repo → Settings → Secrets and variables → Actions)

**Secrets**

| Name | Value |
|---|---|
| `CONTENTFUL_SPACE_ID` | Contentful → Settings → API keys |
| `CONTENTFUL_DELIVERY_TOKEN` | "Content Delivery API - access token" from the same API key |

**Variables** (optional)

| Name | Default | Use |
|---|---|---|
| `SITE_URL` | `https://gcctvmspk.com` | Domain used in canonical links, sitemap and structured data. |
| `LIVE_URL` | `https://gcctvmspk.com` | Where the FTP upload is served; used to check whether an upload is needed. |
| `CONTENTFUL_ENVIRONMENT` | `master` | Contentful environment. |
| `CONTENT_TYPE_ID` | `blogPk` | API identifier of the Blog Post content type, if yours is different. |
| `USE_FTP` | on when FTP secrets exist | Uploads the site over FTP using the `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` secrets (optional `FTP_SERVER_DIR`, default `public_html/`, and `FTP_PROTOCOL`). Set to `false` to turn it off. |

## Running it

- Automatic: every 30 minutes (GitHub can start scheduled runs late). It uploads only when something changed.
- Now: GitHub → Actions → "Build blog and deploy" → Run workflow.
- Any push to `main` also rebuilds the blog and updates the `live` branch.
- Optional instant publishing: add a Contentful webhook (Settings → Webhooks) on Entry publish/unpublish that POSTs to
  `https://api.github.com/repos/gcctvms1/gcctvms.pk/dispatches` with body `{"event_type":"contentful-publish"}`,
  header `Accept: application/vnd.github+json` and `Authorization: Bearer <GitHub token with repo access>`.

## Testing locally without Contentful

```
SITE_DIR=gcctvms.pk node scripts/build-blog.mjs --mock path/to/sample-response.json
```

Do not edit the `<!-- BLOG:LIST:START -->` / `<!-- BLOG:LIST:END -->` markers in `gcctvms.pk/blog/index.html`;
the build rewrites the post listing between them.
