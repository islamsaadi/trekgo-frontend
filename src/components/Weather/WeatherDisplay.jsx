import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Thermometer
} from 'lucide-react';

export default function WeatherDisplay({ weather }) {
  if (!Array.isArray(weather) || weather.length === 0) {
    return null;
  }

  const getIcon = desc => {
    const d = desc.toLowerCase();
    if (d.includes('clear')) return <Sun size={24} />;
    if (d.includes('rain')) return <CloudRain size={24} />;
    if (d.includes('cloud')) return <Cloud size={24} />;
    return <Sun size={24} />;
  };

  const formatDate = ds => {
    const date = new Date(ds);
    const today = new Date();
    if (date.toDateString() === today.toDateString()) return 'Today';
    const tom = new Date();
    tom.setDate(today.getDate() + 1);
    if (date.toDateString() === tom.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Paper
      elevation={4}
      sx={{
        background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
        color: 'white',
        borderRadius: 1,
        overflow: 'hidden'
      }}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Thermometer size={24} style={{ marginRight: 8 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            3-Day Weather Forecast
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {weather.map((day, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card
                sx={{
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white'
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1
                    }}
                  >
                    <Box>
                      {getIcon(day.weather.description)}
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {formatDate(day.date)}
                      </Typography>
                      <Typography variant="body2">
                        {day.weather.description}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mt: 1 }}>
                    <Typography variant="h6">
                      {day.avgTemp.toFixed(0)}°C
                    </Typography>
                    <Typography variant="body2">
                      {day.minTemp.toFixed(0)}° / {day.maxTemp.toFixed(0)}°
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', mt: 1, gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Wind size={14} />
                      <Typography variant="caption">
                        {day.avgWindSpeed} m/s
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Droplets size={14} />
                      <Typography variant="caption">
                        {day.avgHumidity}%
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Paper>
  );
}
