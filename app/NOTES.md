# FE-05 Accessibility Notes

## Project Overview

This project is an accessible component playground built with Next.js,
TypeScript, Tailwind CSS, and shadcn/ui.

The project focuses on building interactive UI components with
keyboard accessibility and appropriate ARIA attributes.

## Components Built Manually

I built the following components from scratch:

1. Modal Dialog
2. Tabs
3. Disclosure

## Keyboard Accessibility Testing

### Modal Dialog

The Modal Dialog was tested using:

- Tab
- Shift + Tab
- Escape

The modal manages focus when it opens and returns focus to the trigger
button after it closes.

### Tabs

The Tabs component was tested using:

- Arrow Right
- Arrow Left
- Home
- End

The component uses appropriate tablist, tab, and tabpanel roles.

### Disclosure

The Disclosure component was tested using:

- Tab
- Enter
- Space

It uses `aria-expanded` and `aria-controls` to communicate its state.

## shadcn/ui Components

After completing the manual components, I initialized shadcn/ui
and added:

- Dialog
- Tabs

These generated components were compared with the manually built
components.

## What shadcn/ui Handled That I Missed

### 1. Focus Management

The shadcn/ui Dialog implementation provides more detailed focus
management when opening and closing the dialog.

### 2. Keyboard Interaction

The generated components follow established keyboard interaction
patterns, reducing the amount of accessibility behavior that needs
to be implemented manually.

### 3. ARIA and Semantic Structure

The shadcn/ui components provide appropriate accessibility attributes
and semantic component structure to improve interaction with
assistive technologies.

## What I Learned

Building the components manually helped me understand how keyboard
navigation, focus management, ARIA attributes, and semantic HTML
work together to create accessible interfaces.

Comparing my implementation with shadcn/ui also showed me how a
component library can provide more complete and reusable accessibility
patterns.

## Deployment

The project was pushed to GitHub and deployed to Vercel.

GitHub Repository:
https://github.com/devv-SabaNaz/FE-05

Live Demo:
https://fe-05-indol.vercel.app/