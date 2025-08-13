<div align="center">
    <img src="src/assets/trip-logo.gif" alt="Travel Planner TrekGO" style="height: 200px;width:200px" />
</div>

# Travel Planner (TrekGO) Frontend

A modern, responsive travel planning application built with React and Vite. This application allows users to plan trips, view interactive maps, check weather information, and manage their travel itineraries with an intuitive user interface.

## Back End ?
Find here: 
```
https://github.com/islamsaadi/trekgo-backend
```

## Features

- 🗺️ **Interactive Maps**: Plan your routes with Leaflet-powered interactive maps
- 🌤️ **Weather Integration**: Get real-time weather information for your destinations
- 📱 **Responsive Design**: Material-UI components for a seamless experience across devices
- 🔐 **User Authentication**: Secure login and registration system
- 💾 **Trip Management**: Save, view, and manage your travel plans
- 🛣️ **Route Planning**: Detailed route information and planning tools

## Requirements

Before running this application, make sure you have the following installed:

- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher) or **yarn** (version 1.22 or higher)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## Backend Connection

### Prerequisites
Before running the frontend, ensure you have the backend server running:

1. **Backend Repository**: [TrekGO Backend](https://github.com/islamsaadi/trekgo-backend)
2. **Backend Server**: Must be running on `http://localhost:5005`
3. **Default API Endpoint**: `http://localhost:5005/api`


## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/islamsaadi/trekgo-frontend
   cd travel-planner-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Environment Setup**:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration:
   ```env
   VITE_API_URL=http://localhost:5005/api
   ```

## How to Run

### Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```
or
```bash
yarn dev
```

**Important**: Ensure the backend server is running on `http://localhost:5005` before starting the frontend.


## How to Use

1. **Registration/Login**: Start by creating an account or logging in with existing credentials
2. **Plan a Trip**: Use the trip planning interface to create new travel itineraries
3. **Interactive Map**: Click and interact with the map to select destinations and plan routes
4. **Weather Information**: Check weather conditions for your planned destinations
5. **Save Trips**: Save your planned trips for future reference
6. **Trip History**: View and manage your previously planned trips
7. **Trip Details**: Access detailed information about routes, statistics, and destinations

## Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── Auth/               # Authentication components
│   │   └── ProtectedRoute.jsx
│   ├── Map/                # Map-related components
│   │   └── MapComponent.jsx
│   ├── Modal/              # Modal dialogs
│   │   └── SaveTrip.jsx
│   ├── Navigation/         # Navigation components
│   │   ├── Navigation.jsx
│   │   └── Navigation.css
│   ├── Trip/               # Trip management components
│   │   ├── TripDetails.jsx
│   │   ├── TripDetails.css
│   │   └── Views/          # Trip view components
│   │       ├── Error.jsx
│   │       ├── Header.jsx
│   │       ├── Loading.jsx
│   │       ├── NoTrip.jsx
│   │       ├── LeftSide/
│   │       │   ├── CountryImage.jsx
│   │       │   ├── LeftSide.css
│   │       │   ├── LeftSideItem.jsx
│   │       │   └── Stats/
│   │       │       ├── Stats.jsx
│   │       │       └── Stats.css
│   │       └── RightSide/
│   │           ├── Map.jsx
│   │           └── RouteDetails/
│   │               ├── RouteDetails.jsx
│   │               └── RouteDetails.css
│   └── Weather/            # Weather display components
│       └── WeatherDisplay.jsx
├── contexts/               # React context providers
│   └── AuthContext.jsx    # Authentication context
│   └── TripContext.jsx    # Trip management context
├── helpers/                # Utility functions and classes
│   ├── AuthManager.js     # Authentication state management
│   └── utils.js           # General utility functions
├── hooks/                  # Custom React hooks
│   └── useAuth.js         # Authentication hook
├── pages/                  # Main application pages
│   ├── Auth/              # Authentication pages
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── PlanTrip/          # Trip planning page
│   │   ├── PlanTrip.jsx
│   │   └── PlanTrip.css
│   └── TripHistory/       # Trip history page
│       ├── TripHistory.jsx
│       └── TripHistory.css
├── services/               # API and external service integrations
│   ├── ApiClient.js       # HTTP client with interceptors
│   ├── AuthService.js     # Authentication API calls
│   └── TripService.js     # Trip-related API calls
└── assets/                # Static assets (images, icons, etc.)
    ├── logo.svg
    ├── react.svg
    └── trip-logo.gif
```

## Architecture Overview

### Authentication System
- **Modular Design**: Authentication logic is separated into multiple files for better maintainability
- **AuthContext**: Manages global authentication state
- **AuthManager**: Handles token storage and retrieval
- **AuthService**: Handles API calls for authentication
- **useAuth Hook**: Provides easy access to authentication state and methods
- **ProtectedRoute**: Protects routes that require authentication

### API Integration
- **ApiClient**: Centralized HTTP client with interceptors for authentication and error handling
- **Service Pattern**: Separate service classes for different API domains (Auth, Trip, etc.)
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Token Management**: Automatic token attachment and refresh handling

## Technologies Used

- **React 19.1** - Frontend framework with latest features
- **Vite 6.3** - Fast build tool and development server
- **Material-UI (MUI) 7.1** - Modern UI component library
- **React Router 7.6** - Client-side routing
- **React Leaflet 5.0** - Interactive maps integration
- **Axios 1.10** - HTTP client for API requests
- **React Hook Form 7.58** - Performant form management
- **TanStack Query 5.80** - Data fetching and state management
- **Day.js 1.11** - Lightweight date manipulation
- **Notistack 3.0** - Toast notification system
- **Yup 1.6** - Schema validation
- **js-cookie 3.0** - Cookie management
- **Lucide React 0.518** - Modern icon library

### Development Tools
- **Vite Plugin React 4.5** - React integration for Vite

## Screenshots

### Login
<div align="center">
    <img src="screenshots/login.png" alt="Travel Planner TrekGO Login" style="height: 400px;width:700px" />
</div>

### Home Page
<div align="center">
    <img src="screenshots/home.png" alt="Travel Planner TrekGO home" style="height: 400px;width:700px" />
</div>

### Trip Planning Interface
<div align="center">
    <img src="screenshots/trek-trip1.png" alt="Travel Planner TrekGO trek-trip1" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/trek-trip2.png" alt="Travel Planner TrekGO trek-trip2" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/trek-trip3.png" alt="Travel Planner TrekGO trek-trip3" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/save-trip.png" alt="Travel Planner TrekGO save-trip" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/history.png" alt="Travel Planner TrekGO history" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/view-trip.png" alt="Travel Planner TrekGO view-trip" style="height: 400px;width:700px" />
</div>


<div align="center">
    <img src="screenshots/cycle-trip1.png" alt="Travel Planner TrekGO cycle-trip1" style="height: 400px;width:700px" />
</div>

<div align="center">
    <img src="screenshots/cycle-trip2.png" alt="Travel Planner TrekGO cycle-trip2" style="height: 400px;width:700px" />
</div>


## License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2025 TrekGO Frontend

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

**Happy Traveling! ✈️**