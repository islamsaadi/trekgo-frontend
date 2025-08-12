import { useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
import { MapPin, Route as RouteIcon } from 'lucide-react';
import { useTrip } from '../../contexts/TripContext';
import WeatherDisplay from '../../components/Weather/WeatherDisplay';
import TripDetails from '../../components/Trip/TripDetails';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import SaveTrip from '../../components/Modal/SaveTrip';

import './PlanTrip.css';
const PlanTrip = () => {
  const {
    generateTrip,
    currentTrip,
    loading,
    error,
    clearError,
  } = useTrip();

  const [formData, setFormData] = useState({ destination: '', tripType: 'trek' });
  const [formErrors, setFormErrors] = useState({});
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);

  const handleFormChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors(prev => ({ ...prev, [name]: '' }));
    clearError();
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.destination.trim()) {
      errs.destination = 'Destination is required';
    } else if (formData.destination.trim().length < 2) {
      errs.destination = 'Destination must be at least 2 characters';
    }
    if (!formData.tripType) {
      errs.tripType = 'Trip type is required';
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleGenerateTrip = async e => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await generateTrip(formData.destination.trim(), formData.tripType);
    } catch {
      /* error shown via context */
    }
  };

  const handleSaveTrip = () => {
    if (!currentTrip?.data?.trip && !currentTrip?.routes) return;
    setSaveDialogOpen(true);
  };

  return (
    <Container margin="auto" maxWidth="xl" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 0 }}>
        Plan Your Adventure
      </Typography>

      <Grid container sx={{ flexDirection: 'column', gap: 3 }}>
        <Grid item xs={12} md={3}>
          <Paper elevation={4} sx={{ p: 3, borderRadius: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MapPin size={24} color="#2E7D32" sx={{ mr: 1 }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Trip Details
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleGenerateTrip} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <TextField
                fullWidth
                label="Destination"
                name="destination"
                className='destination-input'
                value={formData.destination}
                onChange={handleFormChange}
                error={!!formErrors.destination}
                helperText={formErrors.destination || 'Enter city, country, or region'}
                margin="normal"
                disabled={loading}
                placeholder="e.g., Cinque Terre, Italy"
                sx={{
                  'input:-internal-autofill-selected': {
                    backgroundColor: 'transparent !important',
                  }
                }}
              />

              <FormControl fullWidth margin="normal" error={!!formErrors.tripType}>
                <InputLabel>Trip Type</InputLabel>
                <Select
                  name="tripType"
                  value={formData.tripType}
                  onChange={handleFormChange}
                  label="Trip Type"
                  disabled={loading}
                >
                  <MenuItem value="trek">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <RouteIcon size={20} sx={{ mr: 1 }} />
                      <Typography> Trekking (5-15 km circular) </Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value="cycling">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <DirectionsBikeIcon />
                      <Typography> Cycling (2 days, max 60 km/day) </Typography>
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, py: 1.5, fontWeight: 'bold' }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate Trip'}
              </Button>

              {(currentTrip?.data?.trip || currentTrip) && (
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  sx={{ py: 1.5, fontWeight: 'bold' }}
                  onClick={handleSaveTrip}
                  disabled={loading}
                >
                  Save Trip
                </Button>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* ◾ Map & Details (wider!) */}
        <Grid item xs={12} md={9}>
          <Paper elevation={4} sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3, borderRadius: 1 }}>
            {(currentTrip?.weatherForecast?.length > 0 || currentTrip?.routes?.[0]?.weatherForecast?.length > 0) && (
              <Box >
                <WeatherDisplay weather={currentTrip?.weatherForecast || currentTrip?.routes?.[0]?.weatherForecast} />
              </Box>
            )}
            <TripDetails trip={currentTrip} />
          </Paper>
        </Grid>
      </Grid>

      <SaveTrip isDialogOpen={saveDialogOpen} setIsDialogOpen={setSaveDialogOpen} />

    </Container>
  );
};

export default PlanTrip;
