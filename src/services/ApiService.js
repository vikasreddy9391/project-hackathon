// ApiService.js - Service for external API integrations

const BASE_URL = 'https://dummyjson.com';

const ApiService = {
    /**
     * Fetches a random quote from the external API
     * Demonstrates Fetch API usage with error handling
     * @returns {Promise<{quote: string, author: string}>}
     */
    getDailyQuote: async () => {
        try {
            const response = await fetch(`${BASE_URL}/quotes/random`);

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            return {
                quote: data.quote,
                author: data.author
            };
        } catch (error) {
            console.error('Failed to fetch quote:', error);
            throw error; // Re-throw to be handled by the component
        }
    }
};

export default ApiService;
