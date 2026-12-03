# Typography update

Applied the recommended site-wide scale from siruba-typography-guide.md.

## Changed source files
- app/styles/typography.css: Tailwind v4 typography utilities and scoped integration.
- app/global.css: imports the typography stylesheet after Tailwind.
- app/layout.tsx: adds siruba-typography to the existing main wrapper only.
- app/components/history.tsx: explicit lead, label, small and number roles.

The existing IranYekan regular/semibold registration is unchanged. Headings reuse the supplied bold font file under a weight-700 alias; no new font asset is required. Footer remains outside the typography scope.

Only typography CSS properties are introduced. No spacing, colors, content, data, sorting, filters, links or event handlers were changed. Larger text and changed line heights can naturally change wrapping and rendered block heights even though margins/padding remain unchanged.

## Checks performed
- Footer source is byte-identical to the baseline.
- Layout and history component differ from baseline only in className attributes.
- package.json is unchanged.
- Only the four source files listed above were changed/added.

## Validation limitation
The supplied dependency installation is incomplete. Attempts to install isolated validation tools timed out. A production build, browser review, responsive layout and 200% zoom checks have NOT been completed. Run npm install and npm run build in your development environment, then review home, history, product pages, navigation and forms at mobile/desktop sizes before deployment. Resolve any pre-existing package/version issues in that environment; dependency versions were not changed as part of this typography-only update.

## Scope / opt-out
Rules apply only below .siruba-typography. Removing that class from main disables the migration; the named siruba-* utilities remain available for selective adoption. To exclude particular pages, move the scope from main to chosen page wrappers instead. The footer is already excluded.

The ZIP excludes node_modules, build caches and installation-generated lockfiles absent from the baseline.
