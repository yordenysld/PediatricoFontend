
import type { User } from '@type/Usuario/interfaces/Usuario';

import React, { useCallback } from 'react';
import { fDate, fTime } from '@utils/format-time';
import { useAppDispatch } from '@global-state/hooks';
import { useSelectedUsuarioSelector } from '@global-state/usuario/sections/usuario-view-selectors';
import { ActionUsuarioCambiadoLaContrasena } from '@global-state/usuario/sections/usuario-view-actions';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { TextField, InputAdornment } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { UserQuickEditForm } from './user-quick-edit-form';

// ----------------------------------------------------------------------

type Props = {
  row: User;
  selected: boolean;
  onEditRow: () => void;
  onSelectRow: () => void;
  onDeleteRow: () => void;
};

export function UserTableRow({ row, selected, onEditRow, onSelectRow, onDeleteRow }: Props) {
  const confirm = useBoolean();
  
  const  passwordStatus = useBoolean();

  const confirmCambioContrasena = useBoolean();

  const popover = usePopover();

  const quickEdit = useBoolean();

  const configUsuario = useSelectedUsuarioSelector();
  
  const [Contrasena,SetContrasena] = React.useState<string>();
 
  const  dispatch = useAppDispatch();

  const guardarcontrasena = useCallback(()=>{
      dispatch(ActionUsuarioCambiadoLaContrasena({
        term:row.id as string,
        password:Contrasena as string
      }));
     confirmCambioContrasena.setValue(false)
  },[Contrasena,row.id,confirmCambioContrasena,dispatch]);

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
        <TableCell padding="checkbox">
          <Checkbox id={row.id} checked={selected} onClick={onSelectRow} />
        </TableCell>

        <TableCell>
          <Stack spacing={2} direction="row" alignItems="center">
            <Avatar alt={row.nombre} src={row.avatar ||""} />

            <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
              <Link color="inherit" onClick={onEditRow} sx={{ cursor: 'pointer' }}>
                {row.nombre}
              </Link>
              <Box component="span" sx={{ color: 'text.disabled' }}>
                {row.email}
              </Box>
            </Stack>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.username}</TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Stack spacing={0.5}>
            <Box component="span">{fDate(row.createdAt)}</Box>
            <Box component="span" sx={{ typography: 'caption', color: 'text.secondary' }}>
              {fTime(row.createdAt)}
            </Box>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.role || "Administrador"}</TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center">
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>

      <UserQuickEditForm currentUser={row} open={quickEdit.value} onClose={quickEdit.onFalse} />

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          <MenuItem
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
            disabled={configUsuario.usuarioCurrect?configUsuario.usuarioCurrect.role!=="administrador":true}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>

          <MenuItem
            onClick={() => {
              onEditRow();
              popover.onClose();
            }}
            disabled={configUsuario.usuarioCurrect?configUsuario.usuarioCurrect.role!=="administrador":true}
          >
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>

          <MenuItem
            onClick={() => {
              confirmCambioContrasena.setValue(true);
              popover.onClose();
            }}
            disabled={configUsuario.usuarioCurrect?configUsuario.usuarioCurrect.role!=="administrador":true}
          >
            <Iconify icon="mdi:key-chain-variant" />
            Cambiar Contraseña
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Eliminar"
        content="Desea eliminar el usuario ?"
        action={
          <Button  variant="contained" color="error" onClick={onDeleteRow}>
            Eliminat 
          </Button>
        }
      />

    <ConfirmDialog
        open={confirmCambioContrasena.value}
        onClose={confirmCambioContrasena.onFalse}
        title="Cambiar Contraseña"
        content={
        <TextField 
        fullWidth 
        type={passwordStatus.value?"text":"password"} 
        onChange={(e)=>{
          if(e.target.value)
          SetContrasena(e.target.value);
        }} 

        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={passwordStatus.onToggle} edge="end">
                <Iconify icon={passwordStatus.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ),
        }}
        />
        }
        action={
          <Button  variant="contained" color="error" onClick={guardarcontrasena}>
            Cambiar 
          </Button>
        }
      />
    </>
  );
}
