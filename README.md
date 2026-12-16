# Ayush’s portfolio

A single-page React and Vite portfolio with a pixel-art skyline. The illustrations and fonts are served locally. The music uses the Web Audio API and starts only when a visitor turns it on. The animations respect the device’s reduced-motion setting.

[View the portfolio](https://ayush-prajapati1.github.io/Personal-portfolio/)

## Deployment

The [Publish portfolio workflow](.github/workflows/pages.yml) checks and builds each push to `main`, then publishes the contents of `dist/` to GitHub Pages. You can also run it manually from the Actions tab.

## Local development

Use `npm ci` to install dependencies and `npm run dev` to start Vite. Run `npm run lint` for the code checks and `npm run build` to create the static site in `dist/`. Run `npm run preview` to check the production build locally.

## Updating the site

- Edit the projects, profile links, skills and email address in `src/profile.js`.
- Edit the introduction, education and peak ratings in `src/App.jsx`.
- Replace `public/Ayush-Resume.pdf` with the version intended for public download. The current copy omits the phone number.
- The project covers use the top, middle and bottom thirds of `src/assets/projects.webp` in list order.

## Contact form

By default the form opens a draft in the visitor’s email app. For direct delivery through EmailJS, set these three public values as GitHub Actions repository variables for production or in a local `.env.local` file for development.

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The template receives `user_name`, `user_email` and `message` for the message body and `name` and `email` for the From Name and Reply To fields. If sending fails, the form keeps the visitor’s text and offers a draft in their email app. Only use public client credentials here. Restart Vite or rebuild after changing the variables.
