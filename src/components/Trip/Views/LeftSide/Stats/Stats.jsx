import {
    Box,
    Chip
} from '@mui/material';
import {
    AccessTime as TimeIcon,
    Straighten as DistanceIcon,
    CrisisAlertRounded as AlertIcon
} from '@mui/icons-material';
import { getDifficultyColor } from '../../../../../helpers/utils';
import './Stats.css';


export default function Stats({ totalDistance, estimatedDuration, estimatedDays, difficulty }) {
    return (
        <Box className="statsItemsHeader">
            <Chip
                icon={<DistanceIcon />}
                label={`${totalDistance || 0} km`}
                variant="outlined"
                color="primary"
                size="small"
            />
            <Chip
                icon={<TimeIcon />}
                label={`${estimatedDuration || 0} min`}
                variant="outlined"
                color="primary"
                size="small"
            />
            <Chip
                icon={<AlertIcon />}
                label={difficulty || 'Moderate'}
                color={getDifficultyColor(difficulty)}
                variant="outlined"
                size="small"
            />
            <Chip
                label={`${estimatedDays || 1} day${estimatedDays > 1 ? 's' : ''}`}
                variant="outlined"
                size="small"
            />
        </Box>
    );
}