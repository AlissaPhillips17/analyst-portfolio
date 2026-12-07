# Private portfolio audience measurement

Status: GA4 measurement ID `G-D8JSDNXRGZ` is configured. Confirm incoming data in the owner’s GA4 Realtime report. The public page-view badge is retired.

## Create a free GA4 property in your own Google account

1. Open https://analytics.google.com/ and sign in.
2. Create an account named **Alissa Phillips Portfolio**, or use an existing account you own. Optional account data-sharing settings can stay off.
3. Create a property named **Analyst Portfolio**. Choose **United States**, **Los Angeles** reporting time zone, and **USD**.
4. Complete the business details using your own selections. Choose the website-traffic objective if offered.
5. Review and accept any Google terms yourself.
6. Add a **Web** data stream. Website URL: `https://alissaphillips17.github.io/analyst-portfolio/arcade/lab.html`. Stream name: **Portfolio and games**. This one stream covers all pages on this site.
7. Copy its **Measurement ID**, beginning `G-`. This is public configuration and can be shared with the assistant. Do not share passwords, recovery codes, or API secrets.
8. Add that ID to `arcade/analytics-config.js`, publish, and verify a visit in GA4 Realtime.

## What you will be able to see

In your signed-in GA4 property, use **Total users** for the selected date range, alongside Views and Sessions. Active users is a different metric. Users are measured browser/device identities and estimates, not a guaranteed count of distinct humans. One person across multiple browsers or devices can be counted more than once, and blockers or consent choices can reduce collection. Earlier traffic cannot be reconstructed by installing GA4 now.

Reports remain behind Google account access. Never publish an Analytics API secret or credentials into this repository. The measurement ID is deliberately public. Only add other viewers if you want them to see the reports.

The prepared script disables Google signals and advertising personalization, omits URL queries and fragments from the reported page location, and does not send form text or game answers. It does not load Google scripts at all while the ID is empty. Review applicable visitor notice and consent requirements before enabling collection.

Official setup: https://support.google.com/analytics/answer/14183469
Users metrics: https://support.google.com/analytics/answer/12253918
