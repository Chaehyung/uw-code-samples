# Wishlist Board (HuskyShare)

The Wishlist Board feature from **HuskyShare**, a campus mutual-aid marketplace where UW students give away, sell and request items. Built for INFO 340 (Client-Side Development) at the University of Washington, Summer 2026, by a team of 4.

- Live app: https://huskyshare-info340-group19.web.app/
- Stack: React, React Router, Firebase Realtime Database, Vite

These two files are copied unchanged from the team repository. The rest of the app is not included here.

## Files

| File | What it does |
|---|---|
| `Wishlist.jsx` | The Wishlist Board page: a controlled form for posting a request (title, category, details), submit with loading and error states, and the grid of current requests |
| `RequestCard.jsx` | One request card: an "Offer Help / Message Student" button that opens the in-app messenger with the request ID as a URL query parameter, and an owner-only delete with in-page confirmation and error handling |

## Who wrote what

I built the Wishlist Board page and the `RequestCard` component. A teammate later added the sign-in requirement:

- `Wishlist.jsx`, lines 38–43: the check that opens the sign-in modal when a signed-out user submits.
- `RequestCard.jsx`, `handleContact` (lines 13–21) and the `useNavigate` setup (line 5): the sign-in check before messaging, and the messenger navigation in its current form.

The add and remove functions passed in as props (`addNewRequest`, `removeRequest`) live in the app's `App.jsx`, which is not included. I wrote `removeRequest`; the Firebase write inside `addNewRequest` was written by a teammate.

## How it works

1. `Wishlist` keeps the form fields in React state (controlled inputs). On submit it builds a request object with the signed-in user's ID and calls `addNewRequest`, disabling the button and showing "Posting…" while the write is in progress. On failure it shows an error message and keeps the user's input.
2. Which requests this browser has already offered help with is stored in `localStorage`, so the card can show "You already offered to help with this" after a page reload. Reads and writes are wrapped in `try/catch` so the page still works when storage is blocked.
3. `RequestCard` shows the delete button only to the request's owner (`currentUser.uid === request.requesterId`). Delete asks for confirmation in the card itself, disables both buttons while deleting, and shows an error if the delete fails.

## What I would improve

- **Owner-only delete is enforced only in the UI.** Hiding the button does not stop another user from deleting the record. Firebase security rules should allow a delete only when `auth.uid` matches the request's `requesterId`.
- **IDs from `Date.now()`** (`req-${Date.now()}`) can collide if two requests are posted in the same millisecond. Firebase `push()` keys or `crypto.randomUUID()` would be safer.
- **"Already offered" lives in one browser.** It is lost on another device and is not visible to the requester. Storing offers in the database per user would fix both.
- **Category options are hard-coded** in the form. A shared constant would keep the form and any filters in sync.
