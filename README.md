# React + TypeScript + Vite

## Contact form

The portfolio sends messages through EmailJS without a custom backend. The
configured EmailJS template must use the form variables `name`, `email`, and
`message`; configure its recipient and reply-to address in the EmailJS dashboard.
Service failures are displayed in the form, with a direct-email fallback.

Selecting Contact in either navigation returns to the contact cards. The
Location card opens Google Maps for Kathmandu, Nepal.

## Deployment

Deploy this Vite project to Vercel using `npm run build` and the `dist` output
directory. Production: https://birendra-portfolio-lake.vercel.app.

The intended custom domain is `birendra.me`. Register it first, then add it to
the Vercel project and apply the DNS records Vercel provides at the domain's
registrar. Changing site metadata does not register or connect a domain.

Run `npx vercel deploy --prod` to deploy updates. Automatic GitHub deployments
require installing the Vercel GitHub integration and connecting the repository.

## Layout

Home and panel layouts span the full viewport. Side padding comes from
`--gutter` in `src/index.css`, which keeps content within 1760px on very large
screens.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
