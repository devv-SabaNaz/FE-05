# FE-05 Accessibility Notes

## Manual Components

I built three interactive components from scratch:

- Modal Dialog
- Tabs
- Disclosure

All three components were tested using keyboard-only interaction.

## Modal Dialog

The modal supports keyboard navigation, Escape-to-close behavior,
focus management, and returning focus to the trigger button.

## Tabs

The tabs support Arrow Right, Arrow Left, Home, and End keyboard
navigation. They also use appropriate tablist, tab, and tabpanel ARIA roles.

## Disclosure

The disclosure can be opened and closed using the keyboard. It uses
aria-expanded and aria-controls to communicate its state.

## What shadcn/ui handled that I missed

After comparing my manual components with shadcn/ui components, I noticed
several important accessibility details.

### 1. Focus Management

The generated Dialog component provides more detailed focus management,
including handling focus when the dialog opens and closes.

### 2. Keyboard Interaction

shadcn/ui provides established keyboard interaction patterns instead of
requiring every interaction to be implemented manually.

### 3. Accessibility Attributes

The generated components include appropriate ARIA attributes and semantic
structure to improve accessibility for assistive technologies.

## Conclusion

Building the components manually helped me understand accessibility
patterns. Comparing them with shadcn/ui showed me how component libraries
can handle detailed keyboard, focus, and accessibility behavior.