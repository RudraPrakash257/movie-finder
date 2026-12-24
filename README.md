# Movie Finder

Search movies, series and episodes, and open any title to see its plot, cast and rating.

**Live:** https://rudraprakash257.github.io/movie-finder/

Built with React 19, React Router and Vite. Movie data comes from the [OMDb API](https://www.omdbapi.com/).

## Run it

```bash
git clone https://github.com/RudraPrakash257/movie-finder.git
cd movie-finder
npm install
cp .env.example .env   # add your free OMDb key
npm run dev
```

Open http://localhost:5173/movie-finder/

## How search works

- It waits until you stop typing for 0.4 seconds, so one search costs one request.
- When you type again, the old request is cancelled. A slow old answer can never replace a newer one.

## Deploy

```bash
npm run deploy   # builds and publishes to GitHub Pages
```

The build also copies `index.html` to `404.html`, so a link to a movie page still opens after a refresh on GitHub Pages.

## Known limits

- The API key ends up in the browser's code, as in any site without a server. Use a free key only.
- It shows the first 10 results of a search.
