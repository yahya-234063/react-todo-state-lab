import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';
import { useTodos } from '../Contexts/TodosContexts';

// Icon
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import { useSanck } from '../Contexts/SnackContext';
export default function Todo({ todo, onDeleteClick, onUpdateClick }) {
  // Hooks
  const { todos, dispatch } = useTodos();
  const { showHideToast } = useSanck();
  // CRUD OPERATION \\

  // Create
  function handleCheckTask() {
    dispatch({ type: 'check', payload: { todoId: todo.id } });
    showHideToast('Check Completed Successfully', 'info');
  }

  // Module \\

  //== Module ==\\

  return (
    <>
      <Card
        className="todocard"
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.05)', // خلفية شفافة تعكس لون الخلفية الأساسي
          border: '1px solid rgba(255, 255, 255, 0.1)', // حدود خفيفة
          color: '#ffffff',
          borderRadius: '12px',
          mb: 2,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography variant="h5" sx={{ textAlign: 'right' }}>
                {todo.title}
              </Typography>
              <Typography variant="h5" sx={{ textAlign: 'right' }}>
                {todo.details}
              </Typography>
            </Grid>
            <Grid size={4} display="flex" justifyContent={'space-around'} alignItems={'center'}>
              <IconButton
                className="Icon-btn"
                style={{
                  color: todo.ISCheckTask ? 'white' : '#8bc43a',
                  background: todo.ISCheckTask ? '#8bc43a' : 'white',
                  border: 'solid #8bc43a 3px',
                }}
                onClick={handleCheckTask}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                className="Icon-btn"
                style={{
                  color: '#1769aa',
                  background: 'white',
                  border: 'solid #1769aa 3px',
                }}
                onClick={onUpdateClick}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              <IconButton
                className="Icon-btn"
                style={{
                  color: '#b23c17',
                  background: 'white',
                  border: 'solid #b23c17 3px',
                }}
                onClick={onDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
