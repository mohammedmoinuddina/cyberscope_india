# India Cybercrime Dataset: EDA and Dashboard Plan

## Scope and source

- **Source file:** `india_cybercrime_2016_2024.csv` (75,552 bytes), inspected in place; the original CSV was not changed.
- **Shape:** 324 rows × 72 columns. Each row is one Year + State/UT observation.
- **Period and coverage:** 2016–2024 inclusive; 36 rows per year. The dataset has 38 distinct geography labels across the full period because some names/administrative units change over time.
- **Variables:** `Year` and `State_UT` are identifiers; `Population_Lakhs` and the remaining 69 columns are numeric indicators. No city field, source field, or explicit state/UT classification field is present.
- **Missingness and duplicates:** no null cells, no exact duplicate rows, and no duplicate Year + State_UT keys. Zero values are present throughout; they are retained as reported values and are not reinterpreted as missing.

## Data dictionary by available subject area

1. **Crime burden:** `Total_Cyber_Crimes`, `Cases_Reported_During_Year`, population, `Cybercrime_Rate`, state share, annual change/growth, and rank.
2. **Offence and motive breakdowns:** computer-related offences, ransomware, identity theft, cheating by personation, privacy violations, cyber terrorism, obscene and sexually explicit material, other IT Act cases, fraud, extortion, personal revenge, emotional motive, disrepute, sexual exploitation, political motive, information theft, other motive; cases against women and children.
3. **Investigation:** previous-year pending, reported, reopened, total for investigation, investigated, transferred, withdrawn, non-cognizable, false, mistake-of-fact, civil dispute, insufficient evidence, untraced, no clue, abated, final reports, and investigation pendency count/rate.
4. **Police disposal and charge-sheeting:** prior-year and current-year charge-sheeted cases, total charge-sheeted, police disposal, charge-sheeting rate, quashed/stayed by courts.
5. **Trial and court outcomes:** prior-year pending trial, sent for trial, total for trial, disposed without trial, convicted, discharged, acquitted, trials completed, total disposed by courts, pending trial, conviction rate and trial pendency percentage.
6. **Persons:** arrested, charge-sheeted, convicted, discharged, and acquitted.

There are no city-level records, so city comparisons and city filters are not supported by this source.

## Data quality and interpretation

- The 36-row annual coverage is regular, but this is not 36 stable geography names across all nine years. The labels include `D&N Haveli` and `Daman & Diu` in earlier years and `D&N Haveli and Daman & Diu` later; `Ladakh` appears in later years. This reflects boundary/label changes, so a fixed-name state time series can break across transitions. A dashboard should preserve original labels and use an explicitly documented harmonization only if needed.
- `Cases_Reported_During_Year` equals `Total_Cyber_Crimes` for every row. It is the cleanest source column for annual reported counts.
- `Cases_Investigated` represents cases available for investigation, including carry-forward workload, and is not a same-year subset of reports. The national 2024 investigated total is 203,014 versus 101,928 reports during 2024; this must not be called a 199% resolution rate.
- Some accounting fields differ slightly: `Cases_Investigated` is lower than `Total_Cases_For_Investigation` in four rows (by 1 or 4 cases); `Total_Cases_For_Investigation` is zero in four rows. These should be shown as supplied, with source definitions requested/clarified in methodology.
- Two columns are all zero in all 324 rows: `Cases_Closed_Civil_Dispute` and `Cases_Untraced`; `Cases_No_Clue` is also all zero. Their all-zero status should be disclosed rather than interpreted as proof that none occurred.
- Strong right tails and large values occur in state-year counts. IQR screening flags 38 crime-count observations and 27 crime-rate observations, with high values mainly in large reporting states, particularly Telangana and Karnataka. These are review flags, not grounds for removal.
- No provenance/source metadata is contained in the CSV. The dashboard can name the CSV as the supplied source, but cannot independently verify its upstream source or definitions.
- `Yearly_Change`, `Yearly_Growth_Percentage`, `Percentage_Share`, and rate columns are precomputed in the file. Calculations should be cross-checked before use; filters and national aggregates must recompute compatible metrics rather than summing rates or precomputed percentages.

## Main findings from the supplied data

### Reporting trends

- National reported cases rise from **12,317 in 2016** to **101,928 in 2024**, an increase of **727.5%** (about 8.3×). Reported counts increase in every year.
- Annual totals and year-over-year growth: 2017 **+77.0%**, 2018 **+25.0%**, 2019 **+63.5%**, 2020 **+12.3%**, 2021 **+5.9%**, 2022 **+24.4%**, 2023 **+31.2%**, 2024 **+17.9%**. These describe recorded reports, not necessarily underlying incidence or individual risk.
- In 2024, the highest reported counts are Telangana **27,230**, Karnataka **21,993**, Uttar Pradesh **11,073**, Maharashtra **9,922**, and Bihar **6,380**. Telangana, Karnataka, and Uttar Pradesh together account for **59.2%** of the supplied 2024 national total.
- The highest supplied 2024 rates are Telangana **71.1**, Karnataka **32.2**, and Chandigarh **9.3**; the lowest are Lakshadweep **0.0**, Manipur **0.2**, and West Bengal **0.3**. Keep this measure labelled exactly as `Cybercrime_Rate` until its unit and population denominator are confirmed.
- Across labels that exist at both endpoints, Telangana adds the most reported cases from 2016 to 2024 (**+26,637**), followed by Karnataka (**+20,892**) and Uttar Pradesh (**+8,434**). Assam (**−288**), West Bengal (**−196**), and Manipur (**−6**) are lower in 2024 than 2016. Endpoint comparisons for the reorganized UT labels are not directly valid.

### Offence composition

- Fraud counts sum to **298,737** across the dataset, 64.5% of the sum of reported cases (**463,157**). This is a descriptive share of summed counts over state-year records, not a share of unique cases tracked across years.
- Fraud is the largest recorded offence category in many high-count observations, but offence categories are not assumed to be mutually exclusive unless their source definitions confirm that.

### Case progression and outcomes

- The file contains all of the major stages needed for a careful progression view: annual reports; workload available for investigation; investigation and final report indicators; charge-sheeting; trial workload; convictions, acquittals, discharges; pending investigation and trial; and persons at several stages.
- National totals for reported / investigated workload / charge-sheeted / convicted / acquitted / pending investigation / pending trial were, respectively:

| Year | Reported | Investigated* | Charge-sheeted | Convicted | Acquitted | Pending investigation | Pending trial |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2016 | 12,317 | 24,187 | 3,712 | 201 | 542 | 14,973 | 9,381 |
| 2017 | 21,796 | 36,629 | 5,180 | 152 | 500 | 22,608 | 13,182 |
| 2018 | 27,248 | 49,880 | 7,234 | 495 | 513 | 32,482 | 18,966 |
| 2019 | 44,546 | 76,669 | 9,269 | 366 | 609 | 52,917 | 26,406 |
| 2020 | 50,035 | 103,940 | 14,176 | 1,110 | 447 | 74,142 | 36,236 |
| 2021 | 52,974 | 127,330 | 18,744 | 491 | 577 | 71,868 | 47,840 |
| 2022 | 65,893 | 138,769 | 18,925 | 1,118 | 1,164 | 74,751 | 60,080 |
| 2023 | 86,420 | 161,294 | 20,526 | 886 | 1,929 | 100,621 | 74,638 |
| 2024 | 101,928 | 203,014 | 24,847 | 2,596 | 1,872 | 124,988 | 90,630 |

\*Investigated is a workload measure that includes pending cases from prior periods; do not divide it by current-year reports to claim a resolution rate.

- Pending investigation rises from **14,973 (2016)** to **124,988 (2024)**; pending trial rises from **9,381** to **90,630**. Both are year-end stocks and should be shown separately from annual flows.
- Charge-sheeted counts rise from **3,712** to **24,847**. Convictions rise from **201** to **2,596**, with substantial year-to-year fluctuation. Acquittals rise from **542** to **1,872**. These are annual outcome counts, not outcomes for the same-year reporting cohort.
- The sum of row-level `Conviction_Rate` values is not meaningful nationally. The dataset’s official denominator is not supplied, so show the provided state rates with their field name and avoid manufacturing a national conviction rate. A conviction fraction among completed trials could be computed as convictions / trials completed only if its numerator and denominator definitions are compatible; label it as a descriptive ratio and explain the assumption.

### Statistical relationships

- Pearson correlation across all 324 state-year rows between reported cases and `Cases_Investigated` is **0.96**; reported and total charge-sheeted is **0.80**; reported and population is **0.49**; reported and the supplied crime rate is **0.84**. Spearman values are **0.98**, **0.94**, **0.89**, and **0.68**, respectively.
- Counts and workload measures share scale and temporal/geographic effects. The correlations are descriptive, not causal, and pooled values are influenced by changing national totals. Annual cross-state Pearson correlation of reported cases with population declines from **0.85 (2016)** to **0.44 (2024)**; annual correlation with supplied crime rate ranges from **0.59 to 0.88**. Show year-specific or state-filtered associations beside pooled results.
- A defensible EDA should include distributions, quartiles, IQR, standard deviation, skewness/kurtosis, and a heatmap with carefully chosen variables. Since count distributions are highly skewed, use medians and log-scaled visual views alongside means.

## Research questions supported by these fields

1. How did recorded cybercrime reports change nationally and across geographies from 2016–2024?
2. Do reported volumes and the supplied per-geography rate tell different stories?
3. How concentrated were reported cases across states/UTs, and which geographies drove the increase?
4. How did offence categories, especially fraud, contribute to the recorded case mix?
5. How did investigation workload, charge-sheeting, court outcomes, and year-end pendency change over time?
6. Which state-year indicators move together, and how sensitive are the relationships to year/geography effects?

These are descriptive questions; the source does not support causal claims or following a reported case through later years.

## Dashboard plan for approval

Suggested React/Vite/TypeScript site with shared year and state/UT filters and clearly visible dataset caveats:

1. **Overview:** report count, supplied rate, fraud count/share, pending investigation, pending trial; annual trend and 2024 leaders; reporting versus workload note.
2. **Year trends:** national reports and year-over-year change; separate flow charts for reports, chargesheeted, convictions, acquittals and stock charts for the two pending measures.
3. **Geography:** state/UT rankings, supplied rate comparisons, state history. No city section. Use a map only if the selected map data can represent changing UT boundaries; otherwise use ranked bars/treemap.
4. **Case progression:** separate police and court stages, with definitions, annual and geography comparisons, denominators stated for any derived ratios, and no synthetic “solved” metric.
5. **Offence profile:** offence/motive categories and women/children indicators, with a warning that mutual exclusivity is unverified.
6. **EDA & statistics:** distribution histograms/box plots, selected scatterplots, Pearson/Spearman correlation heatmap, and summary statistic table.
7. **Research findings:** the questions above, data-backed results and interpretation.
8. **Dataset explorer:** all 324 original rows, search, sortable/paginated columns, filters for year/geography, column chooser, and filtered CSV download.
9. **Methodology & limitations:** source filename, variables, calculations, zero/missing handling, administrative geography caveats, and non-causal interpretation.

**Interaction plan:** load the CSV once; derive national totals by summing counts only; recompute compatible rates/ratios after filtering; never sum rate/percentage/rank columns. Filters update KPI cards and charts. Keep a full-data option for national views and define how selected states are aggregated.

**Deployment plan after approval:** Vercel-ready static build, CSV served as a local public asset or bundled data file, build/deploy instructions, then the requested production/build and UI checks during the development phase.

## Remaining definition questions for methodology

The supplied file does not document the upstream source, rate unit, official denominator for `Conviction_Rate` / `Chargesheeting_Rate`, or whether offence categories overlap. These do not block the initial descriptive dashboard, but the interface/report should state the limits and retain the original supplied field labels.
