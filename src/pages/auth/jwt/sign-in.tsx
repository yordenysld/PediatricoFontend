import { toast } from 'sonner';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch } from '@global-state/hooks';
import { useSelectedAuthsSelector } from '@global-state/auth/sections/auth-view-selectors';
import { ActionAuthsCleanMessagesAndStatus } from '@global-state/auth/sections/auth-view-actions';

import { CONFIG } from 'src/config-global';

import { JwtSignInView } from 'src/sections/auth/jwt';

// ----------------------------------------------------------------------

const metadata = { title: `Sign in | Jwt - ${CONFIG.site.name}` };

export default function Page() {
  const {message,statusAutentication} = useSelectedAuthsSelector()
  const dispatch = useAppDispatch();
  
  useEffect(()=>{
    if(statusAutentication==="succefull" || statusAutentication==="error"){
      if(statusAutentication==="succefull")
        toast.success(message);
      if(statusAutentication==="error")
        toast.error(message);
      dispatch(ActionAuthsCleanMessagesAndStatus());
    }
  },[statusAutentication,dispatch,message]);
  
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <JwtSignInView />
    </>
  );
}
