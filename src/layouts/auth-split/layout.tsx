import type { Emisora } from '@type/Emisora/interfaces/Emisora';
import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useEffect } from 'react';
import { useAppDispatch } from '@global-state/hooks';
import { ActionListEmisora } from '@global-state/emisora/sections/emisora-view-actions';
import { useSelectedEmisoraSelector } from '@global-state/emisora/sections/emisora-view-selectors';

import Alert from '@mui/material/Alert';

import { useBoolean } from 'src/hooks/use-boolean';

import { CONFIG } from 'src/config-global';

import { Section } from './section';
import { Main, Content } from './main';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';

// ----------------------------------------------------------------------

export type AuthSplitLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  section?: {
    title?: string;
    imgUrl?: string;
    subtitle?: string;
  };
};

export function AuthSplitLayout({ sx, section, children }: AuthSplitLayoutProps) {
  const mobileNavOpen = useBoolean();

  const layoutQuery: Breakpoint = 'md';
  
  const dispatch = useAppDispatch();
  
  const {emisoraList} = useSelectedEmisoraSelector();

  useEffect(()=>{
  dispatch(ActionListEmisora({page:{
    number:1,
    size:200
  }}))
  },[dispatch]);

  return (
    <LayoutSection
      headerSection={
        /** **************************************
         * Header
         *************************************** */
        <HeaderBase
          disableElevation
          layoutQuery={layoutQuery}
          onOpenNav={mobileNavOpen.onTrue}
          slotsDisplay={{
            signIn: false,
            account: false,
            purchase: false,
            contacts: false,
            searchbar: false,
            workspaces: false,
            menuButton: false,
            localization: false,
            notifications: false,
          }}
          slots={{
            topArea: (
              <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                This is an info Alert.
              </Alert>
            ),
          }}
          slotProps={{ container: { maxWidth: false } }}
          sx={{ position: { [layoutQuery]: 'fixed' } }}
        />
      }
      /** **************************************
       * Footer
       *************************************** */
      footerSection={null}
      /** **************************************
       * Style
       *************************************** */
      sx={sx}
      cssVars={{
        '--layout-auth-content-width': '420px',
      }}
    >
      <Main layoutQuery={layoutQuery}>
        <Section
          title={section?.title}
          layoutQuery={layoutQuery}
          imgUrl={(emisoraList.length!==0 && (emisoraList.find((emisoraItem)=>(emisoraItem.nombre.includes("CMKS"))) as Emisora).foto)||"" /* section?.imgUrl */}
          method={CONFIG.auth.method}
          subtitle={section?.subtitle}
          methods={emisoraList.map((emisora)=>({
          icon:emisora.foto as string,
          label:emisora.nombre,
          path:emisora.url
          }))}
        />
        <Content layoutQuery={layoutQuery}>{children}</Content>
      </Main>
    </LayoutSection>
  );
}
