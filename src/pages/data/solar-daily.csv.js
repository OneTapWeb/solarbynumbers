// The daily figures behind /stats/ as a download. Energy and cost only: the car's
// odometer and charging records stay out of it.
import stats from '../../data/stats.json';

const ENERGY = ['pv_generation', 'grid_import', 'grid_export', 'house_consumption', 'battery_charge', 'battery_discharge'];
const COST = ['import_cost', 'export_revenue', 'net_cost', 'baseline_no_solar_cost'];

export function GET() {
  const header = ['date', ...ENERGY.map((k) => `${k}_kwh`), ...COST.map((k) => `${k}_gbp`), 'axle_metered_gbp'];
  const rows = stats.daily.map((d) => [
    d.date,
    ...ENERGY.map((k) => d.energy_kwh?.[k] ?? ''),
    ...COST.map((k) => d.cost_gbp?.[k] ?? ''),
    d.axle?.earnings_gbp ?? '',
  ]);
  return new Response([header, ...rows].map((r) => r.join(',')).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
}
