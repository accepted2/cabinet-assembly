# Cabinet Assembly + Furniture Designer

The existing planner is built as a separate application and embedded in the catalogue at /planner/. It runs on the same origin, preserving the original room editor, catalogues, JSON exports and local storage. No private source is copied into this public repository.

From the Cabinet Assembly checkout, with a sibling furniture-designer checkout:

```powershell
npm install
npm run build:planner -- C:\m\furniture-designer
npm run build
````

For Minista use npm run preview; for Django use the existing backend after installing its requirements and applying migrations. Django serves the planner from dist/planner-app through STATICFILES_DIRS. The static preview does not use Django's database, session favourites or real product inventory. No deployment or publication is performed by these commands. The generated planner bundle is ignored by Git.
