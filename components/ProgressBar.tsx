import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Informações' },
    { number: 2, title: 'Serviços' },
    { number: 3, title: 'Testes' },
    { number: 4, title: 'Assinatura' }
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;
          return (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300
                    ${isCompleted ? 'bg-green-600' : ''}
                    ${isActive ? 'bg-gradient-to-r from-cyan-500 to-blue-500 scale-110' : 'bg-[#1E3A56]'}
                  `}
                >
                  {isCompleted ? '✔' : step.number}
                </div>
                <p className={`mt-2 text-xs text-center transition-all duration-300 ${isActive ? 'text-cyan-300 font-semibold' : 'text-blue-200'}`}>
                    {step.title}
                </p>
              </div>
              {index < totalSteps - 1 && (
                <div className={`flex-1 h-1 mx-2 transition-all duration-500 ${currentStep > index + 1 ? 'bg-green-600' : 'bg-[#1E3A56]'}`}></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;