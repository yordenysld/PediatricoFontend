import type { IUserTableFilters } from 'src/types/user';
import type { User } from '@type/Usuario/interfaces/Usuario';
import type { PaginatedQueryParams } from '@type/Parametros/parameter';

import { useAppDispatch } from '@global-state/hooks';
import { useState, useEffect, useCallback } from 'react';
import { ActionRolesList } from '@global-state/auth/sections/auth-view-actions';
import { useSelectedAuthsSelector } from '@global-state/auth/sections/auth-view-selectors';
import { useSelectedUsuarioSelector } from '@global-state/usuario/sections/usuario-view-selectors';
import { ActionUsuarioGet, ActionUsuarioList, ActionUsuarioEliminar } from '@global-state/usuario/sections/usuario-view-actions';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { varAlpha } from 'src/theme/styles';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  rowInPage,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import { UserTableRow } from '../user-table-row';
import { UserTableToolbar } from '../user-table-toolbar';
import { UserTableFiltersResult } from '../user-table-filters-result';

// ----------------------------------------------------------------------

const STATUS_OPTIONS = [{ value: 'all', label: 'All' }];

const TABLE_HEAD = [
  { id: 'nombre', label: 'Nombre' },
  { id: 'username', label: 'Usuario'},
  { id: 'createdAt', label: 'Created at', width: 180 },
  { id: 'roles', label: 'Role', width: 180 },
  { id: '', width: 88 },
];

// ----------------------------------------------------------------------

export function UserListView() {
  const table = useTable({defaultCurrentPage:0,defaultRowsPerPage:5,defaultDense:false});

  const router = useRouter();

  const confirm = useBoolean();

  const [tableData, setTableData] = useState<User[]>([]);

  const filters = useSetState<IUserTableFilters>({ nombre: '', role: [], status: 'all' });
  
  const configUsuario = useSelectedUsuarioSelector();
  
  const configAuths = useSelectedAuthsSelector();

  const {roles} = useSelectedAuthsSelector();
  
  const dispatch = useAppDispatch();
  
  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    filters: filters.state,
  });
  
  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);

  const canReset =
    !!filters.state.nombre || filters.state.role.length > 0 || filters.state.status !== 'all';

  const notFound = (!configUsuario.total && canReset) || !configUsuario.total ;
  
  const eliminarUsuarios = useCallback((id:string)=>{
    dispatch(ActionUsuarioEliminar({term:id}));
  },[dispatch]);
  
  const handleDeleteRow = useCallback(
    (id: string) => {
      // const deleteRow = tableData.filter((row) => row.id !== id);
      eliminarUsuarios(id);
      table.onUpdatePageDeleteRow(dataInPage.length);
    },
    [dataInPage.length,table,eliminarUsuarios]
  );

  const handleDeleteRows = useCallback(() => {
    // const deleteRows = tableData.filter((row) => !table.selected.includes(row.id as string));
    for (let i = 0; i < table.selected.length;i += 1)
      eliminarUsuarios(table.selected[i]);

    // setTableData(deleteRows);

    // table.onUpdatePageDeleteRows({
    //   totalRowsInPage: dataInPage.length,
    //   totalRowsFiltered: dataFiltered.length,
    // });

  }, [eliminarUsuarios,table.selected]);

  const handleEditRow = useCallback(
    (id: string) => {
      router.push(paths.dashboard.user.edit(id));
    },
    [router]
  );

  const handleFilterStatus = useCallback(
    (event: React.SyntheticEvent, newValue: string) => {
      table.onResetPage();
      filters.setState({ status: newValue });
    },
    [filters, table]
  );
  
  const loadUsuarioList = useCallback((configure:PaginatedQueryParams)=>{
    dispatch(ActionUsuarioList(configure));
  },[dispatch]);

  useEffect(()=>{
    if(configAuths.isAutentication && configAuths.usuarioCurrect && !configUsuario.usuarioCurrect){
       dispatch(ActionUsuarioGet({term:configAuths.usuarioCurrect.id as string}));
    }
  },[configAuths.usuarioCurrect,dispatch,configAuths.isAutentication,configUsuario.usuarioCurrect]);
  
  useEffect(()=>{
    if(loadUsuarioList)
    {
      loadUsuarioList({page:{
        number:table.page+1,
        size:table.rowsPerPage,
      },
      search:filters.state.nombre===''?undefined:filters.state.nombre,
      filter:!filters.state.role.length?undefined:{roles:{some:{nombre:{in:filters.state.role}}}}
      });
    }
  },[loadUsuarioList,table.page,table.rowsPerPage,filters.state]);


  const  tableEliminarSelection = useCallback((idUser:string[])=>{
    const data = table.selected.filter((item)=>(!idUser.includes(item)))
    if(data.length)
    table.setSelected(table.selected.filter((item)=>(!idUser.includes(item))));
  },[table]);

  useEffect(()=>{
    if(configUsuario.usuarioList.length){
      setTableData(configUsuario.usuarioList);
      tableEliminarSelection(configUsuario.usuarioList.map((idItem)=>idItem.id as string));
    }else{
      setTableData([]);
    }
  },[configUsuario.usuarioList,tableEliminarSelection]);

  useEffect(()=>{
    dispatch(ActionRolesList());
  },[dispatch]);

  return (
    <>
      <DashboardContent>
        <CustomBreadcrumbs
          heading="Lista"
          links={[
            { name: 'Inicio', href: paths.dashboard.root },
            { name: 'Usuario', href: paths.dashboard.user.list},
            { name: 'Lista' },
          ]}
          action={
            <Button
              disabled={configUsuario.usuarioCurrect?configUsuario.usuarioCurrect.role!=="administrador":true}
              component={RouterLink}
              href={paths.dashboard.user.new}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              Nuevo Usuario
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <Tabs
            value={filters.state.status}
            onChange={handleFilterStatus}
            sx={{
              px: 2.5,
              boxShadow: (theme) =>
                `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }}
          >
            {STATUS_OPTIONS.map((tab) => (
              <Tab
                key={tab.value}
                iconPosition="end"
                value={tab.value}
                label={tab.label}
                icon={
                  <Label
                    variant={
                      ((tab.value === 'all' || tab.value === filters.state.status) && 'filled') ||
                      'soft'
                    }
                    color={
                      (tab.value === 'active' && 'success') ||
                      (tab.value === 'pending' && 'warning') ||
                      (tab.value === 'banned' && 'error') ||
                      'default'
                    }
                  >
                    {['active', 'pending', 'banned', 'rejected'].includes(tab.value)
                      ? tableData.filter((user) => user.status === tab.value).length
                      : tableData.length}
                  </Label>
                }
              />
            ))}
          </Tabs>

          <UserTableToolbar
            filters={filters}
            onResetPage={table.onResetPage}
            options={{ roles:roles.map<string>((rolesItem)=>(rolesItem.nombre)) }}
          />

          {canReset && (
            <UserTableFiltersResult
              filters={filters}
              totalResults={configUsuario.total}
              onResetPage={table.onResetPage}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Box sx={{ position: 'relative' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected.length}
              rowCount={configUsuario.total}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  tableData.map((row) => row.id as string)
                )
              }
              action={
                <Tooltip title="Delete">
                  <IconButton color="primary" onClick={confirm.onTrue}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Tooltip>
              }
            />

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={tableData.length}
                  numSelected={table.selected.length}
                  onSort={table.onSort}
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      tableData.map((row) => row.id as string)
                    )
                  }
                />

                <TableBody>
                  {tableData
                    .map((row) => (
                      <UserTableRow
                        key={row.id}
                        row={row}
                        selected={table.selected.includes(row.id as string)}
                        onSelectRow={() => table.onSelectRow(row.id as string)}
                        onDeleteRow={() => handleDeleteRow(row.id as string)}
                        onEditRow={() => handleEditRow(row.id as string)}
                      />
                    ))}
                  <TableEmptyRows
                    height={table.dense ? 56 : 56 + 20}
                    emptyRows={emptyRows(table.page, table.rowsPerPage, tableData.length)}
                  />
                  <TableNoData notFound={notFound} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={table.page}
            dense={table.dense}
            count={configUsuario.total}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onChangeDense={table.onChangeDense}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
      </DashboardContent>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            Estas segura que desea eliminar el suario <strong> {table.selected.length} </strong>?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirm.onFalse();
            }}
          >
            Eliminar
          </Button>
        }
      />
    </>
  );
}

// ----------------------------------------------------------------------

type ApplyFilterProps = {
  inputData: User[];
  filters: IUserTableFilters;
  comparator: (a: any, b: any) => number;
};

function applyFilter({ inputData, comparator, filters }: ApplyFilterProps) {
  const { nombre, status, role } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  if (nombre) {
    inputData = inputData.filter(
      (user) => user.nombre.toLowerCase().indexOf(nombre.toLowerCase()) !== -1
    );
  }

  if (status !== 'all') {
    inputData = inputData.filter((user) => user.status === status);
  }

  if (role.length) {
    inputData = inputData.filter((user) => role.includes(`${user.role}`));
  }

  return inputData;
}
