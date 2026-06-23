import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";

interface AuthContextType {
  user: any;
  perfil: string | null;
  loading: boolean;
  login: (
    email: string,
    senha: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext =
  createContext<AuthContextType>(
    {} as AuthContextType
  );

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] =
    useState<any>(null);

  const [perfil, setPerfil] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    verificarSessao();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          setUser(session.user);

          await carregarPerfil();
        } else {
          setUser(null);
          setPerfil(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function verificarSessao() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user) {
      setUser(session.user);

      await carregarPerfil();
    }

    setLoading(false);
  }

  async function carregarPerfil() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user?.email) {
      setPerfil("usuario");
      return;
    }

    const { data } =
      await supabase
        .from("usuarios")
        .select("perfil")
        .eq("email", user.email)
        .maybeSingle();

    setPerfil(
      data?.perfil?.toLowerCase() ||
        "usuario"
    );
  }

  async function login(
    email: string,
    senha: string
  ) {
    const { error } =
      await supabase.auth.signInWithPassword(
        {
          email,
          password: senha,
        }
      );

    if (error) {
      throw error;
    }
  }

  async function logout() {
    await supabase.auth.signOut();

    setUser(null);
    setPerfil(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        perfil,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}