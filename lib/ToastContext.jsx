"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

const ToastContext = createContext(null);

const ESTILOS_TIPO = {
  exito: { bg: "bg-green-500", icono: "✓" },
  error: { bg: "bg-red-500", icono: "✕" },
  info: { bg: "bg-blue-500", icono: "ℹ" },
};

const DURACION = {
  exito: 4000,
  error: 6000,
  info: 4000,
};

const MAX_TOASTS = 5;

function Toast({ tipo, mensaje, onCerrar }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 0);
    return () => clearTimeout(id);
  }, []);

  const { bg, icono } = ESTILOS_TIPO[tipo];

  return (
    <div
      className={`max-w-sm w-full ${bg} text-white rounded-lg shadow-2xl font-semibold text-sm p-4 flex items-start gap-3 transition-transform duration-500 ${
        visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <span className="text-lg leading-none">{icono}</span>
      <p className="flex-grow">{mensaje}</p>
      <button
        onClick={onCerrar}
        className="text-white/80 hover:text-white font-bold leading-none"
        aria-label="Cerrar notificación"
      >
        ✕
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const eliminarToast = useCallback((id) => {
    setToasts((actuales) => actuales.filter((t) => t.id !== id));
  }, []);

  const agregarToast = useCallback(
    (tipo, mensaje) => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((actuales) => {
        const siguiente = [...actuales, { id, tipo, mensaje }];
        return siguiente.length > MAX_TOASTS
          ? siguiente.slice(siguiente.length - MAX_TOASTS)
          : siguiente;
      });
      setTimeout(() => eliminarToast(id), DURACION[tipo]);
    },
    [eliminarToast]
  );

  const mostrarExito = useCallback((mensaje) => agregarToast("exito", mensaje), [agregarToast]);
  const mostrarError = useCallback((mensaje) => agregarToast("error", mensaje), [agregarToast]);
  const mostrarInfo = useCallback((mensaje) => agregarToast("info", mensaje), [agregarToast]);

  return (
    <ToastContext.Provider value={{ mostrarExito, mostrarError, mostrarInfo }}>
      {children}
      <div className="fixed top-24 right-6 z-50 flex flex-col gap-3">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onCerrar={() => eliminarToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (ctx === null) {
    throw new Error("useToast debe usarse dentro de <ToastProvider>");
  }
  return ctx;
}
