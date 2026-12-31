
  # Protsahan NGO Website Design

  This is a code bundle for Protsahan NGO Website Design. The original project is available at https://www.figma.com/design/eLiblrpnsj70J6giAj8Jn5/Protsahan-NGO-Website-Design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

## Recent Updates

Add an item at the top of `src/app/updates.ts` with a date, title, image and link.
The homepage shows the first three entries. Put the photo in `public/` and
use a path such as `/classroom.webp`. Link to an existing page or to a matching
milestone in `src/app/pages/Timeline.tsx` using a path like `/timeline#year-2024`.
Run `npm run build` and redeploy to publish changes.
