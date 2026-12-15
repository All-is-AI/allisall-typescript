import { Allisall, ApiError, decimal } from "@allisall/sdk";

// Reads the API key from AIA_API_KEY.
const client = new Allisall();

try {
  // The models replace the whole price table. Rates are per million tokens.
  const table = await client.cost.setPriceTable({
    models: [
      {
        model: "claude-haiku-5-5",
        input_per_million: decimal("0.1"),
        output_per_million: decimal("0.5"),
        cache_read_per_million: decimal("0.01"),
        cache_write_per_million: decimal("0.125"),
        cache_write_long_per_million: decimal("0.2"),
        // An event over 100,000 input tokens is priced at the tier's rates.
        tiers: [
          {
            prompt_tokens_over: 100000,
            input_per_million: decimal("0.5"),
            output_per_million: decimal("2.5"),
            cache_read_per_million: decimal("0.05"),
            cache_write_per_million: decimal("0.625"),
            cache_write_long_per_million: decimal("1"),
          },
        ],
      },
      {
        // A model without cache rates or tiers leaves them out.
        model: "gpt-4o",
        input_per_million: decimal("2.5"),
        output_per_million: decimal("10"),
      },
    ],
  });
  console.log(`the price table holds ${table.models.length} models`);
} catch (error) {
  // The API refused the request, for example a key without the write scope.
  if (error instanceof ApiError) {
    const { status, code, requestId } = error;
    throw new Error(
      `the API refused the request: ${status} ${code} (request ${requestId})`,
    );
  }
  throw error;
}
