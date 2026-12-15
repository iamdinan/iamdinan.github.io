# iamdinan.github.io

My portfolio, live at [iamdinan.github.io](https://iamdinan.github.io). Built with Next.js, TypeScript and Tailwind CSS.

## Development

Requires Node.js 24.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

## Structure

- `app/` - pages, metadata and global styles
- `components/` - `layout/`, `sections/` and `ui/`
- `lib/` - site content (`content.ts`) and contact form validation
- `public/projects/` - project screenshots

To change text, services, projects or the tech stack, edit `lib/content.ts`.

## Deployment

Every push to `main` deploys to GitHub Pages through GitHub Actions.
