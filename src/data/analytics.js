export const analytics = {
  ventasMensuales: {
    categorias: [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ],
    ingresos: [
      1200000, 1850000, 2100000, 1750000, 2400000, 2800000, 3100000, 2900000, 3400000, 3800000,
      4100000, 4250000,
    ],
    pedidos: [8, 12, 15, 11, 18, 21, 24, 22, 26, 29, 32, 35],
  },

  ventasSemana: {
    categorias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    ingresos: [320000, 450000, 280000, 510000, 620000, 890000, 430000],
    pedidos: [3, 5, 2, 6, 7, 10, 4],
  },

  categorias: [
    { nombre: 'Ropa', ventas: 42, ingresos: 3850000, color: '#059669' },
    { nombre: 'Accesorios', ventas: 28, ingresos: 1960000, color: '#34d399' },
    { nombre: 'Abrigos', ventas: 15, ingresos: 2100000, color: '#6ee7b7' },
    { nombre: 'Calzado', ventas: 10, ingresos: 980000, color: '#a7f3d0' },
    { nombre: 'Otros', ventas: 5, ingresos: 320000, color: '#d1fae5' },
  ],

  topProductos: [
    { nombre: 'Gafas de sol redondas', vendidos: 30, ingresos: 1650000 },
    { nombre: 'Camisa a rayas blanca', vendidos: 20, ingresos: 1500000 },
    { nombre: 'Bolso de mano café', vendidos: 11, ingresos: 1595000 },
    { nombre: 'Chaqueta de cuero', vendidos: 9, ingresos: 1890000 },
    { nombre: 'Jean clásico azul', vendidos: 15, ingresos: 1800000 },
    { nombre: 'Blusa floral talla M', vendidos: 8, ingresos: 680000 },
    { nombre: 'Vestido casual negro', vendidos: 6, ingresos: 570000 },
    { nombre: 'Falda midi beige', vendidos: 4, ingresos: 272000 },
  ],

  metodosPago: [
    { metodo: 'Nequi', transacciones: 38, porcentaje: 42 },
    { metodo: 'PSE', transacciones: 29, porcentaje: 32 },
    { metodo: 'Tarjeta', transacciones: 23, porcentaje: 26 },
  ],

  clientesNuevos: {
    categorias: [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ],
    nuevos: [2, 3, 1, 4, 2, 3, 5, 3, 4, 6, 4, 5],
    recurrentes: [1, 2, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11],
  },

  ciudades: [
    { ciudad: 'Bogotá', clientes: 3, ingresos: 685000 },
    { ciudad: 'Medellín', clientes: 2, ingresos: 335000 },
    { ciudad: 'Cali', clientes: 1, ingresos: 620000 },
    { ciudad: 'Barranquilla', clientes: 1, ingresos: 75000 },
    { ciudad: 'Montería', clientes: 1, ingresos: 248000 },
    { ciudad: 'Bucaramanga', clientes: 1, ingresos: 510000 },
    { ciudad: 'Pereira', clientes: 1, ingresos: 120000 },
  ],

  resumenKPIs: {
    totalVentas: 4250000,
    ventasMesAnterior: 3800000,
    totalPedidos: 18,
    pedidosMesAnterior: 15,
    ticketPromedio: 236111,
    tasaConversion: 68,
    clientesNuevos: 5,
    productoAgotado: 1,
  },
}
