import type { Area, Road, Shop, Loan, Payment } from '../types';

export const mockAreas: Area[] = [
  { id: 'a1', name: 'Colombo North', status: 'Active', createdAt: '2025-01-10' },
  { id: 'a2', name: 'Colombo South', status: 'Active', createdAt: '2025-01-12' },
  { id: 'a3', name: 'Kandy Central', status: 'Inactive', createdAt: '2025-01-15' },
];

export const mockRoads: Road[] = [
  { id: 'r1', areaId: 'a1', name: 'Main Street', status: 'Active', createdAt: '2025-01-11' },
  { id: 'r2', areaId: 'a1', name: 'Lake Road', status: 'Active', createdAt: '2025-01-11' },
  { id: 'r3', areaId: 'a2', name: 'Galle Road', status: 'Active', createdAt: '2025-01-13' },
  { id: 'r4', areaId: 'a2', name: 'Sea Street', status: 'Inactive', createdAt: '2025-01-14' },
  { id: 'r5', areaId: 'a3', name: 'Peradeniya Road', status: 'Active', createdAt: '2025-01-16' },
];

export const mockShops: Shop[] = [
  {
    id: 's1', shopName: 'Perera Stores', ownerName: 'Kamal Perera',
    contactNumber: '0771234567', areaId: 'a1', roadId: 'r1',
    address: '12 Main Street, Colombo', status: 'Active', createdAt: '2025-01-20',
  },
  {
    id: 's2', shopName: 'Silva Mart', ownerName: 'Nimal Silva',
    contactNumber: '0712345678', areaId: 'a1', roadId: 'r2',
    address: '5 Lake Road, Colombo', status: 'Active', createdAt: '2025-01-21',
  },
  {
    id: 's3', shopName: 'Fernando Grocers', ownerName: 'Sunil Fernando',
    contactNumber: '0759876543', areaId: 'a2', roadId: 'r3',
    address: '88 Galle Road, Colombo 03', status: 'Active', createdAt: '2025-01-22',
  },
  {
    id: 's4', shopName: 'Jayawardena Traders', ownerName: 'Priya Jayawardena',
    contactNumber: '0701234567', areaId: 'a2', roadId: 'r3',
    address: '45 Galle Road, Colombo 03', status: 'Active', createdAt: '2025-01-23',
  },
  {
    id: 's5', shopName: 'Kandy Fresh', ownerName: 'Ruwan Bandara',
    contactNumber: '0812223344', areaId: 'a3', roadId: 'r5',
    address: '7 Peradeniya Road, Kandy', status: 'Inactive', createdAt: '2025-02-01',
  },
];

export const mockLoans: Loan[] = [
  {
    id: 'l1', loanNumber: 'LN-0001', shopId: 's1',
    loanDate: '2025-02-01', loanAmount: 15000,
    description: 'Monthly grocery supplies', notes: 'Regular customer',
    nextVisitDate: '2025-03-01', status: 'Partial', createdAt: '2025-02-01',
  },
  {
    id: 'l2', loanNumber: 'LN-0002', shopId: 's1',
    loanDate: '2025-03-05', loanAmount: 8000,
    description: 'Extra order', notes: '',
    nextVisitDate: '2025-04-05', status: 'Pending', createdAt: '2025-03-05',
  },
  {
    id: 'l3', loanNumber: 'LN-0003', shopId: 's2',
    loanDate: '2025-02-10', loanAmount: 22000,
    description: 'Bulk purchase - Feb', notes: 'Reliable payer',
    nextVisitDate: '2025-03-10', status: 'Settled', createdAt: '2025-02-10',
  },
  {
    id: 'l4', loanNumber: 'LN-0004', shopId: 's3',
    loanDate: '2025-02-15', loanAmount: 18500,
    description: 'Festival season stock', notes: 'Call before visiting',
    nextVisitDate: '2025-06-28', status: 'Partial', createdAt: '2025-02-15',
  },
  {
    id: 'l5', loanNumber: 'LN-0005', shopId: 's4',
    loanDate: '2025-03-01', loanAmount: 5000,
    description: 'Small advance', notes: '',
    nextVisitDate: '2025-06-30', status: 'Pending', createdAt: '2025-03-01',
  },
  {
    id: 'l6', loanNumber: 'LN-0006', shopId: 's2',
    loanDate: '2025-04-01', loanAmount: 12000,
    description: 'April supplies', notes: '',
    nextVisitDate: '2025-07-02', status: 'Pending', createdAt: '2025-04-01',
  },
];

export const mockPayments: Payment[] = [
  {
    id: 'p1', receiptNumber: 'RCP-0001', loanId: 'l1',
    paymentDate: '2025-02-15', amount: 5000,
    paymentType: 'Cash', referenceNumber: '', notes: 'First payment',
    createdAt: '2025-02-15',
  },
  {
    id: 'p2', receiptNumber: 'RCP-0002', loanId: 'l1',
    paymentDate: '2025-03-01', amount: 3000,
    paymentType: 'Cash', referenceNumber: '', notes: '',
    createdAt: '2025-03-01',
  },
  {
    id: 'p3', receiptNumber: 'RCP-0003', loanId: 'l3',
    paymentDate: '2025-02-20', amount: 10000,
    paymentType: 'Bank Transfer', referenceNumber: 'TXN123456', notes: '',
    createdAt: '2025-02-20',
  },
  {
    id: 'p4', receiptNumber: 'RCP-0004', loanId: 'l3',
    paymentDate: '2025-03-05', amount: 12000,
    paymentType: 'Cash', referenceNumber: '', notes: 'Final payment',
    createdAt: '2025-03-05',
  },
  {
    id: 'p5', receiptNumber: 'RCP-0005', loanId: 'l4',
    paymentDate: '2025-03-01', amount: 8500,
    paymentType: 'Cheque', referenceNumber: 'CHQ-00123', notes: '',
    createdAt: '2025-03-01',
  },
  {
    id: 'p6', receiptNumber: 'RCP-0006', loanId: 'l1',
    paymentDate: '2026-06-27', amount: 2000,
    paymentType: 'Cash', referenceNumber: '', notes: 'Today payment',
    createdAt: '2026-06-27',
  },
];
