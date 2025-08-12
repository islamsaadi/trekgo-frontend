import {
    Alert,
    Box,
    Chip,
    Paper,
    Typography
} from '@mui/material';
import {
    EventRounded as EventIcon,
    TimerRounded as TimerIcon,
    StraightenRounded as DistanceIcon,
    LooksOneRounded as LooksOneIcon,
    LooksTwoRounded as LooksTwoIcon,
} from '@mui/icons-material';
import './RouteDetails.css';

export default function RouteDetails({ routes }) {
    return (
        <Box className="routeDetails">
            <Box className="routeDetailsHeader">
                <EventIcon fontSize='large' />
                <Typography className='routeDetailsTitle'>
                    Daily Route Details
                </Typography>
            </Box>

            {routes && routes.length > 0 ? (
                routes.map((route, index) => (
                    <Paper
                        key={route.day || index}
                        className='routeDetailsContainer'
                    >
                        <Box className='routeDetailsContainerHeader'>
                            <Typography className='routeDetailsContainerHeaderTitle'>
                                Day {route.day || index + 1}
                            </Typography>
                            <Box className='routeDetailsContainerHeaderChips'>
                                <Chip
                                    icon={<TimerIcon />}
                                    label={`${route.duration || 0} min`}
                                    color="info"
                                    variant="filled"
                                    size="small"
                                />
                                <Chip
                                    icon={<DistanceIcon />}
                                    label={`${route.distance || 0} km`}
                                    color="primary"
                                    variant="filled"
                                    size="small"
                                />
                            </Box>

                        </Box>

                        {
                            route.description && <Typography variant="body1">
                                {route.description}
                            </Typography>
                        }

                        <Box className='routeDetailsStartEndContainer'>
                            {route.startPoint && (
                                <Box className='routeDetailsStartEnd'>
                                    <Box className='routeDetailsStartEndBox'>
                                        <LooksOneIcon fontSize="medium" color="success" />
                                        <Typography color="success.main" className='routeDetailsStartEndText'>
                                            Start: {route.startPoint.name || 'Start Point'}
                                        </Typography>
                                    </Box>
                                    <Typography variant="caption" color="text.secondary" className='routeDetailsStartEndCoordinates'>
                                        [{route.startPoint.lat?.toFixed(4)}, {route.startPoint.lng?.toFixed(4)}]
                                    </Typography>
                                </Box>
                            )}
                            {route.endPoint && (
                                <Box className='routeDetailsStartEnd'>
                                    <Box className='routeDetailsStartEndBox'>
                                        <LooksTwoIcon fontSize="medium" color="error" />
                                        <Typography color="error.main" className='routeDetailsStartEndText'>
                                            End: {route.endPoint.name || 'End Point'}
                                        </Typography>
                                    </Box>
                                    <Typography variant="caption" color="text.secondary" className='routeDetailsStartEndCoordinates'>
                                        [{route.endPoint.lat?.toFixed(4)}, {route.endPoint.lng?.toFixed(4)}]
                                    </Typography>
                                </Box>
                            )}
                        </Box>

                    </Paper>
                ))
            ) : (
                <Alert severity="warning">
                    No route details available
                </Alert>
            )}
        </Box>
    );
}