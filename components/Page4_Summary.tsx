import React, { useMemo } from 'react';
import { ServiceOrder } from '../types';
import SignaturePad from './SignaturePad';

interface Page4SummaryProps {
  data: ServiceOrder;
  updateData: (data: Partial<ServiceOrder>) => void;
}

const Page4Summary: React.FC<Page4SummaryProps> = ({ data, updateData }) => {
  const total = useMemo(() => {
    return data.services.reduce((acc, service) => acc + service.price, 0);
  }, [data.services]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateData({ [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
        4. Resumo e Finalização
      </h2>

      <div className="p-4 bg-[#0A1F30] rounded-lg border border-cyan-700/50 space-y-4">
        <div>
            <h3 className="text-lg font-semibold text-blue-100">Ordem de Serviço</h3>
            <p className="text-sm text-cyan-400 font-mono">{data.orderId}</p>
        </div>
        <div>
            <h3 className="text-lg font-semibold mb-2 text-blue-100">Resumo dos Serviços</h3>
            {data.services.length > 0 ? data.services.map(service => (
              <div key={service.id} className="flex justify-between items-center py-1 text-blue-200">
                <span>{service.name}</span>
                <span>R$ {service.price.toFixed(2)}</span>
              </div>
            )) : <p className="text-blue-300">Nenhum serviço adicionado.</p>}
            <hr className="my-2 border-cyan-700/50"/>
            <div className="flex justify-between items-center font-bold text-xl text-white">
              <span>Total</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
        </div>
      </div>
      
      <div>
        <label htmlFor="customerName" className="block text-sm font-medium text-blue-200 mb-1">
          Nome do Cliente
        </label>
        <input
          type="text"
          name="customerName"
          id="customerName"
          value={data.customerName}
          onChange={handleChange}
          placeholder="Nome completo do cliente"
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>

       <div>
        <label htmlFor="customerEmail" className="block text-sm font-medium text-blue-200 mb-1">
          Email do Cliente para Envio
        </label>
        <input
          type="email"
          name="customerEmail"
          id="customerEmail"
          value={data.customerEmail}
          onChange={handleChange}
          placeholder="email@exemplo.com"
          className="w-full px-4 py-2 bg-[#0A1F30] border border-cyan-700/50 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-blue-200 mb-1">
          Assinatura do Cliente
        </label>
        <SignaturePad 
          onSignatureEnd={(signature) => updateData({ customerSignature: signature })}
          onSignatureClear={() => updateData({ customerSignature: null })}
        />
      </div>
    </div>
  );
};

export default Page4Summary;