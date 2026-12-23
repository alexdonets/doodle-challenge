# Growth Fullstack Engineer challenge

A small poll dashboard with an A/B test on the upgrade button.

- **Backend:** Java 21 and Spring Boot, everything in memory
- **Frontend:** Next.js, React, TypeScript and Tailwind
- **Browsers:** Chrome and Edge 111+, Firefox 128+, Safari 16.4+

## Start the app

You need Java 21 and Node.js 22.18 or newer. Ports 8080 and 3000 must be free.

Terminal 1:

```bash
cd backend
./mvnw spring-boot:run
```

Terminal 2:

```bash
cd frontend
npm install --ignore-scripts
npm run build
npm start
```

Then open http://localhost:3000.

- **See the results:** `curl http://localhost:8080/api/experiment-results`. Restarting the backend clears all data. Reload the page afterwards, or its clicks are not recorded.
- **See the other version:** delete `visitorId` from the browser's local storage and reload. Each new visitor has a 50% chance to get A or B.
- **Open it on a phone:** use `http://<your computer's IP address>:3000` in the same network. `npm run dev` blocks other devices, so use the commands above.
- **Warnings during `npm install`:** npm warns about ESLint plugins from the Next.js starter and reports 22 vulnerabilities, 4 of them high. All of them are in development tools. `npm audit --omit=dev` finds 0 in the packages the app ships with.

### Run the tests

```bash
cd backend
./mvnw test
```

```bash
cd frontend
npm test
```

## How it works

1. The browser creates a random visitor id and keeps it in local storage.
2. It asks the backend for the visitor's version. The backend picks A or B once and remembers it.
3. The button appears when the version is known. Until then the page shows a placeholder, so nobody sees the button change.
4. The page records `SEEN` when the button appears and `CLICKED` on every click. The backend counts each visitor once. A click also counts as seen, in case the `SEEN` request got lost, so the click rate can never be above 100%.

If the version does not load within 5 seconds, the page shows version A but records nothing. This keeps the results clean.

The poll list is rendered on the server. The list and the button load separately, each with its own placeholder, so a slow request for one does not hold up the other. If the list does not load within 5 seconds, only the list shows an error with a retry button, and the upgrade button stays.

| Endpoint | What it does |
|---|---|
| `GET /api/polls` | All polls, newest first |
| `GET /api/experiment-version?visitorId=...` | The visitor's version, `A` or `B` |
| `POST /api/track` | Records `SEEN` or `CLICKED` for a visitor |
| `GET /api/experiment-results` | Seen, clicked and click rate for each version |

## Questions

### 1. What does version B change, and why do you think it will get more clicks?

Only the text: "Go ad-free" instead of "Upgrade". The place, colour and height stay the same, so a difference in clicks comes from the text.

"Upgrade" says what to do, but not what you get. "Go ad-free" names a benefit that every free user understands. It is also true: [Doodle's Pro plan](https://doodle.com/en/premium) has no ads, for organizers or participants.

### 2. How many visitors would you want before you trust the result? How did you get to that number?

About 16,300 visitors, 8,155 for each version. I used the standard formula for comparing two rates, with 5% significance and 80% power, to detect a rise in the click rate from 5% to 6%. The 5% is my guess, so I would first replace it with the real click rate.

I would set the number before the test starts and not stop early because the result looks good. I would also run the test for full weeks, because people plan differently on weekdays and weekends.

### 3. The split should be close to 50/50. What could make it come out different, and how would you notice?

Chance always moves it a little. With 16,310 visitors, one standard deviation is √(16,310 × 0.5 × 0.5) ≈ 64 visitors. If a version is more than three standard deviations away from half (about 190 visitors, or 51.2% to 48.8%), something is probably wrong.

Likely reasons are a bug in the assignment, bots, or one version that loads more slowly or fails more often, so fewer of its visitors are recorded. I would check the split automatically every day, and not trust the click rates until a difference is explained.

### 4. A click on "Upgrade" is not a subscription. What would you measure to know whether version B brings more paid subscriptions?

The number of paid subscriptions divided by the number of visitors who saw the button, for each version. For this, the version has to be stored with the visitor from the button to the payment. This matters here, because "Go ad-free" does not say that it costs money. It could get more clicks but not more subscriptions.

I would also compare the revenue per visitor and how many people cancel or ask for a refund. Subscriptions are more rare than clicks, so this needs more sample data: about 86,000 for each version to detect a rise from 0.5% to 0.6% (again a guess).

## Time

Just under 3hrs, across 3 sessions.

## AI tools

I used Claude Code for planning, code, tests, the calculations in the answers and the first draft of this README. I worked in small steps, made the decisions, and reviewed and committed each step myself. A separate Claude Code agent reviewed the code.

## What I left out

- **Results page:** the results are only available as JSON.
- **Local dates:** the dates are in UTC, so close to midnight they can be one day off for a visitor.
- **End-to-end tests:** I checked the full flow, the layout and the keyboard by hand.
- **Protection against fake events:** anyone can send events to the tracking endpoint.

## What I would change in production

- **Visitor id:** users are logged in on the real dashboard, so I would assign the version to the user id. Then people see the same version on all their devices. For visitors without a login, I would keep the id in a cookie. The browser sends it with the page request, so the server knows the visitor before it builds the page and can put the right button in the first HTML.
- **Storage:** I would save versions and events in a database, with a unique constraint on visitor and event.
- **Next test:** "Upgrade to Pro to go ad-free" names the benefit and also says that it is a paid plan. It does not fit next to the heading on a phone, so it needs a new layout for both versions.
