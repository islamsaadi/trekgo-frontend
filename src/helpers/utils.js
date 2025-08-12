import {
  DirectionsBike as BikeIcon,
  HikingRounded as HikingIcon
} from '@mui/icons-material';

export const upperCaseFirstLetter = (str) => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy': return 'success';
    case 'moderate': return 'warning';
    case 'hard': return 'error';
    default: return 'default';
  }
};

export const getTripIcon = (tripType) => {
  return tripType === 'cycling' ? <BikeIcon sx={{ fontSize: 40 }} /> : <HikingIcon sx={{ fontSize: 40 }} />;
};
