# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Employers and recruiters** deciding whether Ioav is someone they'd want to hire or talk to about a role.
- **Friends and family** checking in on what Ioav is up to these days.

## Product Purpose

ioav.dev is Ioav Livneh's personal site. Success is that a visitor leaves **remembering Ioav**: a clear, distinct sense of who Ioav is, what Ioav builds and how Ioav thinks, rather than one more interchangeable developer portfolio.

## Positioning

A developer and writer whose site is itself the evidence: hand-built interactive pieces (a 3D monitor that runs the previous version of the site, a timeline that scrolls back to the Big Bang) that show craft, curiosity and humour in a way a CV can't.

## Operating Context

- Built with React (Create React App), hosted on Vercel. Pages: Home, Now, Projects, Contact.
- The previous version (v1, a terminal-style portfolio, github.com/ioav-livneh/ioav.dev) is built into `public/v1/` by `npm run build-v1` and runs on the home page's monitor.
- Related: the blog at ioav.blog, GitHub, LinkedIn, and the resume at `/resume.pdf`.

## Capabilities and Constraints

- The hero monitor is hidden below 800px wide, so its easter eggs are desktop-only.
- The Now page pulls live reading (Goodreads) and listening (Spotify) data through the serverless functions in `api/`.

## Brand Commitments

- Name: Ioav Livneh, "Developer & writer", based in Valencia, Spain. Formerly a Solutions Architect at MongoDB in Barcelona; studied computer science in New York.
- Writes about how technology shapes how we think, what we want and where our attention goes (ioav.blog).
- **Must keep:** the Now page timeline (the long scroll back through time to the Big Bang) and the playful easter eggs (the 3D monitor running v1, the "touching grass" hover, the MongoDB leaf cursor, the Konami code in v1, and the like).

## Evidence on Hand

- Resume: `public/resume.pdf`.
- Timeline images and their credits: `public/timeline/` (`CREDITS.md`; several are CC BY / CC BY-SA and need attribution).
- No testimonials, client logos or metrics on hand; don't invent any.

## Product Principles

1. Be memorable over being comprehensive: one distinct impression beats a complete list.
2. Show, don't claim: the site's own craft is the proof of skill.
3. Playfulness is part of the identity, but it never gets in the way of finding the basics (who Ioav is, how to get in touch, the resume).
4. Warm enough for friends and family, credible enough for an employer.
