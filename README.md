# Module 11 Full Stack App

A React and TypeScript front end that talks to a REST API (ReqRes), logs in with a token, and protects the dashboard.

## What it has
- React Router with Home, Login and Dashboard pages
- Login that gets a token from the API and saves it in local storage (AuthContext)
- ProtectedRoute that sends you to /login if there is no token
- A custom hook, useApi, that fetches data and sends the token with the request
- Logout that removes the token and blocks the dashboard again
- Environment variables for the API url

## Environment variables
Make a `.env` file in the project root (see `.env.example`):
```
VITE_API_URL=https://reqres.in/api
VITE_API_KEY=your key here
```
ReqRes asks for a free API key. Get one on reqres.in and put it in VITE_API_KEY. On Vercel add the same two variables in the project settings.

## Demo login
- email: eve.holt@reqres.in
- password: cityslicka

## CORS
The React app runs on a different origin than the API, so the API has to send the Access-Control-Allow-Origin header or the browser blocks the request. You can see it in the Network tab under the response headers.

## How to run
```
npm install
npm run dev
```

## Links
- GitHub: (add link)
- Front end (Vercel): (add link)
- API: https://reqres.in/api
