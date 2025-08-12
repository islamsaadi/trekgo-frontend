import {
  Box,
  Chip,
  Typography
} from '@mui/material';
import './LeftSide.css';


export default function LeftSideItem({ data, name, icon, isList = false, isChips = false }) {
  return (
    <>
      {data && data.length > 0 && (
        <Box className="leftSideItem">
          <Box className="leftSideItemHeader">
            {icon}
            <Typography className="leftSideItemTitle">
              {name}
            </Typography>
          </Box>
          {!isList && !isChips && <Typography className='leftSideItemContent'>
            {data}
          </Typography>}
          {isChips && <Box className='leftSideItemChips'>
            {data.map((item, index) => (
              <Chip
                key={index}
                label={item}
                size="medium"
                variant="outlined"
                color="secondary"
              />
            ))}
          </Box>}
          {isList && <Box component="ul" className='leftSideItemList'>
            {data.map((item, index) => (
              <Typography component="li" key={index} variant="body1">
                {item}
              </Typography>
            ))}
          </Box>}
        </Box>
      )}
    </>
  );
}