import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useAuthContext } from '@auth1/hooks';
import { useAppDispatch } from '@global-state/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect, useCallback } from 'react';
import { ActionAuthslogin } from '@global-state/auth/sections/auth-view-actions';
import { useSelectedAuthsSelector } from '@global-state/auth/sections/auth-view-selectors';

import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { TextField } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Form } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';


// ----------------------------------------------------------------------

export type SignInSchemaType = zod.infer<typeof SignInSchema>;

export const SignInSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
  password: zod
    .string()
    .min(1, { message: 'Password is required!' })
    .min(6, { message: 'Password must be at least 6 characters!' }),
});

// ----------------------------------------------------------------------

export function JwtSignInView() {
  const router = useRouter();

  const passwordStatus = useBoolean();
  const {checkUserSession} = useAuthContext();
  const {message,statusAutentication,isAutentication,usuarioCurrect} = useSelectedAuthsSelector();
  
  const dispatch = useAppDispatch();
  
  const [password,setpassword] = useState<string>();

  const [useName,setUseName] = useState<string>();

  const defaultValues = {
    email:"admin", // 'demo@minimals.cc',
    password:"" // '@demo1',
  };

  const methods = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const login = useCallback(()=>{
    if(password && useName){
      dispatch(ActionAuthslogin({password,username:useName}));
      if(checkUserSession)
        checkUserSession({user:undefined,loading:true});
    }
  },[checkUserSession,dispatch,password,useName]);
  
  useEffect(()=>{
      if(checkUserSession)
      checkUserSession({user:usuarioCurrect,loading:!isAutentication});
  },[isAutentication,checkUserSession,usuarioCurrect]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      // await signInWithPassword({ email: data.email, password: data.password });
      // await checkUserSession?.();
      router.refresh();
    } catch (error) {
      console.error(error);
      
    }
  });

  const renderHead = (
    <Stack spacing={1.5} sx={{ mb: 5 }}>
      <Typography variant="h5">Iniciar sesión en tu cuenta</Typography>

      <Stack display="none" direction="row" spacing={0.5}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {`Don't have an account?`}
        </Typography>

        <Link component={RouterLink} href={paths.auth.jwt.signUp} variant="subtitle2">
          Get started
        </Link>
      </Stack>
    </Stack>
  );

  const renderForm = (
    <Stack spacing={3}>
      <TextField 
      name="email" 
      label="Usuario" 
      
      onChange={(value)=>{
        setUseName(value.currentTarget.value);
      }}
      InputLabelProps={{ shrink: true }} />

      <Stack spacing={1.5}>
        <Link
          component={RouterLink}
          href="#"
          display="none"
          variant="body2"
          color="inherit"
          sx={{ alignSelf: 'flex-end' }}
        >
          Forgot password?
        </Link>

        <TextField
          name="password"
          label="Contraseña"
          placeholder="6+ characters"
          type={passwordStatus.value ? 'text' : 'password'}
          InputLabelProps={{ shrink: true }}
          
          onChange={(value)=>{
            setpassword(value.currentTarget.value);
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
      </Stack>

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="button"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Sign in..."
        onClick={()=>{
          login();
        }}
      >
        Login
      </LoadingButton>
    </Stack>
  );

  return (
    <>
      {renderHead}

      <Alert  severity="info" sx={{ display:"none",mb: 3 }}>
        Use <strong>{defaultValues.email}</strong>
        {' with password '}
        <strong>{defaultValues.password}</strong>
      </Alert>

      {(statusAutentication==="error" || statusAutentication==="succefull") && (
        <Alert severity={statusAutentication==="error"?"error":"success"} sx={{ mb: 3 }}>
          {message}
        </Alert>
      )}

      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>
    </>
  );
}
