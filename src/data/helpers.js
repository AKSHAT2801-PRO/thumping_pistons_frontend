import { useEffect } from 'react'
import { BIKES, COMPARISONS, SITE } from './data'

const byId = new Map(BIKES.map((b) => [b.id, b]))

export const getBike = (id) => byId.get(id)
export const fullName = (b) => `${b.brand} ${b.name}`
export const MATCHUPS = COMPARISONS.filter((c) => c.published !== false)
export const findMatchup = (a, b) => MATCHUPS.find((c) => (c.a === a && c.b === b) || (c.a === b && c.b === a))
export const matchupsOf = (id) => MATCHUPS.filter((c) => c.a === id || c.b === id)
export const comparePath = (a, b) => `/compare?a=${a}${b ? `&b=${b}` : ''}#tool`
export const shortUrl = (c) => `https://www.youtube.com/shorts/${c.youtube}`
export const reelUrl = (c) => `https://www.instagram.com/reel/${c.instagram}/`

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export function formatPrice(range) {
  if (!range) return null
  const [low, high] = range
  const one = (n) => (n >= 100000 ? `${(n / 100000).toFixed(2)} lakh` : n.toLocaleString('en-IN'))
  if (high == null) return `From ₹${one(low)}`
  if (one(low) === one(high)) return `₹${one(low)}`
  if (low >= 100000) return `₹${(low / 100000).toFixed(2)} – ${one(high)}`
  return `₹${one(low)} – ${one(high)}`
}

const num = (n) => n.toLocaleString('en-IN')
export const formatPower = (b) => `${b.power[0]} ${b.power[1]}`
export const formatTorque = (b) => `${b.torque[0]} Nm`
const span = (v, unit) => (v == null ? null : Array.isArray(v) ? `${v[0]} – ${v[1]} ${unit}` : `${v} ${unit}`)
export const formatSeat = (b) => span(b.seat, 'mm')
export const formatReal = (b) => (b.mileage.real ? `${b.mileage.real} kmpl` : null)

/* 1 bhp = 1.014 PS, so both units can be ranked together */
const ps = (b) => b.power[0] * (b.power[1] === 'bhp' ? 1.014 : 1)

/* Every row of the spec sheet. `rank` rows get a marker on the stronger number:
   +1 means more is better, -1 means less is better. */
export const SPEC_GROUPS = [
  {
    title: 'Price',
    rows: [
      { label: 'Ex-showroom', text: (b) => formatPrice(b.price), value: (b) => b.price[0], rank: -1, note: (b) => b.priceNote },
      { label: 'On-road Mumbai', text: (b) => formatPrice(b.onRoad), value: (b) => b.onRoad?.[0], rank: -1 },
    ],
  },
  {
    title: 'Engine',
    rows: [
      { label: 'Engine', text: (b) => b.engine },
      { label: 'Power', text: formatPower, value: ps, rank: 1, note: (b) => `at ${num(b.power[2])} rpm` },
      { label: 'Torque', text: formatTorque, value: (b) => b.torque[0], rank: 1, note: (b) => `at ${num(b.torque[1])} rpm` },
      { label: 'Gearbox', text: (b) => b.gearbox },
    ],
  },
  {
    title: 'Mileage',
    rows: [
      { label: 'Real-world mileage', text: formatReal, value: (b) => b.mileage.real, rank: 1, note: (b) => b.mileage.realNote },
      { label: 'Claimed mileage', text: (b) => span(b.mileage.claimed, 'kmpl'), value: (b) => b.mileage.claimed, rank: 1 },
      { label: 'Fuel tank', text: (b) => span(b.tank, 'litres'), value: (b) => b.tank, rank: 1 },
    ],
  },
  {
    title: 'Size',
    rows: [
      { label: 'Kerb weight', text: (b) => span(b.weight, 'kg'), value: (b) => b.weight, rank: -1 },
      { label: 'Seat height', text: formatSeat },
      { label: 'Ground clearance', text: (b) => span(b.clearance, 'mm') },
      { label: 'Wheelbase', text: (b) => (b.wheelbase ? `${num(b.wheelbase)} mm` : null) },
      { label: 'Underseat storage', text: (b) => span(b.boot, 'litres'), value: (b) => b.boot, rank: 1, only: (b) => b.segment === 'Scooter' },
      { label: 'Top speed', text: (b) => span(b.topSpeed, 'km/h'), value: (b) => b.topSpeed, rank: 1, only: (b) => b.segment === 'Scooter' },
    ],
  },
  {
    title: 'Chassis',
    rows: [
      { label: 'Brakes', text: (b) => b.brakes },
      { label: 'ABS', text: (b) => b.abs },
      { label: 'Wheels', text: (b) => b.wheels },
      { label: 'Suspension', text: (b) => b.suspension },
    ],
  },
  {
    title: 'Ownership',
    rows: [
      { label: 'Service', text: (b) => b.service },
      { label: 'Warranty', text: (b) => b.warranty },
    ],
  },
]

/* 0 when the first bike has the stronger number, 1 for the second, null when level */
export function stronger(row, a, b) {
  if (!row.rank) return null
  const x = row.value(a)
  const y = row.value(b)
  if (x == null || y == null || Math.abs(x - y) <= Math.max(x, y) * 0.005) return null
  return (x > y) === (row.rank > 0) ? 0 : 1
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : SITE.name
  }, [title])
}
