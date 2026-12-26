# Keyboard Sort

https://github.com/user-attachments/assets/b145adb7-73ac-477b-a3f6-c51e5944ba2f

[Watch the 8 second promo](promo/promo.mp4)

Put the sound check before doors open. Move a cue by keyboard, mouse or touch, and keep your place while the list changes.
![Keyboard focus stays on the Sound check button after it moves to the top.](demo.png)

## What this proves

![Keyboard Sort demo](demo.png)

Accessibility in practice: stable focus, native buttons, boundary handling and live position announcements, covered by browser tests.

```sh
npm ci
npm run dev
```

For the component on its own, run `npm run storybook` and open the Run Of Show, Single Cue or Empty story. Node 20.19+ (20.x) or 22.12+ is required.

## What to try

1. Tab to **Move Sound check up** and press Space or Enter. Sound check becomes cue 1. Focus stays on its Move Up button, which is now unavailable.
2. Tab to its Move Down button and press Space. The status region reports its new position out of the total.
3. Click or tap an arrow, then use **Reset order** to start again.

This is a list of cues with native buttons, not a listbox: there's nothing to select and no drag mode to enter. Stable item IDs keep the cue and its action tied together. After reordering, focus moves back to the same action. Boundary actions use `aria-disabled` and guard activation so focus need not disappear when a cue reaches the edge. One persistent `role="status"` region queues polite announcements without taking focus.

## Checks

```sh
npx playwright install chromium
npm test
npm run build
npm run build:storybook
```

The browser tests check keyboard activation, exact status text, focus after movement, a pointer action, the boundary, and reset. To check spoken output with your screen reader, repeat the first two steps above. Hear the button name before activating the action and the position afterwards. On NVDA, Tab to the button before pressing Space; on VoiceOver, use the normal control interaction and activation commands. Spoken phrasing and order can vary by browser and screen reader. The automated checks do not test audio output from assistive technology.

## Architecture

```mermaid
flowchart TD
    A["Browser demo or Storybook story"] --> B["sortable.tsx: SortableList"]
    C["Native Move Up and Move Down buttons"] --> B
    B --> D["React state: cue order"]
    D --> E["Stable cue IDs: restore focus to the same action"]
    D --> F["Persistent status region: announce position"]
```

## Local setup

```mermaid
flowchart TD
    A["Node 20.19+ or 22.12+"] --> B["npm ci"]
    B --> C["npm run dev: browser demo"]
    B --> D["npm run storybook: component stories"]
    B --> E["Install Playwright Chromium, then npm test"]
```

## Hosted error monitoring


Sentry is off by default. To test on a staging deployment, set `VITE_KEYBOARD_SORT_SENTRY_ENABLED=true`, `VITE_KEYBOARD_SORT_SENTRY_DSN` to the staging DSN, and `VITE_KEYBOARD_SORT_SENTRY_ENVIRONMENT=staging` before the production-mode build. Do not enable production until the site's disclosure and any required consent are in place. Never put an auth token in a `VITE_` variable.

Only standard browser error types and sanitized stack locations in the app bundle are sent. Raw error text, page URLs, user data, logs, replay, and traces are excluded.
