import { Button } from '@mui/material';

interface ButtonAppProps {
  text: string;
  color: 'red' | 'white' | 'black' | 'blackbg';
  className?: string;
}

export const ButtonApp = ({ text, color, className }: ButtonAppProps) => {
  return (
    <Button
      variant="contained"
      sx={{
        textTransform: 'none',
        backgroundColor: `var(--${color})`,
        fontSize: '18px',
        fontWeight: 'bold',
      }}
      size="large"
      className={className}
    >
      {text}
    </Button>
  );
};
