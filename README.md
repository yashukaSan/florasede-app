# FloraSede
**Flowers for the big days. And the everyday.**

FloraSede is a web platform that connects client with the people who make occasions beautiful: florists, got-bouquet makers, decorators and event planners.
Client browse, personalise  and schedule. Businesses present their work and reach customers they would otherwise never meet. The project is built with Next.js, React and TypeScript and is designed for delivery across India.
This repository holds the first layer of that platform: the storefront, the navigation, and the registration and sign-in flows. It is an early-stage front-end prototype, and the sections below are explicit about what works today and what is still on the roadmap.
## About the project
Occasions are rarely a single purchase. A wedding or a birthday brings together flowers, décor, timing, delivery and a hundred small personal choices, and most of it is still arranged through phone calls and messaging threads. Florasede’s aim is to give both sides of that conversation a shared, dependable place to meet. A client can discover a bouquet or a service, add a note, pick a preferred date and know what to expect. A business can be found, trusted and booked.
The two-sided idea is already visible in the code. Registration asks every user to choose an account type, Client or Business, and collects country, state, city, street and pincode so that people can eventually be matched by place. The main menu reserves a Wedding & Events section for event-scale work, and the interface speaks in a warm, personal voice (“A little colour. A lot of love.”) that suits gifting as much as celebration.
## Features
Implemented in the current codebase:
• **Landing page** with a hero banner, a four-point feature strip (nationwide delivery, little letterbox surprises, thoughtfully timed gifts, personal add-ons), an occasion filter, a subscription promotion, an invitation to review, and a six-question FAQ.
• **Occasion filter** over a sample catalogue of four bouquets, switching between All Flowers, Birthday, Anniversary, Thank You, Just Because and Letterbox without a page reload.
• **Responsive header and footer**, including a full-screen slide-over menu (Bouquets, Our Atelier, Wedding & Events, Flower Subscription, Sign in / Create Account).
• **Registration** with name, email, password and confirmation, a Client or Business account type, and a cascading country, state and city selector powered by the country-state-city package, plus street and pincode. Missing required fields trigger a timed alert.
• **One-time-code screen** with six digit boxes, automatic focus advance, backspace navigation and paste support.
• **Login page** with email and password fields and links to account recovery and registration.
• **Quality tooling**: strict TypeScript, ESLint, Jest, Playwright and a GitHub Actions workflow.
Planned but not yet in the code: a shop and catalogue, cart and checkout, user and business dashboards, account recovery, persistent storage, real authentication, reviews, subscriptions, and planner-to-client enquiry and booking.
## Tech stack
|Layer | Choice |
| ---- | ------ |
| Framework | Next.js 16 (App Router) with cacheComponents and partialPrefetching enabled|
| UI | React 19 |
| Language | TypeScript in strict mode |
| Styling | Tailwind CSS 4 through @tailwindcss/turbopack, with CSS custom properties for brand colours |
| Fonts |next/font/google: Manrope (body), Outfit, Lora, Syne, Bebas Neue, Roboto, Geist, Geist Mono |
| Location data | country-state-city |
| Unit testing | Jest 30 with ts-jest |
| End-to-end testing | Playwright (Chromium, Firefox, WebKit) |
| Linting | ESLint 9 with eslint-config-next |
| Continuous integration | GitHub Actions|

Express, Mongoose and lucide appear in package.json but are not imported by any file yet. They point to the intended backend and icon work.

## Project structure
```
florasede-app/
├── app/
│   ├── layout.tsx          root layout, fonts, header and footer
│   ├── page.tsx            home page (renders the landing page)
│   ├── globals.css         Tailwind import, theme tokens, dark-mode variables
│   ├── login/page.tsx      sign-in form
│   ├── register/page.tsx   registration and one-time-code screens
│   └── shop/page.tsx       placeholder
├── components/
│   ├── landingpage.tsx     hero, filter, features, FAQ
│   ├── static-header.tsx   top bar and full-screen menu
│   └── static-footer.tsx   footer
├── public/                 bouquet and flower photos, icons
├── tests/example.spec.ts   default Playwright example
├── .github/workflows/playwright.yml
└── next, tsconfig, eslint, jest and playwright configuration
```

## Routes
| Route | State |
| / | Built: landing page |
| /login | Built: form only, no authentication yet |
| /register | Built: two-step form with a one-time-code screen, no backend |
| /shop | Placeholder: an empty section |
| /cart, /profile, /dashboard, /recover, /bonquote | Linked from the interface but not created yet |

## Getting started
**Prerequisites**: Node.js 20 or later and npm.
```
git clone https://github.com/yashukaSan/florasede-app
cd florasede-app
npm install
npm run dev
```

Then open **http://localhost:3000** in a browser.
| Script | Purpose |
| ------ | ------- |
| npm run dev | Start the development server |
| npm run build | Create a production build |
| npm run start | Serve the production build |
| npm run lint | Run ESLint |
| npm run test-j | Run Jest (also test-j:report, test-j:watch, test-j:clear) |
| npm run test-p | Run Playwright (also test-p:ui) |

After a Playwright run, open the HTML report with npx playwright show-report.

## Testing and continuous integration
Jest is configured with the ts-jest preset in a Node environment, ready for unit tests of pure logic such as validation and data helpers. Playwright is configured to run against Chromium, Firefox and WebKit from the tests folder. A GitHub Actions workflow runs on every push or pull request to main or master: it installs dependencies with npm ci, installs Playwright browsers, runs the Playwright suite and uploads the report as an artifact kept for 30 days.
At present the only test is the default Playwright example, which visits playwright.dev rather than this application, and no Jest tests exist yet. Replacing these with real tests is the first quality task on the roadmap.

## Status and roadmap
Florasede is an early-stage front-end prototype. The proposed order of work is:
1.  Build the shop and a product detail page, and connect the occasion filter to real data.
2.  Add a backend with persistent storage (Express and Mongoose are already listed as dependencies).
3.  Implement real authentication, server-verified one-time codes and account recovery.
4.  Add cart, checkout, delivery-date selection and add-ons.
5.  Create Client and Business dashboards, business profiles and a Wedding & Events enquiry flow.
6.  Introduce verified reviews and subscription management.
7.  Write unit and end-to-end tests for each of the above.
## Contributing and licence
No licence file is present in the repository yet. Choose and add one before accepting outside contributions. Until then, issues and pull requests are best discussed with the maintainer first.
