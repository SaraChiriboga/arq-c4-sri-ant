import { ArrowRight, UserCheck, Briefcase } from 'lucide-react';

export default function Step2Persona({ data, onNext }) {
  const { personaData } = data;

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Verificación de Identidad</h2>
        <p className="text-gray-400 text-sm mt-1">Confirma que los datos del SRI correspondan al contribuyente.</p>
      </div>

      <div className="bg-gray-700/50 rounded-xl p-5 border border-gray-600 mb-6 space-y-4">
        <div className="flex items-start gap-3">
          <UserCheck className="w-5 h-5 text-blue-400 mt-0.5" />
          <div>
            <p className="text-sm text-gray-400">Razón Social / Nombre</p>
            {/* Aquí está la corrección: ahora lee razonSocial directamente */}
            <p className="font-medium text-white">{personaData?.razonSocial}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Briefcase className="w-5 h-5 text-blue-400 mt-0.5" />
          <div>
            <p className="text-sm text-gray-400">Actividad Económica</p>
            {/* Aquí está la corrección: ahora lee actividadEconomicaPrincipal */}
            <p className="font-medium text-white text-sm">{personaData?.actividadEconomicaPrincipal || 'No registrada'}</p>
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-3 flex justify-center items-center gap-2 transition-all"
      >
        Es correcto, continuar <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}