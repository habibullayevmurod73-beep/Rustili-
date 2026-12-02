# Rustili-

`index.html` — HTML replica of the PCS 7 QCS operator station and the Gaoda 真空系统 / 流送系统 screens.
Single self-contained file: open it in any browser, Telegram, or a phone file viewer. No internet needed.

- Full interactive mode in any browser (Chrome, Safari, Edge, Firefox, Android WebView / Telegram in-app browser, old phones too — the script is compiled to ES2017).
- Viewers that do not run JavaScript (e.g. iPhone Quick Look / Telegram file preview) still show the Main screen as a picture.
- Key `F` = full screen; on a phone held upright the screen rotates automatically.

## Editing
Edit `src/index.src.html`, then rebuild `index.html`:

```
npm install
npm run build
```
