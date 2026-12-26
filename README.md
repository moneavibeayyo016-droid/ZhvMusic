# ZHVSPACE — Music streaming website

A responsive, Spotify-inspired independent music discovery website. It uses GitHub Pages for static hosting, Firebase Authentication for accounts, Firestore for saved playlists, and Jamendo's API for licensed independent music.

## 1. Add your music API key

1. Create a developer account at https://devportal.jamendo.com/
2. Create an application and copy its **client_id**.
3. Open `config.js` and replace `YOUR_JAMENDO_CLIENT_ID` with your ID.
4. Jamendo requires API use to follow its terms and each track's displayed Creative Commons license. Track metadata and the license link come from the API.

## 2. Set up login and saved playlists

1. Open https://console.firebase.google.com/ and create a project.
2. Add a **Web app** to the project and copy its Firebase config.
3. In `config.js`, replace the four `YOUR_FIREBASE...` values with the values from Firebase. Keep the quotes.
4. In Firebase Console → **Authentication** → **Sign-in method**, enable **Email/Password**.
5. In Firebase Console → **Firestore Database**, create a database.
6. Open Firestore → **Rules**, replace the rules with the contents of `firestore.rules`, and publish.
7. Firebase Console → Authentication → Settings → Authorized domains: add your GitHub Pages domain, for example `YOUR-USERNAME.github.io`.

Firebase's web config is intended to be included in frontend code. Do not put service-account keys or private server credentials in this repository.

## 3. Upload to GitHub

1. Create a GitHub repository named `zhvspace` (or any name you like).
2. Upload all files and folders from this project to the repository's **root**. `index.html` must be at the root, not inside another nested folder.
3. Open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to finish publishing. Your site URL will be `https://YOUR-USERNAME.github.io/zhvspace/`.

## 4. Test it

- Open the published URL using HTTPS.
- Sign up with an email and password.
- Search for an artist, track or genre.
- Play a track; add it to one of your playlists.
- Sign out and sign back in to confirm playlists are saved.

## Notes and limitations

- GitHub Pages is static hosting; Firebase provides the authentication and database services.
- Jamendo is an independent-music catalogue, not Spotify's commercial catalogue. Availability, stream URLs, track licensing and API limits are controlled by Jamendo and individual artists. Review each track's license before using music outside personal listening.
- This starter uses email/password authentication. Google sign-in, password reset, profiles, social features and paid subscriptions are not included.
- Firestore stores a user's playlist document. The supplied rules allow each signed-in user to read and write only their own document.
- Never upload Firebase service-account credentials or other private keys to GitHub.
