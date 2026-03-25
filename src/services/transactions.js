import { createHttpClient } from './http'

const http = createHttpClient()

export function getResumen(mes, anio) {
  return http.request(`api/transacciones/resumen/?mes=${mes}&anio=${anio}`)
}

export function getTransacciones() {
  return http.request('api/transacciones/')
}

export function createTransaccion(data) {
  return http.request('api/transaccion/crear/', { method: 'POST', body: data })
}

export function updateTransaccion(pk, data) {
  return http.request(`api/transaccion/${pk}/`, { method: 'PUT', body: data })
}

export function deleteTransaccion(pk) {
  return http.request(`api/transaccion/${pk}/`, { method: 'DELETE' })
}
