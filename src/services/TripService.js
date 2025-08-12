import { apiClient } from './ApiClient.js';

class TripService {
  constructor() {
    this.baseUrl = '/trips';
  }

  // === Generation (AI-powered) ===
  async generateTrip(destination, tripType) {
    try {
      const res = await apiClient.post(`${this.baseUrl}/generate`, { destination, tripType });
      const tripData = res.data.data || res.data.data.trip;
      return this.processTripData(tripData);
    } catch (err) {
      console.error('Trip generation failed:', err);
      throw err;
    }
  }

  // === CRUD ===

  /** Create a new trip */
  async saveTrip(tripData) {
    try {
      const payload = this.mapToBackendSchema(tripData);
      const res = await apiClient.post(this.baseUrl, payload);
      const savedTrip = res.data.data.trip || res.data.data;
      return this.processTripData(savedTrip);
    } catch (err) {
      console.error('Save trip failed:', err);
      throw err;
    }
  }

  /** List trips with optional query params: page, limit, sort, tripType, difficulty */
  async getUserTrips(params = {}) {
    try {
      const res = await apiClient.get(this.baseUrl, { params });
      const { trips, pagination } = res.data.data;
      return {
        trips: trips.map(this.processTripData.bind(this)),
        pagination
      };
    } catch (err) {
      console.error('Get trips failed:', err);
      throw err;
    }
  }

  /** Fetch one trip by ID (server has already refreshed weather) */
  async getTripById(tripId) {
    try {
      const res = await apiClient.get(`${this.baseUrl}/${tripId}`);
      // Handle new server response structure
      const trip = res.data.data.trip || res.data.data;
      return this.processTripData(trip);
    } catch (err) {
      console.error('Get trip failed:', err);
      throw err;
    }
  }

  /** Update an existing trip */
  async updateTrip(tripId, tripData) {
    try {
      const payload = this.mapToBackendSchema(tripData);
      const res = await apiClient.put(`${this.baseUrl}/${tripId}`, payload);
      // Handle new server response structure
      const updatedTrip = res.data.data.trip || res.data.data;
      return this.processTripData(updatedTrip);
    } catch (err) {
      console.error('Update trip failed:', err);
      throw err;
    }
  }

  /** Delete a trip */
  async deleteTrip(tripId) {
    try {
      await apiClient.delete(`${this.baseUrl}/${tripId}`);
      return true;
    } catch (err) {
      console.error('Delete trip failed:', err);
      throw err;
    }
  }

  // === Utilities ===

  /** Convert raw backend data into frontend-friendly shape */
  processTripData(raw) {
    if (!raw) return null;
    return {
      id: raw._id || raw.id,
      name: raw.name,
      description: raw.description,
      destination: raw.destination,
      tripType: raw.tripType,
      totalDistance: raw.totalDistance,
      estimatedDuration: raw.estimatedDuration,
      estimatedDays: raw.estimatedDays,
      difficulty: raw.difficulty,
      equipment: raw.equipment || [],
      tips: raw.tips || [],
      highlights: raw.highlights || [],
      countryImage: raw.countryImage,
      isPublic: raw.isPublic,
      tags: raw.tags || [],
      rating: raw.rating,
      notes: raw.notes,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      weatherForecast: raw.weatherForecast || [],
      routes: (raw.routes || []).map(r => ({
        day: r.day,
        distance: r.distance,
        duration: r.duration,
        startPoint: { ...r.startPoint, name: r.startPoint.name },
        endPoint: { ...r.endPoint, name: r.endPoint.name },
        waypoints: r.waypoints || [],
        coordinates: r.coordinates || [],
        elevation: r.elevation || { ascent: 0, descent: 0 },
        instructions: r.instructions || [],
        weatherForecast: r.weatherForecast || []
      }))
    };
  }

  /** Map frontend trip object into backend schema */
  mapToBackendSchema(trip) {
    return {
      name: trip.name,
      description: trip.description,
      destination: trip.destination,
      tripType: trip.tripType,
      totalDistance: trip.totalDistance,
      estimatedDuration: trip.estimatedDuration,
      estimatedDays: trip.estimatedDays,
      difficulty: trip.difficulty,
      equipment: trip.equipment,
      tips: trip.tips,
      highlights: trip.highlights,
      countryImage: trip.countryImage,
      isPublic: trip.isPublic,
      tags: trip.tags,
      weatherForecast: trip.weatherForecast || [],
      routes: (trip.routes || []).map(r => ({
        day: r.day,
        distance: r.distance,
        duration: r.duration,
        startPoint: { lat: r.startPoint.lat, lng: r.startPoint.lng, name: r.startPoint.name },
        endPoint: { lat: r.endPoint.lat, lng: r.endPoint.lng, name: r.endPoint.name },
        waypoints: r.waypoints || [],
        coordinates: r.coordinates || [],
        instructions: r.instructions || []
      }))
    };
  }

}

export const tripService = new TripService();
