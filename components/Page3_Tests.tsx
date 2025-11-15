import React from 'react';
import { ServiceOrder, LeakTest, LeakTestStatus } from '../types';
import ImageHandler from './ImageHandler';

interface Page3TestsProps {
  data: Pick<ServiceOrder, 'observations' | 'leakTest'>;
  updateData: (data: Partial<ServiceOrder>) => void;
}

const Page3Tests: React.FC<Page3TestsProps> = ({ data, updateData }) => {
  const handleLeakTestChange = (status: LeakTestStatus) => {
    updateData({ leakTest: { ...data.leakTest, status } });
  };
  
  const addPhotosToLeakTest = (photos: string[]) => {
    const updatedPhotos = [...data.leakTest.photos, ...photos];
    updateData({ leakTest: { ...data.leakTest, photos: updatedPhotos } });
  };
  
  const removePhotoFromLeakTest = (photoIndex: number) => {
    const updatedPhotos = data.leakTest.photos.filter((_, i) => i !== photoIndex);
    updateData({ leakTest: { ...data.leakTest, photos: updatedPhotos } });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
        3. Observações e Testes
      </h2>

      <div>
        <label htmlFor="observations" className="block text-sm font-medium text-blue-200 mb-1">
          Observações
        </label>
        <textarea
          name="observations"
          id="observations"
          rows={4}
          value={data.observations}
          onChange={(e) => updateData({ observations: e.target.value })}
          placeholder="Descreva quaisquer observações adicionais sobre o serviço..."
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-blue-200 mb-2">
          Teste de Estanqueidade
        </label>
        <div className="flex space-x-4">
          <button
            onClick={() => handleLeakTestChange('Aprovado')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 border-2 ${
              data.leakTest.status === 'Aprovado'
                ? 'bg-green-600 border-green-500 text-white shadow-lg'
                : 'bg-[#1E3A56] border-cyan-700/50 hover:bg-cyan-900'
            }`}
          >
            Aprovado
          </button>
          <button
            onClick={() => handleLeakTestChange('Reprovado')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 border-2 ${
              data.leakTest.status === 'Reprovado'
                ? 'bg-red-600 border-red-500 text-white shadow-lg'
                : 'bg-[#1E3A56] border-cyan-700/50 hover:bg-cyan-900'
            }`}
          >
            Reprovado
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-blue-200 mb-1">
          Fotos (Teste)
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-2">
            {data.leakTest.photos.map((photo, index) => (
                <div key={index} className="relative">
                    <img src={photo} alt={`Leak test photo ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                     <button onClick={() => removePhotoFromLeakTest(index)} className="absolute top-1 right-1 bg-red-600/70 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs leading-none backdrop-blur-sm">
                       &times;
                    </button>
                </div>
            ))}
        </div>
        <ImageHandler onImagesAdded={addPhotosToLeakTest} />
      </div>
    </div>
  );
};

export default Page3Tests;