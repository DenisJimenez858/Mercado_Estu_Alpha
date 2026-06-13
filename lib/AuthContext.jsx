"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const CUENTAS_AUTORIZADAS = {
  "admin@mercado.com": {
    password: "1234",
    nombre: "Administrador",
    rol: "admin",
  },
  "estudiante@gmail.com": {
    password: "ucr2026",
    nombre: "Juan Perez",
    rol: "estudiante",
  },
};

const DOMINIOS_AUTORIZADOS = [".com", ".ac.cr"];

export function validarDominio(correo) {
  const limpio = correo.toLowerCase().trim();
  return DOMINIOS_AUTORIZADOS.some((d) => limpio.endsWith(d));
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    try {
      const guardada = localStorage.getItem("sesionUmarket");
      if (guardada) setUsuario(JSON.parse(guardada));
    } catch {
    }
    setCargando(false);
  }, []);

  const login = (correo, password) => {
    if (!validarDominio(correo)) {
      return { ok: false, error: 'El correo debe terminar en ".com" o ".ac.cr"' };
    }

    const cuenta = CUENTAS_AUTORIZADAS[correo.toLowerCase().trim()];
    if (!cuenta || cuenta.password !== password) {
      return { ok: false, error: "Credenciales incorrectas. Verifica tu correo o contraseña." };
    }

    const sesion = {
      correo: correo.toLowerCase().trim(),
      nombre: cuenta.nombre,
      rol: cuenta.rol,
    };
    setUsuario(sesion);
    localStorage.setItem("sesionUmarket", JSON.stringify(sesion));
    return { ok: true, usuario: sesion };
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("sesionUmarket");
  };

  const isAdmin = usuario?.rol === "admin";
  const autenticado = usuario !== null;

  return (
    <AuthContext.Provider value={{ usuario, login, logout, isAdmin, autenticado, cargando }}>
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
