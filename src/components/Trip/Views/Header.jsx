import { Box, Typography } from '@mui/material';
import { getTripIcon, upperCaseFirstLetter } from '../../../helpers/utils';

export default function Header({ tripType, destination, city }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {getTripIcon(tripType)}
            <Box>
                <Typography sx={{ fontWeight: 'bold', fontSize: '2.2rem', lineHeight: 1.2 }}>
                    {upperCaseFirstLetter(destination)} — {tripType === 'cycling' ? 'Cycling Tour' : 'Trekking Adventure'}
                </Typography>
                {city && city !== destination && (
                    <Typography variant="h6" color="text.secondary">
                        Route around {city}
                    </Typography>
                )}
            </Box>
        </Box>
    );
}