import React, { useState, useCallback, useEffect } from 'react';
import { ServiceOrder, ServiceItem } from './types';
import Page1Info from './components/Page1_Info';
import Page2Services from './components/Page2_Services';
import Page3Tests from './components/Page3_Tests';
import Page4Summary from './components/Page4_Summary';
import ProgressBar from './components/ProgressBar';
import HistoryPage from './components/HistoryPage';

// Let TypeScript know about the global jspdf from the script tag
declare const window: {
  jspdf: any;
} & Window;


const generateServiceOrderPdf = (order: ServiceOrder): Promise<void> => {
    return new Promise((resolve, reject) => {
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            const MARGIN = 10;
            const FONT_SIZE_NORMAL = 12;
            const FONT_SIZE_SMALL = 10;
            const LINE_HEIGHT = 7;
            const PAGE_WIDTH = 210;
            const PAGE_HEIGHT = 297;
            const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
            const MAX_CONTENT_HEIGHT = PAGE_HEIGHT - MARGIN * 2;

            let y = MARGIN;

            const checkPageBreak = (spaceNeeded: number) => {
                if (y + spaceNeeded > MAX_CONTENT_HEIGHT) {
                    doc.addPage();
                    y = MARGIN;
                }
            };
            
            // --- Header ---
            doc.setFontSize(22);
            doc.setFont('helvetica', 'bold');
            doc.text('THERMOQUEST', MARGIN, y);
            y += LINE_HEIGHT;
            doc.setFontSize(14);
            doc.setFont('helvetica', 'normal');
            doc.text('HEATING SYSTEMS', MARGIN, y);

            doc.setFontSize(FONT_SIZE_SMALL);
            doc.text(`Ordem de Serviço: ${order.orderId}`, PAGE_WIDTH - MARGIN, MARGIN, { align: 'right' });
            doc.text(`Data: ${new Date(order.serviceDate).toLocaleDateString('pt-BR')}`, PAGE_WIDTH - MARGIN, MARGIN + 5, { align: 'right' });

            y += LINE_HEIGHT;
            doc.setLineWidth(0.5);
            doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
            y += LINE_HEIGHT * 2;

            // --- Info Section ---
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('Detalhes do Serviço', MARGIN, y);
            y += LINE_HEIGHT * 1.5;
            
            doc.setFontSize(FONT_SIZE_NORMAL);
            doc.setFont('helvetica', 'normal');
            doc.text(`Cliente: ${order.customerName}`, MARGIN, y);
            y += LINE_HEIGHT;
            doc.text(`Endereço: ${order.customerAddress}`, MARGIN, y);
            y += LINE_HEIGHT;
            doc.text(`Técnico: ${order.technicianName}`, MARGIN, y);
            y += LINE_HEIGHT * 2;

            // --- Services Section ---
            checkPageBreak(LINE_HEIGHT * 3);
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('Serviços Executados', MARGIN, y);
            y += LINE_HEIGHT;
            doc.setLineWidth(0.2);
            doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
            y += LINE_HEIGHT;
            
            let total = 0;
            order.services.forEach((service: ServiceItem) => {
                checkPageBreak(LINE_HEIGHT + (service.photos.length > 0 ? 50 : 0));
                doc.setFontSize(FONT_SIZE_NORMAL);
                doc.setFont('helvetica', 'bold');
                doc.text(service.name, MARGIN, y);
                doc.text(`R$ ${service.price.toFixed(2)}`, PAGE_WIDTH - MARGIN, y, { align: 'right' });
                y += LINE_HEIGHT;

                if (service.photos.length > 0) {
                    doc.setFontSize(FONT_SIZE_SMALL);
                    doc.setFont('helvetica', 'italic');
                    doc.text('Fotos do serviço:', MARGIN, y);
                    y += LINE_HEIGHT / 2;
                    
                    const photoSize = (CONTENT_WIDTH - (2 * 5)) / 3; // 3 photos per row with 5mm gap
                    let x = MARGIN;
                    service.photos.forEach((photo, index) => {
                         checkPageBreak(photoSize + 5);
                         doc.addImage(photo, 'JPEG', x, y, photoSize, photoSize);
                         x += photoSize + 5;
                         if ((index + 1) % 3 === 0) {
                             x = MARGIN;
                             y += photoSize + 5;
                         }
                    });
                     if (service.photos.length % 3 !== 0) {
                        y += photoSize + 5;
                     }
                }
                y += LINE_HEIGHT / 2;
                total += service.price;
            });
            
            checkPageBreak(LINE_HEIGHT * 3);
            doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
            y += LINE_HEIGHT;
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text('Total:', MARGIN, y);
            doc.text(`R$ ${total.toFixed(2)}`, PAGE_WIDTH - MARGIN, y, { align: 'right' });
            y += LINE_HEIGHT * 2;

            // --- Observations and Tests ---
            checkPageBreak(60); 
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('Observações e Testes', MARGIN, y);
            y += LINE_HEIGHT * 1.5;

            if(order.observations){
                doc.setFontSize(FONT_SIZE_NORMAL);
                doc.setFont('helvetica', 'normal');
                const obsLines = doc.splitTextToSize(order.observations, CONTENT_WIDTH);
                checkPageBreak(obsLines.length * LINE_HEIGHT);
                doc.text(obsLines, MARGIN, y);
                y += obsLines.length * (LINE_HEIGHT - 2);
            }
            y += LINE_HEIGHT;

            checkPageBreak(LINE_HEIGHT);
            doc.text(`Teste de Estanqueidade: ${order.leakTest.status}`, MARGIN, y);
            y += LINE_HEIGHT;

            if (order.leakTest.photos.length > 0) {
                 checkPageBreak(LINE_HEIGHT);
                 doc.setFontSize(FONT_SIZE_SMALL);
                 doc.setFont('helvetica', 'italic');
                 doc.text('Fotos do teste:', MARGIN, y);
                 y += LINE_HEIGHT / 2;
                 
                 const photoSize = (CONTENT_WIDTH - (2 * 5)) / 3;
                 let x = MARGIN;
                 order.leakTest.photos.forEach((photo, index) => {
                      checkPageBreak(photoSize + 5);
                      doc.addImage(photo, 'JPEG', x, y, photoSize, photoSize);
                      x += photoSize + 5;
                      if ((index + 1) % 3 === 0) {
                          x = MARGIN;
                          y += photoSize + 5;
                      }
                 });
                 if (order.leakTest.photos.length % 3 !== 0) {
                    y += photoSize + 5;
                 }
             }

            // --- Signature ---
            if (order.customerSignature) {
                checkPageBreak(60);
                y += LINE_HEIGHT * 2;
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text('Assinatura do Cliente', MARGIN, y);
                y += LINE_HEIGHT;
                
                doc.setFillColor(230, 230, 230);
                doc.rect(MARGIN, y, 80, 40, 'F');
                doc.addImage(order.customerSignature, 'PNG', MARGIN, y, 80, 40);
                y += 40 + LINE_HEIGHT;

                doc.setLineWidth(0.5);
                doc.line(MARGIN, y, MARGIN + 80, y);
                y += LINE_HEIGHT;
                doc.setFontSize(FONT_SIZE_NORMAL);
                doc.setFont('helvetica', 'normal');
                doc.text(order.customerName, MARGIN, y);
            }

            doc.save(`OS_${order.orderId}.pdf`);
            resolve();

        } catch(e) {
            console.error("Error generating PDF:", e);
            reject(e);
        }
    });
};


const Logo = () => (
    <div className="text-center my-8">
        <h1 className="text-4xl font-black tracking-wider text-gray-100" style={{fontFamily: "'Arial Black', Gadget, sans-serif"}}>
            THERMOQUEST
        </h1>
        <h2 className="text-md tracking-[0.2em] text-gray-300 font-light mt-1">
            HEATING SYSTEMS
        </h2>
    </div>
);


const generateOrderId = () => `TQ-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

const getInitialState = (): ServiceOrder => ({
    orderId: generateOrderId(),
    customerAddress: '',
    serviceDate: new Date().toISOString().split('T')[0],
    technicianName: '',
    services: [],
    observations: '',
    leakTest: { status: null, photos: [] },
    customerName: '',
    customerEmail: '',
    customerSignature: null,
});


function App() {
  const [view, setView] = useState<'new_order' | 'history'>('new_order');
  const [currentPage, setCurrentPage] = useState(1);
  const [serviceOrder, setServiceOrder] = useState<ServiceOrder>(getInitialState);
  const [completedOrders, setCompletedOrders] = useState<ServiceOrder[]>(() => {
    try {
      const saved = localStorage.getItem('completedOrders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load completed orders from localStorage", e);
      return [];
    }
  });
  
  useEffect(() => {
    try {
        localStorage.setItem('completedOrders', JSON.stringify(completedOrders));
    } catch(e) {
        console.error("Failed to save completed orders to localStorage", e);
    }
  }, [completedOrders]);


  const totalPages = 4;

  const updateServiceOrder = useCallback((data: Partial<ServiceOrder>) => {
    setServiceOrder(prev => ({ ...prev, ...data }));
  }, []);

  const validatePage1 = () => serviceOrder.customerAddress.trim() !== '' && serviceOrder.serviceDate.trim() !== '' && serviceOrder.technicianName.trim() !== '';
  const validatePage2 = () => serviceOrder.services.length > 0 && serviceOrder.services.every(s => s.name.trim() !== '' && s.price > 0);
  const validatePage3 = () => serviceOrder.leakTest.status !== null;
  const validatePage4 = () => serviceOrder.customerName.trim() !== '' && serviceOrder.customerEmail.trim() !== '' && /\S+@\S+\.\S+/.test(serviceOrder.customerEmail) && serviceOrder.customerSignature !== null;

  const nextPage = () => {
    let isValid = false;
    let message = "Por favor, preencha todos os campos obrigatórios.";
    switch (currentPage) {
        case 1: isValid = validatePage1(); break;
        case 2: isValid = validatePage2(); message = "Adicione pelo menos um serviço com nome e valor válido."; break;
        case 3: isValid = validatePage3(); message = "Por favor, selecione o resultado do teste de estanqueidade."; break;
        default: isValid = true; break;
    }
    if (isValid && currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    } else if (!isValid) {
      alert(message);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };
  
  const handleSubmit = async () => {
    if (validatePage4()) {
        try {
            await generateServiceOrderPdf(serviceOrder);
            setCompletedOrders(prev => [serviceOrder, ...prev]);
            alert(`Ordem de serviço ${serviceOrder.orderId} finalizada! O PDF foi baixado e pode ser enviado para o cliente.`);
            setServiceOrder(getInitialState());
            setCurrentPage(1);
            setView('history');
        } catch (error) {
            console.error("Failed to generate PDF:", error);
            alert("Ocorreu um erro ao gerar o PDF. A ordem foi salva, mas o PDF não pôde ser criado.");
            // Still save order if PDF fails
            setCompletedOrders(prev => [serviceOrder, ...prev]);
            setServiceOrder(getInitialState());
            setCurrentPage(1);
            setView('history');
        }
    } else {
        alert("Por favor, preencha o nome, email e assinatura do cliente para finalizar.");
    }
  }


  return (
    <div className="min-h-screen bg-[#0D283F] text-blue-100 font-sans flex flex-col items-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <Logo />

        <div className="flex justify-center mb-6 bg-[#1E3A56] p-1 rounded-lg">
            <button onClick={() => setView('new_order')} className={`w-1/2 py-2 rounded-md transition-colors ${view === 'new_order' ? 'bg-cyan-600 text-white font-semibold shadow-lg' : 'text-blue-300'}`}>
                Nova Ordem
            </button>
             <button onClick={() => setView('history')} className={`w-1/2 py-2 rounded-md transition-colors ${view === 'history' ? 'bg-cyan-600 text-white font-semibold shadow-lg' : 'text-blue-300'}`}>
                Histórico ({completedOrders.length})
            </button>
        </div>

        {view === 'new_order' ? (
            <>
                <ProgressBar currentStep={currentPage} totalSteps={totalPages} />
                <div className="bg-[#1E3A56]/70 backdrop-blur-sm border border-cyan-500/20 rounded-lg shadow-xl p-6 md:p-8 mt-6">
                  {currentPage === 1 && <Page1Info data={serviceOrder} updateData={updateServiceOrder} />}
                  {currentPage === 2 && <Page2Services data={serviceOrder.services} updateData={(services: ServiceItem[]) => updateServiceOrder({ services })} />}
                  {currentPage === 3 && <Page3Tests data={serviceOrder} updateData={updateServiceOrder} />}
                  {currentPage === 4 && <Page4Summary data={serviceOrder} updateData={updateServiceOrder} />}
                </div>
                
                <div className="flex justify-between mt-8">
                  <button onClick={prevPage} disabled={currentPage === 1} className="px-6 py-2 bg-[#1E3A56] text-white font-semibold rounded-lg shadow-md hover:bg-cyan-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-75 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    Anterior
                  </button>
                  {currentPage < totalPages ? (
                    <button onClick={nextPage} className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-opacity">
                      Próximo
                    </button>
                  ) : (
                    <button onClick={handleSubmit} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition-colors">
                      Finalizar e Enviar
                    </button>
                  )}
                </div>
            </>
        ) : (
            <HistoryPage orders={completedOrders} />
        )}
      </div>
    </div>
  );
}

export default App;