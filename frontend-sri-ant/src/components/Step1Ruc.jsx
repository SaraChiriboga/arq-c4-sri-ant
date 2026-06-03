import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { ArrowRight, AlertCircle, Loader2, Mail, CreditCard } from 'lucide-react';

export default function Step1Ruc({ onNext, updateData }) {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();

  const mutation = useMutation({
    // Corrección 1: Recibimos todo el objeto formData
    mutationFn: async (formData) => {
      const response = await apiClient.get(`/sri/contribuyente/${formData.ruc}`);
      return response.data;
    },
    onSuccess: (data, variables) => {
      if (!data || !data.razonSocial) {
        setError('ruc', { type: 'manual', message: 'El RUC no existe en el SRI' });
        return;
      }
      
      if (data.tipoContribuyente !== 'PERSONA NATURAL') {
        setError('ruc', { 
          type: 'manual', 
          message: 'Trámite denegado: Las empresas (Sociedades) no poseen licencia de conducir. Ingrese el RUC de una Persona Natural.' 
        });
        return;
      }

      // Corrección 2: Ahora variables sí contiene ruc y correo
      updateData({ 
        correo: variables.correo, 
        ruc: variables.ruc,
        identificacion: variables.ruc.substring(0, 10), 
        personaData: data 
      });
      onNext();
    },
    onError: (error) => {
      console.error("Error atrapado:", error);
      setError('ruc', { 
        type: 'manual', 
        message: 'Error de conexión: Verifica que tu backend en Java esté corriendo correctamente.' 
      });
    }
  });

  const onSubmit = (formData) => {
    // Corrección 3: Enviamos el objeto completo a la mutación
    mutation.mutate(formData);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Datos Iniciales</h2>
        <p className="text-gray-400 text-sm mt-1">Ingresa el correo y RUC del contribuyente para iniciar la validación.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Correo Electrónico</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="email"
              {...register('correo', { required: 'El correo es obligatorio' })}
              className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 outline-none transition-colors"
              placeholder="ejemplo@correo.com"
            />
          </div>
          {errors.correo && <p className="mt-1 text-sm text-red-400 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.correo.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Número de RUC</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CreditCard className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              maxLength="13"
              {...register('ruc', { 
                required: 'El RUC es obligatorio',
                pattern: { value: /^[0-9]{13}$/, message: 'El RUC debe tener exactamente 13 números' }
              })}
              className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 outline-none transition-colors"
              placeholder="Ej: 1700000000001"
            />
          </div>
          {errors.ruc && <p className="mt-1 text-sm text-red-400 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.ruc.message}</p>}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-3 text-center flex justify-center items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
        >
          {mutation.isPending ? (
            <> <Loader2 className="w-5 h-5 animate-spin" /> Verificando en el SRI... </>
          ) : (
            <> Continuar Validación <ArrowRight className="w-5 h-5" /> </>
          )}
        </button>
      </form>
    </div>
  );
}