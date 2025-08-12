import { Container, Typography } from '@mui/material';
import { LocationOn as LocationIcon } from '@mui/icons-material';

export default function NoTrip() {
    return (
        <Container maxWidth="xl" sx={{ py: 4, height: 'calc(100vh - 587px)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
            <LocationIcon sx={{ fontSize: 80, color: 'text.secondary', m: '0 auto' }} />
            <Typography variant="h5" color="text.secondary">
                No trip planned yet
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Use the form above to plan your adventure
            </Typography>
        </Container>
    );
}