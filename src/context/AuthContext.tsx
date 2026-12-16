import {
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithPopup,
} from "firebase/auth";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { firebaseAuth, googleAuthProvider } from "../config/firebase";
import type { AuthState } from "../types/auth";

interface AuthContextProps {
  authState: AuthState;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    error: null,
    isLoading: false,
  });

  const signInWithGoogle = async (): Promise<void> => {
    setAuthState((prev) => ({ ...prev, isLoading: true }));

    try {
      await signInWithPopup(firebaseAuth, googleAuthProvider);

      setAuthState((prev) => ({ ...prev, isLoading: false }));
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Erro ao tentar logar com Google.";

      setAuthState((prev) => {
        return { ...prev, error: errorMessage, isLoading: false };
      });
    }
  };

  const signOut = async (): Promise<void> => {
    setAuthState((prev) => ({ ...prev, isLoading: true }));

    try {
      await firebaseSignOut(firebaseAuth);
      setAuthState((prev) => ({ ...prev, isLoading: false }));
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Erro ao tentar logar com Google.";

      setAuthState((prev) => {
        return { ...prev, error: errorMessage, isLoading: false };
      });
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      firebaseAuth,
      (user) => {
        if (user) {
          console.log(user);
          setAuthState({
            user: {
              uid: user.uid,
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
            },
            error: null,
            isLoading: false,
          });
        } else {
          setAuthState({ user: null, error: null, isLoading: false });
        }
      },
      (error) => {
        setAuthState({ user: null, error: error.message, isLoading: false });
      },
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    console.log(authState);
  }, [authState]);

  return (
    <AuthContext.Provider value={{ authState, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider!");
  }

  return context;
};
