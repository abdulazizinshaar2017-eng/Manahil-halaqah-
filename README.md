# Manahil Quran Halaqa System — your own website

This folder is the halaqa system as a stand-alone website with its own address (for example
`halaqa.manahil.ac.ke`). It uses **Firebase** (Google) for three things:

- **Sign-in:** Google accounts, or an email and password
- **Database:** shared and live, with each teacher limited to their own halaqa

GitHub Pages serves the pages and the web address. For a centre of this size Firebase normally runs
on its free **Spark** plan.

```
index.html                 the whole system (do not edit)
config.js                  your Firebase settings + administrator email   ← edit once
crest.png, manifest.json   icon for phones ("Add to Home screen")
firestore.rules            who may read/write what                       ← paste into Firebase
firestore.indexes.json     database index for reports
```
The website is served by **GitHub Pages**. The data and sign-in come from **Firebase**.

---

## 1. Create the Firebase project (10 minutes, once)

1. Go to <https://console.firebase.google.com>, sign in with the centre's Google account, and click
   **Add project**. Name it, for example, `manahil-halaqa`. Google Analytics is not needed.
2. **Build → Authentication → Get started.** Under *Sign-in method*, enable **Google** and
   **Email/Password**.
3. **Build → Firestore Database → Create database.** Choose *Production mode*, location
   **europe-west** or the nearest to Nairobi.
4. **Project settings (⚙) → Your apps → Web (</>)**. Register an app called `halaqa`. Copy the
   `firebaseConfig` values it shows.

## 2. Fill in the settings (on github.com, no software needed)

- **`config.js`:** open the file on GitHub, press ✏️ **Edit**, and paste the `firebaseConfig`
  values. Under `owners`, put the administrator email, the account that will see everything. Press
  **Commit changes**. These values are not passwords and are safe in a public repository.
- **Firebase rules:** in the Firebase console open **Firestore Database → Rules**. Paste the whole
  of `firestore.rules`, replace `your-admin-email@gmail.com` with the same email in **lower case**,
  then press **Publish**.
- **Firebase index:** in **Firestore Database → Indexes → Composite → Create index**, use:
  - Collection: `rec`
  - Fields: `cls` Ascending, then `date` Ascending
  - Query scope: Collection

  If you skip this, the first teacher report shows an error in the browser console. That error
  contains a link which creates the index in one click.

## 3. Switch on GitHub Pages

1. Repository **Settings → Pages**.
2. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and
   folder to **/ (root)**. Press **Save**.
3. After about a minute the site is live at
   `https://abdulazizinshaar2017-eng.github.io/manahil-halaqah-/`.
4. In Firebase, go to **Authentication → Settings → Authorized domains → Add domain** and add
   `abdulazizinshaar2017-eng.github.io`. Without this step, Google sign-in will not open.

## 4. Connect your own domain (optional)

1. In **Settings → Pages → Custom domain**, type, for example, `halaqa.manahil.ac.ke` and save.
2. At your domain provider, add a **CNAME** record: name `halaqa`, value
   `abdulazizinshaar2017-eng.github.io`.
3. When GitHub shows the check mark, tick **Enforce HTTPS**.
4. Add the same domain in Firebase under **Authentication → Authorized domains**.

## 5. Move your existing records from Claude

1. Open the current system in Claude and go to **Settings → Backup & move data → Download backup**.
   This saves a `.json` file.
2. Open your new website and sign in with the administrator email.
3. Go to **Settings → Backup & move data → Load backup…** and choose that file. Students, classes,
   lessons, tests and discipline are copied in. Each record is stamped with its halaqa so that
   teacher access works.

## 6. Give each teacher their portal

1. The teacher opens the website and signs in once, with Google or by using **Create an account**.
   They will see *"Your halaqa portal is not set up yet."*
2. The administrator opens **Teachers & access**, searches for the teacher by name or email, chooses:
   - **Teacher:** own halaqa(s) only. Tick the halaqa.
   - **Supervisor:** all halaqat. Cannot manage access or settings.
   - **Administrator:** everything.
3. Press **Save access**. The teacher's page opens on its own a moment later.

On this website each teacher is limited **by the database itself**. The rules in `firestore.rules`
refuse any read or write of another halaqa's students, lessons, tests or discipline, even if someone
tries outside the screens.

## Good to know

- **Phones:** open the site in Chrome or Safari and choose *Add to Home screen*. It then opens like
  an app, with the Manahil crest as its icon.
- **Updating:** when a new version is ready, only `index.html` is replaced. Keep your `config.js`.
- **Backups:** download a backup from **Settings** regularly, for example monthly.
- **Free plan limits:** the free plan allows about 50,000 reads and 20,000 writes per day, which is
  plenty for a few halaqat. Firebase shows usage under *Usage and billing*.
- **Troubleshooting:**
  - *"This web address is not yet allowed"* → add the site's address under Authentication → Authorized domains.
  - Reports say *"needs an index"* → create the index from step 2.
