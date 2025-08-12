import {
  createContext,
  useContext,
  useState,
  useCallback
} from 'react';
import { tripService } from '../services/TripService.js';

const TripContext = createContext();

export const useTrip = () => {
  const ctx = useContext(TripContext);
  if (!ctx) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return ctx;
};

export const TripProvider = ({ children }) => {
  const [currentTrip, setCurrentTrip] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Generate a new trip
  const generateTrip = useCallback(async (destination, tripType) => {
    setLoading(true);
    setError(null);
    try {
      const trip = await tripService.generateTrip(destination, tripType);
      setCurrentTrip(trip);
      return trip;
    } catch (err) {
      const msg = `Failed to generate trip: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save a planned trip
  const saveTrip = useCallback(async (tripData) => {
    setError(null);
    try {
      const saved = await tripService.saveTrip(tripData);
      setTrips(prev => [...prev, saved]);
      return saved;
    } catch (err) {
      const msg = `Failed to save trip: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    }
  }, []);

  // Load all saved trips
  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { trips: list } = await tripService.getUserTrips();
      setTrips(list);
      return list;
    } catch (err) {
      const msg = `Failed to load trips: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete a saved trip
  const deleteTrip = useCallback(async (tripId) => {
    setError(null);
    try {
      await tripService.deleteTrip(tripId);
      setTrips(prev => prev.filter(t => t.id !== tripId));
      return true;
    } catch (err) {
      const msg = `Failed to delete trip: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    }
  }, []);

  // Update a saved trip
  const updateTrip = useCallback(async (tripId, tripData) => {
    setError(null);
    try {
      const updated = await tripService.updateTrip(tripId, tripData);
      setTrips(prev => prev.map(t => t.id === tripId ? updated : t));
      if (currentTrip?.id === tripId) {
        setCurrentTrip(updated);
      }
      return updated;
    } catch (err) {
      const msg = `Failed to update trip: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    }
  }, [currentTrip]);

  // Fetch one trip by ID
  const getTripById = useCallback(async (tripId) => {
    setError(null);
    try {
      const trip = await tripService.getTripById(tripId);
      return trip;
    } catch (err) {
      const msg = `Failed to get trip: ${err.message}`;
      setError(msg);
      throw new Error(msg);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const clearCurrentTrip = useCallback(() => setCurrentTrip(null), []);


  const value = {
    currentTrip,
    trips,
    loading,
    error,
    setCurrentTrip,
    setTrips,
    generateTrip,
    saveTrip,
    loadTrips,
    deleteTrip,
    updateTrip,
    getTripById,
    clearError,
    clearCurrentTrip,
  };

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
};
