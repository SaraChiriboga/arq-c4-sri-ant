import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { CheckCircle, AlertTriangle, Loader2, ShieldAlert, Info, Database } from 'lucide-react';

export default function Step4Puntos({ data }) {
  const { data: antData, isLoading, isError, refetch } = useQuery({
    queryKey: ['puntosAnt', data.identificacion, data.placa],
    queryFn: async () => {
      const response = await apiClient.get(`/ant/licencia/${data.identificacion}/${data.placa}`);
      return response.data;
    },
    retry: 1
  });

  if (isLoading) return <div className="text-center py-10"><Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" /></div>;

  // Función para formatear el nombre de las llaves del JSON (ej: descripcionMarca -> Descripcion Marca)
  const formatLabel = (key) => {
    return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  const v = data.vehiculoData || {};
  const puntos = antData?.puntos || 0;

  return (
    <div className="animate-fade-in space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Reporte Técnico Completo</h2>
      </div>

      {/* DASHBOARD */}
      <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-xs uppercase font-bold">Puntos Disponibles</p>
          <p className={`text-5xl font-black ${puntos > 20 ? 'text-green-400' : 'text-red-500'}`}>{puntos}</p>
        </div>
        <ShieldAlert className={`w-10 h-10 ${puntos > 20 ? 'text-green-500' : 'text-red-500'}`} />
      </div>

      {/* RENDERIZADO DINÁMICO DE TODO EL JSON */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
        <h3 className="text-blue-400 font-bold mb-4 flex items-center gap-2">
          <Database className="w-5 h-5" /> Datos del Vehículo (Recibidos del API)
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(v).map(([key, value]) => (
            value && typeof value !== 'object' ? (
              <div key={key} className="bg-gray-700/30 p-3 rounded-lg border border-gray-700/50">
                <p className="text-gray-400 text-[9px] uppercase tracking-widest">{formatLabel(key)}</p>
                <p className="text-white font-medium text-sm truncate">{String(value)}</p>
              </div>
            ) : null
          ))}
        </div>
      </div>

      {/* AVISO DE SEGURIDAD (EL QUE TE GUSTÓ) */}
      <div className="bg-blue-900/20 border border-blue-800/50 p-4 rounded-lg">
        <h4 className="text-blue-300 text-sm font-bold mb-1 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4"/> Aviso de Seguridad
        </h4>
        <p className="text-xs text-blue-200/70 italic">
          Consulta generada en tiempo real. Los datos expuestos son propiedad del titular y provienen de fuentes oficiales.
          El uso de esta información debe cumplir con las normas de confidencialidad y protección de datos vigentes.
        </p>
      </div>
    </div>
  );
}