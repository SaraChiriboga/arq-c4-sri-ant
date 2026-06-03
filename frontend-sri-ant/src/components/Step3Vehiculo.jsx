import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { ArrowRight, AlertCircle, Loader2, Car } from 'lucide-react';

export default function Step3Vehiculo({ onNext, updateData }) {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();

  const mutation = useMutation({
    mutationFn: async (placa) => {
      const response = await apiClient.get(`/vehiculo/${placa}`);
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Corrección: Buscamos descripcionMarca en lugar de marca
      if (!data || !data.descripcionMarca) {
        setError('placa', { type: 'manual', message: 'Vehículo no encontrado en el SRI' });
        return;
      }
      updateData({ placa: variables.toUpperCase(), vehiculoData: data });
      onNext();
    },
    onError: (error) => {
      console.error("Error atrapado:", error);
      setError('placa', { 
        type: 'manual', 
        message: 'Error de conexión con el servidor.' 
      });
    }
  });

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Datos del Vehículo</h2>
        <p className="text-gray-400 text-sm mt-1">Ingresa la placa para consultar la información del vehículo.</p>
      </div>

      <form onSubmit={handleSubmit((data) => mutation.mutate(data.placa.toUpperCase()))} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Matrícula / Placa</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Car className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              {...register('placa', { required: 'La placa es obligatoria' })}
              className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 block w-full pl-10 p-2.5 uppercase"
              placeholder="Ej: AAA1234"
            />
          </div>
          {errors.placa && <p className="mt-1 text-sm text-red-400 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.placa.message}</p>}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 font-medium rounded-lg text-sm px-5 py-3 flex justify-center items-center gap-2"
        >
          {mutation.isPending ? <><Loader2 className="w-5 h-5 animate-spin" /> Buscando...</> : <>Consultar Puntos ANT <ArrowRight className="w-5 h-5" /></>}
        </button>
      </form>
    </div>
  );
}