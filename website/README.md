# Pixel Theory website

Static site: plain HTML, CSS and JavaScript. No build step.

```
index.html            page markup
assets/css/style.css  all styles (light and dark themes, phone layout)
assets/js/main.js     menu, scroll motion, hero pixels, copy email, contact settings, enquiry form
favicon.svg           Theory Lens mark (plus favicon-32.png and apple-touch-icon.png)
assets/fonts/         Handjet headline font, self-hosted so headlines load without a jump
.nojekyll             tells GitHub Pages to serve files as they are
```

## Put it on GitHub Pages

1. Create a repository on GitHub, for example `pixeltheory-website`.
2. Upload everything in this folder to the repository root (keep the `assets` folder as it is).
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/pixeltheory-website/`.
5. For your own domain (for example `pixeltheory.in`), add it under **Settings > Pages > Custom domain** and point your domain's DNS at GitHub Pages.

## Contact form, phone and WhatsApp

- Phone **+91 82100 22797** shows in Let's talk and the footer. WhatsApp buttons (Let's talk, footer, and the round green button above "Book a call") open a chat with that number.
- The enquiry form emails every entry to **pixeltheoryindia@gmail.com** through [FormSubmit](https://formsubmit.co), a free relay with no account. The settings sit at the top of `assets/js/main.js` in `CONTACT`.
- **One-time step after the site is live:** fill in the form once yourself. FormSubmit sends an "Activate Form" email to pixeltheoryindia@gmail.com. Click the button in it. Entries start arriving from then on. (Until then the form tells the visitor to send by WhatsApp or email instead.) The form only works from the live site, not from a file opened on your computer.
- Optional: the activation email also gives you a random address. Put it in place of the email in `FORM_ENDPOINT` so your address isn't visible in the page code.
- After sending, visitors also get an "Also send on WhatsApp" button with their message filled in. If the email relay is ever down, they get "Send on WhatsApp" and "Send by email" with the message ready.
- Automatic WhatsApp alerts for each entry are not built in. They need the WhatsApp Business API through a paid provider (for example Interakt, AiSensy, Wati or Twilio), or a Zapier or Make flow that watches the inbox and sends the alert.

## Still to fill in

- LinkedIn and Instagram links: in `index.html`, replace `href="#"` on the two links with `data-social="linkedin"` and `data-social="instagram"`.
- Client logos: the client strip shows brand names as text until logo files are added.
- "Book a call" buttons open an email to pixeltheoryindia@gmail.com. Swap the link for a Calendly or Google Calendar booking page if you set one up.
- Share preview image: add a 1200x630 image as `assets/og-image.png` and an `og:image` tag with its full URL once the site address is final.
