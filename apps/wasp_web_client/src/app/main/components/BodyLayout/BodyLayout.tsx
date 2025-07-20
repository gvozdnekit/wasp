import { FC, ReactNode } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

interface BodyLayoutProps {
  children?: ReactNode;
  // props
}

const BodyLayout: FC<BodyLayoutProps> = ({ children, ...props }) => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        {children}
      </Grid>
    </Box>
  );
};

export default BodyLayout;