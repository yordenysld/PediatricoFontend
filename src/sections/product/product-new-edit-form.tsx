import type { IProductItem } from 'src/types/product';
import type { Emisora } from '@type/Emisora/interfaces/Emisora';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState, useEffect, useCallback } from 'react';
import { useSelectedEmisoraSelector } from '@global-state/emisora/sections/emisora-view-selectors';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Box, Button } from '@mui/material';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams, useRouter } from 'src/routes/hooks';

import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export type NewProductSchemaType = zod.infer<typeof NewProductSchema>;

export const NewProductSchema = zod.object({
  nombre: zod.string().min(1, { message: 'Nombre is required!' }),
  url: zod.string().min(1, { message: 'Url is required!' }),
  foto: schemaHelper.files({ message: { required_error: 'Foto is required!' } }),
});

// ----------------------------------------------------------------------

type Props = {
  currentProduct?: IProductItem;
};

export function ProductNewEditForm({ currentProduct }: Props) {
  const router = useRouter();

  
  const [emisora,SetEmisora] = useState<Emisora>();
  
  const {emisoraList} = useSelectedEmisoraSelector()
  
  const {id} = useParams(); 

  const defaultValues = useMemo(
    () => ({
      nombre: emisora?.nombre || '',
      url: emisora?.url || '',
      foto: emisora?.foto?[emisora.foto]:[] ,
    }),
    [emisora]
  );

  const methods = useForm<NewProductSchemaType>({
    resolver: zodResolver(NewProductSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentProduct ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const handleRemoveFile = useCallback(
    (inputFile: File | string) => {
      const filtered = values.foto && values.foto?.filter((file) => file !== inputFile);
      setValue('foto', filtered);
    },
    [setValue, values.foto]
  );

  const handleRemoveAllFiles = useCallback(() => {
    setValue('foto', [], { shouldValidate: true });
  }, [setValue]);

  useEffect(() => {
    if (emisoraList.length && id) {
      const emisoraTemp = emisoraList.find((emisoraItem) => emisoraItem.id === id);
      
      if(emisoraTemp){
        SetEmisora(emisoraTemp);
        setValue("foto",emisoraTemp.foto?[emisoraTemp.foto]:[]);
        setValue("nombre",emisoraTemp.nombre);
        setValue("url",emisoraTemp.url);
      }
    }
  }, [id,setValue,emisoraList]);

  const renderDetails = (
    <Card>
      <CardHeader title="Editar Emisora" subheader="Aqui se agrega los datos necesario para editar una emisora" sx={{ mb: 3 }} />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text disabled name="nombre" label="Nombre" />

        <Field.Text disabled name="url" label="Enlace de audio"/>
        {emisora && emisora.foto && <Box sx={{
          width:"auto",
          height:"auto"
        }}>
          <Typography variant='subtitle2'>Fotos</Typography>
          <img alt="" width="auto" height="auto" src={emisora.foto} />
        </Box>}
        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Imagen De la Emisora</Typography>
          <Field.Upload
            multiple
            thumbnail
            name="foto"
            maxSize={3145728}
            onRemove={handleRemoveFile}
            onRemoveAll={handleRemoveAllFiles}
            onUpload={() => console.info('ON UPLOAD')}
          />
        </Stack>
      </Stack>
    </Card>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack  spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        {renderDetails}
        <Button disabled variant='contained' sx={{width:"20%"}} color='primary'  onClick={()=>{}}>{id?"Editar":"Salvar"}</Button>
      </Stack>
    </Form>
  );
}
