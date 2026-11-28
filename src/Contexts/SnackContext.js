import { createContext, useContext, useState } from 'react';
import MySnackBar from '../Components/MySnackBar';

const SnackContext = createContext({});

export const SnackProvider = ({ children }) => {
  const [msg, setMsg] = useState('');
  const [type, setType] = useState('');
  const [open, setOpen] = useState(true);

  function showHideToast(msg, type) {
    setOpen(true);
    setMsg(msg);
    setType(type);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <SnackContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} msg={msg} type={type} />
      {children}
    </SnackContext.Provider>
  );
};

export const useSanck = () => {
  return useContext(SnackContext);
};
