import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid2';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Todo from './Todo';

// ═══════════════ DIALOG (MUI) ═══════════════
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

// ═══════════════ REACT HOOKS ═══════════════
import { useState, useEffect, useMemo } from 'react';
import { useTodos } from '../Contexts/TodosContexts';
// ═══════════════ CONTEXT + UTILS ═══════════════
import { useSanck } from '../Contexts/SnackContext';

export default function TodoList() {
  // ══════════════════════════════════════════
  //!                  STATE
  // ══════════════════════════════════════════
  const { todos, dispatch } = useTodos();
  const [TitleInput, setTitleInput] = useState('');
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [openUpdatedModul, setOpenUpdatedModul] = useState(false);
  const [UpdatedTodo, setUpdatedTodo] = useState({ title: '', details: '' });
  const [todoToDelete, setTodoToDelete] = useState(null);
  const [todoToUpdate, setTodoToUpdate] = useState(null);
  const { showHideToast } = useSanck();
  // ══════════════════════════════════════════
  // !          FILTERING (Derived Data)
  // ══════════════════════════════════════════
  // useMemo = compute again only when [todos] changes

  // All tasks that are done
  const completedTods = useMemo(() => {
    return todos.filter((t) => {
      return t.ISCheckTask;
    });
  }, [todos]);

  // All tasks that are NOT done yet
  const noncompletedTods = useMemo(() => {
    return todos.filter((t) => {
      return !t.ISCheckTask;
    });
  }, [todos]);

  // All tasks (no filter)
  const All = useMemo(() => {
    return todos.filter((t) => {
      return t;
    });
  }, [todos]);

  // ─── Pick which list to show based on current filter ───
  let todosToBeRender = todos;
  if (filter === 'completed') {
    todosToBeRender = completedTods;
  } else if (filter === 'uncompleted') {
    todosToBeRender = noncompletedTods;
  } else {
    todosToBeRender = All;
  }

  // ══════════════════════════════════════════
  // !                EFFECTS
  // ══════════════════════════════════════════
  // useEffect = run side effects (API / localStorage / Cookies)
  // [] empty = run only ONCE on first render
  // We use it so nothing runs before the component is ready

  useEffect(() => {
    dispatch({ type: 'get' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ══════════════════════════════════════════
  //!                 HANDLERS
  // ══════════════════════════════════════════

  // ─── [Create] add a new task ───
  function handleCreate() {
    dispatch({ type: 'added', payload: { newTitile: TitleInput } });
    setTitleInput('');
    showHideToast('Added Completed Successfully', 'success');
  }

  //! ─── [Dialog] open / close ───
  const HandleDeletedClose = () => {
    setOpen(false);
  };

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };
  function handleDeleteClick(todo) {
    setTodoToDelete(todo);
    setOpen(true);
  }

  // ─── [Delete] remove a task ───
  function handleDeleteTask() {
    dispatch({ type: 'remove', payload: { todoToDelete: todoToDelete } });

    setOpen(false); // اقفل الـ Dialog
    setTodoToDelete(null); // نظّف الحالة (مهم جداً)
    showHideToast('Deleted Completed Successfully', 'error');
  }

  function handleUpdateClick(todo) {
    setTodoToUpdate(todo);
    setUpdatedTodo({
      title: todo.title,
      details: todo.details,
    });
    setOpenUpdatedModul(true);
  }
  const handleUpdatedModulClose = () => {
    setOpenUpdatedModul(false);
  };
  // ─── [Update] update a task ───
  function HandleUpdatedConfirm() {
    dispatch({
      type: 'update',
      payload: {
        todoToUpdate: todoToUpdate,
        UpdatedTodoTitle: UpdatedTodo.title,
        UpdatedTododetails: UpdatedTodo.details,
      },
    });

    setOpenUpdatedModul(false);
    setTodoToUpdate(null);
    setUpdatedTodo({ title: '', details: '' });
    showHideToast('Updated Completed Successfully', 'success');
  }

  // ══════════════════════════════════════════
  // !            DIALOG COMPONENT
  // ══════════════════════════════════════════
  function ShowModulDialogForDeleted() {
    return (
      <>
        <Dialog
          style={{ direction: 'rtl' }}
          open={open}
          onClose={HandleDeletedClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          role="alertdialog"
        >
          <DialogTitle id="alert-dialog-title">هل انت متأكد من رغبتك في حذف المهمة؟</DialogTitle>

          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              لا يمكنك التراجع في حال اختيار زر (حذف)
            </DialogContentText>
          </DialogContent>

          <DialogActions>
            <Button onClick={HandleDeletedClose} autoFocus>
              إغلاق
            </Button>

            <Button
              style={{ color: 'red' }}
              onClick={() => {
                handleDeleteTask();
              }}
            >
              نعم, قم بالحذف
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }
  function ShowModulDialogForUpdated() {
    return (
      <>
        <Dialog
          style={{ direction: 'rtl' }}
          open={openUpdatedModul}
          onClose={handleUpdatedModulClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          role="alertdialog"
        >
          <DialogTitle id="alert-dialog-title">تعديل مهمة</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              style={{ color: '#50504f', marginTop: '10px' }}
              id="standard-helperText"
              label="عنوان مهمة"
              variant="standard"
              value={UpdatedTodo.title}
              onChange={(e) => {
                setUpdatedTodo({ ...UpdatedTodo, title: e.target.value });
              }}
            />
            <TextField
              fullWidth
              style={{ color: '#50504f', marginTop: '10px' }}
              id="standard-helperText"
              label="التفاصيل"
              variant="standard"
              value={UpdatedTodo.details}
              onChange={(e) => {
                setUpdatedTodo({ ...UpdatedTodo, details: e.target.value });
              }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleUpdatedModulClose} autoFocus>
              إغلاق
            </Button>
            <Button
              onClick={() => {
                HandleUpdatedConfirm();
              }}
            >
              تأكيد
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }

  // ══════════════════════════════════════════
  //!                  RENDER
  // ══════════════════════════════════════════
  // Use <></> instead of an empty <div>
  // Typography variants: h1 ... h6

  return (
    <>
      {/* ═══════════ Dialog ═══════════ */}
      {ShowModulDialogForDeleted()}
      {ShowModulDialogForUpdated()}
      <Container maxWidth="sm">
        <Card
          key={todosToBeRender.id}
          sx={{
            minWidth: 275,
            backgroundColor: 'rgba(30, 41, 59, 0.7)', // رمادي مزرق شفاف
            backdropFilter: 'blur(10px)', // تأثير الزجاج
            color: '#ffffff',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0px 15px 35px rgba(0, 0, 0, 0.4)',
          }}
        >
          <CardContent>
            {/* ═══════════ Header ═══════════ */}
            <Typography variant="h2" style={{ fontWeight: 'bold', color: '#ffffff' }}>
              مهامي
            </Typography>
            <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
            <Divider />

            {/* ═══════════ Filter Buttons ═══════════ */}
            {/* value + exclusive = only one button can be selected */}
            <ToggleButtonGroup
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
              }}
              style={{ direction: 'ltr', marginTop: '30px' }}
              exclusive
              sx={{
                '& .MuiToggleButton-root': {
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '& .Mui-selected': {
                  backgroundColor: 'rgba(255, 255, 255, 0.15) !important',
                  color: '#4fc3f7', // لون أزرق فاتح للزر المحدد
                },
              }}
            >
              <ToggleButton
                onClick={() => {
                  setFilter('uncompleted');
                }}
                value="uncompleted"
              >
                غير المنجز
              </ToggleButton>

              <ToggleButton
                onClick={() => {
                  setFilter('completed');
                }}
                value="completed"
              >
                المنجز
              </ToggleButton>

              <ToggleButton
                onClick={() => {
                  setFilter('all');
                }}
                value="all"
              >
                الكل
              </ToggleButton>
            </ToggleButtonGroup>

            {/* ═══════════ Todos List ═══════════ */}
            <div className="todos-container">
              {todosToBeRender.map((t) => (
                <Todo
                  key={t.id}
                  todo={t}
                  onDeleteClick={() => handleDeleteClick(t)}
                  onUpdateClick={() => handleUpdateClick(t)}
                />
              ))}
            </div>

            {/* ═══════════ Add New Todo ═══════════ */}
            <Grid spacing={2} container style={{ marginTop: '20px' }}>
              <Grid size={8} display="flex" justifyContent={'space-around'} alignItems={'center'}>
                <TextField
                  style={{ width: '100%' }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={TitleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  sx={{
                    '& .MuiInputBase-input': { color: '#ffffff' },
                    '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.6)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(255, 255, 255, 0.5)',
                    },
                    '& .Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#4fc3f7' },
                  }}
                />
              </Grid>

              <Grid size={4} display="flex" justifyContent={'space-around'} alignItems={'center'}>
                <Button
                  style={{ width: '100%', height: '100%', fontWeight: 'bold' }}
                  variant="contained"
                  onClick={handleCreate}
                  sx={{
                    backgroundColor: '#0ea5e9', // أزرق سماوي يناسب الخلفية
                    '&:hover': { backgroundColor: '#0284c7' },
                  }}
                >
                  اضافة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
