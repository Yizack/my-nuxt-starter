---
name: yizack-nuxt
description: >-
  Build full-stack Nuxt projects using Yizack's conventions. Use for Vue pages and components,
  forms, shared TypeScript types, utilities, Nitro API routes, and authentication.
---

# Yizack's Nuxt conventions

## TypeScript and naming

- Put each new named type or interface in its own `shared/types/<name>.d.ts` file. For example, use
  `shared/types/user-card-props.d.ts` for `UserCardProps`. Keep custom type definitions out of
  inline annotations for props, emits, payloads, and other shapes. Let TypeScript infer types where
  it can. Use `import type` for exported declarations when an import is required.
- Use kebab-case for TypeScript filenames, including declaration files. Preserve Nuxt's special
  file-based routing syntax, including dynamic segments and method suffixes.
- Use PascalCase for Vue filenames outside `app/pages/`, and for class and enum names. Use
  kebab-case for page filenames. Preserve framework entry filenames such as `app.vue` and
  `error.vue` and the existing `default.vue` layout.
- Use camelCase for methods, variables, and prop declarations, such as `saveProfile`, `isSaving`,
  and `displayName`.

## Vue and Nuxt UI

- Use the Composition API in every Vue file. Start with `<script setup lang="ts">`, then leave one
  blank line after `</script>` before `<template>`.
- Use Nuxt and Vue auto-imports wherever available in the current context. Import dependencies
  explicitly where needed, including framework server utilities from `nuxt/server` in route
  handlers. Use the auto-imported `z` for Zod schemas.
- For client-side tasks, consider utilities from `@vueuse/core` before writing custom reactive or
  browser logic; prefer them when they simplify the implementation.
- Prefer Nuxt UI components for common UI patterns. Use Tailwind utility classes directly in Vue
  template markup by default for layout, spacing, typography, color, responsive behavior, and
  interaction states whenever they can express the design clearly.
- Use custom CSS/SCSS only when the design cannot be expressed clearly with Tailwind utilities, or
  a utility-only solution would be unreasonably complex or hard to maintain. Put custom styles in
  `app/assets/scss/`.
- Do not add `<style>` blocks or inline `style`/`:style` attributes to Vue files.
- Centralize recurring Nuxt UI styles in `app/app.config.ts`. Use component theme slots for styles
  shared across instances, such as `ui.button.slots.base`, `ui.tabs.slots.trigger`, and
  `ui.dropdownMenu.slots.itemLabel`.
- Where `typedPages` is enabled, use typed route names for dynamic page parameters. For example, use
  `useRoute("tracks-track").params.track` to type-check the parameter name.
- Use one root element per page and wrap page content in `<main>`. A single root supports Nuxt page
  transitions.
- When throwing front-end errors, use Nuxt's auto-imported `createError` with `fatal: true`.
- Prefer `useFormState` from `app/composables/form-state.ts` for form fields. Call it as an
  auto-import and use its `reset()` method to reset all fields or `reset("fieldName")` to reset
  specific fields.

## Utilities and server routes

- Put each new standalone helper in its own kebab-case file. Use `app/utils/<name>.ts` for app-only
  helpers, `server/utils/<name>.ts` for server-only helpers, and `shared/utils/<name>.ts` for
  helpers used by both.
- Include the HTTP method in every new endpoint filename under `server/api/` and `server/routes/`.
  For example, use `server/api/profile.get.ts`, `server/api/profile.patch.ts`, or
  `server/routes/uploads/[...pathname].get.ts`.
- Import framework event and request utilities from `nuxt/server` in these handlers, such as
  `defineEventHandler`, `getRouterParams`, and `createError`. Follow the handler pattern in
  `server/api/example.get.ts`.
- For server-side requests to internal routes, import `serverFetch` from `nuxt/server`. For
  external requests, import `$fetch` from `ofetch`.
- When calling `createError`, prefer `status` for the HTTP status code and `message` for the error
  description. Avoid the deprecated `statusCode` and `statusMessage` fields. Reserve `statusText`
  for a short HTTP status phrase.
- Reuse the `ErrorCode` enum in `shared/utils/errors.ts` for HTTP errors. For example, throw
  `createError({ status: ErrorCode.NOT_FOUND, message })` when a resource is missing.
- Validate input at the server boundary before using it. Use Zod schemas with `readValidatedBody`
  for request bodies and `getValidatedQuery` for query parameters. Import both helpers from
  `nuxt/server`.
- Keep integration credentials in private `runtimeConfig` and group them by provider. Supply secrets
  through matching `NUXT_` environment variables and read them with `useRuntimeConfig` in server
  handlers. Reserve `runtimeConfig.public` for settings the browser needs.
- Use the `nuxt-auth-utils` module when the app needs authentication utilities.
