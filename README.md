# Module 11 Full Stack App
A React and TypeScript app that logs in through the ReqRes API and has a protected dashboard.

## Features
* Home, Login and Dashboard pages
* Token login saved in local storage
* Dashboard only works when logged in
* Logout

## Setup
Make a `.env` file (also add these on Vercel):
```
VITE_API_URL=https://reqres.in/api
VITE_API_KEY=your key here
```
You can get a free key at reqres.in.
Then run:
```
npm install
npm run dev
```

## Demo Login
* Email: eve.holt@reqres.in
* Password: cityslicka

## CORS
The app and API are on different origins, so the API has to send the `Access-Control-Allow-Origin` header or the browser blocks the request.