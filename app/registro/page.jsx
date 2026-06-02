import FormInput from '../../components/FormInput';
export default function Registro() {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-800 mb-2">Consignar Artículo o Servicio</h1>
        <p className="text-gray-600 mb-8 border-b pb-4">
          Llena los datos para registrar tu artículo en la oficina administrativa o publicar tu servicio en el mercado.
        </p>

        {/* Formulario */}
        <form className="space-y-2">
          {/* Fila 1: Nombre y Precio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput label="Nombre del Producto/Servicio" name="nombre" placeholder="Ej. Calculadora Casio" />
            <FormInput label="Precio (₡)" type="number" name="precio" placeholder="Ej. 15000" />
          </div>

          {/* Fila 2: Tipo y Categoría */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Tipo de Publicación</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm">
                <option value="producto">Artículo Físico (Requiere Custodia)</option>
                <option value="servicio">Servicio Estudiantil</option>
              </select>
            </div>
            <FormInput label="Categoría / Carrera" name="categoria" placeholder="Ej. Informática, General..." />
          </div>

          {/* Fila 3: Descripción */}
          <div className="mb-4 pt-2">
            <label className="block text-gray-700 font-bold mb-2 text-sm">Descripción del Estado</label>
            <textarea 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
              rows="3" 
              placeholder="Describe detalles, si incluye cargador, nivel de desgaste, etc..."
              required
            ></textarea>
          </div>

          {/* Fila 4: Datos del Vendedor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
            <FormInput label="Tu Nombre Completo" name="vendedor" placeholder="Ej. Juan Pérez" />
            <FormInput label="Teléfono de Contacto" name="contacto" placeholder="8888-8888" />
          </div>

          {/* Botón de Envío */}
          <button 
            type="submit" 
            className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition mt-8 shadow-md"
          >
            Registrar Publicación
          </button>
        </form>
      </div>
    </main>
  );
}