import React from 'react';
import { ServiceOrder } from '../types';

interface Page1InfoProps {
  data: Pick<ServiceOrder, 'customerAddress' | 'serviceDate' | 'technicianName'>;
  updateData: (data: Partial<ServiceOrder>) => void;
}

const Page1Info: React.FC<Page1InfoProps> = ({ data, updateData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateData({ [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
        1. Informações do Serviço
      </h2>
      
      <div>
        <label htmlFor="customerAddress" className="block text-sm font-medium text-blue-200 mb-1">
          Endereço do Cliente
        </label>
        <input
          type="text"
          name="customerAddress"
          id="customerAddress"
          value={data.customerAddress}
          onChange={handleChange}
          placeholder="Ex: Rua das Flores, 123, Bairro"
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>

      <div>
        <label htmlFor="serviceDate" className="block text-sm font-medium text-blue-200 mb-1">
          Data do Serviço
        </label>
        <input
          type="date"
          name="serviceDate"
          id="serviceDate"
          value={data.serviceDate}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>

      <div>
        <label htmlFor="technicianName" className="block text-sm font-medium text-blue-200 mb-1">
          Nome do Técnico
        </label>
        <input
          type="text"
          name="technicianName"
          id="technicianName"
          value={data.technicianName}
          onChange={handleChange}
          placeholder="Ex: João Silva"
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>
    </div>
  );
};

export default Page1Info;