import './App.css';
import TodoList from './Components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import TodosProvider from './Contexts/TodosContexts';
import { SnackProvider } from './Contexts/SnackContext';

const theme = createTheme({
  typography: {
    fontFamily: ['Alex'],
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <SnackProvider>
          <div
            className="App"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',
              background: '#191b1f',
              direction: 'rtl',
            }}
          >
            <TodoList></TodoList>
          </div>
        </SnackProvider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
