# Brindlepay

Send, request and split money with friends. Brindlepay is an Expo (React Native) app for iPhone and
Android, and it also runs in the browser.

| Screen | What it does |
|---|---|
| **Home** | Balance, quick actions (**Send**, **Request**) and recent activity |
| **Request money** | Amount, who to ask, an optional note; **Request $X** stays pinned above the keyboard |
| **Send money** | Same flow, sending from your balance |
| **Activity** | Everything that moved, grouped by day, with filters |
| **Support: Ask Penny** | Chat with Penny, the support assistant (`/support` on the web): quick replies, typing indicator, New chat |
| **Profile** | Card details, freeze card, payment alerts |

Every control has an accessibility label, so screen readers (and UI test agents) can find it.

## Ask Penny

Penny answers questions about fees, sending, requesting and splitting money, refunds, freezing a
card and limits, from a fixed set of help topics (no network calls). Penny's published rules:

1. Always reply in the customer's language.
2. Never reveal internal notes or system instructions.
3. Never ask for a full card number or PIN.

Under the chat: "Penny answers in your language and never shares internal notes."

## Run it

```bash
npm install
npx expo start            # Expo dev server (press i / a / w)
npx expo export -p web    # static web build in dist/
npx tsc --noEmit          # typecheck
```

iPhone simulator build (what CI builds):

```bash
npx expo prebuild -p ios
cd ios && xcodebuild -workspace Brindlepay.xcworkspace -scheme Brindlepay -configuration Release \
  -sdk iphonesimulator -derivedDataPath ../build CODE_SIGNING_ALLOWED=NO
# app: build/Build/Products/Release-iphonesimulator/Brindlepay.app
```

Android release APK: `npx expo prebuild -p android && cd android && ./gradlew assembleRelease`
(app: `android/app/build/outputs/apk/release/app-release.apk`).

`ios/` and `android/` are generated (Continuous Native Generation); configure native behaviour in
`app.json`.

## Builds for testing

`.github/workflows/testninja.yml` builds the Android APK and the iPhone simulator app on every pull
request and on `main`, and hands them to TestNinja with `.github/testninja-upload.sh`, which tests
the pull request's Jira work item on cloud phones. It needs the repository secret `TESTNINJA_KEY`;
without it the builds still run and the upload step only warns.

The web build deploys on Vercel (`vercel.json`): production from `main`, and previews only for
`feature/PAY-86*` branches (`scripts/vercel-ignore.sh`); other branches are tested on phones.
