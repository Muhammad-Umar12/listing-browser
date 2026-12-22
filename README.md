# CampusMart – CS554 Lecture 6 In-class Activity

## Requirements
- Node.js 20 or later
- npm

## Run the project
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Folder structure
```text
campusmart-lecture6/
├── src/
│   ├── app/
│   │   ├── saved/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── listing-browser.tsx
│   │   ├── newsletter-form.tsx
│   │   ├── save-button.tsx
│   │   ├── saved-count.tsx
│   │   ├── saved-items-provider.tsx
│   │   ├── saved-list.tsx
│   │   └── search-box.tsx
│   ├── hooks/
│   │   ├── use-debounce.ts
│   │   └── use-local-storage.ts
│   └── lib/
│       └── mock-data.ts
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── postcss.config.mjs
```

## Activity checklist
1. Search uses `useDebounce(query, 300)` and displays “Searching…” while the value is waiting.
2. Favourites are global through Context + `useReducer`; `SaveButton` and `SavedCount` use the shared store.
3. `/saved` lists saved products and displays “Nothing saved yet” when empty.
4. `NewsletterForm` uses React 19 `useActionState` and `useFormStatus`.
5. Category selection persists with `useLocalStorage("campusmart:category", "All")`.
6. SearchBox uses the lecture's `useEffect` + `useRef` keyboard shortcut: press `/` to focus search.

## Important note
The lecture's activity refers to the `ListingBrowser` and listing data from Lecture 5. That Lecture 5 source was not included with the uploaded PDF, so this project includes a small sample `mock-data.ts` to make the activity runnable. Replace the sample listings with your Lecture 5 data if its fields differ.
