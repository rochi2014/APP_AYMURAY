import React, { useState } from 'react';
import { Database, Layers, Users, ShoppingCart, Sprout, MessageSquare, ArrowRight, Link2 } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface TableItem {
  name: string;
  icon?: React.ReactNode;
}

interface DatabaseSection {
  title: string;
  subtitle: string;
  color: string;
  bgColor: string;
  borderColor: string;
  tables: TableItem[];
}

interface DomainGroup {
  title: string;
  color: string;
  icon: React.ReactNode;
  description: string;
  sqlTables: string[];
  mongoCollections: string[];
}

export const DatabaseArchitectureDiagram: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

  const sqlDatabase: DatabaseSection = {
    title: 'SQL Database',
    subtitle: 'PostgreSQL / MySQL',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    tables: [
      { name: 'usuarios' },
      { name: 'roles' },
      { name: 'usuario_roles' },
      { name: 'pedidos' },
      { name: 'detalle_pedido' },
      { name: 'transacciones' },
      { name: 'inventario_movimientos' },
      { name: 'envios' },
      { name: 'planes_productor' },
      { name: 'licencias_productor' },
      { name: 'planes_publicidad' },
      { name: 'publicaciones_proveedor' },
    ],
  };

  const mongoDatabase: DatabaseSection = {
    title: 'NoSQL Database',
    subtitle: 'MongoDB',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    tables: [
      { name: 'productores_profile' },
      { name: 'fincas' },
      { name: 'cultivos' },
      { name: 'lotes_produccion' },
      { name: 'productos' },
      { name: 'proveedores_profile' },
      { name: 'publicaciones' },
      { name: 'colaboradores_profile' },
      { name: 'compradores_profile' },
      { name: 'transportador_profile' },
      { name: 'tarifas_transportador' },
      { name: 'admin_dashboard' },
      { name: 'conversaciones' },
      { name: 'mensajes' },
      { name: 'tareas_colaboradores' },
      { name: 'notificaciones' },
      { name: 'historial_pedidos' },
    ],
  };

  const domains: DomainGroup[] = [
    {
      title: 'User & Identity',
      color: 'bg-blue-100 border-blue-400 text-blue-800',
      icon: <Users className="w-4 h-4" />,
      description: 'Authentication and role management',
      sqlTables: ['usuarios', 'roles', 'usuario_roles'],
      mongoCollections: [
        'productores_profile',
        'proveedores_profile',
        'colaboradores_profile',
        'compradores_profile',
        'transportador_profile',
      ],
    },
    {
      title: 'Marketplace & Transactions',
      color: 'bg-orange-100 border-orange-400 text-orange-800',
      icon: <ShoppingCart className="w-4 h-4" />,
      description: 'Orders, payments, and commerce',
      sqlTables: [
        'pedidos',
        'detalle_pedido',
        'transacciones',
        'planes_productor',
        'licencias_productor',
        'planes_publicidad',
        'publicaciones_proveedor',
      ],
      mongoCollections: ['productos', 'publicaciones', 'historial_pedidos', 'admin_dashboard'],
    },
    {
      title: 'Agricultural Production',
      color: 'bg-green-100 border-green-400 text-green-800',
      icon: <Sprout className="w-4 h-4" />,
      description: 'Farms, crops, and logistics',
      sqlTables: ['inventario_movimientos', 'envios'],
      mongoCollections: [
        'fincas',
        'cultivos',
        'lotes_produccion',
        'tareas_colaboradores',
        'tarifas_transportador',
      ],
    },
    {
      title: 'Communication',
      color: 'bg-purple-100 border-purple-400 text-purple-800',
      icon: <MessageSquare className="w-4 h-4" />,
      description: 'Messaging and notifications',
      sqlTables: [],
      mongoCollections: ['conversaciones', 'mensajes', 'notificaciones'],
    },
  ];

  const flows = [
    {
      title: 'User Identity Flow',
      path: 'usuarios → usuario_roles → *_profile',
      color: 'text-blue-600',
    },
    {
      title: 'Transaction Flow',
      path: 'usuarios → pedidos → transacciones → envios',
      color: 'text-orange-600',
    },
    {
      title: 'Production Lifecycle',
      path: 'fincas → cultivos → productos → pedidos',
      color: 'text-green-600',
    },
    {
      title: 'Communication Flow',
      path: 'conversaciones → mensajes → notificaciones',
      color: 'text-purple-600',
    },
  ];

  const isHighlighted = (tableName: string, domain: DomainGroup): boolean => {
    if (!selectedDomain || selectedDomain !== domain.title) return false;
    return (
      domain.sqlTables.includes(tableName) || domain.mongoCollections.includes(tableName)
    );
  };

  const getDomainColor = (tableName: string): string => {
    for (const domain of domains) {
      if (domain.sqlTables.includes(tableName) || domain.mongoCollections.includes(tableName)) {
        return domain.color.split(' ')[0]; // Extract bg color class
      }
    }
    return 'bg-gray-100';
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            AymurAI Database Architecture
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Hybrid SQL + NoSQL System Design
          </p>
        </div>

        {/* Legend */}
        <Card className="p-4 mb-6">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Functional Domains
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {domains.map((domain) => (
              <button
                key={domain.title}
                onClick={() =>
                  setSelectedDomain(selectedDomain === domain.title ? null : domain.title)
                }
                className={`${domain.color} ${
                  selectedDomain === domain.title ? 'ring-2 ring-offset-2' : ''
                } border-2 rounded-lg p-3 text-left transition-all hover:shadow-md cursor-pointer`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {domain.icon}
                  <span className="font-semibold text-sm">{domain.title}</span>
                </div>
                <p className="text-xs opacity-80">{domain.description}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Data Flows */}
        <Card className="p-4 mb-6">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            Key Data Flows
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {flows.map((flow) => (
              <div key={flow.title} className="flex items-start gap-2">
                <ArrowRight className={`w-4 h-4 mt-0.5 ${flow.color}`} />
                <div>
                  <p className="font-medium text-xs text-gray-700">{flow.title}</p>
                  <p className={`text-xs font-mono ${flow.color}`}>{flow.path}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Main Architecture Diagram */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SQL Database Section */}
          <Card
            className={`${sqlDatabase.bgColor} ${sqlDatabase.borderColor} border-2 p-6 shadow-lg`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Database className={`w-6 h-6 ${sqlDatabase.color}`} />
              <div>
                <h2 className={`text-xl font-bold ${sqlDatabase.color}`}>
                  {sqlDatabase.title}
                </h2>
                <p className="text-xs text-gray-600">{sqlDatabase.subtitle}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-700 mb-3">
                Transactional Core (ACID)
              </p>
              {sqlDatabase.tables.map((table) => {
                const domainColor = getDomainColor(table.name);
                const highlighted = domains.some(
                  (d) => selectedDomain === d.title && isHighlighted(table.name, d)
                );

                return (
                  <div
                    key={table.name}
                    className={`${
                      highlighted ? domainColor + ' ring-2 ring-offset-1' : 'bg-white'
                    } border border-gray-300 rounded px-3 py-2 text-sm font-mono transition-all hover:shadow-sm`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800">{table.name}</span>
                      {table.name === 'usuarios' && (
                        <Badge variant="outline" className="text-xs">
                          Primary Key
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* MongoDB Section */}
          <Card
            className={`${mongoDatabase.bgColor} ${mongoDatabase.borderColor} border-2 p-6 shadow-lg`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Database className={`w-6 h-6 ${mongoDatabase.color}`} />
              <div>
                <h2 className={`text-xl font-bold ${mongoDatabase.color}`}>
                  {mongoDatabase.title}
                </h2>
                <p className="text-xs text-gray-600">{mongoDatabase.subtitle}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-700 mb-3">
                Flexible & Dynamic Data
              </p>
              {mongoDatabase.tables.map((table) => {
                const domainColor = getDomainColor(table.name);
                const highlighted = domains.some(
                  (d) => selectedDomain === d.title && isHighlighted(table.name, d)
                );

                return (
                  <div
                    key={table.name}
                    className={`${
                      highlighted ? domainColor + ' ring-2 ring-offset-1' : 'bg-white'
                    } border border-gray-300 rounded px-3 py-2 text-sm font-mono transition-all hover:shadow-sm`}
                  >
                    {table.name}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Bridge Connection Indicator */}
        <div className="mt-6 flex items-center justify-center">
          <Card className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-green-50 border-2 border-dashed border-gray-400">
            <Link2 className="w-5 h-5 text-gray-700" />
            <div className="text-center">
              <p className="font-semibold text-sm text-gray-800">Reference Bridge</p>
              <p className="text-xs text-gray-600 font-mono">
                usuario_id connects SQL ↔ NoSQL
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-7xl mx-auto mt-8">
        <Card className="p-4 bg-gray-50">
          <h3 className="font-semibold text-sm mb-2">Architecture Notes</h3>
          <ul className="text-xs text-gray-700 space-y-1">
            <li>• <strong>SQL Layer:</strong> Handles transactional data requiring ACID compliance (users, orders, payments)</li>
            <li>• <strong>NoSQL Layer:</strong> Manages flexible, document-based data (profiles, products, messaging)</li>
            <li>• <strong>Bridge:</strong> usuario_id serves as the primary reference key linking both databases</li>
            <li>• <strong>Scalability:</strong> Each layer can scale independently based on workload requirements</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};
