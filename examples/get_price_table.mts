import { Allisall, ApiError } from "@allisall/sdk";

// Reads the API key from AIA_API_KEY.
const client = new Allisall();

try {
  const table = await client.cost.getPriceTable();
  for (const rate of table.models) {
    console.log(
      `${rate.model}: ${rate.input_per_million} in, ${rate.output_per_million} out, per million tokens in ${table.currency}`,
    );
    // A cache rate is null when unset.
    if (rate.cache_read_per_million !== null) {
      console.log(`  cache reads: ${rate.cache_read_per_million}`);
    }
    for (const tier of rate.tiers) {
      console.log(
        `  over ${tier.prompt_tokens_over} input tokens: ${tier.input_per_million} in, ${tier.output_per_million} out`,
      );
    }
  }
} catch (error) {
  // The API refused the request, for example a key without the read scope.
  if (error instanceof ApiError) {
    const { status, code, requestId } = error;
    throw new Error(
      `the API refused the request: ${status} ${code} (request ${requestId})`,
    );
  }
  throw error;
}
