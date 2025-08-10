import type FullCalendar from '@fullcalendar/react';
import type { SelectChangeEvent } from '@mui/material';
import type { EventResizeDoneArg } from '@fullcalendar/interaction';
import type { Cartelera } from '@type/Cartelera/interfaces/Cartelera';
import type { PaginatedQueryParams } from '@type/Parametros/parameter';
import type { EventDropArg, DateSelectArg, EventClickArg } from '@fullcalendar/core';
import type { ICalendarView, ICalendarRange, ICalendarEvent } from 'src/types/calendar';

import dayjs from 'dayjs';
import { useAppDispatch } from '@global-state/hooks';
import { useRef, useState, useCallback } from 'react';
import { ActionListEmisora } from '@global-state/emisora/sections/emisora-view-actions';
import { useSelectedEmisoraSelector } from '@global-state/emisora/sections/emisora-view-selectors';
import { useSelectedUsuarioSelector } from '@global-state/usuario/sections/usuario-view-selectors';
import  {Flag ,type GetCartelera,type ParametrosAddCartelera } from '@type/Cartelera/parametros/type';
import { useSelectedCarteleraSelector } from '@global-state/cartelera/sections/cartelera-view-selectors';
import { ActionCarteleraList, ActionCarteleraAddOrEdict, ActionCarteleraCurrentUpdate } from '@global-state/cartelera/sections/cartelera-view-actions';

import { useResponsive } from 'src/hooks/use-responsive';

import { CALENDAR_COLOR_OPTIONS } from 'src/_mock';

// ----------------------------------------------------------------------

export function useCalendar() {
  const calendarRef = useRef<FullCalendar>(null);

  const calendarEl = calendarRef.current;

  const smUp = useResponsive('up', 'sm');

  const [date, setDate] = useState(new Date());

  const dispatch = useAppDispatch();

  const selectorEmisora = useSelectedEmisoraSelector();
  
  const [events, setEvents] = useState<ICalendarEvent[]>([]);
  
  const [eventsLoading, setEventsLoading] = useState(false);

  const {carteleraList} = useSelectedCarteleraSelector();

  const [currentEvent,SetCurrentEvent] = useState<ICalendarEvent & {textColor:string}>({
    id: "",
    title: '',
    description: '',
    color: CALENDAR_COLOR_OPTIONS[1],
    allDay: false,
    start: dayjs(new Date()).format(),
    end: dayjs(new Date()).format(),
    textColor:CALENDAR_COLOR_OPTIONS[1]
  }); // TODO: implementar el tipo de vista

  const emisorasListFuntion = useCallback((config:PaginatedQueryParams)=>{
    dispatch(ActionListEmisora(config));
  },[dispatch]);

  const [openForm, setOpenForm] = useState(false);

  const [selectEventId, setSelectEventId] = useState('');

  const [selectedRange, setSelectedRange] = useState<ICalendarRange>(null);

  const [view, setView] = useState<ICalendarView>(smUp ? 'dayGridMonth' : 'listWeek');
  
  const carteleraStore = useSelectedCarteleraSelector();
  
  const [load,SetLoad] = useState<boolean>(false); 

  const {emisoraCurrent} = useSelectedEmisoraSelector();

  const usuarioConfig = useSelectedUsuarioSelector();

  const onOpenForm = useCallback(() => {
    setOpenForm(true);
  }, []);
  
  const convertChangeView = (typeView:ICalendarView)=>({
    "dayGridMonth":Flag.MES,
    "timeGridWeek":Flag.SEMANA,
    "timeGridDay":Flag.DIA,
    "listWeek":Flag.SEMANA,
   }[typeView]);

  const onCloseForm = useCallback(() => {
    setOpenForm(false);
    setSelectedRange(null);
    setSelectEventId('');
    dispatch(ActionCarteleraCurrentUpdate(undefined));
  }, [dispatch]);

  const [selectorIdEmieora,SetSelectorIdEmisora] = useState<string>();
  
  const emisoraChangeSelectorEvent = useCallback((e:SelectChangeEvent<string>)=>{
    SetSelectorIdEmisora(e.target.value);
  },[]);

  const loadCartelera = useCallback((config:GetCartelera)=>{
    dispatch(ActionCarteleraList(config))
  },[dispatch]);
  
  const onInitialView = useCallback(() => {
    if (calendarEl) {
      const calendarApi = calendarEl.getApi();
      // const newView = smUp ? 'dayGridMonth' : 'listWeek';
      if(!load && emisoraCurrent){
        SetLoad(true);
        const newView = "timeGridWeek";
        calendarApi.changeView(newView);
        setView(newView);
        loadCartelera({idemisora:emisoraCurrent.id as string,date:date.toISOString(),flag:convertChangeView(newView)});
      }
    }
  }, [calendarEl,loadCartelera,date,load,emisoraCurrent]);

  const onChangeView = useCallback(
    (newView: ICalendarView) => {
      if (calendarEl && selectorEmisora.emisoraCurrent) {
        const calendarApi = calendarEl.getApi();
        calendarApi.changeView(newView);
        loadCartelera({idemisora:selectorEmisora.emisoraCurrent.id as string,date:date.toISOString(),flag:convertChangeView(newView)});
        setView(newView);
      }
    },
    [calendarEl,loadCartelera,date,selectorEmisora.emisoraCurrent]
  );

  const onDateToday = useCallback(() => {
    if (calendarEl && selectorEmisora.emisoraCurrent) {
      const calendarApi = calendarEl.getApi();
      calendarApi.today();
      loadCartelera({idemisora:selectorEmisora.emisoraCurrent.id as string,date:calendarApi.getDate().toISOString().split("T")[0],flag:convertChangeView(view)});
      setDate(calendarApi.getDate());
    }
  }, [loadCartelera,calendarEl,view,selectorEmisora.emisoraCurrent]);

  const onDatePrev = useCallback(() => {
    if (calendarEl && selectorEmisora.emisoraCurrent) {
      const calendarApi = calendarEl.getApi();
      calendarApi.prev();
      loadCartelera({idemisora:selectorEmisora.emisoraCurrent.id as string,date:calendarApi.getDate().toISOString(),flag:convertChangeView(view)});
      setDate(calendarApi.getDate());
    }
  }, [loadCartelera,calendarEl,view,selectorEmisora.emisoraCurrent]);

  const onDateNext = useCallback(() => {
    if (calendarEl && selectorEmisora.emisoraCurrent) {
      const calendarApi = calendarEl.getApi();
      calendarApi.next();
      loadCartelera({idemisora:selectorEmisora.emisoraCurrent.id as string,date:calendarApi.getDate().toISOString(),flag:convertChangeView(view)});
      setDate(calendarApi.getDate());
    }
  }, [loadCartelera,calendarEl,view,selectorEmisora.emisoraCurrent]);

  const carteleraEdictAdd = useCallback((config:ParametrosAddCartelera)=>{
    dispatch(ActionCarteleraAddOrEdict(config));
  },[dispatch]);

  const onSelectRange = useCallback(
    (arg: DateSelectArg) => {
      if (calendarEl) {
        const calendarApi = calendarEl.getApi();
        calendarApi.unselect();
      }
      if(usuarioConfig.usuarioCurrect)
        if(usuarioConfig.usuarioCurrect.role!=="administrador")
          return;
      onOpenForm(); 
      // console.log(arg);
      // if(emisoraCurrent && currentEvent.id )
      //   carteleraEdictAdd({
      //     id:currentEvent.id,
      //     titulo:currentEvent.title,
      //     emisoraid:emisoraCurrent.id as string,
      //     fechaFin:arg.endStr,
      //     fechaInicio:arg.startStr
      //   });

      setSelectedRange({ start: arg.startStr, end: arg.endStr });
    },
    [onOpenForm,calendarEl,usuarioConfig.usuarioCurrect]
  );

  const onClickEvent = useCallback(
    (arg: EventClickArg) => {
      const { event } = arg;
      if(usuarioConfig.usuarioCurrect)
        if(usuarioConfig.usuarioCurrect.role!=="administrador")
          return;
  
      const cartelera:Cartelera|undefined = carteleraList.find((carteleraItem:Cartelera)=>(carteleraItem.id === event.id));
      
      
      if(cartelera)
        dispatch(ActionCarteleraCurrentUpdate(cartelera));
      
      onOpenForm();
      setSelectEventId(event.id); 
    },
    [dispatch,carteleraList,onOpenForm,usuarioConfig.usuarioCurrect]
  );

  const onResizeEvent = useCallback(
    (arg: EventResizeDoneArg, updateEvent: (eventData: Partial<ICalendarEvent>) => void) => {
      const { event } = arg;
      if(emisoraCurrent && event.id!=="" && event.id)
        if(usuarioConfig.usuarioCurrect)
          if(usuarioConfig.usuarioCurrect.role==="administrador")
        carteleraEdictAdd({
          id:event.id,
          titulo:event.title,
          emisoraid:emisoraCurrent.id as string,
          fechaFin:event.endStr,
          fechaInicio:event.startStr,
          color:event.textColor,
        });
    },
    [emisoraCurrent,usuarioConfig.usuarioCurrect,carteleraEdictAdd]
  );

  const onDropEvent = useCallback(
    (arg: EventDropArg, updateEvent: (eventData: Partial<ICalendarEvent>) => void) => {
      const { event } = arg;
      if(emisoraCurrent )
        if(usuarioConfig.usuarioCurrect)
          if(usuarioConfig.usuarioCurrect.role==="administrador")
        carteleraEdictAdd({
          id:event.id,
          titulo:event.title,
          emisoraid:emisoraCurrent.id as string,
          fechaFin:event.endStr,
          fechaInicio:event.startStr,
          color:event.textColor
        });
    },
    [emisoraCurrent,usuarioConfig.usuarioCurrect,carteleraEdictAdd]
  );

  const onClickEventInFilters = useCallback(
    (eventId: string) => {
      if(usuarioConfig.usuarioCurrect)
        if(usuarioConfig.usuarioCurrect.role!=="administrador")
          return
      if (eventId) {
        onOpenForm();
        const cartelera:Cartelera|undefined = carteleraList.find((carteleraItem:Cartelera)=>(carteleraItem.id === eventId));
      
        if(cartelera)
          dispatch(ActionCarteleraCurrentUpdate(cartelera));
        
        setSelectEventId(eventId);
      }
    },
    [onOpenForm,dispatch,carteleraList,usuarioConfig.usuarioCurrect]
  );

  return {
    calendarRef,
    //
    view,
    date,
    //
    onDatePrev,
    onDateNext,
    onDateToday,
    onDropEvent,
    onClickEvent,
    onChangeView,
    onSelectRange,
    onResizeEvent,
    onInitialView,
    //
    openForm,
    onOpenForm,
    onCloseForm,
    //
    selectEventId,
    selectedRange,
    //
    onClickEventInFilters,
    selectorEmisora,
    emisorasListFuntion,
    selectorIdEmieora,
    SetSelectorIdEmisora,
    emisoraChangeSelectorEvent,
    events, 
    setEvents,
    eventsLoading, 
    setEventsLoading,
    carteleraStore,
    currentEvent,
    SetCurrentEvent,
    load,
    SetLoad,
    usuarioConfig
  };
}
