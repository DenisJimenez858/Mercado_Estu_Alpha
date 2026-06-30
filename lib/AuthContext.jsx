"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "./supabase";

const AuthContext = createContext(null);
const supabase = createClient();

function mapMensajeError(mensaje) {
  if (mensaje === "Invalid login credentials") {
    return "Credenciales incorrectas. Verifica tu correo o contraseña.";
  }
  return mensaje;
}

async function cargarPerfil(user) {
  const { data: perfil, error } = await supabase
    .from("perfiles")
    .select("nombre, rol")
    .eq("id", user.id)
    .maybeSingle();

  if (error) console.error("cargarPerfil:", error);

  return {
    id: user.id,
    correo: user.email,
    nombre: perfil?.nombre ?? "Usuario",
    rol: perfil?.rol ?? "estudiante",
  };
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const sesion = await cargarPerfil(session.user);
        if (activo) setUsuario(sesion);
      }
      if (activo) setCargando(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        const sesion = await cargarPerfil(session.user);
        if (activo) setUsuario(sesion);
      } else if (event === "SIGNED_OUT") {
        if (activo) setUsuario(null);
      }
    });

    return () => {
      activo = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const login = async (correo, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password,
    });

    if (error) {
      return { ok: false, error: mapMensajeError(error.message) };
    }

    const sesion = await cargarPerfil(data.user);
    setUsuario(sesion);
    return { ok: true, usuario: sesion };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUsuario(null);
  };

  const registrar = async (correo, password, nombre) => {
    const { data, error } = await supabase.auth.signUp({
      email: correo,
      password,
      options: {
        data: { nombre, rol: "estudiante" },
      },
    });

    if (error) {
      return { ok: false, error: mapMensajeError(error.message) };
    }

    return { ok: true, sesionActiva: data.session !== null };
  };

  const isAdmin = usuario?.rol === "admin";
  const autenticado = usuario !== null;

  return (
    <AuthContext.Provider value={{ usuario, login, logout, registrar, isAdmin, autenticado, cargando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return ctx;
}
