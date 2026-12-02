# iestin.com v4

Personal site as a small desktop: icons open draggable windows for Career, Projects, Photos and a mini game.

React 18 + TypeScript + Vite, no other runtime dependencies.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
```

## Layout

- `src/wm.ts` — window manager state (open, focus, move, resize, minimize, maximize)
- `src/Window.tsx` — window chrome with drag and resize
- `src/apps/` — one file per app, registered in `src/apps/index.tsx`
- `src/data/` — content (gallery items; career and project copy to come)

Content is placeholder for now.

## Photos

Photo files are not kept in this repo. They live in a Cloudflare R2 bucket, next to a `photos.json` manifest that lists each photo's title, tags and image paths. The gallery builds its filter chips from the tags in that manifest.

```bash
npm run photos -- add ./owl.jpg --title "Barred owl" --tags wildlife,owl,birds
npm run photos -- list
npm run photos -- tag <id> --tags wildlife,birds
npm run photos -- title <id> --title "Nicobar pigeon"
npm run photos -- remove <id>
```

`add` makes a 480px thumbnail and a 2000px web copy (both WebP, with EXIF and GPS data stripped), uploads them and updates the manifest. The original file is not uploaded.

Add `--local` to any command to use `public/_photos` instead of R2, for trying things out in development. Credentials and the public photo URL go in `.env.local`; see `.env.example`.
