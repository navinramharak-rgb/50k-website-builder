# Setup and Deploy: Beginner Playbook

No experience needed. Your site is plain HTML, CSS, and JavaScript, which means no servers, no databases, and no build step. Any static host can serve it, and you can preview it on your own computer in a minute. This page walks you from a folder of files to a live website.

---

## 1. What a project folder looks like

Every site this plugin builds is one folder with the same simple shape:

```
your-site/
  index.html        the page itself
  css/
    style.css        all the styling
  js/
    main.js          all the animation
  assets/            your images and videos live here
    hero.mp4
    hero.webm
    poster.jpg
    p1.jpg ... p4.jpg
```

`index.html` is the page. It loads `css/style.css` for the look and `js/main.js` for the motion, and it points at the images and videos in `assets/`. That is the whole thing. You do not need to understand the code to run it or put it online.

## 2. Start from the starter template

Inside this plugin there is a working starter site at `skills/build-premium-site/assets/starter-template/`. It already carries a full example brand (a fictional company called VANTA) so every animation runs and you can study it.

The easy way: just tell the assistant what your brand is and ask it to build your site. It will copy the starter and re-brand everything (copy, colors, fonts, the wordmark, the images) to you. You do not edit the code by hand.

If you want to do it yourself: copy the `starter-template` folder, rename it to your project (for example `my-site`), fill in `BRAND-TEMPLATE.md`, drop your images and videos into `assets/` with the filenames above, and ask the assistant to re-brand the copy.

## 3. Preview it locally (see it move before it goes live)

Always look at the site on your own machine first. Opening `index.html` by double-clicking gives a rough look, but fonts and video behave more like the real thing through a tiny local web server.

The easiest way: ask the assistant to "start a local preview server and give me the link," then click the link it returns.

The manual way (optional): open your computer's terminal, go into the site folder, and start Python's built-in server.

On a Mac (you can drag the folder into the Terminal window to paste its path):

```
cd ~/Downloads/my-site
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. On Windows, install Python from python.org first, then run the same two commands in PowerShell. To stop the server, press Ctrl+C.

Scroll the whole page down and back up. Then narrow the browser window (or use the phone view in the browser's developer tools) and do it again. This is how you catch anything that looks off before anyone else sees it.

## 4. Where images and video go, and keeping them small

Put every image and video in the `assets/` folder and refer to them as `assets/your-file.jpg` in the page. Two rules keep the site fast and prevent it from breaking later:

- **Keep files small.** Aim for the hero video under about 5MB, and save photos as quality-80 JPGs. Big files make the site feel slow, which is the opposite of expensive. Ask the assistant to compress anything heavy; it can shrink videos and images for you.
- **Keep files local.** Every image and video must live in your `assets/` folder, not linked to some temporary internet address from an AI generator. Those temporary links expire and your live site quietly breaks. If a file came from a generator, save it into `assets/` first.

## 5. Put it online, free

Pick one. Both are free and give you HTTPS automatically.

**Option A, Netlify drag-and-drop (easiest, no account needed to start):**
1. Go to `app.netlify.com/drop` in your browser.
2. Drag your entire site folder onto the page.
3. In about twenty seconds you get a live link like `your-site-123.netlify.app`.
4. Create the free account when prompted to keep the site and edit it later. To update it, drag the folder onto the Deploys page again.

**Option B, GitHub Pages (good if you already use GitHub):**
1. Create a repository at github.com and upload your folder's contents.
2. In the repository, go to Settings, then Pages, set the source to the `main` branch and the root folder, and save.
3. Your site is live at `yourname.github.io/repository-name` within a minute or two.

## 6. Point your own domain at it (optional)

1. Buy a domain anywhere you like (Namecheap, Cloudflare, Porkbun; usually about ten to fifteen dollars a year).
2. In Netlify (or your host), open the site's settings, go to Domains, add your domain, and follow the DNS instructions they show. It is usually adding one or two records at the place you bought the domain.
3. Wait up to an hour. HTTPS turns on automatically.

## 7. When it works locally but breaks live

Almost always one of three things:
- A file name with the wrong capital letters. Live hosts are case-sensitive, so `Assets/Hero.mp4` is not the same as `assets/hero.mp4`. Match them exactly.
- A file still linked to a temporary generator address that expired. Save it into `assets/` and point to it locally.
- A video missing `playsinline`, which makes the hero go blank on iPhones.

Open the browser's console (right-click the page, choose Inspect, then the Console tab), read the lines in red, and paste them to the assistant. It will tell you the fix.
