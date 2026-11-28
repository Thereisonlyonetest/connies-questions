# Connie's Questions

A beginner-friendly static site with plain-English answers, a simple question form, and a gentle daily AI tip.

The site is plain HTML, one CSS file, and a little JavaScript. There is no build step. The same files can go on GitHub Pages.

## Open it on this computer

From this folder, start a simple server and open the address in a browser:

```
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## What’s included

- `index.html` — homepage, including a grid of topic tiles
- `topics.html` — landing page for all topic sections
- `tech-help.html` — phones, apps, and error messages
- `everyday-help.html` — bills, paperwork, scam texts, and other non-tech questions
- `smart-home.html` — easy home automation, plus guides in `smart-home/`
- `build-your-own-bot.html` — beginner advice on making an AI helper
- `cool-ideas.html` — fun, practical ideas, plus pages in `cool-ideas/`
- `ask.html` — question form (typed question first; topic; photo optional)
- `answers.html` — published answers, loaded from a spreadsheet or from local samples
- `tip.html` — AI tip of the day, including starter examples
- `tips.html` — searchable archive of all tips, with a “most helpful” list
- `about.html` — short story of the site
- `disclaimer.html` — terms, limits, privacy notes, and affiliate disclosure
- `answers/` — fuller starter answers, including a worked “Not Delivered” iPhone Messages example
- `images/` — a made-up, clearly labeled example picture (not a real person’s messages)
- `preview/` — earlier screenshots of the homepage and an answer page
- `config.js` — the only file you need to edit with account details and daily answer limits
- `tips.json` — tip archive data (the morning tip routine appends here)
- `sample-answers.json` — starter answer data

## Put it on GitHub Pages

The public site is [https://conniesquestions.com/](https://conniesquestions.com/). It is hosted on GitHub Pages. A `CNAME` file at the repository root points Pages to that domain. The site is served from the domain root, and the page links in this folder are relative so they work there.

If you are starting a similar project from these files:

1. Create a GitHub account with a **neutral username**. Avoid a personal name. The username can appear in a default Pages address, so keep it generic.
2. Create a new public repository and upload this folder (or push it with git).
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then save.
4. To use your own domain, add a `CNAME` file with that domain, set the same domain in the Pages settings, and point the domain’s DNS to GitHub Pages.

Before your first git commit, set the author to the site name and the GitHub **noreply** address for that account, so a personal name and email do not appear in the history:

```
git config user.name "Connie's Questions"
git config user.email "YOUR_GITHUB_USERNAME@users.noreply.github.com"
```

GitHub lists the exact noreply address in the account email settings. Use that address. Do this in this repository only (run the commands inside the project folder, without `--global`), so other projects keep their usual author.

Pages in this draft include a `noindex` tag so search engines skip them. Remove that line from each page’s `<head>` when you are ready to be found.


## Add a daily tip (morning routine)

The archive on `tips.html` is built from `tips.json`. When you add a new tip:

1. Append a new object to `tips.json`. Do not remove older tips.
2. Include these fields:
   - `id` — a short, stable slug, such as `share-a-photo-for-help`. Use lowercase letters, numbers, and hyphens. Do not reuse an id.
   - `date` — the tip date as `YYYY-MM-DD`.
   - `title` — a short, plain-English heading.
   - `text` — the tip itself, in a few short sentences.
   - `topic` — one of: `Tech Help`, `Everyday Help`, `Smart Home`, `Build Your Own Bot`, `Cool Ideas`, or `Getting Started`.
   - `source` (optional) — a URL for a source you used. You can also add `source_label` for a short, readable name, and `also` for extra `{ "url": "...", "label": "..." }` links.
   - `featured` — set this to `true` for a standout, especially helpful tip. Those appear in the “Most helpful tips” list at the top of the archive. Use `false` for ordinary daily tips.
3. Also update `tip.html` so it shows today’s tip in full, and update the tip card on `index.html` to match. The archive page will pick up the new entry from `tips.json` on its own.

Keep the tone calm and practical. Do not add personal names, addresses, or other private details.

## Connect the form, the answer list, and the newsletter

The live question form is connected (`TALLY_FORM_ID` is `EqWMd2`, at https://tally.so/r/EqWMd2). Paste any other values into `config.js`, in place of the placeholder words `SHEET_CSV_URL` and `BUTTONDOWN_USERNAME`. Until you do, the site still works: the answer list uses the local starter examples, the newsletter box does not send any email, and product buttons go to the official store.

### Question limits (`dailyAnswerCap` and `onePerEmailPerDay`)

These settings are notes for your answering routine. The static website cannot enforce them by itself.

- `dailyAnswerCap` is set to `10`. That is how many questions you aim to answer each day. The site mentions this number on the Ask page and near Ask buttons. Extra questions wait for the next batch (answers go out about two or three times a day).
- `onePerEmailPerDay` is set to `true`. Ask people to send one question per day, and in your routine keep only one question per email address each day.

If traffic grows, you can close the Tally form so it no longer accepts responses, then open it again later. Some Tally plans also let you limit how many submissions a form can take. Check Tally’s current form settings for what your plan includes.

### 1. Tally form (`TALLY_FORM_ID`)

1. Create a free form at [Tally](https://tally.so).
2. Add a required **text** or **long-text** question, labeled something like “Your question.”
3. Add a required **multiple-choice** or **dropdown** question labeled “Topic,” with these choices: Tech Help, Everyday Help, Smart Home, Build Your Own Bot, Cool Ideas, Partner or sponsor with us, and I’m not sure. (The “Partner or sponsor with us” choice replaces a public contact email: the site lists no email address at all, so sponsors reach you through this form.)
4. Add an optional **file upload** for a photo or screenshot, labeled “Add a photo or screenshot (optional).”
5. If you ask for an email, say it is only for follow-up and will not be published. The one-question-per-day limit is easier to keep if you have an email field.
6. In Tally, connect the form to Google Sheets so each response is stored in a spreadsheet.
7. Open the form’s share or embed link. The id is the short code in that link (for example, in `https://tally.so/r/AbCdEf` the id is `AbCdEf`).
8. Paste that id into `config.js` as `TALLY_FORM_ID`.

### 2. Published answers spreadsheet (`SHEET_CSV_URL`)

1. In the Google Sheet that stores answers, make a tab meant for the public list only.
2. Include columns such as `date`, `question`, and `answer`. You may also add `topic` and `link`. **Do not include an email column** on this tab (the site also skips any column named email, just in case).
3. Use **File → Share → Publish to the web**, choose that tab, and pick **CSV**.
4. Copy the published CSV link and paste it into `config.js` as `SHEET_CSV_URL`.

Answers are listed on `answers.html`. If the link is missing or the file cannot be loaded, the page shows the local starter examples instead.

### 3. Buttondown newsletter (`BUTTONDOWN_USERNAME`)

1. Create a newsletter at [Buttondown](https://buttondown.com).
2. Your username is the one in the embed-subscribe address: `https://buttondown.com/api/emails/embed-subscribe/YOUR_USERNAME`.
3. Paste that username into `config.js` as `BUTTONDOWN_USERNAME`.

The signup box on the homepage will then send addresses to Buttondown.

### 4. Product link (`AFFILIATE_MEROSS_URL`)

The Smart Home garage guide has a “Products we like” box for a Meross smart garage door opener. Paste your tracking link into `config.js` as `AFFILIATE_MEROSS_URL`. Until you do, the button goes to the [official Meross product page](https://shop.meross.com/products/smart-garage-door-opener).

Meross has its own affiliate program. You can read about it and apply on the [Meross Affiliate Program page](https://shop.meross.com/pages/meross-affiliate-program-earn-commissions-on-smart-home-tech). Applications and questions go to affiliate@meross.com. Read their current terms before you join.

You can also join [Amazon Associates](https://affiliate-program.amazon.com/) (U.S. signup starts at [associates.amazon.com/signup](https://associates.amazon.com/signup)). Amazon reviews applications and expects a public site with original content. If you use an Amazon link for the same product, paste that special link into `AFFILIATE_MEROSS_URL` instead.

The guide and the Terms &amp; Disclaimer page already include an affiliate disclosure.

## A note about the disclaimer

The Terms &amp; Disclaimer page is a plain-English starting notice. It is not a legal review.
