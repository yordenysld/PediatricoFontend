import type { DialogProps } from '@mui/material/Dialog';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

// ----------------------------------------------------------------------

type Props = DialogProps & {
  open: boolean;
  title?: string;
  audio: string;
  onClose: () => void;
};

export function FileReproductorDialog({
  open,
  onClose,
  audio,
  title = 'Reproducir Audio',
  ...other
}: Props) {
  

 

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose} {...other}>
      <DialogTitle sx={{ p: (theme) => theme.spacing(3, 3, 2, 3) }}> {title} </DialogTitle>

      <DialogContent dividers  sx={{pt: 1, pb: 0, border: 'none', }} >
       <Stack display="flex" flexDirection="row" alignItems="center" justifyContent="center">
       <audio controls autoPlay >
        <source  src={`${import.meta.env.VITE_SERVER_API}/${audio}`}  type="audio/mp3" />
        <track src="captions_en.vtt" kind="captions"  label="English"/>
       </audio>
       </Stack>
      </DialogContent>

      <DialogActions>

        
          <Stack direction="row" justifyContent="flex-end" flexGrow={1}>
            <Button variant="soft" onClick={onClose}>
              Cerrar
            </Button>
          </Stack>
        
      </DialogActions>
    </Dialog>
  );
}
