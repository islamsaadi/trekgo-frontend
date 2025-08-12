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

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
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

The application will be available at `http://localhost:5173`

### Production Build

To build the application for production:

```bash
npm run build
```
or
```bash
yarn build
```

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
├── components/          # Reusable UI components
│   ├── Auth/           # Authentication components
│   ├── Map/            # Map-related components
│   ├── Modal/          # Modal dialogs
│   ├── Navigation/     # Navigation components
│   ├── Trip/           # Trip management components
│   └── Weather/        # Weather display components
├── contexts/           # React context providers
├── helpers/            # Utility functions
├── pages/              # Main application pages
├── services/           # API and external service integrations
└── assets/             # Static assets (images, icons, etc.)
```

## Technologies Used

- **React 19.1** - Frontend framework
- **Vite 6.3** - Build tool and development server
- **Material-UI (MUI)** - UI component library
- **React Router** - Client-side routing
- **React Leaflet** - Interactive maps
- **Axios** - HTTP client for API requests
- **React Hook Form** - Form management
- **TanStack Query** - Data fetching and state management
- **Day.js** - Date manipulation
- **Notistack** - Notification system
- **Yup** - Schema validation

## Environment Variables

Create a `.env` as .env.example file in the root directory with the following variables:

```env
VITE_API_URL=your_backend_api_url
# Add other environment variables as needed
```

## Screenshots

<!-- Add your screenshots here -->

### Login
![Login Page](screenshots/login.png)

### Home Page
![Home Page](screenshots/home.png)

### Trip Planning Interface
![Trip Planning](screenshots/trip-planning.png)

### Interactive Map
![Interactive Map](screenshots/map.png)

### Trip Details
![Trip Details](screenshots/trip-details.png)

### Trip History
![Trip History](screenshots/trip-history.png)

### Weather Information
![Weather Display](screenshots/weather.png)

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