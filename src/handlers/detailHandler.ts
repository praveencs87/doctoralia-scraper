import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting doctor data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_NAME, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for name on ${request.url}`);
    }

    const name = await page.locator(SELECTORS.DETAIL_NAME).first().textContent().catch(() => '') || '';
    const clinic = await page.locator(SELECTORS.DETAIL_CLINIC).first().textContent().catch(() => '') || '';
    const address = await page.locator(SELECTORS.DETAIL_ADDRESS).first().textContent().catch(() => '') || '';
    const price = await page.locator(SELECTORS.DETAIL_PRICE).first().textContent().catch(() => '') || '';
    const reviews = await page.locator(SELECTORS.DETAIL_REVIEWS).first().textContent().catch(() => '') || '';
    const reviewCount = await page.locator(SELECTORS.DETAIL_REVIEW_COUNT).first().textContent().catch(() => '') || '';
    
    // Parse specialties
    const specialties: string[] = [];
    const specElements = await page.locator(SELECTORS.DETAIL_SPECIALTIES).all().catch(() => []);
    for (const el of specElements) {
        const text = await el.textContent().catch(() => '');
        if (text) specialties.push(text.trim());
    }

    const data: OutputData = {
        url: request.url,
        name: name.replace(/\s+/g, ' ').trim(),
        specialties,
        clinic: clinic.replace(/\s+/g, ' ').trim(),
        address: address.replace(/\s+/g, ' ').trim(),
        price: price.replace(/\s+/g, ' ').trim(),
        reviews: reviews.replace(/\s+/g, ' ').trim(),
        reviewCount: reviewCount.replace(/\s+/g, ' ').trim(),
        scrapedAt: new Date().toISOString(),
    };

    if (data.name) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'doctor-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.name} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
