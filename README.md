# Movie Watchlist

A responsive single page application for keeping track of movies you want to watch and movies you have already seen. Built with React and TypeScript for the Advanced Client-Side Development coursework.

- **Live site:** https://mhrzn-sherin.github.io/movie-watchlist/
- **Repository:** https://github.com/Mhrzn-Sherin/movie-watchlist

## Features

- React and TypeScript with functional components, typed props and typed state
- Routing with React Router (`HashRouter` for GitHub Pages): home, movie list, movie details (dynamic route), add and edit (protected), login, and a not-found page, all inside a shared layout
- Movie data is loaded from a JSON file with `fetch()` through a service layer
- Loading, error (with retry) and empty states
- Create, read, update and delete movies, with a pre-populated edit form and a delete confirmation dialog
- Search by title, filter by status and genre
- Controlled forms with seven validation rules, field-level errors, and a submit button that is disabled while the form is invalid
- Simulated login with a fake token, protected routes, and logout
- Local state with `useState` and global state with Zustand
- Responsive layout for mobile (375 px) and laptop (1280 px)
- Accessibility: semantic HTML, labelled inputs, ARIA, keyboard navigation, skip link, visible focus (Lighthouse accessibility score: 100)
- Reusable components: `Button`, `FormField`, `MovieCard`, `StatusBadge`, `LoadingSpinner`, `ErrorMessage`, `EmptyState`, `ConfirmDialog`
- Unit and component tests with Vitest and React Testing Library
- Deployed to GitHub Pages

## Getting started

You need Node.js 20 or newer and Git.

```bash
git clone https://github.com/Mhrzn-Sherin/movie-watchlist.git
cd movie-watchlist
npm install
```

### Run the app

```bash
npm run dev
```

Open the address shown in the terminal, normally http://localhost:5173/movie-watchlist/

### Demo login

This is a simulation. There is no real account or server.

- Username: `demo`
- Password: `demo1234`

### Other scripts

| Command | What it does |
| --- | --- |
| `npm test` | Runs all tests once with Vitest |
| `npm run build` | Type-checks and builds the app into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes `dist/` to the `gh-pages` branch |

## Project structure

```text
src/
  components/   Reusable UI components and layout
  pages/        One component per route
  services/     movieService.ts, authService.ts (all data and login requests)
  store/        Zustand stores: movieStore.ts, authStore.ts
  types/        TypeScript types for movies and sessions
  utils/        Validation functions
  tests/        Vitest tests
public/
  data/movies.json   The JSON data file
```

## JSON data structure

Movies are stored in `public/data/movies.json` as an array of objects. The file is fetched with `fetch()` and treated like server data.

| Field | Type | Description |
| --- | --- | --- |
| `id` | number | Unique id |
| `title` | string | Movie title |
| `year` | number | Release year |
| `genre` | string | Main genre |
| `director` | string | Director name |
| `runtime` | number | Length in minutes |
| `rating` | number | Rating from 0 to 10 |
| `status` | `"watchlist"` or `"watched"` | Whether it has been seen |
| `notes` | string (optional) | Personal notes |

Example record:

```json
{
  "id": 2,
  "title": "Inception",
  "year": 2010,
  "genre": "Sci-Fi",
  "director": "Christopher Nolan",
  "runtime": 148,
  "rating": 8.8,
  "status": "watched",
  "notes": "Great ending."
}
```

**Important:** create, update and delete only change data in memory. Changes are lost when the page is refreshed, and the app shows a notice about this.

## State management

- **Local state (`useState`)**: form field values, search text and filters, whether a dialog is open. Only one component needs these.
- **Global state (Zustand)**: the movie list with its loading and error status (the JSON file acts as server state), and the login session. Several pages need these.

## Authentication and security limitations

Login is simulated. The service checks fixed demo credentials and returns a fake token that expires after 30 minutes. Protected routes redirect logged-out users to the login page, and logout clears the session.

The token is kept in `sessionStorage`, so it survives a refresh but is removed when the tab closes. Any script running on the page can read `sessionStorage`, so a cross-site scripting (XSS) attack could steal the token. A real application would keep its session token in an httpOnly, Secure cookie set by a server, which JavaScript cannot read, and would check every request on the server. Client-side route protection only hides pages in the interface, it does not secure data. Never put real passwords or keys in a front-end project.

## Testing

Tests use Vitest with jsdom and React Testing Library. Configuration is in `vite.config.ts` and `src/setupTests.ts`. Run them with `npm test`. They cover the validation rules, the movie service (with a mocked `fetch`), the auth store, and the `MovieCard`, `FormField`, `MovieForm` and `ProtectedRoute` components.

## Screenshots

### Home page
![Home page with featured movies](docs/screenshots/home.png)

### Movie list with search and filters
![Movie list with search box and filters](docs/screenshots/movies-list.png)

### Movie details
![Movie details page with edit and delete buttons](docs/screenshots/movie-detail.png)

### Form validation
![Add movie form showing validation errors and a disabled button](docs/screenshots/form-validation.png)

### Edit form (pre-populated)
![Edit form filled in with the existing movie data](docs/screenshots/edit-form.png)

### Delete confirmation
![Dialog asking the user to confirm deleting a movie](docs/screenshots/delete-dialog.png)

### Login
![Login page with demo credentials](docs/screenshots/login.png)

### Mobile layout (375 px)
![Movie list on a mobile-sized screen](docs/screenshots/mobile-movies.png)

## Reflection

<!-- Reflection  -->

## AI tools declaration

