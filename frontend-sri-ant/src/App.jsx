import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ShieldCheck, User, Car, AlertTriangle } from 'lucide-react';
import Step1Ruc from './components/Step1Ruc';
import Step2Persona from './components/Step2Persona';
import Step3Vehiculo from './components/Step3Vehiculo';
import Step4Puntos from './components/Step4Puntos';

const queryClient = new QueryClient();

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [tramiteData, setTramiteData] = useState({});

  const updateData = (newData) => setTramiteData(prev => ({ ...prev, ...newData }));
  const nextStep = () => setCurrentStep(prev => prev + 1);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          
          <div className="bg-gray-900 p-6 border-b border-gray-700 flex items-center gap-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Verificación Integral</h1>
              <p className="text-gray-400 text-sm">Sistema de Consulta SRI y ANT</p>
            </div>
          </div>

          <div className="flex bg-gray-800/50 p-4 border-b border-gray-700">
            {[
              { num: 1, icon: User, label: "RUC" },
              { num: 2, icon: User, label: "Identidad" },
              { num: 3, icon: Car, label: "Vehículo" },
              { num: 4, icon: AlertTriangle, label: "ANT" }
            ].map((step) => (
              <div key={step.num} className={`flex-1 flex flex-col items-center gap-2 ${currentStep >= step.num ? 'text-blue-400' : 'text-gray-600'}`}>
                <step.icon className="w-6 h-6" />
                <span className="text-xs font-medium uppercase tracking-wider">{step.label}</span>
              </div>
            ))}
          </div>

          <div className="p-8 min-h-[350px]">
            {currentStep === 1 && <Step1Ruc onNext={nextStep} updateData={updateData} />}
            {currentStep === 2 && <Step2Persona data={tramiteData} onNext={nextStep} />}
            {currentStep === 3 && <Step3Vehiculo onNext={nextStep} updateData={updateData} />}
            {currentStep === 4 && <Step4Puntos data={tramiteData} />}
          </div>
          
        </div>
      </div>
    </QueryClientProvider>
  );
}