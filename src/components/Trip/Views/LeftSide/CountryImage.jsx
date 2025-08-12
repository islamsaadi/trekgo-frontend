import { Box } from '@mui/material';

export default function CountryImage({ countryImage, destination }) {
    return (
        <>
            {countryImage && (
                <Box>
                    <img
                        src={countryImage}
                        alt={`${destination} scenery`}
                        style={{
                            width: '100%',
                            height: '300px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        }}
                        onError={(e) => {
                            console.warn('Image failed to load, using fallback');
                            e.target.src = `https://picsum.photos/800/300?random=${Date.now()}`;
                        }}
                    />
                </Box>
            )}
        </>
    );
}