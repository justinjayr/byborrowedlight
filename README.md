# By Borrowed Light

## Run it on your computer
    npm install
    npm run dev          # http://localhost:4321 (drafts are visible here)

## Write an essay
Add a Markdown file to `src/content/essays/`. The file name becomes the web address.

    ---
    title: "Title"
    date: 2027-01-01
    summary: "One line for the home page."
    draft: false
    ---

## Put it online (one time)
1. Create an empty repository on GitHub, then in this folder:

        git init -b main
        git add .
        git commit -m "First light"
        git remote add origin <your repository address>
        git push -u origin main

2. In the Cloudflare dashboard, under Workers & Pages, create an application by importing that repository.
   - Build command: `npx astro build`
   - Deploy command: `npx wrangler deploy`
3. In the new Worker's settings, add `byborrowedlight.com` as a custom domain.

After that, every `git push` publishes.

## Header photo
Save a photo as `public/hero.jpg` to show it behind the quote on the home page. Change the quote in `src/site.ts`.

## Turn on email
Create a Buttondown account, then put your username in `src/site.ts`.
