"use client";

export default function ModalConfirmar({
  abierto,
  titulo,
  mensaje,
  textoConfirmar = "Confirmar",
  textoCancelar = "Cancelar",
  onConfirmar,
  onCancelar,
  variante = "peligro",
}) {
  if (!abierto) return null;

  const colorConfirmar =
    variante === "peligro"
      ? "bg-red-500 text-white hover:bg-red-600"
      : "bg-[#005da4] text-white hover:bg-[#00c0f3]";

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full mx-4">
        <h2 className="text-lg font-bold text-gray-800">{titulo}</h2>
        <p className="text-sm text-gray-600 mt-2">{mensaje}</p>

        <div className="flex gap-3 justify-end mt-6">
          <button
            onClick={onCancelar}
            className="border border-gray-300 px-4 py-2 rounded font-bold text-sm text-gray-600 hover:bg-gray-50"
          >
            {textoCancelar}
          </button>
          <button
            onClick={onConfirmar}
            className={`px-4 py-2 rounded font-bold text-sm ${colorConfirmar}`}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
