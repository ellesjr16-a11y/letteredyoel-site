# Updating your website

Once the site is live, go to **letteredyoel.com/admin** and sign in with GitHub. Then:

| To… | Open | Then |
|---|---|---|
| Post a project or a film | **Work & projects** → New Project | Add a title, area, years and summary. Upload a cover image or a video. Write it up if you like. Press **Publish**. |
| Publish an essay | **Essays** → New Essay | The newest essay appears on the home page automatically. |
| Add a poem | **Poems** → New Poem | Give it the next number. Line breaks stay exactly as you type them. |
| Add a talk, or change the bar at the top of the site | **Site settings** | Edit, then **Publish**. |

The site updates itself about a minute after you press Publish. You don't need any code.

**Where things show up**
- Projects appear on the **Work** page and in the "What I have built and studied" carousel on the home page, ordered by *Position* (lower numbers come first).
- A **Creative** project with a video also appears under **Films** on the Creative page.
- A project gets its own page unless you fill in *Existing page*. For example, the DormDrop card points to the Next Room case study.
- To take something down without deleting it, tick **Hide from the site**.

**Videos (no ads, no tracking)**
- Videos play in the browser's own player, so there are no ads, logos or "watch next" suggestions.
- Upload **MP4** files, ideally **under 50 MB**. For longer films, shrink them first with the free app HandBrake (preset "Fast 1080p30"). Anything much bigger than about 100 MB should go on Vimeo or Bunny Stream instead; ask Claude to add that when you need it.
- Add a *Video still* so visitors see a picture before pressing play. You can also add a *.vtt* subtitle file.

**In essays:** a quote whose first line is in **bold** becomes a definition card, like "Semantic drift" in the Prologue.

---

## One-time setup (when the site goes live)

1. The code lives at github.com/ellesjr16-a11y/letteredyoel-site.
2. Import that repository into Vercel and point the domain letteredyoel.com at it.
3. On GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - Homepage URL: `https://letteredyoel.com`
   - Authorization callback URL: `https://letteredyoel.com/api/decap/callback`
4. In Vercel, go to **Project → Settings → Environment Variables** and add:
   - `GITHUB_CLIENT_ID`: from the OAuth app
   - `GITHUB_CLIENT_SECRET`: from the OAuth app (keep it secret)
5. Redeploy, then open letteredyoel.com/admin and press **Login with GitHub**.

Only people with write access to the GitHub repository can sign in, which means only you unless you add someone.

**Editing on your own computer (optional):** run `npm run dev`, and in a second terminal run `npx decap-server`. Open http://localhost:3100/admin. Your changes are saved straight into the files in `content/`.
