import { CircularProgress, Container, Paper, Typography } from '@mui/material';

export default function Loading() {
    return (
        <Container maxWidth="xl">
            <Paper sx={{ p: 4, textAlign: 'center', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <CircularProgress sx={{ mb: 3 }} size={60} />
                <Typography variant="h5" gutterBottom>
                    Generating your route...
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Using AI to plan the perfect route with real navigation data
                </Typography>
            </Paper>
        </Container>
    );
}