# NovaCart - Client Application

Frontend for a MERN-based ecommerce platform with product browsing, product detail pages, cart management, user authentication, and payment initiation.

## Tech Stack

- React 18
- Redux + Redux Thunk
- React Router v6
- Material UI 5
- Axios

## Key Features

- Product listing and detail view
- Cart add/remove flow with quantity updates
- User login and signup
- Payment request integration with backend
- Shared API base URL configuration using environment variables

## Project Structure

```
src/
	Components/
		Cart/
		Header/
		Home/
		ItemDetails/
		Login/
	context/
	redux/
		actions/
		constants/
		reducers/
	service/
		api.js
		config.js
```

## Environment Setup

Create a `.env` file in the `client` folder:

```
REACT_APP_API_BASE_URL=http://localhost:8000
```

If this variable is not set, the client falls back to `http://localhost:8000`.

## Run Locally

1. Install dependencies:

```
npm install
```

2. Start development server:

```
npm start
```

Client runs on [http://localhost:3000](http://localhost:3000).

## Build

```
npm run build
```

Generates an optimized production build in the `build` folder.

## Notes

- API endpoints are centralized through `src/service/config.js` to avoid hardcoded URLs scattered across files.
- This repository is organized to keep UI components, state management, and API access clearly separated for easier maintenance.
