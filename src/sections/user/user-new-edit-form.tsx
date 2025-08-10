
import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '@global-state/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { type User } from '@type/Usuario/interfaces/Usuario';
import { useMemo, useState, useEffect, useCallback } from 'react';
import { useSelectedAuthsSelector } from '@global-state/auth/sections/auth-view-selectors';
import { useSelectedUsuarioSelector } from '@global-state/usuario/sections/usuario-view-selectors';
import { ActionUsuarioGet, ActionUsuarioEliminar, ActionEditarOrAddUsuario } from '@global-state/usuario/sections/usuario-view-actions';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { MenuItem , IconButton, InputAdornment } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useParams, useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { fData } from 'src/utils/format-number';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export type NewUserSchemaType = zod.infer<typeof NewUserSchema>;

export const NewUserSchema = zod.object({
  avatar: schemaHelper.file({ message: { required_error: 'Avatar is required!' } }),
  nombre: zod.string().min(1, { message: 'Nombre is required!' }),
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
  username: zod.string().min(1, { message: 'Nombre is required!' }),
  password: zod.string().min(1, { message: 'Nombre is required!' }),
  active:zod.boolean().nullable(),
  status: zod.string().min(1, { message: 'State is required!' }),
  role: zod.string().min(1, { message: 'State is required!' }),
});

// ----------------------------------------------------------------------

type Props = {
  currentUser?: User;
};

export function UserNewEditForm({ currentUser }: Props) {
  const router = useRouter();
  const configUsuario = useSelectedUsuarioSelector();
  const dispatch  = useAppDispatch();
  const {id} = useParams();
  const {roles,...AuthConfigura} = useSelectedAuthsSelector();
  const passwordStatus = useBoolean();
  const [isMounted, setIsMounted] = useState(false);
  const defaultValues = useMemo(
    () => ({
      nombre: currentUser?.nombre || '',
      email: currentUser?.email || '',
      active: currentUser?.active || false,
      password: currentUser?.password || '',
      role: currentUser?.role || '',
      status: currentUser?.status || '',
      username: currentUser?.username || '',
      avatar:currentUser?.avatar||''
    }),
    [currentUser]
  );

  const methods = useForm<NewUserSchemaType>({
    mode: 'onSubmit',
    resolver: zodResolver(NewUserSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentUser ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.user.list);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const guardar = useCallback(()=>{
    const data = watch()
    dispatch(ActionEditarOrAddUsuario({
      ...data,
      roles:[data.role],
      active:data.active as boolean,
      id,
      file:data.avatar
      }));
  },[dispatch,id,watch]);

  const eliminarUsuario = useCallback(()=>{
    if(id)
      dispatch(ActionUsuarioEliminar({term:id}));
  },[dispatch,id]);
  
  useEffect(()=>{
   if(!id){
    setValue("active",true);
    setValue("email", "");
    setValue("nombre", "");
    setValue("password", "");
    setValue("status", "");
    setValue("username", "");
    setValue("role", "");
    setValue("avatar","");
   }
   else if(configUsuario.usuarioCurrect){
    setValue("active",configUsuario.usuarioCurrect.active);
    setValue("avatar",configUsuario.usuarioCurrect.avatar||"");
    setValue("email",configUsuario.usuarioCurrect.email || "");
    setValue("nombre",configUsuario.usuarioCurrect.nombre || "");
    setValue("password",configUsuario.usuarioCurrect.password || "");
    setValue("status",configUsuario.usuarioCurrect.status || "");
    setValue("username",configUsuario.usuarioCurrect.username || "");
    setValue("role",`${configUsuario.usuarioCurrect.role}` || "");
   }
  },[setValue,configUsuario.usuarioCurrect,id]);

  useEffect(()=>{
   if(!isMounted)
    setIsMounted(true);
   if(id)
    dispatch(ActionUsuarioGet({term:id}));
  return ()=>{
    if(isMounted)
    if(AuthConfigura.usuarioCurrect)
      if(AuthConfigura.usuarioCurrect.id !==id)
    dispatch(ActionUsuarioGet({term:AuthConfigura.usuarioCurrect.id  as string}))
  }
  },[id,dispatch,isMounted,AuthConfigura.usuarioCurrect]);

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card sx={{ pt: 10, pb: 5, px: 3 }}>
            {currentUser && (
              <Label
                color={
                  (values.status === 'Active' && 'success') ||
                  (values.status === 'banned' && 'error') ||
                  'warning'
                }
                sx={{ position: 'absolute', top: 24, right: 24 }}
              >
                {values.status}
              </Label>
            )}

            <Box sx={{ mb: 5 }}>
              <Field.UploadAvatar
                name="avatar"
                maxSize={3145728}
                helperText={
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 3,
                      mx: 'auto',
                      display: 'block',
                      textAlign: 'center',
                      color: 'text.disabled',
                    }}
                  >
                    Permitir *.jpeg, *.jpg, *.png, *.gif
                    <br /> maximaño {fData(3145728)}
                  </Typography>
                }
              />
            </Box>

            {/* {id && (
              <FormControlLabel
                labelPlacement="start"
                control={
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        {...field}
                        checked={field.value !== 'active'}
                        onChange={(event) =>
                          field.onChange(event.target.checked ? 'banned' : 'active')
                        }
                      />
                    )}
                  />
                }
                label={
                  <>
                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                      Banned
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Apply disable account
                    </Typography>
                  </>
                }
                sx={{
                  mx: 0,
                  mb: 3,
                  width: 1,
                  justifyContent: 'space-between',
                }}
              />
            )} */}

            {/* <Field.Switch
              name="isVerified"
              labelPlacement="start"
              label={
                <>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Imagen del Usuario
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Nos permite mostrar al usuario con mejor apaciencia
                  </Typography>
                </>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
            /> */}

            {id && (
              <Stack justifyContent="center" alignItems="center" sx={{ mt: 3 }}>
                <Button onClick={eliminarUsuario} variant="soft" color="error">
                  Eliminar Usuario
                </Button>
              </Stack>
            )}
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            <Box
              rowGap={3}
              columnGap={1}
              display="grid"
              gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(1, 1fr)' }}
            >
              <Field.Text  
              name="nombre" 
              label="Nombre"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                      <Iconify icon='mdi:account' />
                  </InputAdornment>
                ),
              }} 
              />
              
              <Field.Text  name="email" label="Correo" InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                      <Iconify icon='mdi:email' />
                  </InputAdornment>
                ),
              }} />
              <Field.Switch  name="active" label="Activador" />

              {!id && <Field.Text  
              type={passwordStatus.value?'password':"text"} 
              name="password" 
              label="Password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={passwordStatus.onToggle} edge="end">
                      <Iconify icon={passwordStatus.value ? 'solar:eye-closed-bold':'solar:eye-bold'  } />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
               />}
              
              <Field.Select  name="role" InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                      <Iconify icon='mdi:account-group' />
                  </InputAdornment>
                ),
              }}>
                {roles.map((releItem)=>(<MenuItem value={releItem.nombre}>{releItem.descripcion}</MenuItem>))}
              </Field.Select>

              {/* <Field.Select  name="status">
               <MenuItem value="active1">Active</MenuItem>
              </Field.Select> */}

              <Field.Text name="username" label="Usuario" 
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                      <Iconify icon='mdi:account' />
                  </InputAdornment>
                ),
              }}
              />
            </Box>
          
            <Stack alignItems="flex-end" sx={{ mt: 3 }}>
              <LoadingButton onClick={guardar} type="button" variant="contained" loading={isSubmitting}>
                {!id? 'Create Usuario' : 'Editar Usuario'}
              </LoadingButton>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Form>
  );
}
