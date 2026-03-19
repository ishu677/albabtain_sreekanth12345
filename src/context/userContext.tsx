import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  FC,
  createContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { LocalStorage } from "../helpers/localstorage";

export interface User {
  isLoggedIn: string | null;
  setIsLoggedIn: (value: boolean | any) => void;
}

const UserContext = createContext<User>({
  isLoggedIn: null,
  setIsLoggedIn: () => {},
});

type Props = {
  children?: ReactNode;
};

const UserContextProvider: FC<Props> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<string | null>(null);

  useEffect(() => {
    setContextDataFromStorage();
  }, []);

  const setContextDataFromStorage = async () => {
    let val = await LocalStorage.read("@login");
    setIsLoggedIn(val);
  };

  return (
    <UserContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContextProvider, UserContext };
