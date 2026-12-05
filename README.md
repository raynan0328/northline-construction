# NORTHLINE CONSTRUCTION — Project Inquiry Funnel Demo

## What's included
- Original NORTHLINE website design, imagery, GSAP reveal animations, and Lenis smooth scrolling retained.
- Multi-step project inquiry funnel:
  1. Project type
  2. Location, project size, and estimated budget
  3. Preferred timeline and project description
  4. Contact details and contact preference
- Inline completion/confirmation state with a demo reference number and inquiry summary.
- Responsive styling for desktop and mobile.
- Navigation and primary project CTA links to the inquiry section.

## Run locally
```bash
npm install
npm run dev
```

## Build for deployment
```bash
npm run build
```
For a Vite static deployment, use `npm run build` and publish the `dist` directory.

## Important: demo behavior
This is a front-end portfolio demonstration. Form data is kept only in the current browser session (`sessionStorage`). It is not sent to a server and does not create a real CRM contact, pipeline opportunity, calendar booking, email, SMS, or owner notification.

For a production GHL implementation, connect the inquiry journey to the client's GoHighLevel form/survey, custom fields, pipeline, workflows, and notification settings. Replace demo-only storage with the real GHL submission flow.
