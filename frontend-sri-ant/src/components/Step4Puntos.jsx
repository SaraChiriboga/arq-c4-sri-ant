import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import {
  Loader2, ShieldAlert, Car, Calendar, MapPin,
  AlertTriangle, CheckCircle, XCircle, Info,
  Hash, Wrench, Globe, CreditCard, RefreshCw
} from 'lucide-react';

const InfoCard = ({ icon: Icon, label, value, highlight }) => {
  const displayValue = (value === null || value === undefined || value === '')
    ? '—'
    : String(value);

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border ${highlight ? 'bg-blue-900/20 border-blue-700/50' : 'bg-gray-700/30 border-gray-700/50'}`}>
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${highlight ? 'text-blue-400' : 'text-gray-400'}`} />
      <div className="min-w-0">
        <p className="text-gray-400 text-[10px] uppercase tracking-widest leading-tight">{label}</p>
        <p className={`font-semibold text-sm mt-0.5 break-words ${
          displayValue === '—'
            ? 'text-gray-500'
            : highlight ? 'text-blue-200' : 'text-white'
        }`}>
          {displayValue}
        </p>
      </div>
    </div>
  );
};

const StatusBadge = ({ value, trueLabel = 'SÍ', falseLabel = 'NO' }) => {
  if (value === null || value === undefined) {
    return <span className="text-gray-500 text-sm font-semibold">—</span>;
  }
  const isTrue = value === true || value === 'SI' || value === 'S';
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
      isTrue
        ? 'bg-green-900/50 text-green-300 border border-green-700/50'
        : 'bg-gray-700/50 text-gray-400 border border-gray-600/50'
    }`}>
      {isTrue ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
      {isTrue ? trueLabel : falseLabel}
    </span>
  );
};

const SectionTitle = ({ icon: Icon, title, color = 'text-blue-400' }) => (
  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700">
    <Icon className={`w-4 h-4 ${color}`} />
    <h3 className={`font-bold text-sm uppercase tracking-wider ${color}`}>{title}</h3>
  </div>
);

export default function Step4Puntos({ data }) {
  const { data: antData, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['puntosAnt', data.identificacion, data.placa],
    queryFn: async () => {
      const response = await apiClient.get(`/ant/licencia/${data.identificacion}/${data.placa}`);
      return response.data;
    },
    retry: 1,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <Loader2 className="w-14 h-14 text-blue-500 animate-spin" />
        <p className="text-gray-400 text-sm animate-pulse">Consultando datos en la ANT...</p>
      </div>
    );
  }

  // v contiene los campos con los nombres @JsonProperty del DTO (coinciden con la respuesta del SRI)
  const v = data.vehiculoData || {};
  const puntos = antData?.puntos ?? '—';
  const licenciaActiva = antData?.estadoLicencia === 'ACTIVA';
  const puntosNum = typeof puntos === 'number' ? puntos : 0;
  const puntosColor = puntosNum >= 24 ? 'text-green-400' : puntosNum >= 12 ? 'text-yellow-400' : 'text-red-500';
  const puntosIconColor = puntosNum >= 24 ? 'text-green-500' : puntosNum >= 12 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="animate-fade-in space-y-5">

      {/* TÍTULO */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-white">Reporte Técnico Integral</h2>
        <p className="text-gray-500 text-xs mt-1">Datos obtenidos desde SRI y ANT en tiempo real</p>
      </div>

      {/* TITULAR */}
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 flex items-center gap-4">
        <div className="bg-blue-600/20 p-3 rounded-full">
          <CreditCard className="w-6 h-6 text-blue-400" />
        </div>
        <div className="min-w-0">
          <p className="text-gray-400 text-[10px] uppercase tracking-widest">Titular</p>
          <p className="text-white font-bold text-base truncate">{data.personaData?.razonSocial || '—'}</p>
          <p className="text-gray-400 text-xs">C.I. {data.identificacion || '—'}</p>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-900 border border-gray-700 p-5 rounded-xl flex flex-col items-center justify-center gap-1">
          <ShieldAlert className={`w-8 h-8 ${puntosIconColor}`} />
          <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1">Puntos Licencia</p>
          {isError ? (
            <p className="text-red-400 text-xs text-center mt-1">Servicio ANT no disponible</p>
          ) : (
            <p className={`text-5xl font-black ${puntosColor}`}>{puntos}</p>
          )}
          <p className="text-gray-500 text-[9px]">de 30 puntos</p>
        </div>

        <div className="bg-gray-900 border border-gray-700 p-5 rounded-xl flex flex-col items-center justify-center gap-2">
          <p className="text-gray-400 text-[10px] uppercase tracking-widest">Estado Licencia</p>
          {isError ? (
            <span className="text-yellow-400 text-xs">No consultado</span>
          ) : (
            <StatusBadge value={licenciaActiva} trueLabel="ACTIVA" falseLabel="INACTIVA" />
          )}
          <div className="mt-1 border-t border-gray-700 pt-2 w-full text-center">
            <p className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">Exoneración</p>
            <StatusBadge value={v.estadoExoneracion === 'SI' || v.estadoExoneracion === 'SÍ'} trueLabel="EXONERADO" falseLabel="NO" />
          </div>
        </div>
      </div>

      {/* IDENTIFICACIÓN DEL VEHÍCULO */}
      {/* Nota: los nombres de campo aquí corresponden a los @JsonProperty del DTO Java,
          que coinciden con los nombres del JSON del SRI.
          Ej: @JsonProperty("descripcionMarca") → v.descripcionMarca */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
        <SectionTitle icon={Car} title="Identificación del Vehículo" />
        <div className="grid grid-cols-2 gap-2">
          <InfoCard icon={Hash}     label="Placa"             value={v.numeroPlaca}        highlight />
          <InfoCard icon={Hash}     label="Código Vehículo"   value={v.codigoVehiculo} />
          <InfoCard icon={Car}      label="Marca"             value={v.descripcionMarca}   highlight />
          <InfoCard icon={Wrench}   label="Modelo"            value={v.descripcionModelo}  highlight />
          <InfoCard icon={Calendar} label="Año"               value={v.anioAuto}           highlight />
          <InfoCard icon={Globe}    label="País de Origen"    value={v.descripcionPais} />
          <InfoCard icon={Hash}     label="N° CAMV / CPN"    value={v.numeroCamvCpn} />
          <InfoCard icon={CreditCard} label="Último Año Pagado" value={v.ultimoAnioPagado} highlight />
        </div>
      </div>



      {/* ESTADO DEL VEHÍCULO */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
        <SectionTitle icon={Info} title="Estado del Vehículo" color="text-emerald-400" />
        <div className="grid grid-cols-2 gap-2">

          <div className="flex items-start gap-3 p-3 rounded-lg border bg-gray-700/30 border-gray-700/50">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
            <div>
              <p className="text-gray-400 text-[10px] uppercase tracking-widest leading-tight">Aplica Cuota</p>
              <div className="mt-1">
                <StatusBadge value={v.aplicaCuota} trueLabel="SÍ" falseLabel="NO" />
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg border bg-gray-700/30 border-gray-700/50">
            <Car className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
            <div>
              <p className="text-gray-400 text-[10px] uppercase tracking-widest leading-tight">Vehículo Eléctrico</p>
              <div className="mt-1">
                <StatusBadge value={v.verMensajeElectricos} trueLabel="SÍ" falseLabel="NO" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DATOS ANT */}
      {!isError && antData && (
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <SectionTitle icon={ShieldAlert} title="Datos de Licencia — ANT" color="text-yellow-400" />
          <div className="grid grid-cols-2 gap-2">
            <InfoCard icon={CreditCard}  label="Identificación"  value={antData.identificacion} />
            <InfoCard icon={Car}         label="Placa Asociada"  value={antData.placa} />
            <InfoCard icon={ShieldAlert} label="Estado Licencia" value={antData.estadoLicencia} highlight />
          </div>
        </div>
      )}

      {/* ERROR ANT */}
      {isError && (
        <div className="bg-red-900/20 border border-red-800/50 p-4 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-300 font-bold text-sm">Servicio ANT No Disponible</p>
              <p className="text-red-200/60 text-xs mt-1">
                Los servidores de la ANT presentan intermitencias. Los datos del vehículo SRI están completos.
              </p>
              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="mt-3 flex items-center gap-2 bg-red-800/50 hover:bg-red-700/50 text-red-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isFetching ? 'animate-spin' : ''}`} />
                {isFetching ? 'Reintentando...' : 'Reintentar consulta ANT'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AVISO LEGAL */}
      <div className="bg-blue-900/10 border border-blue-800/30 p-4 rounded-lg">
        <h4 className="text-blue-300 text-xs font-bold mb-1 flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5" /> Aviso de Seguridad y Confidencialidad
        </h4>
        <p className="text-xs text-blue-200/50 italic leading-relaxed">
          Consulta generada en tiempo real mediante fuentes oficiales (SRI y ANT). Los datos son de carácter
          confidencial y de uso exclusivo del titular. Su uso debe cumplir con la LOPDP del Ecuador.
        </p>
      </div>

    </div>
  );
}