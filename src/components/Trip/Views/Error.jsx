import { Alert, Container, Paper, Typography } from '@mui/material';

export default function Error({ error }) {
    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Paper sx={{ p: 4 }}>
                <Alert severity="error" sx={{ mb: 3 }}>
                    <Typography variant="h6">Route Generation Failed</Typography>
                    <Typography variant="body2">{error}</Typography>
                </Alert>
                <Button
                    variant="contained"
                    onClick={() => window.location.reload()}
                    sx={{ mt: 2 }}
                >
                    Try Again
                </Button>
            </Paper>
        </Container>
    );
}