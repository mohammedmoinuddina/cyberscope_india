import Papa from 'papaparse'
import csvText from '../india_cybercrime_2016_2024.csv?raw'

export type RecordRow = Record<string, string | number> & { Year: number; State_UT: string }
export const allColumns = Papa.parse<Record<string, string | number>>(csvText, { header: true, dynamicTyping: true, skipEmptyLines: true }).meta.fields ?? []
export const records = Papa.parse<Record<string, string | number>>(csvText, { header: true, dynamicTyping: true, skipEmptyLines: true }).data as RecordRow[]
export const years = [...new Set(records.map((r) => r.Year))].sort((a, b) => a - b)
export const geographies = [...new Set(records.map((r) => r.State_UT))].sort((a, b) => a.localeCompare(b))
export const sum = (rows: RecordRow[], key: string) => rows.reduce((n, row) => n + (Number(row[key]) || 0), 0)
export const avg = (rows: RecordRow[], key: string) => rows.length ? rows.reduce((n, row) => n + (Number(row[key]) || 0), 0) / rows.length : 0
export const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n)
export const pct = (n: number) => `${n.toFixed(1)}%`
export const groupByYear = (rows: RecordRow[]) => years.filter((year) => rows.some((row) => row.Year === year)).map((year) => {
  const group = rows.filter((row) => row.Year === year)
  return { Year: year, Reported: sum(group, 'Total_Cyber_Crimes'), Investigated: sum(group, 'Cases_Investigated'), ChargeSheeted: sum(group, 'Total_Cases_Chargesheeted'), Convicted: sum(group, 'Cases_Convicted'), Acquitted: sum(group, 'Cases_Acquitted'), PendingInvestigation: sum(group, 'Cases_Pending_Investigation_End_Of_Year'), PendingTrial: sum(group, 'Cases_Pending_Trial_End_Of_Year'), Fraud: sum(group, 'Fraud_Cases'), Women: sum(group, 'Total_Cyber_Crimes_Against_Women'), Children: sum(group, 'Total_Cyber_Crimes_Against_Children'), Arrested: sum(group, 'Persons_Arrested'), Previous: sum(group, 'Cases_Pending_From_Previous_Year'), Rate: avg(group, 'Cybercrime_Rate') }
})
