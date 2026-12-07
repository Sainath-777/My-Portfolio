// Global application display configurations

/**
 * SHOW_ALL_PRICES
 * - Set to false: Hides exact fixed amounts for all services except 'maintenance'
 *   (showing 'Custom Scope' / 'தனிப்பயன் திட்ட மதிப்பீடு' instead).
 * - Set to true: Reveals exact prices for all services from content.json.
 */
export const SHOW_ALL_PRICES = false;

/**
 * SHOW_WHATSAPP_BUTTON
 * - Set to true: Displays the WhatsApp connection button/options across the site.
 * - Set to false: Completely hides the WhatsApp button/options across the site.
 */
export const SHOW_WHATSAPP_BUTTON = false;

/**
 * WHATSAPP_PHONE
 * Target WhatsApp phone number for direct inquiries.
 */
export const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
