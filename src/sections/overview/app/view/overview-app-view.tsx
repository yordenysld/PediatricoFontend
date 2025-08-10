import { useState, useEffect } from 'react';
import { useAppDispatch } from '@global-state/hooks';
import { ActionUsuarioGet } from '@global-state/usuario/sections/usuario-view-actions';
import { useSelectedAuthsSelector } from '@global-state/auth/sections/auth-view-selectors';
import { useSelectedUsuarioSelector } from '@global-state/usuario/sections/usuario-view-selectors';
import { useSelectedEmisoraSelector } from '@global-state/emisora/sections/emisora-view-selectors';
import { ActionDashboadSourceData } from '@global-state/dashborad/sections/dashborad-view-actions';
import { useSelectedDashBoardSelector } from '@global-state/dashborad/sections/dashborad-view-selectors';

import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import { DashboardContent } from 'src/layouts/dashboard';
import { SeoIllustration } from 'src/assets/illustrations';

import { svgColorClasses } from 'src/components/svg-color';

import { AppWidget } from '../app-widget';
import { AppWelcome } from '../app-welcome';
import { AppFeatured } from '../app-featured';
import { AppNewInvoice } from '../app-new-invoice';
import { AppCurrentDownload } from '../app-current-download';

// ----------------------------------------------------------------------

export function OverviewAppView() {
  const {usuarioCurrect} = useSelectedUsuarioSelector();
  const {emisoraList} = useSelectedEmisoraSelector();
  const {dashDordData,emisoras} = useSelectedDashBoardSelector();
  const autenticarConfig =useSelectedAuthsSelector();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const [carruser,SetCarruser] = useState<{
    id: string;
    title: string;
    description: string;
    coverUrl: string;
  }[] >([]);

  useEffect(()=>{
    if(emisoraList.length){
      SetCarruser(emisoraList.map((emisora)=>({
        title:emisora.nombre,
        coverUrl:emisora.foto as string,
        description:`Son las emisoras de Guantánamo al servicio de usted` ,
        id:emisora.id as string       
      })));
    }
  },[emisoraList]);

  useEffect(()=>{
    if(autenticarConfig.isAutentication && !usuarioCurrect && autenticarConfig.usuarioCurrect){
      dispatch(ActionUsuarioGet({term:autenticarConfig.usuarioCurrect.id as string}));
    }
  },[dispatch,usuarioCurrect,autenticarConfig.isAutentication,autenticarConfig.usuarioCurrect]);
  
  useEffect(()=>{
     dispatch(ActionDashboadSourceData());
     
  },[dispatch]);

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        <Grid xs={12} md={8}>
          <AppWelcome
            title={`Te damos la bienvenida a 👋 \n ${usuarioCurrect?.nombre}`}
            description="Sistama para el control de las grabaciones de las diferentes emisoras de Guantánamo"
            img={<SeoIllustration hideBackground />}
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppFeatured list={carruser} />
        </Grid>

        {/* <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Total active users"
            percent={2.6}
            total={18765}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [15, 18, 12, 51, 68, 11, 39, 37],
            }}
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Total installed"
            percent={0.2}
            total={4876}
            chart={{
              colors: [theme.vars.palette.info.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [20, 41, 63, 33, 28, 35, 50, 46],
            }}
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Total installed"
            percent={0.2}
            total={4876}
            chart={{
              colors: [theme.vars.palette.info.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [20, 41, 63, 33, 28, 35, 50, 46],
            }}
          />
        </Grid> */}


        <Grid xs={12} md={6} lg={4}>
          <AppWidget
              title="RAM"
              total={dashDordData.totalRAM==="load..."?0:parseFloat(dashDordData.totalRAM.split(" ")[0])}
              icon="solar:user-rounded-bold"
              chart={{ series: dashDordData.totalRAM==="load..."?0:parseInt(((parseFloat(dashDordData.freeRAM.split(" ")[0])/parseFloat(dashDordData.totalRAM.split(" ")[0]) )*100).toString().split(".")[0],10)}}
            />
        </Grid>

        <Grid xs={12} md={6} lg={4}>
          <AppWidget
              title={`Micro Procesador ${dashDordData.cpu.brand}`}
              total={8}
              icon="solar:user-rounded-bold"
              chart={{ series: parseInt(((dashDordData.cpu.physicalCores/dashDordData.cpu.cores)*100).toString().split(".")[0],10) }}
            />
        </Grid>

        <Grid xs={12} md={6} lg={4}>
        
        <AppWidget
              title="Emisoras disponibles"
              total={emisoras}
              icon="fluent:mail-24-filled"
              chart={{
                series: 100,
                colors: [theme.vars.palette.info.light, theme.vars.palette.info.main],
              }}
              sx={{ bgcolor: 'info.dark', [`& .${svgColorClasses.root}`]: { color: 'info.light' } }}
            />
        </Grid>
        <Grid xs={12} lg={12}>
          <AppNewInvoice
            title="Propiedades del Servidor"
            tableData={[{brand:dashDordData.cpu.brand,cores:dashDordData.cpu.cores,action:"",id:"1",manufacturer:dashDordData.cpu.manufacturer,physicalCores:dashDordData.cpu.physicalCores,speed:dashDordData.cpu.speed,technology:dashDordData.cpu.technology}]}
            headLabel={[
              { id: 'id', label: 'Invoice ID' },
              { id: 'manufacturer', label: 'Fabricante' },
              { id: 'brand', label: 'Marca' },
              { id: 'speed', label: 'Velocidad' },
              { id: 'cores', label:"Nucleo" },
              { id: 'physicalCores', label:"Nucleo Físico" },
              { id: 'technology', label:"Tecnología" },
              { id: 'action', label:"" },
            ]}
            
          />
        </Grid>
        {dashDordData.disks.map((dispositivo)=>
        <Grid xs={12} md={6} lg={4}>
        <AppCurrentDownload
          title={`Dispositivo - ${dispositivo.device}`}
          subheader="Permite controlar el espacio en disco"
          chart={{
            series: [
              { label: 'Libre', value: parseFloat(dispositivo.available.split(" ")[0])/parseFloat(dispositivo.size.split(" ")[0])*100 },
              { label: 'Ocupado', value: parseFloat(dispositivo.used.split(" ")[0])/parseFloat(dispositivo.size.split(" ")[0])*100 },
            ],
          }}
        />
      </Grid>
        )}
  

      </Grid>
    </DashboardContent>
  );
}
