import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Alert,
  CircularProgress,
  TextField,
  InputAdornment,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from '@mui/material';
import {
  Search,
  Delete,
  Visibility,
  Route,
  CalendarToday,
  LocationOn,
} from '@mui/icons-material';
import { useTrip } from '../../contexts/TripContext';
import MapComponent from '../../components/Map/MapComponent';
import TripDetails from '../../components/Trip/TripDetails';
import WeatherDisplay from '../../components/Weather/WeatherDisplay';
import { upperCaseFirstLetter } from '../../helpers/utils';
import './TripHistory.css';

const TripHistory = () => {
  const { trips, loadTrips, deleteTrip, loading, error } = useTrip();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [tripToDelete, setTripToDelete] = useState(null);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  const filteredTrips = trips.filter(trip =>
    trip.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.destination?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewTrip = (trip) => {
    setSelectedTrip(trip);
    setViewDialogOpen(true);
  };

  const handleDeleteClick = (trip) => {
    setTripToDelete(trip);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (tripToDelete) {
      try {
        await deleteTrip(tripToDelete.id);
        setDeleteDialogOpen(false);
        setTripToDelete(null);
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  const handleCloseDialogs = () => {
    setViewDialogOpen(false);
    setDeleteDialogOpen(false);
    setSelectedTrip(null);
    setTripToDelete(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTripTypeColor = (tripType) => {
    return tripType === 'cycling' ? '#FF6F00' : '#2E7D32';
  };

  if (loading && trips.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold' }}>
        Your Trip History
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper elevation={2} sx={{ p: 2, borderRadius: 1 }}>
        <Grid container spacing={3} alignItems="center" sx={{ justifyContent: 'space-between' }}>
          <Grid item xs={6} md={6} className='search-container'>
            <TextField
              fullWidth
              className='search-input'
              placeholder="Search trips by name, destination, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={6} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2" fontSize={18} sx={{ fontWeight: 'bold', color: 'black' }}>
                {filteredTrips.length} trip{filteredTrips.length !== 1 ? 's' : ''} found
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Trip Cards */}
      {filteredTrips.length === 0 ? (
        <Paper elevation={2} sx={{ p: 6, textAlign: 'center', borderRadius: 1, height: 'calc(100vh - 30vh)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          <Route sx={{ fontSize: 64, color: 'text.secondary' }} />
          <Typography variant="h5" color="text.secondary">
            {trips.length === 0 ? 'No trips saved yet' : 'No trips match your search'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {trips.length === 0 ?
              'Start planning your first adventure!' :
              'Try adjusting your search criteria'
            }
          </Typography>
        </Paper>
      ) : (
        <Grid container className="trip-container">
          {filteredTrips.map((trip) => (
            <Grid item key={trip.id} sx={{ width: { xs: '100%', sm: '48%', md: '32%' } }}>
              <Card
                elevation={4}
                className="trip-card"
              >
                <CardContent className='trip-card-content'>
                  <Box className="trip-card-header">
                    <Typography variant="h6" component="h2" className='trip-card-title'>
                      {upperCaseFirstLetter(trip.name) || `${upperCaseFirstLetter(trip.destination)} Trip`}
                    </Typography>
                    <Chip
                      label={trip.tripType === 'cycling' ? 'Cycling' : 'Trekking'}
                      size="small"
                      sx={{
                        backgroundColor: getTripTypeColor(trip.tripType),
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>

                  <Box className="trip-card-details">
                    <Box className="trip-card-details-item">
                      <LocationOn sx={{ fontSize: 25, color: 'text.secondary', ml: -0.375 }} />
                      <Typography className="trip-card-details-text">
                        {upperCaseFirstLetter(trip.destination)}
                      </Typography>
                    </Box>
                    <Box className="trip-card-details-item">
                      <CalendarToday sx={{ fontSize: 18, color: 'text.secondary', mt: 0.375 }} />
                      <Typography sx={{ fontWeight: '500', fontSize: 16, color: 'text.secondary' }}>
                        Created {formatDate(trip.createdAt)}
                      </Typography>
                    </Box>

                  </Box>

                  {trip.description && (
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
                      <Typography color="text.secondary" sx={{ fontWeight: 'bold', fontSize: 18, color: 'text.secondary' }}>
                        Description:
                      </Typography>
                      <Typography sx={{ fontSize: 16, color: 'text.primary', lineHeight: 1.6 }}>
                        {trip.description.length > 100
                          ? `${trip.description.substring(0, 100)}...`
                          : trip.description
                        }
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', gap: 2, mt: 'auto' }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', fontSize: 16 }}>
                        Distance
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        {trip.totalDistance || 0} km
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', fontSize: 16 }}>
                        Duration
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        {trip.estimatedDuration || 1} min
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', fontSize: 16 }}>
                        Routes
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        {trip.routes?.length || 0}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 3, pt: 0, display: 'flex', gap: 1 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ borderRadius: 1 }}
                    startIcon={<Visibility />}
                    onClick={() => handleViewTrip(trip)}
                  >
                    View Details
                  </Button>
                  <IconButton
                    color="error"
                    onClick={() => handleDeleteClick(trip)}
                    sx={{ '&:hover, &:active': { backgroundColor: 'rgba(255, 0, 0, 0.1)', borderRadius: '4px' }, ml: '0 !important' }}
                  >
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* View Trip Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={handleCloseDialogs}
        maxWidth="xl"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 'bold', p: 3 }}>
          {selectedTrip?.name || `${selectedTrip?.destination} Trip`}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedTrip && (
            <Box>
              <Box>
                {(selectedTrip?.data?.trip?.weatherForecast || selectedTrip?.weatherForecast || selectedTrip?.data?.trip?.routes?.[0]?.weatherForecast || selectedTrip?.routes?.[0]?.weatherForecast) && (
                  <Box>
                    <WeatherDisplay weather={selectedTrip?.data?.trip?.weatherForecast || selectedTrip?.weatherForecast || selectedTrip?.data?.trip?.routes?.[0]?.weatherForecast || selectedTrip?.routes?.[0]?.weatherForecast} />
                  </Box>
                )}
              </Box>
              <Box >
                <TripDetails trip={selectedTrip} />
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseDialogs} variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDialogs}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>
          Delete Trip
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{tripToDelete?.name || tripToDelete?.destination}"?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseDialogs}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TripHistory;