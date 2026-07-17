export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    name: string;
    specialties: string[];
    clinic: string;
    address: string;
    price: string;
    reviews: string;
    reviewCount: string;
    scrapedAt: string;
}

export const SELECTORS = {
    // Doctoralia uses varied structures but generally standard class names
    LISTING_LINK: 'a[href*="/medico/"], a[href*="/especialista/"], .result-name a',
    DETAIL_NAME: 'h1',
    DETAIL_SPECIALTIES: '[data-test-id="doctor-specialities"] span, .specialities-list li',
    DETAIL_CLINIC: '[data-test-id="clinic-name"], .clinic-name',
    DETAIL_ADDRESS: '[data-test-id="address-details"], .address-info',
    DETAIL_PRICE: '[data-test-id="pricing-value"], .price-value',
    DETAIL_REVIEWS: '[data-test-id="review-score"], .rating-stars',
    DETAIL_REVIEW_COUNT: '[data-test-id="review-count"], .opinions-count',
    PAGINATION_NEXT: 'a.page-link.next, [data-test-id="pagination-next"]'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
