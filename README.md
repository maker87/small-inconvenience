# Small inconvenience

A first-person horror mystery for the browser. Thirteen homes in Marrow Bay, Ontario are far too cheap. Find out who died there, survive the nights, then work as the inspector who reports them.

Playable in English and Japanese (日本語): choose the language on the title screen.

**Sudden loud scares.** The title screen has a "Softer scares" option.

It is a static site with no build step: serve this folder and open `index.html`.

It installs as an app on phones and computers (needs https) and then plays offline. After changing any file, run `node make-sw.js` so installed copies update.

Trailers: `reel.mp4` (English) and `reel-ja.mp4` (Japanese).

## Credits

- Voices made with Kyutai Pocket TTS from LibriSpeech readers (CC BY 4.0).
- Japanese voices synthesized with [Supertonic 3](https://github.com/supertone-inc/supertonic).
- 3D by [three.js](https://threejs.org) (MIT).
- Fonts: Nosifer, Overpass, Shippori Mincho B1, VT323 and the Japanese subsets in `ja-fonts.js` (SIL Open Font License).

**Android app.** `android/` packs the whole game into an app (package `com.smallinconvenience.app`, Android 7.0+) that needs no internet. The "Android app" workflow builds it, tries it on a virtual phone and attaches an unsigned APK to the `android-latest` release. It must be signed with the app's release key, which is kept off GitHub; updates must use the same key.

**Download button.** The title screen offers the files in `download/`: the signed Android app and one HTML file for computers. Replace both when the game changes.
