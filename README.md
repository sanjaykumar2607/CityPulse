# CityPulse | NYC transportation service requests

[Explore the dashboard](https://sanjaykumar2607.github.io/CityPulse/dashboard/) · [Download the Power BI project](docs/CityPulse.zip) · [View the portfolio](https://sanjaykumar2607.github.io/CityPulse/)

**Which service requests warrant a closer look?** Street lighting accounted for 21.0% of October requests and 46.2% of those without a recorded closure within seven days. Brooklyn had the largest number of street-light cases outside that window, with 876 out of 949. A useful first step is to compare dispatch records and closing timestamps before drawing conclusions about repair capacity.

![Power BI service performance overview](Previews/Page1.png)

## What the numbers mean

Of 17,436 requests, 11,001 closed within seven days (63.1%). The other 6,435 include 5,875 later closures, 524 missing closing timestamps and 36 timestamps before opening. Restricting the denominator to valid intervals changes the rate to 65.2%. Missing timestamps may indicate open tickets.

Seven days is an analytical benchmark. Administrative closure does not confirm a completed repair. The analysis uses local timestamps. Differences in case mix and small samples limit comparisons across boroughs.

| Report page | Question | Finding |
|---|---|---|
| [Borough comparison](Previews/Page2.png) | Where is demand highest? | Queens recorded 5,318 requests. |
| [Resolution time](Previews/Page3.png) | How quickly did cases close? | 6,233 closed within 24 hours. |
| [Data quality](Previews/Page4.png) | Where should records be reviewed? | Queens had 340 missing and 11 reversed timestamps. |

## Reproduce the analysis

Use Python 3.12 with SQLite 3.38 or newer. From this directory run the following commands. The included CSV works offline.

```sh
cd Source
python pipeline.py
python verify.py
```

Open the generated `Source/index.html` for the interactive browser report. Select Brooklyn and Street Light Condition to check the 7.7% rate. The browser report and the four-page Power BI report use the same October snapshot.

1. [Python pipeline](Source/pipeline.py) validates request IDs, dates and agency. The optional `python pipeline.py --month 2025-11` command replaces the local CSV and browser results. Run it in a separate copy. The API extract must contain fewer than 50,000 rows.
2. [SQLite analysis](Source/analysis.sql) calculates elapsed time, daily summaries and rankings. [Daily SQL](Daily.sql) supplies 1,602 grouped rows for the October Power BI model.
3. Extract the ZIP, open CityPulseStudio.pbip in Power BI Desktop and select Home → Refresh. Keep both model and report folders together. Refresh reloads the embedded October data. Changing the Python month does not update that snapshot. See [DAX measures](Measures.dax).

## Source

[NYC Open Data 311](https://data.cityofnewyork.us/d/erm2-nwe9), DOT requests created October 1–31, 2025. Fields include request ID, opening and closing times, agency, issue, status and borough. No street addresses are included.

Independent portfolio project by Sanjay Kumar Tummala with AI assistance. No affiliation with NYC DOT.
