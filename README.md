# Doctoralia Scraper

**Scrape Doctoralia (Docplanner) to extract comprehensive healthcare professional profiles, clinic locations, medical specialties, and patient review metrics across Latin America and Spain.**

The Doctoralia Scraper is an enterprise-grade data extraction tool built for pharmaceutical sales teams, healthcare recruiters, and medical market researchers building targeted CRM databases of physicians.

## What can this Crawler do?

- ✅ **Professional Profiles** - Extract doctor names and highly specific medical specialties (e.g., Pediatric Cardiology).
- ✅ **Clinic Data** - Capture clinic names and physical address locations.
- ✅ **Pricing Intelligence** - Extract stated consultation fees (where publicly available).
- ✅ **Reputation Metrics** - Pull aggregate review scores and total opinion counts to gauge practitioner volume and reputation.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape Doctoralia?

Doctoralia is the dominant platform for finding healthcare professionals in Spain, Mexico, Brazil, and other LATAM countries. Scraping this directory allows you to:

- 🎯 **Pharma Sales (CRM Building)** - Build highly targeted lists of specialists (e.g., all Endocrinologists in Mexico City) for your medical sales representatives to visit.
- 📊 **Healthcare Recruitment** - Identify high-volume, highly-rated medical professionals for recruitment into private hospital networks or telehealth platforms.
- 💰 **Market Analysis** - Analyze standard consultation fees across different specialties and geographic regions.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to profile | "https://www.doctoralia.com.mx/medico/..." |
| **name** | Doctor Name | "Dr. Juan Pérez" |
| **specialties**| Medical Focus | ["Cardiólogo", "Médico Internista"] |
| **clinic** | Clinic Name | "Hospital Ángeles" |
| **address** | Location | "Av. Insurgentes Sur 123, CDMX" |
| **price** | Consultation Fee| "$1,200 MXN" |
| **reviews** | Star Rating | "4.9" |
| **reviewCount**| Total Opinions | "145" |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide Doctoralia search URLs (e.g. `https://www.doctoralia.com.mx/cardiologo/ciudad-de-mexico`).
3. **Configure options** - Set the maximum number of profiles to extract.
4. **Proxy Settings** - Apify Datacenter proxies are usually sufficient, but Residential proxies are recommended if scraping at very high volumes to avoid WAF blocks.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$3.00 per 1,000 doctors** extracted. (Priced to reflect the high B2B value of structured healthcare data).

## Is it legal?

Yes, scraping publicly available professional directory information is common practice for B2B intelligence. Ensure you respect standard rate limits.

---

**License**: Apache-2.0 | **Version**: 1.0
