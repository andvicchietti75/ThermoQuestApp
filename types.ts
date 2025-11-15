export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  photos: string[]; // base64 strings
}

export type LeakTestStatus = 'Aprovado' | 'Reprovado' | null;

export interface LeakTest {
  status: LeakTestStatus;
  photos: string[]; // base64 strings
}

export interface ServiceOrder {
  orderId: string;
  customerAddress: string;
  serviceDate: string;
  technicianName: string;
  services: ServiceItem[];
  observations: string;
  leakTest: LeakTest;
  customerName: string;
  customerEmail: string;
  customerSignature: string | null; // base64 string
}
