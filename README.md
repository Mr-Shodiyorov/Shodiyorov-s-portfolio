# Shodmuhammad Shodiyorov — portfolio

Next.js App Router, TypeScript and Tailwind CSS. Install with `npm ci`, then run `npm run dev` for development.

Run `npm run typecheck` and `npm run build` before publishing. Preview the static export with `npm start`. Deploy the contents of `out/` to a static host that serves directory indexes. The project links under `/projects/` have their own HTML entry points.

Project data lives in `app/projects.ts`. Language strings, links and localized case studies are in `app/content.ts` and the three JSON dictionaries. The contact form uses the original EmailJS service and template.

## Selected Work

The sticky stage is in `app/WorkShowcase.tsx`. Each entry in `app/work-media.ts` uses a project ID from `app/projects.ts`. The six projects have ten views, including four muted, looping detail shots generated from the project screenshots. All live media is served locally.

To preview the optional Unsplash sample images, import `sampleShots` from `./work-media` in `app/portfolio.tsx` and pass `shots={sampleShots}` to `WorkShowcase`. Only this sample mode needs remote media. Use the default `portfolioShots` for deployment.

Set the card center with `left` and `phone` in percent. The vertical positions `start` and `end` are in small viewport height units. Reduced motion uses a single static stage with the project list available through the button.
