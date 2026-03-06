import { DollarSign, TrendingUp, TrendingDown, Calendar, Filter } from 'lucide-react';
import { StatCard } from './StatCard';
import { useState } from 'react';

interface FinanzasViewProps {
  onBack: () => void;
}

export function FinanzasView({ onBack }: FinanzasViewProps) {
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState('mes');

  const transacciones = [
    {
      id: 1,
      tipo: 'ingreso',
      concepto: 'Venta Papa Criolla',
      cantidad: '50 kg',
      monto: 140000,
      fecha: '20 Ene 2026',
      comprador: 'Restaurante El Fogón'
    },
    {
      id: 2,
      tipo: 'gasto',
      concepto: 'Compra Fertilizante',
      descripcion: 'Abono orgánico',
      monto: -85000,
      fecha: '18 Ene 2026',
      proveedor: 'AgroInsumos SA'
    },
    {
      id: 3,
      tipo: 'ingreso',
      concepto: 'Venta Tomate Chonto',
      cantidad: '30 kg',
      monto: 105000,
      fecha: '15 Ene 2026',
      comprador: 'Mercado Central'
    },
    {
      id: 4,
      tipo: 'gasto',
      concepto: 'Pago Colaboradores',
      descripcion: '3 jornaleros - 5 días',
      monto: -225000,
      fecha: '12 Ene 2026',
    },
    {
      id: 5,
      tipo: 'ingreso',
      concepto: 'Venta Lechuga',
      cantidad: '25 kg',
      monto: 105000,
      fecha: '10 Ene 2026',
      comprador: 'Supermercado Verde'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white">
        <div className="max-w-screen-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={onBack}
              className="text-white/90 hover:text-white"
            >
              ← Volver
            </button>
            <h1 className="text-xl font-bold flex-1">Finanzas</h1>
            <button className="text-white/90 hover:text-white">
              <Filter className="w-5 h-5" />
            </button>
          </div>

          {/* Balance principal */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 mb-4">
            <p className="text-sm opacity-90 mb-2">Balance Total - Enero 2026</p>
            <p className="text-4xl font-bold mb-4">$2,840,000</p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>+12% vs mes anterior</span>
              </div>
            </div>
          </div>

          {/* Selector de período */}
          <div className="flex gap-2 pb-2">
            {[
              { id: 'semana', label: 'Semana' },
              { id: 'mes', label: 'Mes' },
              { id: 'trimestre', label: 'Trimestre' },
              { id: 'año', label: 'Año' }
            ].map((periodo) => (
              <button
                key={periodo.id}
                onClick={() => setPeriodoSeleccionado(periodo.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  periodoSeleccionado === periodo.id
                    ? 'bg-white text-[var(--color-agricultural-green)]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {periodo.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Resumen */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-green-600">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-semibold">Ingresos</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">$2,840,000</p>
            <p className="text-xs text-gray-500 mt-1">15 transacciones</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-red-600">
              <TrendingDown className="w-5 h-5" />
              <span className="text-sm font-semibold">Gastos</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">$1,245,000</p>
            <p className="text-xs text-gray-500 mt-1">8 transacciones</p>
          </div>
        </div>

        {/* Resumen por cultivo */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Por Cultivo</h2>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
            {[
              { cultivo: 'Papa Criolla', ingresos: 980000, gastos: 320000, utilidad: 660000 },
              { cultivo: 'Tomate Chonto', ingresos: 1240000, gastos: 580000, utilidad: 660000 },
              { cultivo: 'Lechuga Batavia', ingresos: 620000, gastos: 345000, utilidad: 275000 }
            ].map((item) => (
              <div key={item.cultivo} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{item.cultivo}</span>
                  <span className="text-[var(--color-agricultural-green)] font-bold">
                    +${(item.utilidad / 1000).toFixed(0)}k
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Ingresos: ${(item.ingresos / 1000).toFixed(0)}k</span>
                  <span>Gastos: ${(item.gastos / 1000).toFixed(0)}k</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historial de transacciones */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Historial de Transacciones</h2>
          <div className="space-y-3">
            {transacciones.map((transaccion) => (
              <div
                key={transaccion.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{transaccion.concepto}</h3>
                    {transaccion.cantidad && (
                      <p className="text-sm text-gray-600">{transaccion.cantidad}</p>
                    )}
                    {transaccion.descripcion && (
                      <p className="text-sm text-gray-600">{transaccion.descripcion}</p>
                    )}
                    {transaccion.comprador && (
                      <p className="text-xs text-gray-500 mt-1">Cliente: {transaccion.comprador}</p>
                    )}
                    {transaccion.proveedor && (
                      <p className="text-xs text-gray-500 mt-1">Proveedor: {transaccion.proveedor}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${
                      transaccion.tipo === 'ingreso' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {transaccion.tipo === 'ingreso' ? '+' : ''}${Math.abs(transaccion.monto).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-400">
                  <Calendar className="w-3 h-3 mr-1" />
                  {transaccion.fecha}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
