# MarketBridge — Demand Intelligence for Local Retailers

**Hackathon vertical:** Campus & Industries → Industries (business analytics, inventory management, business growth and intelligent decision-making).

## The problem
Small neighbourhood retailers often make stocking decisions with limited visibility into what nearby customers want but cannot find. Customers may visit several shops or give up when a product is unavailable. MarketBridge demonstrates a lightweight way to collect those unmet requests and turn them into local demand signals.

## The solution
MarketBridge has two connected prototype experiences:
- **Customer:** submit a product request and select a neighbourhood area/category.
- **Retailer:** review demand signals, see a prioritised opportunity list, and adjust a sample inventory snapshot.

The opportunity score is an illustrative prioritisation formula, not a validated prediction model.

## Technology
- React 18 for the interface
- Vite for local development and production builds
- OGL for the supplied WebGL product carousel
- Browser localStorage for prototype persistence

## Important prototype assumptions
- The included product-demand and inventory figures are illustrative demo data, not real market research.
- Requests and stock edits are stored in the current browser only. They are not synchronised between customers, retailers, devices or browsers.
- No real retailer partnership, payment, user account or live inventory feed is connected.
- The prototype is intended to demonstrate the workflow. A production version should use a shared backend/database, authentication, input validation, privacy controls and retailer verification.

## Run it on your computer
1. Install Node.js (LTS) from https://nodejs.org/.
2. Extract this project folder.
3. Open a terminal/Command Prompt inside the `marketbridge` folder.
4. Run `npm install` once.
5. Run `npm run dev`.
6. Open the local address printed in the terminal (usually `http://localhost:5173`).

## Build for deployment
Run `npm run build`. The deployable website files are generated in the `dist` folder.

### Deploy on Netlify
1. Create a GitHub repository and upload this project's source files.
2. In Netlify, choose **Add new site → Import an existing project** and connect GitHub.
3. Select this repository. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Deploy. Netlify will provide a public URL.

You can also deploy the Vite project on Vercel using the Vite preset and `dist` as the output directory.

## GitHub submission checklist
- Public repository
- One branch only (for example, `main`)
- Keep the repository under 10 MB; do not commit `node_modules` or `dist`
- Include this README and the complete source code
- Submit both the public repository URL and deployed application URL

## Updates in this final source package
- Inventory edits are used by the demand calculations, so stock status and opportunity ordering respond to changes.
- New customer requests are grouped into the matching product-and-area demand signal, or appear as a new demand row.
- Sample demand remains clearly labelled as illustrative demo data.

## Suggested next production step
Connect the customer request form and retailer dashboard to a shared backend such as Supabase (database + access rules). Do not put secret API keys in frontend code or commit them to GitHub.
