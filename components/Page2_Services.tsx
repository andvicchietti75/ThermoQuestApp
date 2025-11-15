import React from 'react';
import { ServiceItem } from '../types';
import ImageHandler from './ImageHandler';

interface Page2ServicesProps {
  data: ServiceItem[];
  updateData: (data: ServiceItem[]) => void;
}

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);


const Page2Services: React.FC<Page2ServicesProps> = ({ data, updateData }) => {
  
  const addService = () => {
    updateData([...data, { id: crypto.randomUUID(), name: '', price: 0, photos: [] }]);
  };

  const removeService = (id: string) => {
    updateData(data.filter(service => service.id !== id));
  };

  const updateService = (id: string, field: keyof ServiceItem, value: string | number | string[]) => {
    updateData(
      data.map(service => (service.id === id ? { ...service, [field]: value } : service))
    );
  };
  
  const addPhotosToService = (id: string, photos: string[]) => {
    updateData(
      data.map(service => 
        service.id === id ? { ...service, photos: [...service.photos, ...photos] } : service
      )
    );
  };

  const removePhotoFromService = (serviceId: string, photoIndex: number) => {
     updateData(
        data.map(service => 
            service.id === serviceId ? { ...service, photos: service.photos.filter((_, i) => i !== photoIndex) } : service
        )
     );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
        2. Serviços Executados
      </h2>
      
      {data.map(service => (
        <div key={service.id} className="p-4 bg-[#0A1F30] rounded-lg space-y-3 border border-cyan-700/50">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Nome do Serviço"
              value={service.name}
              onChange={(e) => updateService(service.id, 'name', e.target.value)}
              className="flex-grow px-3 py-2 bg-[#0D283F] border border-cyan-700/50 rounded-md focus:ring-cyan-500 focus:border-cyan-500"
            />
            <input
              type="number"
              placeholder="Valor (R$)"
              value={service.price === 0 ? '' : service.price}
              onChange={(e) => updateService(service.id, 'price', parseFloat(e.target.value) || 0)}
              className="w-full md:w-32 px-3 py-2 bg-[#0D283F] border border-cyan-700/50 rounded-md focus:ring-cyan-500 focus:border-cyan-500"
            />
             <button onClick={() => removeService(service.id)} className="p-2 bg-red-700 text-white rounded-md hover:bg-red-800 flex items-center justify-center">
                <TrashIcon />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {service.photos.map((photo, index) => (
                    <div key={index} className="relative">
                        <img src={photo} alt={`Service photo ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                        <button onClick={() => removePhotoFromService(service.id, index)} className="absolute top-1 right-1 bg-red-600/70 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs leading-none backdrop-blur-sm">
                           &times;
                        </button>
                    </div>
                ))}
            </div>
          <ImageHandler onImagesAdded={(photos) => addPhotosToService(service.id, photos)} />
        </div>
      ))}

      <button
        onClick={addService}
        className="w-full px-4 py-2 mt-4 bg-cyan-700 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-75 transition-colors"
      >
        + Adicionar Serviço
      </button>
    </div>
  );
};

export default Page2Services;