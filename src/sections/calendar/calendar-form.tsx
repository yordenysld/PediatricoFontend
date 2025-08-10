import type { ICalendarEvent } from 'src/types/calendar';

import { z as zod } from 'zod';
import { toast } from 'sonner';
import { useEffect, useCallback } from 'react';
import { useAppDispatch } from '@global-state/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { useSelectedEmisoraSelector } from '@global-state/emisora/sections/emisora-view-selectors';
import { useSelectedCarteleraSelector } from '@global-state/cartelera/sections/cartelera-view-selectors';
import { ActionCarteleraEliminar, ActionCarteleraAddOrEdict } from '@global-state/cartelera/sections/cartelera-view-actions';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { TextField } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogActions from '@mui/material/DialogActions';

import { fIsSame,fIsAfter } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { Form, Field } from 'src/components/hook-form';
import { ColorPicker } from 'src/components/color-utils';

// ----------------------------------------------------------------------

export type EventSchemaType = zod.infer<typeof EventSchema>;

export const EventSchema = zod.object({
  titulo: zod
    .string()
    .min(1, { message: 'Title is required!' })
    .max(100, { message: 'Title must be less than 100 characters' }),
  // Not required
  color: zod.string(),
  allDay: zod.boolean(),
  fechaInicio: zod.date(),// zod.union([zod.string(), zod.number()]),
  fechaFin: zod.date(),// zod.union([zod.string(), zod.number()]),
});

// ----------------------------------------------------------------------

type Props = {
  colorOptions: string[];
  onClose: () => void;
  currentEvent?: ICalendarEvent;
};

export function CalendarForm({ currentEvent, colorOptions, onClose }: Props) {
  const methods = useForm<EventSchemaType>({
    mode: 'all',
    resolver: zodResolver(EventSchema),
    defaultValues: {
      titulo:"",
      fechaFin:new Date(),
      fechaInicio:new Date(),
      color:"#514B61CD"
    },
  });

  const {
    reset,
    watch,
    control,
    handleSubmit,
    formState: { isSubmitting },
    setValue,

  } = methods;
  
  const dateError = fIsAfter(watch().fechaInicio, watch().fechaFin) ;
  const dispatch = useAppDispatch();
  const {emisoraCurrent} = useSelectedEmisoraSelector();
  const {carteleraCurrect} = useSelectedCarteleraSelector();

  useEffect(()=>{
    if(carteleraCurrect){
      setValue("titulo",carteleraCurrect.titulo);
      setValue("fechaFin",new Date(carteleraCurrect.fechaFin));
      setValue("fechaInicio",new Date(carteleraCurrect.fechaInicio));
      setValue("color",carteleraCurrect.color)
    }
  },[carteleraCurrect,setValue]);

  const onSubmit = handleSubmit(async (data) => {
    // const eventData = {
    //   id: currentEvent?.id ? currentEvent?.id : uuidv4(),
    //   color: data?.color,
    //   title: data?.title,
    //   allDay: data?.allDay,
    //   description: data?.description,
    //   end: data?.end,
    //   start: data?.start,
    // };

    try {
      if (!dateError) {
        // dispatch(ActionCarteleraAddOrEdict({
        //   fechaFin:eventData.end as string,
        //   fechaInicio:eventData.start as string,
        //   titulo:eventData.title || "",
        //   id:currentEvent?.id
        // }));
        onClose();
        reset();
      }
    } catch (error) {
      console.error(error);
    }
  });


  const guardar = useCallback(()=>{
    const values = watch();
    if(!(fIsSame(watch().fechaInicio, watch().fechaFin,"day") as boolean && fIsSame(watch().fechaInicio, watch().fechaFin,"month")as boolean && fIsSame(watch().fechaInicio, watch().fechaFin,"year")as boolean))
        {
          toast.error("ERROR : La fecha de inicio y fin tienen que ser iguales");
          return;
        }
    dispatch(ActionCarteleraAddOrEdict({
      fechaFin:values.fechaFin.toISOString(),
      fechaInicio:values.fechaInicio.toISOString(),
      titulo:values.titulo,
      id:carteleraCurrect?carteleraCurrect.id:undefined,
      emisoraid:emisoraCurrent?.id as string,
      color:values.color
    }));
    onClose();
    reset();
  
     
  },[watch,reset,onClose,dispatch,carteleraCurrect,emisoraCurrent]);


  const onDelete = useCallback(async () => {
    try {
      // await deleteEvent(`${currentEvent?.id}`);
      if(carteleraCurrect)
      dispatch(ActionCarteleraEliminar({id:carteleraCurrect.id as string}))
      onClose();
    } catch (error) {
      console.error(error);
    }
  }, [carteleraCurrect,dispatch, onClose]);

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Scrollbar sx={{ p: 3, bgcolor: 'background.neutral' }}>
        <Stack spacing={3}>
          <TextField defaultValue={carteleraCurrect?carteleraCurrect.titulo:""} name="titulo" label="Programa" onChange={(evento)=>{
            setValue("titulo",evento.target.value);
          }} />


          <Field.MobileDateTimePicker name="fechaInicio" label="Fecha de Inicio" onChange={(evento)=>{
            if(evento!==null)
              setValue("fechaInicio",evento.toDate());
          }} />

          <Field.MobileDateTimePicker
            name="fechaFin"
            label="Fecha fin"
            onChange={(evento)=>{
              if(evento!==null)
                setValue("fechaFin",evento.toDate());
            }}
            slotProps={{
              textField: {
                error: dateError as boolean,
                helperText: dateError ? 'End date must be later than start date' : null,
              },
            }}
          />

          <Controller
            name="color"
            control={control}
            render={({ field }) => (
              <ColorPicker
                selected={field.value as string}
                onSelectColor={(color) => field.onChange(color as string)}
                colors={colorOptions}
              />
            )}
          />
        </Stack>
      </Scrollbar>

      <DialogActions sx={{ flexShrink: 0 }}>
        {!!carteleraCurrect && (
          <Tooltip title="Eliminar actividad">
            <IconButton onClick={onDelete}>
              <Iconify icon="solar:trash-bin-trash-bold" />
            </IconButton>
          </Tooltip>
        )}

        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancelar
        </Button>

        <LoadingButton
          type="button"
          variant="contained"
          loading={isSubmitting}
          disabled={dateError as boolean}
          onClick={()=>guardar()}
        >
          Guardar
        </LoadingButton>
      </DialogActions>
    </Form>
  );
}
