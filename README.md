# Quran competition desk

A web app for running a Quran competition in the Maldives, in English and Dhivehi: student registration, Hifdh and Tilawah categories, judge marking, question screens for the student and audience, results, student analysis, PDF reports, Excel files and certificates.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `standalone.js` | Saves records in the browser, so the app runs outside Claude |
| `quran.json` | Quran text for the question screens |

## Put it online with GitHub Pages

1. Open **Settings > Pages** in this repository.
2. Under **Source**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then **Save**.

GitHub shows the web address on the same page. On a free GitHub plan the repository must be public first. A Pages site can normally be opened by anyone who has the address.

To try it on your own computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`. Opening `index.html` directly does not load the Quran text.

## Where records are saved

- Records are saved **only in the browser you use**. They are not sent to GitHub and are not shared between computers or phones.
- Use one computer for the competition. The student and audience screens work as extra windows of the same browser.
- Clearing the browser's data deletes the records. Log in as Admin and use **Set-up > Save a backup** often.
- Backup and Excel files contain children's details. Do not upload them to this repository.

## Login

Admin and User are two views on the same computer. The Admin PIN is a screen lock, not strong security: someone with technical skill who can use the computer can read the saved records. Separate judge logins need a server version.

## Credits

- Quran text: Uthmani script (Hafs) from the [Quranic Universal Library](https://qul.tarteel.ai/). Check passages against a printed mushaf.
- Faruma: Ibrahim Yasir, calligraphy by Musthafa Mohamed, The President's Office, 2002. All rights reserved.
- MV A Waheed: Dr Hassan Hameed, calligraphy by Abdulla Waheed. The Thaana outlines are copyright.

Ask the font owners before using this app commercially.
