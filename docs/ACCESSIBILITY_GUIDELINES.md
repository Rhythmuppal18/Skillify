# Accessibility Guidelines

Use this checklist when adding or reviewing user-facing content and interface changes. Treat WCAG 2.2 AA as a useful reference, and check the actual experience rather than relying on appearance alone.

## Keyboard and Focus

- Make every interactive control operable with a keyboard.
- Keep focus order logical and make the focused element easy to see.
- Ensure dialogs and menus manage focus sensibly, including returning focus when they close.
- Avoid interactions that require a mouse, hover, or a precise pointer gesture.

## Content and Controls

- Use semantic headings and native buttons, links, and form controls where possible.
- Give controls clear accessible names; do not rely on placeholder text or icons alone.
- Associate form instructions and error messages with the relevant fields.
- Use meaningful link text and provide text alternatives for informative images.
- Do not use color as the only way to communicate meaning or state.

## Visual and Motion Checks

- Check text and control contrast in both Dark Forest and Light Slate themes.
- Confirm content remains usable when text is enlarged or the viewport is narrow.
- Respect reduced-motion preferences and avoid motion that is unnecessary to understand an interaction.
- Check that focus indicators, validation states, and selected states remain distinguishable.

## Quick Screen-Reader Pass

1. Use a screen reader available on your platform, such as Narrator on Windows or VoiceOver on macOS.
2. Navigate a representative flow by headings and controls. Confirm controls announce a useful name and role, and that expanded or selected states are communicated.
3. Trigger a form error or quiz feedback and confirm the update is announced.
4. Open and close a menu or dialog; check that focus moves sensibly and returns to the trigger when it closes.

## Before Submitting

- [ ] Complete the relevant flow using only a keyboard.
- [ ] Check focus order and visible focus indicators.
- [ ] Verify labels, instructions, and errors are understandable without relying on color.
- [ ] At 200% zoom, confirm content remains usable.
- [ ] Complete the Quick Screen-Reader Pass on a representative flow.
- [ ] Review both themes and a narrow viewport.
- [ ] Check reduced-motion behavior for animated interactions.
