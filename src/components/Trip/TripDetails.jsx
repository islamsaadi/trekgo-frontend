import {
  Box,
  Paper,
  Container,
  Grid
} from '@mui/material';
import {
  HighlightRounded as HighlightIcon,
  BackpackRounded as BackpackIcon,
  TipsAndUpdatesRounded as TipsIcon
} from '@mui/icons-material';
import LeftSideItem from './Views/LeftSide/LeftSideItem';
import Stats from './Views/LeftSide/Stats/Stats';
import Map from './Views/RightSide/Map';
import RouteDetails from './Views/RightSide/RouteDetails/RouteDetails';
import CountryImage from './Views/LeftSide/CountryImage';
import NoTrip from './Views/NoTrip';
import Loading from './Views/Loading';
import Header from './Views/Header';
import Error from './Views/Error';
import './TripDetails.css';

export default function TripDetails({ trip, loading = false, error = null }) {

  if (loading) return <Loading />;

  if (error) return <Error error={error} />;

  const tripData = trip?.data?.trip || trip;

  if (!tripData) return <NoTrip trip={tripData} />

  return (
    <Container maxWidth="xl" className="tripDetails_container">
      <Paper className='tripDetails_paper'>
        <Header tripType={tripData.tripType} destination={tripData.destination} city={tripData.city} />
        <Grid container spacing={3}>
          <Grid item className='tripDetails_leftSide'>
            <Stats
              totalDistance={tripData.totalDistance}
              estimatedDuration={tripData.estimatedDuration}
              estimatedDays={tripData.estimatedDays}
              difficulty={tripData.difficulty}
            />
            <CountryImage countryImage={tripData.countryImage} destination={tripData.destination} />
            <Box sx={{ display: 'grid', gap: 3 }}>
              <LeftSideItem data={tripData.highlights} name="Highlights" icon={<HighlightIcon fontSize='medium' className='icon' />} isList={true} />
              <LeftSideItem data={tripData.equipment} name="Equipment" icon={<BackpackIcon fontSize='medium' className='icon' />} isChips={true} />
              <LeftSideItem data={tripData.tips} name="Tips" icon={<TipsIcon fontSize='medium' className='icon' />} isList={true} />
            </Box>
          </Grid>
          <Grid item className='tripDetails_rightSide'>
            <Map trip={tripData} />
            <RouteDetails routes={tripData.routes} />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}