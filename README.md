# music-trivia-game

Just a simple web app to create simple music trivia game because creating this in any Impress like slideshow program would require me to chop music files by hand and paste new files into proper slides. Which is tedious and error prone. Data oriented design is just more convenient for me.

## FAQ

1. Is this project finished?  
   No. And it won't be since I decided to move to other things.
2. Are you planning to release it for someone to play this game somewhere?  
   No. I'm not planning to release it in playable state or in any state to be percise. You can only look at this source code.
3. Is it green?  
   Sadly not.
4. If I decide to fork it and fix some things in this project, will you accept my fixes?  
   Nope, project is dead and I'm not going to fix it or upgrade it.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

This project replaces its workspace TypeScript package with [typescript-native-bridge](https://github.com/johnsoncodehk/typescript-native-bridge). Command-line tools use the bridge automatically. To use it in VS Code after installing dependencies, accept the prompt to use the workspace TypeScript version. If the prompt does not appear, run **TypeScript: Select TypeScript Version** and choose **Use Workspace Version**.

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

## Design decisions

### Libraries

1. Libraries to play music - Howler.js
   It has something called sound sprites so it allows me to programatically play only part of the song. I can skip editing files before putting it in this trivia.
2. UI - Vue and NuxtUI
   One of the best combination for quick and effictient UI programming.
3. Game logic and state - Composition API and Pinia
   Composition API for separating game logic from UI without loosing benefits of modern UI framework. Pinia gives us access to global app state in any place and component used in app.

### Project look

Main functionality is a audio player with multiple buttons that allows user to play assigned parts of the whole audio file. Nice addition would be a progress bar that shows which part of the audio is currently played and which button plays which section.
There is hidden audio cover, progress bar then at least one button that plays part of main audio file.
If players would complete question then audio cover is revealed and question is marked as finished with difficulty.
Question difficulty means which part of main audio was played.
There should be three levels for every question, and every question should start with most difficult part.
First part should be short without any words if possible. This way players recognize main audio only if there are familiar or know originals and or covers of the main audio.
Second part should be something very distinc for that main audio, but still if possible without any words, especially horus or song name.
Last level should be the easies one. Part of horus and name of the song are accepted, but nothing too obvious players have to have some type of obstacle to have fun playing.
When we switch to next question previous one is minimalized and should be showing audio cover if question was finished. If not we just show empty cover and move to next.
All questions are in one line and using arrow keys you should be able to switch to next or previous question.
Ther should be visible only 5 or 6 question at the time and the rest should be obscured, or overflowing outside of the main view.

### Developer notes

1. Stepper is not the best component for this ui because it shows all the questions in one line. For smaller question numbers
   like ten it is fine, but for twenty and more it takes too much space. And does not have option to snap to a place.
