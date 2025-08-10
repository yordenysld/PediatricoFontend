import type { IFileManager } from 'src/types/file';

import axios from 'axios';
import { useState, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import TableRow, { tableRowClasses } from '@mui/material/TableRow';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useDoubleClick } from 'src/hooks/use-double-click';
import { useCopyToClipboard } from 'src/hooks/use-copy-to-clipboard';

import { fDate, fTime } from 'src/utils/format-time';

import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { FileReproductorDialog } from './file-reproducir-Audio';
import { FileManagerShareDialog } from './file-manager-share-dialog';
import { FileManagerFileDetails } from './file-manager-file-details';
// ----------------------------------------------------------------------

type Props = {
  row: IFileManager;
  selected: boolean;
  onSelectRow: () => void;
  onDeleteRow: () => void;
};

export function FileManagerTableRow({ row, selected, onSelectRow, onDeleteRow }: Props) {
  const theme = useTheme();

  const { copy } = useCopyToClipboard();

  const [inviteEmail, setInviteEmail] = useState('');

  const favorite = useBoolean(row.isFavorited);

  const details = useBoolean();

  const share = useBoolean();

  const confirm = useBoolean();

  const popover = usePopover();
  const audioDialog = usePopover();

  const handleChangeInvite = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setInviteEmail(event.target.value);
  }, []);

const download = useCallback(async(url:string,name:string)=>{
 
        try {
            const response = await axios.get(url, {
                responseType: 'blob', // Importante para manejar archivos binarios
            });

            // Crear una URL de descarga
            const blob = new Blob([response.data], { type: response.headers['content-type'] });
            console.log(blob);
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = `${name}.mp3`; // Nombre con el que quieres guardar el archivo
            link.click();
        } catch (error) {
            console.error('Error al descargar el archivo', error);
        }
},[]);

  const handleClick = useDoubleClick({
    click: () => {
      details.onTrue();
    },
    doubleClick: () => console.info('DOUBLE CLICK'),
  });

  const handleCopy = useCallback(() => {
    toast.success('Copied!');
    copy(row.url);
  }, [copy, row.url]);

  const defaultStyles = {
    borderTop: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    borderBottom: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    '&:first-of-type': {
      borderTopLeftRadius: 16,
      borderBottomLeftRadius: 16,
      borderLeft: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    },
    '&:last-of-type': {
      borderTopRightRadius: 16,
      borderBottomRightRadius: 16,
      borderRight: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    },
  };

  return (
    <>
      <TableRow
        selected={selected}
        sx={{
          borderRadius: 2,
          [`&.${tableRowClasses.selected}, &:hover`]: {
            backgroundColor: 'background.paper',
            boxShadow: theme.customShadows.z20,
            transition: theme.transitions.create(['background-color', 'box-shadow'], {
              duration: theme.transitions.duration.shortest,
            }),
            '&:hover': { backgroundColor: 'background.paper', boxShadow: theme.customShadows.z20 },
          },
          [`& .${tableCellClasses.root}`]: { ...defaultStyles },
          ...(details.value && { [`& .${tableCellClasses.root}`]: { ...defaultStyles } }),
        }}
      >
        <TableCell padding="checkbox">
          <Checkbox
            checked={selected}
            onDoubleClick={() => console.info('ON DOUBLE CLICK')}
            onClick={onSelectRow}
            inputProps={{ id: `row-checkbox-${row.id}`, 'aria-label': `row-checkbox` }}
          />
        </TableCell>

        <TableCell onClick={handleClick}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FileThumbnail file={row.type} />

            <Typography
              noWrap
              variant="inherit"
              sx={{
                maxWidth: 360,
                cursor: 'pointer',
                ...(details.value && { fontWeight: 'fontWeightBold' }),
              }}
            >
              {row.name}
            </Typography>
          </Stack>
        </TableCell>

        <TableCell onClick={handleClick} sx={{ whiteSpace: 'nowrap' }}>
          {`${row.size} MB`}
        </TableCell>

        <TableCell onClick={handleClick} sx={{ whiteSpace: 'nowrap' }}>
          {row.type}
        </TableCell>

        <TableCell onClick={handleClick} sx={{ whiteSpace: 'nowrap' }}>
          <ListItemText
            primary={fDate(row.modifiedAt)}
            secondary={fTime(row.modifiedAt)}
            primaryTypographyProps={{ typography: 'body2' }}
            secondaryTypographyProps={{ mt: 0.5, component: 'span', typography: 'caption' }}
          />
        </TableCell>

        <TableCell align="right" onClick={handleClick}>
          <AvatarGroup
            max={4}
            sx={{
              display: 'inline-flex',
              [`& .${avatarGroupClasses.avatar}`]: {
                width: 24,
                height: 24,
                '&:first-of-type': { fontSize: 12 },
              },
            }}
          >
            {row.shared &&
              row.shared.map((person) => (
                <Avatar key={person.id} alt={person.name} src={person.avatarUrl} />
              ))}
          </AvatarGroup>
        </TableCell>

        <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
          {/* <Checkbox
            color="warning"
            icon={<Iconify icon="eva:star-outline" />}
            checkedIcon={<Iconify icon="eva:star-fill" />}
            checked={favorite.value}
            onChange={favorite.onToggle}
            sx={{ p: 0.75 }}
            inputProps={{
              id: `favorite-${row.id}`,
              'aria-label': 'Favorite checkbox',
            }}
          /> */}

          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={audioDialog.onOpen}>
            {/* <Iconify icon="eva:more-vertical-fill" /> */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256"><path fill="currentColor" fillRule="evenodd" d="M36 150.726c0 .703.982 1.274 2.201 1.274h7.598c1.216 0 2.201-.565 2.201-1.274v-37.452c0-.703-.982-1.274-2.201-1.274h-7.598c-1.216 0-2.201.565-2.201 1.274m20 55.273c0 1.355.982 2.453 2.201 2.453h7.598c1.216 0 2.201-1.088 2.201-2.453V96.453C68 95.098 67.018 94 65.799 94h-7.598C56.985 94 56 95.088 56 96.453m19 56.273c0 .703.982 1.274 2.201 1.274h7.598c1.216 0 2.201-.565 2.201-1.274v-37.452c0-.703-.982-1.274-2.201-1.274h-7.598c-1.216 0-2.201.565-2.201 1.274m19 30.77c0 .528.982.956 2.201.956h7.598c1.216 0 2.201-.424 2.201-.956v-28.088c0-.528-.982-.956-2.201-.956h-7.598c-1.216 0-2.201.424-2.201.956m20 54.304c0 1.513.982 2.74 2.201 2.74h7.598c1.216 0 2.201-1.216 2.201-2.74V91.74c0-1.513-.982-2.74-2.201-2.74h-7.598c-1.216 0-2.201 1.216-2.201 2.74m19 106.8c0 2.463.982 4.46 2.201 4.46h7.598c1.216 0 2.201-1.98 2.201-4.46V67.46c0-2.463-.982-4.46-2.201-4.46h-7.598c-1.216 0-2.201 1.98-2.201 4.46m19 116.036c0 1.935.982 3.504 2.201 3.504h7.598c1.216 0 2.201-1.555 2.201-3.504V80.504c0-1.935-.982-3.504-2.201-3.504h-7.598c-1.216 0-2.201 1.555-2.201 3.504m19 89.947c0 1.408.982 2.549 2.201 2.549h7.598c1.216 0 2.201-1.13 2.201-2.549V95.55c0-1.408-.982-2.549-2.201-2.549h-7.598c-1.216 0-2.201 1.13-2.201 2.549m19 62.698c0 .967.982 1.752 2.201 1.752h7.598c1.216 0 2.201-.777 2.201-1.752v-51.496c0-.967-.982-1.752-2.201-1.752h-7.598c-1.216 0-2.201.777-2.201 1.752m19 73.062c0 1.76.982 3.186 2.201 3.186h7.598c1.216 0 2.201-1.414 2.201-3.186V86.186c0-1.76-.982-3.186-2.201-3.186h-7.598c-1.216 0-2.201 1.414-2.201 3.186"/></svg>
          </IconButton>

          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={()=>{
            download(`${import.meta.env.VITE_SERVER_API}/${row.url}`,row.name)
          }}>
             <Iconify icon="material-symbols:download" /> 
 
          </IconButton>
        </TableCell>
      </TableRow>

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          <MenuItem
            onClick={audioDialog.onOpen}
          >
            <Iconify icon="eva:link-2-fill" />
           Reproducir
          </MenuItem>


          <Divider sx={{ borderStyle: 'dashed' }} />

          <MenuItem
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
            disabled
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <FileManagerFileDetails
        item={row}
        favorited={favorite.value}
        onFavorite={favorite.onToggle}
        onCopyLink={handleCopy}
        open={details.value}
        onClose={details.onFalse}
        onDelete={onDeleteRow}
      />

      <FileManagerShareDialog
        open={share.value}
        shared={row.shared}
        inviteEmail={inviteEmail}
        onChangeInvite={handleChangeInvite}
        onCopyLink={handleCopy}
        onClose={() => {
          share.onFalse();
          setInviteEmail('');
        }}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure want to delete?"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow}>
            Delete
          </Button>
        }
      />
      <FileReproductorDialog open={audioDialog.open} onClose={audioDialog.onClose} audio={row.url} />
    </>
  );
}
