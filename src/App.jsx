import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { TripProvider } from './contexts/TripContext';
import Navigation from './components/Navigation/Navigation';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import PlanTrip from './pages/PlanTrip/PlanTrip';
import TripHistory from './pages/TripHistory/TripHistory';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32',
    },
    secondary: {
      main: '#FF6F00',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <TripProvider>
          <Router>
            <div className="App">
              <Navigation />
              <main className="main-content">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route
                    path="/plan-trip"
                    element={
                      <ProtectedRoute>
                        <PlanTrip />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/trip-history"
                    element={
                      <ProtectedRoute>
                        <TripHistory />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/" element={<Navigate to="/plan-trip" replace />} />
                </Routes>
              </main>
            </div>
          </Router>
        </TripProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;