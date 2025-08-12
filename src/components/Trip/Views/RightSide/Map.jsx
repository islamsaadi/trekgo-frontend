import {
    Box,
    Typography
} from '@mui/material';
import {
  MapRounded as MapIcon
} from '@mui/icons-material';
import MapComponent from '../../../Map/MapComponent';

export default function Map({ trip }) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, height: '32px' }}>
                <MapIcon fontSize='large' />
                <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: '500', fontSize: '1.4rem', lineHeight: 1.6 }}>
                    Interactive Route Map
                </Typography>
            </Box>

            <Box sx={{ height: '600px', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <MapComponent trip={trip} />
            </Box>
        </Box>
    );
}