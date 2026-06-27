import React, { createContext, useContext, useState } from 'react';
import type { Area, Road, Shop, Loan, Payment, Status, LoanStatus } from '../types';
import {
  mockAreas, mockRoads, mockShops, mockLoans, mockPayments,
} from '../mock/data';

// ---- helpers ----
const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const today = () => new Date().toISOString().split('T')[0];

// ---- context shape ----
interface AppContextType {
  areas: Area[];
  roads: Road[];
  shops: Shop[];
  loans: Loan[];
  payments: Payment[];

  // Area CRUD
  createArea: (name: string) => void;
  updateArea: (id: string, name: string) => void;
  toggleAreaStatus: (id: string) => void;

  // Road CRUD
  createRoad: (areaId: string, name: string) => void;
  updateRoad: (id: string, areaId: string, name: string) => void;
  toggleRoadStatus: (id: string) => void;

  // Shop CRUD
  createShop: (data: Omit<Shop, 'id' | 'createdAt'>) => void;
  updateShop: (id: string, data: Omit<Shop, 'id' | 'createdAt'>) => void;
  toggleShopStatus: (id: string) => void;

  // Loan CRUD
  createLoan: (data: Omit<Loan, 'id' | 'loanNumber' | 'status' | 'createdAt'>) => Loan;
  updateLoan: (id: string, data: Partial<Loan>) => void;

  // Payment
  recordPayment: (data: Omit<Payment, 'id' | 'receiptNumber' | 'createdAt'>) => Payment;

  // Computed helpers
  getLoanBalance: (loanId: string) => number;
  getLoanPayments: (loanId: string) => Payment[];
  getShopLoans: (shopId: string) => Loan[];
  getTotalOutstanding: () => number;
  getTodayCollections: () => number;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [areas, setAreas] = useState<Area[]>(mockAreas);
  const [roads, setRoads] = useState<Road[]>(mockRoads);
  const [shops, setShops] = useState<Shop[]>(mockShops);
  const [loans, setLoans] = useState<Loan[]>(mockLoans);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);

  // ---- loan number & receipt number generators ----
  const nextLoanNumber = () => {
    const max = loans.reduce((acc, l) => {
      const n = parseInt(l.loanNumber.replace('LN-', ''), 10);
      return n > acc ? n : acc;
    }, 0);
    return `LN-${String(max + 1).padStart(4, '0')}`;
  };

  const nextReceiptNumber = () => {
    const max = payments.reduce((acc, p) => {
      const n = parseInt(p.receiptNumber.replace('RCP-', ''), 10);
      return n > acc ? n : acc;
    }, 0);
    return `RCP-${String(max + 1).padStart(4, '0')}`;
  };

  // ---- computed helpers ----
  const getLoanPayments = (loanId: string) =>
    payments.filter(p => p.loanId === loanId);

  const getLoanBalance = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return 0;
    const paid = getLoanPayments(loanId).reduce((acc, p) => acc + p.amount, 0);
    return Math.max(0, loan.loanAmount - paid);
  };

  const getShopLoans = (shopId: string) =>
    loans.filter(l => l.shopId === shopId);

  const getTotalOutstanding = () =>
    loans
      .filter(l => l.status !== 'Settled')
      .reduce((acc, l) => acc + getLoanBalance(l.id), 0);

  const getTodayCollections = () => {
    const t = today();
    return payments
      .filter(p => p.paymentDate === t)
      .reduce((acc, p) => acc + p.amount, 0);
  };

  // ---- auto-update loan status ----
  const recalcLoanStatus = (loanId: string, allPayments: Payment[], allLoans: Loan[]): LoanStatus => {
    const loan = allLoans.find(l => l.id === loanId);
    if (!loan) return 'Pending';
    const paid = allPayments.filter(p => p.loanId === loanId).reduce((acc, p) => acc + p.amount, 0);
    if (paid <= 0) return 'Pending';
    if (paid >= loan.loanAmount) return 'Settled';
    return 'Partial';
  };

  // ---- Area actions ----
  const createArea = (name: string) => {
    const newArea: Area = { id: generateId(), name, status: 'Active', createdAt: today() };
    setAreas(prev => [...prev, newArea]);
  };

  const updateArea = (id: string, name: string) => {
    setAreas(prev => prev.map(a => a.id === id ? { ...a, name } : a));
  };

  const toggleAreaStatus = (id: string) => {
    setAreas(prev => prev.map(a =>
      a.id === id ? { ...a, status: (a.status === 'Active' ? 'Inactive' : 'Active') as Status } : a
    ));
  };

  // ---- Road actions ----
  const createRoad = (areaId: string, name: string) => {
    const newRoad: Road = { id: generateId(), areaId, name, status: 'Active', createdAt: today() };
    setRoads(prev => [...prev, newRoad]);
  };

  const updateRoad = (id: string, areaId: string, name: string) => {
    setRoads(prev => prev.map(r => r.id === id ? { ...r, areaId, name } : r));
  };

  const toggleRoadStatus = (id: string) => {
    setRoads(prev => prev.map(r =>
      r.id === id ? { ...r, status: (r.status === 'Active' ? 'Inactive' : 'Active') as Status } : r
    ));
  };

  // ---- Shop actions ----
  const createShop = (data: Omit<Shop, 'id' | 'createdAt'>) => {
    const newShop: Shop = { id: generateId(), createdAt: today(), ...data };
    setShops(prev => [...prev, newShop]);
  };

  const updateShop = (id: string, data: Omit<Shop, 'id' | 'createdAt'>) => {
    setShops(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };

  const toggleShopStatus = (id: string) => {
    setShops(prev => prev.map(s =>
      s.id === id ? { ...s, status: (s.status === 'Active' ? 'Inactive' : 'Active') as Status } : s
    ));
  };

  // ---- Loan actions ----
  const createLoan = (data: Omit<Loan, 'id' | 'loanNumber' | 'status' | 'createdAt'>): Loan => {
    const newLoan: Loan = {
      id: generateId(),
      loanNumber: nextLoanNumber(),
      status: 'Pending',
      createdAt: today(),
      ...data,
    };
    setLoans(prev => [...prev, newLoan]);
    return newLoan;
  };

  const updateLoan = (id: string, data: Partial<Loan>) => {
    setLoans(prev => prev.map(l => l.id === id ? { ...l, ...data } : l));
  };

  // ---- Payment actions ----
  const recordPayment = (data: Omit<Payment, 'id' | 'receiptNumber' | 'createdAt'>): Payment => {
    const newPayment: Payment = {
      id: generateId(),
      receiptNumber: nextReceiptNumber(),
      createdAt: today(),
      ...data,
    };
    setPayments(prev => {
      const updated = [...prev, newPayment];
      // Recalculate loan status
      const newStatus = recalcLoanStatus(data.loanId, updated, loans);
      setLoans(ls => ls.map(l => l.id === data.loanId ? { ...l, status: newStatus } : l));
      return updated;
    });
    return newPayment;
  };

  return (
    <AppContext.Provider value={{
      areas, roads, shops, loans, payments,
      createArea, updateArea, toggleAreaStatus,
      createRoad, updateRoad, toggleRoadStatus,
      createShop, updateShop, toggleShopStatus,
      createLoan, updateLoan,
      recordPayment,
      getLoanBalance, getLoanPayments, getShopLoans,
      getTotalOutstanding, getTodayCollections,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
