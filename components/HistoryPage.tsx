import React, { useState } from 'react';
import { ServiceOrder } from '../types';

interface HistoryPageProps {
  orders: ServiceOrder[];
}

const OrderCard: React.FC<{ order: ServiceOrder }> = ({ order }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const total = order.services.reduce((acc, service) => acc + service.price, 0);

    const renderPhotos = (photos: string[], title: string) => (
        photos.length > 0 && (
            <div>
                <h4 className="font-semibold text-gray-300 mt-2">{title}</h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-1">
                    {photos.map((photo, index) => (
                        <img key={index} src={photo} alt={`${title} ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                    ))}
                </div>
            </div>
        )
    );

    return (
        <div className="bg-[#1E3A56]/70 rounded-lg border border-cyan-700/50 overflow-hidden">
            <button onClick={() => setIsExpanded(!isExpanded)} className="w-full text-left p-4 hover:bg-cyan-900/50 transition-colors">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-mono text-sm text-cyan-400">{order.orderId}</p>
                        <p className="font-bold text-lg text-white">{order.customerName}</p>
                        <p className="text-sm text-blue-300">{new Date(order.serviceDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                         <p className="font-bold text-xl text-white">R$ {total.toFixed(2)}</p>
                         <span className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
                    </div>
                </div>
            </button>
            {isExpanded && (
                <div className="p-4 border-t border-cyan-700/50 bg-[#0A1F30] space-y-4">
                    <div><strong className="text-blue-300">Endereço:</strong> {order.customerAddress}</div>
                    <div><strong className="text-blue-300">Técnico:</strong> {order.technicianName}</div>
                    <div><strong className="text-blue-300">Email Cliente:</strong> {order.customerEmail}</div>

                    <hr className="border-cyan-700/50" />
                    
                    <h3 className="text-lg font-bold">Serviços</h3>
                    {order.services.map(service => (
                        <div key={service.id} className="p-2 bg-[#1E3A56]/70 rounded-md">
                            <div className="flex justify-between">
                                <span>{service.name}</span>
                                <span>R$ {service.price.toFixed(2)}</span>
                            </div>
                            {renderPhotos(service.photos, 'Fotos do Serviço')}
                        </div>
                    ))}

                    <hr className="border-cyan-700/50" />

                    <h3 className="text-lg font-bold">Observações e Testes</h3>
                    {order.observations && <p className="text-blue-200 bg-[#1E3A56]/70 p-2 rounded-md">{order.observations}</p>}
                    <div className={`p-2 rounded-md font-semibold ${order.leakTest.status === 'Aprovado' ? 'bg-green-600/20 text-green-300' : 'bg-red-600/20 text-red-300'}`}>
                        Teste de Estanqueidade: {order.leakTest.status}
                    </div>
                    {renderPhotos(order.leakTest.photos, 'Fotos do Teste')}
                    
                    <hr className="border-cyan-700/50" />

                    <h3 className="text-lg font-bold">Assinatura do Cliente</h3>
                    {order.customerSignature ? (
                        <div className="bg-[#0A1F30] rounded-lg p-2 flex justify-center">
                           <img src={order.customerSignature} alt="Assinatura" className="h-24 bg-gray-300 p-1 rounded-sm" />
                        </div>
                    ) : <p className="text-blue-300">Sem assinatura.</p>}

                </div>
            )}
        </div>
    );
};

const HistoryPage: React.FC<HistoryPageProps> = ({ orders }) => {
  if (orders.length === 0) {
    return (
        <div className="text-center py-10 bg-[#1E3A56]/70 rounded-lg">
            <h2 className="text-xl font-bold text-white">Nenhum Serviço Finalizado</h2>
            <p className="text-blue-300 mt-2">Complete uma nova ordem de serviço para vê-la aqui.</p>
        </div>
    );
  }
  
  return (
    <div className="space-y-4">
        {orders.map(order => (
            <OrderCard key={order.orderId} order={order} />
        ))}
    </div>
  );
};

export default HistoryPage;