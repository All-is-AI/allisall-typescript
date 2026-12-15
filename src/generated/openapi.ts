// Generated from the API's OpenAPI document by scripts/generate.mjs.
// Never edit this file by hand: change the document or the script, and
// regenerate.

import type { Decimal } from "../decimal.js";
export interface paths {
  "/healthz": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Check liveness */
    get: operations["getHealth"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    /**
     * Check liveness, headers only
     * @description The same check as `GET /healthz`, answered with the same status and headers and no body, for an uptime monitor that reads only the status. A `200` carries the `Content-Length` of the `GET`; an error carries no `Content-Length`. Takes no credential.
     */
    head: operations["headHealth"];
    patch?: never;
    trace?: never;
  };
  "/errors/{code}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Open a problem type's documentation
     * @description A problem document's `type` is this URI. It redirects to the code's page on the documentation site, so a browser that opens a `type` lands on that page. Keep the `type` as the problem type's identifier, not the page it redirects to: the page may move. A path segment that is not exactly a request-level error code, as a problem document's `code` spells it, is `404` `not_found`. This includes another case or a percent-encoded character. Takes no credential.
     */
    get: operations["getProblemType"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    /**
     * Check a problem type's redirect, headers only
     * @description The same redirect as `GET /errors/{code}`, answered with the same status and headers and no body, for a link checker that follows a problem document's `type`. Unlike the `GET`, no response carries `Content-Length`. A path segment that is not exactly a request-level error code is `404`, as on `GET`. Takes no credential.
     */
    head: operations["headProblemType"];
    patch?: never;
    trace?: never;
  };
  "/report": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read a shared report
     * @description Read with the share token in `Authorization: Report <token>`, never in the URL, so it stays out of proxy logs and `Referer`. Every failure, a missing, unknown or revoked token included, is one indistinguishable `404`. Each read stamps the report's view times.
     */
    get: operations["getSharedReport"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List the workspace's events
     * @description Every event in the workspace whose `timestamp` falls in the period, newest first, held still under an arrival limit, `as_of`: the list holds only events the API stored before it. A view's first request sends no `as_of`, and the response issues one. Send it on later requests, or follow `next_cursor`, which carries it, to read the same events while new ones arrive. Pass `page` for a numbered page with its `total`, or `cursor` to continue a walk, not both. `total` counts at most 10,000 events, and `total_capped` says when more matched. In the default order, `timestamp` descending, the cursor is a keyset position. Any other order needs `page`, or a cursor issued in that order, and its cursor is an offset; walk in the default order. Filtered by `import_batch_id`, the period is optional, `as_of` is issued but not applied, and `total` is exact. Otherwise an event appears a second or two after the API stores it, and later while a long request, such as a large import, is still in progress, so a read straight after an ingest may not include it yet.
     */
    get: operations["listEvents"];
    put?: never;
    /**
     * Ingest a batch of events
     * @description Stores 1 to 500 canonical events. A problem with one event rejects that event only; the response lists the problems of each rejected row, one `errors` entry per problem, within the limits `IngestResult` states. The batch is complete when the response is sent. Deduplication is per event, by `event_id` or the content hash, so a retried batch reports its stored rows as `duplicates`. This operation ignores `Idempotency-Key`. API keys only: a session is refused with `401`.
     */
    post: operations["ingestEvents"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/events/summary": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Count the workspace's events per day and per category
     * @description Counts the events `GET /v1/events` holds under the same period, filters and `as_of`: in all, per day and per category. A day is 24 hours counted from `from`, so sending local midnight with its offset as `from` gives local days. The last day is shorter when the period is not a whole number of days. The period is required, also with `import_batch_id`. Without `import_batch_id`, an event is counted a second or two after the API stores it, and later while a long request, such as a large import, is still in progress, so a read straight after an ingest may not count it yet.
     */
    get: operations["getEventSummary"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/events/arrivals": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List the workspace's events as they arrived
     * @description The workspace's events in the order the API stored them, newest first, below an arrival limit, `as_of`, which the response issues. Without `since`, the first page holds the latest arrivals. With `since`, the list holds the events that arrived at or after it, and `count` counts them. To poll, send each response's `as_of` as the next request's `since`: consecutive windows then meet without a gap or an overlap. `from` and `to` filter by `timestamp`, and each is optional on its own. An event falls below `as_of` a second or two after the API stores it, and later while a long request, such as a large import, is still in progress. A read straight after an ingest may not include it yet; poll with `since` until it does.
     */
    get: operations["listEventArrivals"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/imports/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Preview a CSV import
     * @description Parses, maps and validates a file exactly as `POST /v1/imports` would, and writes nothing.
     */
    post: operations["previewImport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/imports": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List imports
     * @description The workspace's CSV imports, newest first, each with its counts. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. Read an import for the mapping it ran with.
     */
    get: operations["listImports"];
    put?: never;
    /**
     * Import a CSV file
     * @description Stores the valid rows of a file and records an import batch. A problem with one row rejects that row only. The response lists the problems of the rejected rows, one `errors` entry per problem, up to the first 1,000; `errors_truncated` says when more were omitted, and the counts always cover the whole file. Events deduplicate as on `POST /v1/events`. `Idempotency-Key` protects the import batch record that each commit creates.
     */
    post: operations["commitImport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/imports/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read an import
     * @description One CSV import, with its counts and the mapping it ran with. Send the mapping back as the next import's `mapping` to map a file of the same layout.
     */
    get: operations["getImport"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List clients
     * @description The workspace's clients. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. `q` searches the name.
     */
    get: operations["listClients"];
    put?: never;
    /** Create a client */
    post: operations["createClient"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read a client */
    get: operations["getClient"];
    put?: never;
    post?: never;
    /**
     * Delete a client
     * @description Refused while events carry the client's key, or while the client has a validated or published calculation; set its status to `churned` instead.
     */
    delete: operations["deleteClient"];
    options?: never;
    head?: never;
    /** Update a client */
    patch: operations["updateClient"];
    trace?: never;
  };
  "/v1/clients/{id}/agents": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Replace a client's assigned agents
     * @description Assignment decides how later events are attributed. An event without `client_key` from an agent assigned to exactly one client is attributed to that client. A `model` or `outcome` event from an agent assigned to two or more clients must carry `client_key`, or it is refused with `client_key_required`.
     */
    put: operations["setClientAgents"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/value-model": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read a client's active value model */
    get: operations["getClientValueModel"];
    put?: never;
    /** Create a client's value model */
    post: operations["createValueModel"];
    /** Delete a client's active value model */
    delete: operations["deleteValueModel"];
    options?: never;
    head?: never;
    /** Update a client's active value model */
    patch: operations["updateValueModel"];
    trace?: never;
  };
  "/v1/clients/{id}/value-model/line-items": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Replace a value model's line items
     * @description Replaces the whole set, guarded by `version`: a stale version is refused rather than overwriting a co-editor's change.
     */
    put: operations["setValueModelLineItems"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/outcome-types": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List a client's outcome types */
    get: operations["listClientOutcomeTypes"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/value": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Compute a client's value */
    get: operations["getClientValue"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/cost": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Compute a client's cost
     * @description Computes the client's cost over a period. Both bounds are required: standing charges are prorated day by day, so an open `from` would prorate each charge from its own start date, however long ago.
     */
    get: operations["getClientCost"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/roi": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Compute a client's ROI */
    get: operations["getClientRoi"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List the events behind a client's totals
     * @description The event drill-down. Pass `page` or `cursor`, not both; neither means page 1. `page` beyond the end returns no rows and the true `total`.
     */
    get: operations["listClientEvents"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/calculations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List a client's calculations */
    get: operations["listClientCalculations"];
    put?: never;
    /**
     * Freeze a client's ROI for a period
     * @description Computes the client's ROI for an ended period and freezes it as a draft calculation. The `write` scope may create a draft; validating and publishing it are session-only.
     */
    post: operations["createCalculation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/clients/{id}/anomalies": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Flag anomalies in a client's period */
    get: operations["getClientAnomalies"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/agents": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List agents
     * @description The workspace's agents, including those ingest created. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. `q` searches the name.
     */
    get: operations["listAgents"];
    put?: never;
    /** Create an agent */
    post: operations["createAgent"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/agents/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read an agent
     * @description `from` and `to` bound the statistics only. Absent bounds mean all time.
     */
    get: operations["getAgent"];
    put?: never;
    post?: never;
    /**
     * Delete an agent
     * @description Refused while events reference the agent; set its status to `retired` instead.
     */
    delete: operations["deleteAgent"];
    options?: never;
    head?: never;
    /** Update an agent */
    patch: operations["updateAgent"];
    trace?: never;
  };
  "/v1/value-models": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List value models
     * @description The workspace's value models across clients, archived ones included. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. `q` searches the model's own name.
     */
    get: operations["listValueModels"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/value-models/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read a value model
     * @description Any model in the workspace, archived ones included.
     */
    get: operations["getValueModel"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/outcome-types": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List the workspace's outcome types */
    get: operations["listOutcomeTypes"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/value-templates": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List value templates */
    get: operations["listValueTemplates"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/cost-line-items": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List cost line items
     * @description The workspace's cost line items. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. `q` searches the label.
     */
    get: operations["listCostLineItems"];
    put?: never;
    /** Create a cost line item */
    post: operations["createCostLineItem"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/cost-line-items/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read a cost line item */
    get: operations["getCostLineItem"];
    put?: never;
    post?: never;
    /** Delete a cost line item */
    delete: operations["deleteCostLineItem"];
    options?: never;
    head?: never;
    /** Update a cost line item */
    patch: operations["updateCostLineItem"];
    trace?: never;
  };
  "/v1/price-table": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read the price table */
    get: operations["getPriceTable"];
    /** Replace the price table */
    put: operations["setPriceTable"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List calculations
     * @description The workspace's calculations across clients, without snapshots, in the order a client's list uses. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both. `is_current` is decided among each client's own calculations for the period, before any filter or page applies.
     */
    get: operations["listCalculations"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read a calculation */
    get: operations["getCalculation"];
    put?: never;
    post?: never;
    /** Delete a draft calculation */
    delete: operations["deleteCalculation"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations/{id}/validate": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Validate a calculation
     * @description Records the validation checklist, an attestation that the figures were reviewed, and moves a draft to `validated`. Session-only: validation is a human attestation, so no API key can perform it.
     */
    post: operations["validateCalculation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations/{id}/publish": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Publish a calculation
     * @description Moves a validated calculation to `published`. Publication is terminal. Session-only: publishing is a human trust step, so no API key can perform it. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["publishCalculation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations/{id}/reopen": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Reopen a calculation
     * @description Moves a validated calculation back to `draft`, clearing its attestation. Session-only: it undoes a human trust step, so no API key can perform it. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["reopenCalculation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/calculations/{id}/reports": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List a calculation's reports */
    get: operations["listCalculationReports"];
    put?: never;
    /**
     * Compose a report on a calculation
     * @description Creates a report on a published calculation, with its disclosures taken from the calculation's coverage. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["createReport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/reports": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List reports
     * @description The workspace's reports across calculations, newest first, each without its disclosures. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both.
     */
    get: operations["listReports"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/reports/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read a report */
    get: operations["getReport"];
    put?: never;
    post?: never;
    /**
     * Delete an unshared report
     * @description A shared report cannot be deleted; revoke its link instead.
     */
    delete: operations["deleteReport"];
    options?: never;
    head?: never;
    /** Edit a report */
    patch: operations["updateReport"];
    trace?: never;
  };
  "/v1/reports/{id}/share": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Share a report
     * @description Mints the share token and seals the report against edits. Session-only: sharing is a human trust step, so no API key can perform it. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["shareReport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/reports/{id}/revoke": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Revoke a report's link
     * @description Stops the share token working. Session-only: it undoes a human trust step, so no API key can perform it. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["revokeReport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/dashboard": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read the workspace's month */
    get: operations["getDashboard"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/dashboard/renewals": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List renewal readiness
     * @description Lists each active client with a renewal date, with its latest published figures, whatever month the dashboard shows. A client with a renewal term shows its next renewal on or after `today`. Pass `page` for a numbered page and its `total`, or `cursor` to continue a walk, not both; here `page` and the cursor are one offset.
     */
    get: operations["listRenewals"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/api-keys": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List API keys */
    get: operations["listApiKeys"];
    put?: never;
    /**
     * Create an API key
     * @description Returns the complete token once; it is never shown again and is stored only as a hash. This operation does not take `Idempotency-Key`: a retried create makes a second key, which the owner can revoke. Session-only: an API key cannot create a key.
     */
    post: operations["createApiKey"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/api-keys/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read an API key */
    get: operations["getApiKey"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/api-keys/{id}/revoke": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Revoke an API key
     * @description The next request bearing the key is refused with `401`. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["revokeApiKey"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/invite": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read the open invite
     * @description Returns the open invite to the signed-in session's email address, so an invitee who signed in can create their workspace without the invite link. It never returns the invite's token. The first call to this operation or to `POST /v1/workspace` with a session for the invited address, within the 24 hours after the invite was sent, records that the address signed in. From then on the invite no longer expires, though its link still does. That call records the sign-in whatever it then answers, except a `400`, `413` or `414`: those refuse a query parameter or a body, which this operation does not take, and record nothing. With no open invite to the address, or a session with no email address, the answer is `404` `not_found`. An open invite whose address did not sign in within its 24 hours is `409` `invite_expired`. A session or address that already belongs to a workspace is `409` `email_has_workspace`. Session-only.
     */
    get: operations["getInvite"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/invite/redeem": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Redeem an invite
     * @description Sent when the link in an invite email is opened, with the token from the link as `Authorization: Invite <token>`. Makes sure the invited address can sign in, and returns it with the link's expiry, so the address can be offered for an email-code sign-in. The invite stays usable until a workspace is created with it, so the link may be opened again. The link stops working 24 hours after the invite was sent, even if the address has signed in; an invitee who signed in then reads the invite with `GET /v1/invite` instead. Every response carries `Cache-Control: no-store`. A missing, malformed or unknown token is one indistinguishable `404`. A `409` says which state the invite is in. Takes no request body: any non-empty body, `{}` included and whatever its media type, is refused with `400` `validation_failed`, one error coded `unknown_field` at pointer `""`.
     */
    post: operations["redeemInvite"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/workspace": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read the workspace
     * @description The workspace the credential belongs to.
     */
    get: operations["getWorkspace"];
    put?: never;
    /**
     * Create a workspace from an invite
     * @description Creates the signed-in invitee's workspace, with them as its owner, and uses the invite up. The session must be for the address the invite was sent to. Without `invite_token`, the invite is the open invite to the session's address, under the same checks; with no open invite and no workspace for the session, the answer is `403` `account_not_provisioned`. A session whose user has no workspace yet is accepted here and by `GET /v1/invite`, and nowhere else. The first call to either, within the 24 hours after the invite was sent, records that the address signed in, whatever it then answers. The exceptions are a refusal of a query parameter, `400` or `414`, and of a body over the size limit, `413`, which record nothing. From then on the invite no longer expires. One owner has one workspace, so a session that already has one gets `409` `email_has_workspace`. No API key is created. This operation does not take `Idempotency-Key`. A retry after a successful create never creates a second workspace: it gets `409` `invite_used` when it sent `invite_token`, and `409` `email_has_workspace` when it did not. Read `GET /v1/workspace` to see the workspace. Session-only.
     */
    post: operations["createWorkspace"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/onboarding": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read the guided setup's progress
     * @description The five setup steps in their fixed order, each with whether the workspace's data completes it and when it was skipped, and `current_step`, the first step neither completed nor skipped. Completion is read from the workspace's data, so finishing a step by any route, such as ingesting events with an API key, completes it.
     */
    get: operations["getOnboarding"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/v1/onboarding/skipped-steps": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Replace the skipped steps
     * @description Replaces the set of skipped steps and returns the whole progress. A step already skipped keeps its `skipped_at`, a newly listed step gets the current time, and a step left out is no longer skipped. `[]` clears every skip. Skipping a completed step is allowed and does not change `completed`. Safe to retry: the same request leaves the same set.
     */
    put: operations["setOnboardingSkippedSteps"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    /**
     * Format: uuid
     * @description A resource id: a UUID in lowercase canonical form (RFC 9562). Clients treat it as opaque.
     * @example 6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5
     */
    Uuid: string;
    /**
     * Format: uuid
     * @description An id a request sends: the RFC 9562 §4 string form, `8-4-4-4-12` hexadecimal digits in either case, as RFC 9562 allows. Any other spelling is malformed. The server returns every id in lowercase (`Uuid`).
     * @example 6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5
     */
    UuidInput: string;
    /**
     * Format: date-time
     * @description An instant, RFC 3339 `date-time`. Responses give it in UTC with `Z`, with fractional seconds only when non-zero, up to six digits and no trailing zeros. A stored calculation snapshot is served as it was stored, so instants inside a `snapshot` may carry the offset they were written with.
     * @example 2026-08-01T09:30:00Z
     */
    Instant: string;
    /**
     * Format: date-time
     * @description An instant, RFC 3339 `date-time` with an offset: `Z` or `±hh:mm`. A value without an offset is refused with `invalid_format`. Storage keeps at most microsecond precision.
     * @example 2026-08-01T09:30:00+09:00
     */
    InstantInput: string | Date;
    /**
     * Format: date
     * @description A calendar date, RFC 3339 `full-date` (`YYYY-MM-DD`), a UTC day.
     * @example 2026-12-31
     */
    Date: string;
    /**
     * Format: date
     * @description A calendar date, RFC 3339 `full-date` (`YYYY-MM-DD`), between `1900-01-01` and `9999-12-31`. Not trimmed: a date with white space at either end, or white space only, is refused with `invalid_format`.
     * @example 2026-12-31
     */
    DateInput: string;
    /**
     * @description A calendar month, `YYYY-MM`: the UTC range from the first instant of the month to the first instant of the next.
     * @example 2026-08
     */
    Month: string;
    /**
     * @description An ISO 4217 alphabetic currency code, upper case.
     * @example JPY
     */
    Currency: string;
    /**
     * @description Text to search for: 1 to 200 characters, with no whitespace at either end.
     * @example acme
     */
    SearchText: string;
    /**
     * @description The number of decimal places the money figures beside it were rounded to: the ISO 4217 exponent of `currency`.
     * @example 0
     */
    MinorUnits: number;
    /** @description A money amount: a JSON number in major units, in the `currency` of the object carrying it or of an enclosing object. ¥1,200 is `1200` and $12.50 is `12.5`. Computed figures are rounded to the currency's minor unit. Clients must not recompute a total from its lines. SDKs expose money as an exact decimal type. A figure of up to 15 significant digits is written as its exact decimal; an equality between amounts stated in this API holds for such figures. */
    Money: Decimal;
    /** @description A ratio as a fraction, not a percentage: `0.25` means 25%. */
    Ratio: number;
    /** @description A half-open range of instants, `[from, to)`. An unbounded side is `null`. */
    Period: {
      from: components["schemas"]["Instant"] | null;
      to: components["schemas"]["Instant"] | null;
    };
    /** @description A half-open range of instants, `[from, to)`. Both sides are required. */
    PeriodInput: {
      from: components["schemas"]["InstantInput"];
      to: components["schemas"]["InstantInput"];
    };
    /**
     * @description A client's lifecycle status.
     * @enum {string}
     */
    ClientStatus: "active" | "churned" | "prospect";
    /**
     * @description An agent's lifecycle status.
     * @enum {string}
     */
    AgentStatus: "active" | "paused" | "retired";
    /**
     * @description A value model's status. At most one model per client is `active`.
     * @enum {string}
     */
    ValueModelStatus: "active" | "archived";
    /**
     * @description An event category.
     * @enum {string}
     */
    EventCategory: "session" | "task" | "model" | "outcome" | "exception";
    /**
     * @description How an event's cost was, or would be, reached. `sent`: the event carries its own `cost`. `price_table`: a model event the price table values from its tokens. `model_not_priced`: a model event with token counts whose model the price table does not price. `cache_rate_missing`: a model event with a cache count whose rates leave that count's rate unset. `no_model`: a model event with token counts and no `model`. `no_tokens`: a model event with no `cost` and no token counts. `outside_model`: an event outside the `model` category that carries a `cost` or token counts, which never count toward cost.
     * @enum {string}
     */
    CostBasis:
      | "sent"
      | "price_table"
      | "model_not_priced"
      | "cache_rate_missing"
      | "no_model"
      | "no_tokens"
      | "outside_model";
    /**
     * @description A calculation's position in its lifecycle: `draft` → `validated` → `published`; `validated` → `draft` on reopen. Publication is terminal.
     * @enum {string}
     */
    CalculationState: "draft" | "validated" | "published";
    /**
     * @description A report's position in its lifecycle: `draft` until it is shared, `shared` while its link works, and `revoked` once the link is revoked. A state only moves forward.
     * @enum {string}
     */
    ReportState: "draft" | "shared" | "revoked";
    /**
     * @description How often a client's renewal recurs: every month, or every year. Each renewal is the date as set plus whole terms, on the same day of the month, or on the month's last day when the month is shorter: a monthly renewal set on 31 January falls on 28 February, then 31 March.
     * @enum {string}
     */
    RenewalTerm: "monthly" | "annual";
    /**
     * @description A renewal term to list, or `none` for a client with no term.
     * @enum {string}
     */
    RenewalTermFilter: "monthly" | "annual" | "none";
    /**
     * @description Which renewal dates to list, measured from `today`: `overdue`, before `today`; `next_30_days` and `next_90_days`, from `today` to 30 or 90 days after it, both ends included; `upcoming`, on or after `today`.
     * @enum {string}
     */
    RenewalWindow: "overdue" | "next_30_days" | "next_90_days" | "upcoming";
    /**
     * @description An API key scope. Scopes are independent: `write` grants neither `read` nor `ingest`.
     * @enum {string}
     */
    Scope: "ingest" | "read" | "write";
    /**
     * @description What a cost line item is charged to.
     * @enum {string}
     */
    CostTargetKind: "client" | "agent";
    /**
     * @description How an event arrived: `api` for `POST /v1/events`, `csv` for a CSV import.
     * @enum {string}
     */
    EventSource: "api" | "csv";
    /**
     * @description Why the ratios are `null`. `no_value_model`: the client has no active value model. `zero_cost`: operating cost is zero or negative, so neither ratio has a denominator. `no_counted_clients` (dashboard only): no client is counted in the month's totals.
     * @enum {string}
     */
    UndefinedReason: "no_value_model" | "zero_cost" | "no_counted_clients";
    /**
     * @description A coverage finding on a report. Each kind appears at most once per report. `no_value_model` means the client had no value model for the period. It replaces every other finding about value, so `empty`, `unpriced`, `key_unset`, `unmatched`, `unattributable` and `precedes` never appear beside it. `facts` per kind: `no_value_model` `{}`; `empty` `{}`; `unpriced` `{outcome_types: [{outcome_type, quantity}], outcome_types_omitted}`, at most 100 outcome types by quantity, largest first, with `outcome_types_omitted` counting the rest, which a report composed before the count existed lacks; `key_unset` `{}`; `unmatched` `{keys}`; `unattributable` `{events}`; `precedes` `{}`; `unpriceable` `{models}`; `uncosted` `{events}`; `token_valued` `{events}`; `outside_model` `{events}`; `unattributed` `{line_items}`; `partial` `{line_items}`; `truncated` `{prorated_through}`. `uncosted` counts the model events with no cost and either no token counts or no model; a report composed from a calculation whose snapshot is at `snapshot_version` 1 never lists it. `outside_model` counts the events of another category that carry a cost or token counts, which never count toward cost; it starts excluded, and a version 1 snapshot never lists it.
     * @enum {string}
     */
    DisclosureKind:
      | "no_value_model"
      | "empty"
      | "unpriced"
      | "key_unset"
      | "unmatched"
      | "unattributable"
      | "precedes"
      | "unpriceable"
      | "uncosted"
      | "token_valued"
      | "unattributed"
      | "partial"
      | "truncated"
      | "outside_model";
    /**
     * @description Why a client is not counted in the dashboard totals. `not_published_this_period`: it has published, but not for this month. `never_published`: no published calculation for any period. `published_off_grid`: a published calculation overlaps the month without equalling it. `no_value_model` and `zero_cost`: the published figure has no ratio.
     * @enum {string}
     */
    PortfolioExclusionReason:
      | "not_published_this_period"
      | "never_published"
      | "published_off_grid"
      | "no_value_model"
      | "zero_cost";
    /**
     * @description Which way a client's return moved against its own abutting prior published period, compared at one decimal place of percentage points.
     * @enum {string}
     */
    HealthDirection: "improving" | "steady" | "declining";
    /**
     * @description Why a renewal row has no health signal. `never_published`: no published calculation. `no_prior_period`: nothing published abuts the latest period. `ratio_undefined`: a ratio on either side is undefined.
     * @enum {string}
     */
    HealthUnavailable:
      | "never_published"
      | "no_prior_period"
      | "ratio_undefined";
    /** @description The request-level error catalogue. Each code is sent with exactly one status, given as `x-status`, and has a fixed `title`. Clients branch on `code`, and fall back on the HTTP status for a code they do not recognise: new codes are additive. Once `/v1` is declared stable, a code is never renamed or repurposed. */
    ErrorCode:
      | "invalid_json"
      | "validation_failed"
      | "unauthenticated"
      | "insufficient_scope"
      | "session_required"
      | "account_not_provisioned"
      | "not_found"
      | "no_active_value_model"
      | "method_not_allowed"
      | "idempotency_key_in_use"
      | "client_key_in_use"
      | "agent_key_in_use"
      | "client_has_events"
      | "client_has_calculations"
      | "agent_has_events"
      | "client_key_has_events"
      | "value_model_exists"
      | "value_model_version_stale"
      | "calculation_transition_invalid"
      | "calculation_not_draft"
      | "calculation_not_published"
      | "report_shared"
      | "report_not_shared"
      | "api_key_revoked"
      | "invite_expired"
      | "invite_used"
      | "invite_revoked"
      | "invite_email_mismatch"
      | "email_has_workspace"
      | "payload_too_large"
      | "uri_too_long"
      | "unsupported_media_type"
      | "idempotency_key_reused"
      | "rate_limited"
      | "internal_error"
      | "upstream_failed";
    /** @description The field-level code of one `errors` entry, or of an ingest or CSV row error. The vocabulary is open: new codes are additive. */
    FieldErrorCode:
      | "required"
      | "unknown_field"
      | "immutable"
      | "invalid_type"
      | "invalid_format"
      | "invalid_value"
      | "too_long"
      | "too_many"
      | "out_of_range"
      | "too_precise"
      | "duplicate"
      | "too_large"
      | "mutually_exclusive"
      | "unknown_reference"
      | "client_key_required"
      | "currency_mismatch";
    /** @description One problem in a request. It carries exactly one primary locator: `pointer` for the JSON body, `parameter` for a query parameter, `header` for a request header, or `part` for a part of a `multipart/form-data` body. Only `part` takes a sub-locator: `pointer` into a JSON part, or `column` naming a column of a CSV part, at most one of the two. A `pointer` beside `part` is relative to that part, never to the request. A problem with the part as a whole, such as a missing or misordered part, carries `part` alone. */
    FieldError:
      | {
          code: components["schemas"]["FieldErrorCode"] | (string & {});
          /**
           * @description An RFC 6901 JSON Pointer into the request body, in its plain string form. The whole body is `""`.
           * @example /name
           */
          pointer: string;
          /** @description Human text. Its wording may change at any time. */
          detail: string;
        }
      | {
          code: components["schemas"]["FieldErrorCode"] | (string & {});
          /**
           * @description The query parameter, by name.
           * @example limit
           */
          parameter: string;
          /** @description Human text. Its wording may change at any time. */
          detail: string;
        }
      | {
          code: components["schemas"]["FieldErrorCode"] | (string & {});
          /**
           * @description The request header, by name.
           * @example Idempotency-Key
           */
          header: string;
          /** @description Human text. Its wording may change at any time. */
          detail: string;
        }
      | {
          code: components["schemas"]["FieldErrorCode"] | (string & {});
          /**
           * @description The multipart part, by its form field name.
           * @example mapping
           */
          part: string;
          /**
           * @description An RFC 6901 JSON Pointer into the part named by `part`, in its plain string form, when that part is JSON. The whole part is `""`. Absent when `column` is present or the problem is with the part as a whole.
           * @example /columns/client_key
           */
          pointer?: string;
          /**
           * @description A column of the CSV part named by `part`, by its header name. Absent when `pointer` is present or the problem is with the part as a whole.
           * @example amount
           */
          column?: string;
          /** @description Human text. Its wording may change at any time. */
          detail: string;
        };
    /** @description An RFC 9457 problem document, sent as `application/problem+json` with every error status. `errors` is present exactly when `code` is `validation_failed`. */
    Problem: {
      /**
       * Format: uri
       * @description `info.x-problem-type-base` followed by `code`. Generic RFC 9457 clients identify the problem by it; it maps one to one onto `code`.
       */
      type: string;
      /** @description The fixed summary for `code`. */
      title: string;
      /** @description The response status. */
      status: number;
      /** @description Human text about this occurrence. Its wording may change at any time. For a `500` it reveals nothing internal. */
      detail: string;
      code: components["schemas"]["ErrorCode"] | (string & {});
      /** @description The value of the `X-Request-Id` response header, to quote when reporting the problem. */
      request_id: string;
      /** @description Every problem found, not only the first. Present only with `validation_failed`. */
      errors?: components["schemas"]["FieldError"][];
    };
    /** @description A client: the roster record value is delivered to. */
    Client: {
      id: components["schemas"]["Uuid"];
      /** @description Free text, at most 200 characters. */
      name: string;
      status: components["schemas"]["ClientStatus"] | (string & {});
      /** @description The external identifier partners use for this client in event data. `null` when unset. */
      client_key: string | null;
      /** @description For an active client with a `renewal_term`, the next renewal on or after the current UTC date: the date as set, rolled forward by whole terms once it passes, keeping its day of the month, or the month's last day when the month is shorter. Otherwise the date as set, which may be past. `null` when unset. */
      renewal_date: components["schemas"]["Date"] | null;
      /** @description How often the renewal recurs. `null` when the client has no term, and its renewal date stays as set. A client can hold a term without a renewal date; the term applies once a date is set. */
      renewal_term:
        | (components["schemas"]["RenewalTerm"] | (string & {}))
        | null;
      /** @description Free text, `""` when empty. */
      notes: string;
      created_at: components["schemas"]["Instant"];
    };
    /** @description An agent assigned to a client. */
    AssignedAgent: {
      id: components["schemas"]["Uuid"];
      agent_key: string;
      name: string;
      status: components["schemas"]["AgentStatus"] | (string & {});
    };
    /** @description A client with its assigned agents, as the single read returns it. */
    ClientDetail: components["schemas"]["Client"] & {
      /** @description The assigned agents, ordered by name, case-insensitively. */
      agents: components["schemas"]["AssignedAgent"][];
      /** @description The first instant anything about this client could be true: its earliest attributed event, or the start of the earliest charge reaching it. `null` when it has neither. */
      earliest_activity_at: components["schemas"]["Instant"] | null;
    };
    ClientCreate: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name: string;
      status: components["schemas"]["ClientStatus"];
      /** @description At most 200 characters, counted as sent. Not trimmed: a key with white space (the Unicode `White_Space` property) at either end, or white space only, is refused with `invalid_format`. Unique in the workspace ignoring case: a key another client holds in any case, such as `acme` beside `Acme`, is refused with `client_key_in_use`. Absent or `null` leaves it unset; `""` is refused with `invalid_format`. */
      client_key?: string | null;
      /** @description The renewal date. A date before the request's UTC date less one day is refused with `out_of_range`, so no time zone's today is refused. Absent or `null` leaves it unset; `""` is refused with `invalid_format`. */
      renewal_date?: components["schemas"]["DateInput"] | null;
      /** @description How often the renewal recurs: an active client's renewal date then rolls forward by whole terms once it passes. Absent or `null` is no term, and the date stays as set. Any other value, `""` included, is refused with `invalid_value`. */
      renewal_term?: components["schemas"]["RenewalTerm"] | null;
      /** @description Free text, at most 2,000 characters. Absent or `null` stores `""`. */
      notes?: string | null;
    };
    /** @description A JSON Merge Patch (RFC 7396): an absent member is unchanged, `null` clears a member. The merged client is validated whole. A client's renewal schedule starts at the date as set: each renewal is that date plus whole terms. A patch that keeps the date but changes `renewal_term`, or changes `status`, saves the date the client shows on the current UTC day as the new start of its schedule, so the date shown does not jump; this happens without the patch sending a date. A client that is not active stops rolling and keeps the date it showed. A date the schedule already shows cannot become the new start in one patch: to move a client renewing on the 31st to the 30th, send a later 30th. */
    ClientPatch: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name?: string;
      status?: components["schemas"]["ClientStatus"];
      /** @description `null` clears it, refused with `client_key_has_events` while events carry the key. `""` does not clear it: it is refused with `invalid_format`. At most 200 characters, counted as sent. Not trimmed: a key with white space (the Unicode `White_Space` property) at either end, or white space only, is refused with `invalid_format`. Unique in the workspace ignoring case: a key another client holds in any case is refused with `client_key_in_use`. */
      client_key?: string | null;
      /** @description A date on the client's renewal schedule, up to the one it shows on the next UTC day, leaves the schedule unchanged, so sending back the `renewal_date` a read returned keeps it. Any other date is a new renewal date, refused with `out_of_range` when before the request's UTC date less one day. `null` clears it and keeps the term; `""` is refused with `invalid_format`. */
      renewal_date?: components["schemas"]["DateInput"] | null;
      /** @description How often the renewal recurs. `null` clears it, and the date then stays as set. Any other value, `""` included, is refused with `invalid_value`. */
      renewal_term?: components["schemas"]["RenewalTerm"] | null;
      /** @description Free text, at most 2,000 characters. `null` clears it to `""`. */
      notes?: string | null;
    };
    ClientAgentsSet: {
      /** @description The complete set of assigned agents, at most 200. `[]` clears it. An id naming no agent in the workspace is refused with `unknown_reference`. A longer array is refused at its 201st element with one `too_many` at `/agent_ids`. */
      agent_ids: components["schemas"]["UuidInput"][];
    };
    ClientAgents: {
      /** @description The stored set, ordered by name, case-insensitively. */
      agents: components["schemas"]["AssignedAgent"][];
    };
    /** @description An agent: a registry entry for something that delivers value. Ingest creates agents it has not seen. */
    Agent: {
      id: components["schemas"]["Uuid"];
      /** @description The external identity events carry. Immutable through this API. */
      agent_key: string;
      /** @description Free text. */
      name: string;
      /** @description Free text, `""` when empty. */
      framework: string;
      /** @description Free text, `""` when empty. */
      version: string;
      status: components["schemas"]["AgentStatus"] | (string & {});
      created_at: components["schemas"]["Instant"];
    };
    /** @description An agent as the list returns it. */
    AgentListItem: components["schemas"]["Agent"] & {
      /** @description How many clients the agent is assigned to. */
      client_count: number;
    };
    /** @description The agent's activity over the `from`/`to` range of the request, or all time. */
    AgentStats: {
      /** @description Events from this agent in the requested range. */
      events: number;
      /** @description The sum of event `cost` in the requested range, rounded to `minor_units`. */
      cost_total: components["schemas"]["Money"];
      currency: components["schemas"]["Currency"];
      /** @description The scale `cost_total` is rounded to. */
      minor_units: components["schemas"]["MinorUnits"];
    };
    /** @description An agent with its assigned clients and statistics, as the single read returns it. */
    AgentDetail: components["schemas"]["Agent"] & {
      /** @description The clients the agent is assigned to, ordered by name, case-insensitively, then by id. At most 1,000: `clients_omitted` counts the rest. */
      clients: {
        id: components["schemas"]["Uuid"];
        name: string;
        status: components["schemas"]["ClientStatus"] | (string & {});
      }[];
      /** @description How many clients `clients` leaves out, `0` when it lists every one. */
      clients_omitted: number;
      stats: components["schemas"]["AgentStats"];
    };
    AgentCreate: {
      /** @description 1 to 200 characters, counted as sent. Not trimmed: a key with white space (the Unicode `White_Space` property) at either end, or white space only, is refused with `invalid_format`. Unique in the workspace. Cannot change later. */
      agent_key: string;
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name: string;
      /** @description Free text, at most 100 characters. */
      framework?: string | null;
      /** @description Free text, at most 100 characters. */
      version?: string | null;
      status: components["schemas"]["AgentStatus"];
    };
    /** @description A JSON Merge Patch (RFC 7396). `agent_key` is refused with the field code `immutable`, not `unknown_field`: it exists, and this operation cannot change it. */
    AgentPatch: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name?: string;
      /** @description Free text, at most 100 characters. `null` clears it to `""`. */
      framework?: string | null;
      /** @description Free text, at most 100 characters. `null` clears it to `""`. */
      version?: string | null;
      status?: components["schemas"]["AgentStatus"];
    };
    /** @description One outcome type priced by a value model. */
    ValueLineItem: {
      id: components["schemas"]["Uuid"];
      /** @description The outcome type this line prices. Matched against events case-insensitively, after trimming. */
      outcome_type: string;
      /** @description Free text. */
      label: string;
      /** @description The value of one unit of the outcome, at most 4 decimal places. */
      unit_value: components["schemas"]["Money"];
      /** @description How the unit value was agreed. Free text, `""` when empty. */
      provenance_note: string;
      /** @description Display order, from 0. */
      position: number;
    };
    /** @description A value model: how one client's outcomes are priced. */
    ValueModel: {
      id: components["schemas"]["Uuid"];
      client_id: components["schemas"]["Uuid"];
      /** @description Free text. */
      name: string;
      status: components["schemas"]["ValueModelStatus"] | (string & {});
      /** @description The optimistic-concurrency version. Replacing the line items requires the current value. */
      version: number;
      currency: components["schemas"]["Currency"];
      created_at: components["schemas"]["Instant"];
      updated_at: components["schemas"]["Instant"];
      /** @description When the model was archived; `null` unless `status` is `archived`. */
      archived_at: components["schemas"]["Instant"] | null;
      /** @description At most 50, ordered by `position`. */
      line_items: components["schemas"]["ValueLineItem"][];
    };
    /** @description A value model as the list returns it. */
    ValueModelSummary: {
      id: components["schemas"]["Uuid"];
      client_id: components["schemas"]["Uuid"];
      client_name: string;
      name: string;
      status: components["schemas"]["ValueModelStatus"] | (string & {});
      version: number;
      /** @description How many line items the model has. */
      line_items: number;
      created_at: components["schemas"]["Instant"];
      updated_at: components["schemas"]["Instant"];
    };
    /** @description Creates the client's active model. `template_id` and `copy_from_model_id` are create-only and are not echoed. Setting both is refused with `mutually_exclusive` at `/copy_from_model_id`. With neither, the model starts with no line items. */
    ValueModelCreate: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name: string;
      /** @description Create-only: start from this built-in template's line items. An unknown id is refused with `unknown_reference`. Absent or `null` means no template; `""` is refused with `invalid_format`. */
      template_id?: string | null;
      /** @description Create-only: start from a copy of this model's line items. An id naming no model in the workspace is refused with `unknown_reference`. Absent or `null` means no source; `""` is refused with `invalid_format`. */
      copy_from_model_id?: components["schemas"]["UuidInput"] | null;
    };
    /** @description A JSON Merge Patch (RFC 7396) of the client's active model. Setting `status` to `archived` sets `archived_at` and frees the client for a new active model. */
    ValueModelPatch: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name?: string;
      status?: components["schemas"]["ValueModelStatus"];
    };
    ValueLineItemInput: {
      /** @description 1 to 200 characters, counted as sent. Not trimmed: a value with white space (the Unicode `White_Space` property) at either end, or white space only, is refused with `invalid_format`. Unique within the set, case-insensitively. */
      outcome_type: string;
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed label is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded label the server accepts. */
      label: string;
      /** @description At least 0 and below 100,000,000, with at most 4 decimal places; more is refused with `too_precise`, never rounded. Absent means 0, because templates ship every unit value as 0 on purpose. */
      unit_value?: components["schemas"]["Money"];
      /** @description Free text, at most 1,000 characters. */
      provenance_note?: string | null;
    };
    ValueLineItemsSet: {
      /** @description The `version` of the model the caller read. A different stored version is refused with `value_model_version_stale`. A value of 0 or less is `out_of_range`; an absent or `null` one is `required`. */
      version: number;
      /** @description The complete set, at most 50. `[]` empties it. Stored `position` follows this order. */
      line_items: components["schemas"]["ValueLineItemInput"][];
    };
    ValueTemplateLineItem: {
      outcome_type: string;
      label: string;
      /** @description Always 0: a template supplies structure, never a number. */
      unit_value: components["schemas"]["Money"];
      provenance_note: string;
    };
    /** @description A built-in starting point for a value model. */
    ValueTemplate: {
      /**
       * @description A stable slug.
       * @example support-automation
       */
      id: string;
      name: string;
      description: string;
      /** @description In display order. */
      line_items: components["schemas"]["ValueTemplateLineItem"][];
    };
    /** @description An outcome type seen in events, with its volume. */
    OutcomeTypeUsage: {
      /** @description As events carry it. */
      outcome_type: string;
      events: number;
      /** @description The summed event quantity. */
      quantity: number;
      /** @description Whether the client's active value model prices this outcome type. `null` where no single client's model applies: the workspace-wide list and value coverage findings. */
      priced: boolean | null;
    };
    /** @description What a cost line item is charged to: a client or an agent. */
    CostTarget: {
      kind: components["schemas"]["CostTargetKind"] | (string & {});
      id: components["schemas"]["Uuid"];
      /** @description The target's display name. */
      name: string;
    };
    /** @description The writable part of `target`. `name` is read-only. */
    CostTargetInput: {
      kind: components["schemas"]["CostTargetKind"];
      /** @description An id naming no client or agent in the workspace is refused with `unknown_reference`. */
      id: components["schemas"]["UuidInput"];
    };
    /** @description A standing monthly charge the event stream never sees. Its dates include both ends. */
    CostLineItem: {
      id: components["schemas"]["Uuid"];
      /** @description Free text. */
      label: string;
      target: components["schemas"]["CostTarget"];
      monthly_amount: components["schemas"]["Money"];
      currency: components["schemas"]["Currency"];
      start_date: components["schemas"]["Date"];
      /** @description Inclusive. `null` while the charge is still running. */
      end_date: components["schemas"]["Date"] | null;
      created_at: components["schemas"]["Instant"];
      updated_at: components["schemas"]["Instant"];
    };
    CostLineItemCreate: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed label is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded label the server accepts. */
      label: string;
      target: components["schemas"]["CostTargetInput"];
      /** @description In the workspace currency. At least 0 and below 100,000,000, with at most 4 decimal places; more is refused with `too_precise`. Required: absent or `null` is refused with `required`, and `0` must be sent explicitly. */
      monthly_amount: components["schemas"]["Money"];
      start_date: components["schemas"]["DateInput"];
      /** @description Inclusive; not before `start_date`. Absent or `null` makes the charge open-ended; `""` is refused with `invalid_format`. */
      end_date?: components["schemas"]["DateInput"] | null;
    };
    /** @description A JSON Merge Patch (RFC 7396). The merged line item is validated whole. */
    CostLineItemPatch: {
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed label is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded label the server accepts. */
      label?: string;
      target?: components["schemas"]["CostTargetInput"];
      /** @description In the workspace currency. At least 0 and below 100,000,000, with at most 4 decimal places; more is refused with `too_precise`. */
      monthly_amount?: components["schemas"]["Money"];
      start_date?: components["schemas"]["DateInput"];
      /** @description Inclusive; not before `start_date`. `null` makes the charge open-ended; `""` is refused with `invalid_format`. */
      end_date?: components["schemas"]["DateInput"] | null;
    };
    /** @description One model's token prices per million tokens. An event of this model is priced at the base rates here, or at the rates of the tier its `tokens_in` falls in. */
    ModelRate: {
      /** @description The model name events carry in `model`. Matched case-insensitively, after trimming. */
      model: string;
      /** @description The price of a million uncached input tokens: `tokens_in` less its three cache counts. */
      input_per_million: components["schemas"]["Money"];
      /** @description The price of a million output tokens. */
      output_per_million: components["schemas"]["Money"];
      /** @description The price of a million input tokens read from a prompt cache, or `null` when unset. */
      cache_read_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's shorter-lived cache, or `null` when unset. */
      cache_write_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's longer-lived cache, or `null` when unset. */
      cache_write_long_per_million: components["schemas"]["Money"] | null;
      /** @description Prompt-length tiers, ascending by `prompt_tokens_over`. `[]` when the model is priced the same at every prompt length. */
      tiers: components["schemas"]["PriceTier"][];
    };
    /** @description A prompt-length tier's prices per million tokens, replacing every base rate. */
    PriceTier: {
      /** @description The tier applies to an event whose `tokens_in` is greater than this. Of the tiers that apply, the one with the largest threshold prices the whole event, output included. */
      prompt_tokens_over: number;
      /** @description The price of a million uncached input tokens: `tokens_in` less its three cache counts. */
      input_per_million: components["schemas"]["Money"];
      /** @description The price of a million output tokens. */
      output_per_million: components["schemas"]["Money"];
      /** @description The price of a million input tokens read from a prompt cache, or `null` when unset. */
      cache_read_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's shorter-lived cache, or `null` when unset. */
      cache_write_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's longer-lived cache, or `null` when unset. */
      cache_write_long_per_million: components["schemas"]["Money"] | null;
    };
    /** @description The workspace's token prices for valuing model events that carry tokens and no cost. Every rate is per million tokens. A rate is not money: cost computed from a rate is money, rounded to the currency's minor units. */
    PriceTable: {
      currency: components["schemas"]["Currency"];
      /** @description At most 200. Ascending by `model`, compared case-insensitively. */
      models: components["schemas"]["ModelRate"][];
    };
    /** @description One model's prices per million tokens. A tier states every rate the base rates state, and no cache rate the base rates leave unset. */
    ModelRateInput: {
      /** @description 1 to 200 characters. A name blank after trimming is refused with `required`, and one holding U+0000 with `invalid_format`. Unique within the table after trimming and lower-casing: a name equal to an earlier entry's is refused with `duplicate` at the later entry. Stored as sent. */
      model: string;
      /** @description The price of a million uncached input tokens: `tokens_in` less its three cache counts. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. */
      input_per_million: components["schemas"]["Money"];
      /** @description The price of a million output tokens. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. */
      output_per_million: components["schemas"]["Money"];
      /** @description The price of a million input tokens read from a prompt cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. Optional: absent or `null` leaves it unset, and an event that needs it is not valued. */
      cache_read_per_million?: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's shorter-lived cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. Optional: absent or `null` leaves it unset, and an event that needs it is not valued. */
      cache_write_per_million?: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's longer-lived cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. Optional: absent or `null` leaves it unset, and an event that needs it is not valued. */
      cache_write_long_per_million?: components["schemas"]["Money"] | null;
      /** @description Optional prompt-length tiers, at most 4; absent or `null` means none. A longer list is refused at its fifth entry with one `too_many` at the list. `prompt_tokens_over` must ascend: a threshold equal to the tier before it is refused with `duplicate`, and one below it with `out_of_range`. */
      tiers?: components["schemas"]["PriceTierInput"][] | null;
    };
    /** @description A prompt-length tier, replacing every base rate for an event over its threshold. */
    PriceTierInput: {
      /** @description The tier applies to an event whose `tokens_in` is greater than this. At least 1; absent or `null` is refused with `required`. */
      prompt_tokens_over: number;
      /** @description The price of a million uncached input tokens: `tokens_in` less its three cache counts. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. */
      input_per_million: components["schemas"]["Money"];
      /** @description The price of a million output tokens. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. */
      output_per_million: components["schemas"]["Money"];
      /** @description The price of a million input tokens read from a prompt cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. The API checks it against the model's base rates. When they state this rate, the tier must too: absent or `null` is refused with `required`. When they do not, it must be absent or `null`: a number is refused with `invalid_value`. */
      cache_read_per_million?: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's shorter-lived cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. The API checks it against the model's base rates. When they state this rate, the tier must too: absent or `null` is refused with `required`. When they do not, it must be absent or `null`: a number is refused with `invalid_value`. */
      cache_write_per_million?: components["schemas"]["Money"] | null;
      /** @description The price of a million input tokens written to the vendor's longer-lived cache. At least 0 and below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`, never rounded. The API checks it against the model's base rates. When they state this rate, the tier must too: absent or `null` is refused with `required`. When they do not, it must be absent or `null`: a number is refused with `invalid_value`. */
      cache_write_long_per_million?: components["schemas"]["Money"] | null;
    };
    PriceTableSet: {
      /** @description Optional, so a caller can `PUT` back the table it read. It cannot change the currency: when sent it must equal the workspace currency, or the request is refused with `400` `validation_failed` and the field code `currency_mismatch` at `/currency`. */
      currency?: components["schemas"]["Currency"];
      /** @description The complete table, at most 200. `[]` empties it. A longer array is refused at its 201st entry with one `too_many` at `/models`, before any entry is validated. */
      models: components["schemas"]["ModelRateInput"][];
    };
    /** @description The two return ratios. Both are `null` together, exactly when `undefined_reason` is set. */
    Ratios: {
      /** @description `(value − cost) / cost`, from the rounded totals. */
      roi: components["schemas"]["Ratio"] | null;
      /** @description `value / cost`, from the rounded totals. */
      value_to_cost: components["schemas"]["Ratio"] | null;
      undefined_reason:
        | (components["schemas"]["UndefinedReason"] | (string & {}))
        | null;
    };
    /** @description The value model a figure was computed with. */
    ValueModelRef: {
      id: components["schemas"]["Uuid"];
      name: string;
      version: number;
    };
    /** @description One priced outcome type in a value computation. */
    ValueLine: {
      outcome_type: string;
      label: string;
      unit_value: components["schemas"]["Money"];
      events: number;
      quantity: number;
      total: components["schemas"]["Money"];
      provenance_note: string;
    };
    /** @description Every way value could be missing from the total. When `value_model` is `null` there is no total: `unpriced_outcome_types` and `unmatched_client_keys` are empty, with their `_omitted` counts `0`; `unattributable_outcome_events` is `0`; `line_items_empty` and `period_precedes_model` are `false`; and `client_key_unset` is reported as usual. A calculation snapshot taken earlier may still carry unpriced outcome types, unmatched client keys and unattributable outcome events here, so read `value_model` first. */
    ValueCoverage: {
      /** @description Outcome types attributed to the client that no line item prices, by quantity, largest first, then by outcome type compared by Unicode code point. At most 100: `unpriced_outcome_types_omitted` counts the rest. Empty when `value_model` is `null`: with no model nothing is priced, so no type is listed as unpriced. */
      unpriced_outcome_types: components["schemas"]["OutcomeTypeUsage"][];
      /** @description How many unpriced outcome types `unpriced_outcome_types` leaves out, `0` when it lists every one. The totals and counts in the response cover every one. */
      unpriced_outcome_types_omitted: number;
      /** @description Event client keys that match no client in the workspace, by event count, largest first, then by client key compared by Unicode code point. At most 100: `unmatched_client_keys_omitted` counts the rest. Reported only when `value_model` is not `null`; otherwise empty. */
      unmatched_client_keys: {
        client_key: string;
        events: number;
      }[];
      /** @description How many unmatched client keys `unmatched_client_keys` leaves out, `0` when it lists every one. */
      unmatched_client_keys_omitted: number;
      /** @description Outcome events in the workspace that attribute to no client. Reported only when `value_model` is not `null`; otherwise `0`. */
      unattributable_outcome_events: number;
      /** @description Whether the client has no `client_key`, so only solo-agent attribution reaches it. */
      client_key_unset: boolean;
      /** @description Whether the active model has no line items. */
      line_items_empty: boolean;
      /** @description Whether the period holds events from before the model was created. */
      period_precedes_model: boolean;
    };
    /** @description A value computation. */
    ValueResult: {
      value_model: components["schemas"]["ValueModelRef"] | null;
      /** @description One line for each line item of the model, in line-item order, so at most 50. An outcome type no line item prices is never a line; when the client has a value model, it is listed in `coverage.unpriced_outcome_types`. */
      lines: components["schemas"]["ValueLine"][];
      /** @description `null` together with `value_model` when the client has no active model: not priced, which differs from zero. */
      total: components["schemas"]["Money"] | null;
      coverage: components["schemas"]["ValueCoverage"];
    };
    /** @description A cost line item prorated over the period. */
    ManualCostLine: {
      id: components["schemas"]["Uuid"];
      label: string;
      target: components["schemas"]["CostTarget"];
      monthly_amount: components["schemas"]["Money"];
      /** @description Days of the period the charge covers. */
      covered_days: number;
      /** @description The prorated amount for the period. */
      total: components["schemas"]["Money"];
    };
    /** @description Model events of one model valued from their tokens at one band of the price table: its base rates, or one prompt-length tier. Each count is summed over the events, and each rate is the one applied, so the line's total can be checked by hand. */
    TokenCostLine: {
      model: string;
      /** @description The threshold of the price tier that priced these events, or `null` for the base rates. */
      prompt_tokens_over: number | null;
      events: number;
      /** @description Every input token summed, the cache counts included. */
      tokens_in: number;
      /** @description The cache reads summed, each part of `tokens_in`. */
      tokens_in_cache_read: number;
      /** @description The shorter-lived cache writes summed, each part of `tokens_in`. */
      tokens_in_cache_write: number;
      /** @description The longer-lived cache writes summed, each part of `tokens_in`. */
      tokens_in_cache_write_long: number;
      tokens_out: number;
      /** @description The price of a million uncached input tokens applied. */
      input_per_million: components["schemas"]["Money"];
      /** @description The price of a million output tokens applied. */
      output_per_million: components["schemas"]["Money"];
      /** @description The price of a million cache reads applied, or `null` when unset. */
      cache_read_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million shorter-lived cache writes applied, or `null` when unset. */
      cache_write_per_million: components["schemas"]["Money"] | null;
      /** @description The price of a million longer-lived cache writes applied, or `null` when unset. */
      cache_write_long_per_million: components["schemas"]["Money"] | null;
      /** @description `((tokens_in − the three cache counts) × input_per_million + each cache count × its rate + tokens_out × output_per_million) / 1,000,000`, rounded to the currency's minor units. A cache count of 0 adds nothing, whether its rate is set or not. */
      total: components["schemas"]["Money"];
    };
    /** @description Model events valued from their tokens at the price table, one line per model, as a calculation stored before `snapshot_version` 2 holds it. Its rates are per 1,000 tokens. */
    TokenCostLineV1: {
      model: string;
      events: number;
      tokens_in: number;
      tokens_out: number;
      /** @description The price of 1,000 input tokens used. */
      in_rate: components["schemas"]["Money"];
      /** @description The price of 1,000 output tokens used. */
      out_rate: components["schemas"]["Money"];
      total: components["schemas"]["Money"];
    };
    /** @description One agent's share of the cost. */
    AgentCostLine: {
      agent_id: components["schemas"]["Uuid"];
      agent_name: string;
      pass_through: components["schemas"]["Money"];
      token_valued: components["schemas"]["Money"];
      manual: components["schemas"]["Money"];
      total: components["schemas"]["Money"];
    };
    /** @description An agent-targeted line item that reaches no client. */
    UnattributedLineItem: {
      id: components["schemas"]["Uuid"];
      label: string;
      agent_id: components["schemas"]["Uuid"];
      agent_name: string;
    };
    /** @description A model whose events the price table could not value, for one reason. */
    UnpriceableModel: {
      model: string;
      events: number;
      reason: components["schemas"]["UnpriceableReason"] | (string & {});
    };
    /**
     * @description Why the price table could not value an event. `model_not_priced`: no entry matches its model. `cache_rate_missing`: the event has a cache count above 0, and the rates that price it leave that count's rate unset.
     * @enum {string}
     */
    UnpriceableReason: "model_not_priced" | "cache_rate_missing";
    /** @description Every way cost could be missing from the total. The attributed model events are partitioned: each is in exactly one of `billed_events`, `untokened_events`, `no_model_events`, `unpriceable_events` and `token_valued_events`. Billed is tested first, then no token counts (`untokened_events`), then no model (`no_model_events`), then the price table (`unpriceable_events`, else `token_valued_events`). The five sum to `model_events`. */
    CostCoverage: {
      /** @description The model events attributed to the client in the period. */
      model_events: number;
      /** @description Model events that carry their own `cost`, which always wins over the price table. */
      billed_events: number;
      /** @description Model events with no `cost` valued from their token counts at the price table. Their cost is an estimate. */
      token_valued_events: number;
      /** @description Model events with no `cost` and with token counts that the price table could not value: it holds no entry for their model, or the entry lacks a cache rate their counts need. They add nothing to the cost. Counts every one, listed in `unpriceable_models` or not. */
      unpriceable_events: number;
      /** @description The unpriceable events by model, one entry per model with the reason its events could not be valued. By event count, largest first, then by model compared by Unicode code point, then by reason. At most 100: `unpriceable_models_omitted` counts the rest. */
      unpriceable_models: components["schemas"]["UnpriceableModel"][];
      /** @description How many entries `unpriceable_models` leaves out, `0` when it lists every one. */
      unpriceable_models_omitted: number;
      /** @description Model events with no `cost`, with token counts, and with no `model`. They add nothing to the cost. */
      no_model_events: number;
      /** @description Model events with no `cost` and no token counts: `tokens_in` and `tokens_out` both `null`. They add nothing to the cost. */
      untokened_events: number;
      /** @description Events of another category attributed to the client that carry a `cost` or token counts. Only `model` events count toward cost, so these add nothing to it. Not part of `model_events`. */
      outside_model_events: number;
      /** @description By label compared by Unicode code point, then by `id`. At most 100: `unattributed_line_items_omitted` counts the rest. */
      unattributed_line_items: components["schemas"]["UnattributedLineItem"][];
      /** @description How many unattributed line items `unattributed_line_items` leaves out, `0` when it lists every one. */
      unattributed_line_items_omitted: number;
      /** @description Line items covering only part of the period, by `total`, largest first, then by `id`. At most 100: `partially_covered_line_items_omitted` counts the rest. */
      partially_covered_line_items: components["schemas"]["ManualCostLine"][];
      /** @description How many partly covering line items `partially_covered_line_items` leaves out, `0` when it lists every one. */
      partially_covered_line_items_omitted: number;
      prorated_through: components["schemas"]["Date"];
      /** @description Whether proration stopped before the end of the period because the period has not ended. */
      period_truncated: boolean;
    };
    /** @description Every way cost could be missing from the total, as a calculation stored before `snapshot_version` 2 records it. */
    CostCoverageV1: {
      /** @description Model events with no `cost`. */
      uncosted_model_events: number;
      /** @description Models on uncosted events that the price table does not price, by event count, largest first, then by model compared by Unicode code point. At most 100: `unpriceable_models_omitted` counts the rest. */
      unpriceable_models: {
        model: string;
        events: number;
      }[];
      /** @description How many unpriceable models `unpriceable_models` leaves out, `0` when it lists every one. `uncosted_model_events` counts the events of every one. */
      unpriceable_models_omitted: number;
      /** @description Uncosted model events valued from their tokens. */
      token_valued_events: number;
      /** @description By label compared by Unicode code point, then by `id`. At most 100: `unattributed_line_items_omitted` counts the rest. */
      unattributed_line_items: components["schemas"]["UnattributedLineItem"][];
      /** @description How many unattributed line items `unattributed_line_items` leaves out, `0` when it lists every one. */
      unattributed_line_items_omitted: number;
      /** @description Line items covering only part of the period, by `total`, largest first, then by `id`. At most 100: `partially_covered_line_items_omitted` counts the rest. */
      partially_covered_line_items: components["schemas"]["ManualCostLine"][];
      /** @description How many partly covering line items `partially_covered_line_items` leaves out, `0` when it lists every one. */
      partially_covered_line_items_omitted: number;
      prorated_through: components["schemas"]["Date"];
      /** @description Whether proration stopped before the end of the period because the period has not ended. */
      period_truncated: boolean;
    };
    /** @description A cost computation. */
    CostResult: {
      /** @description The sum of event `cost`. */
      pass_through: components["schemas"]["Money"];
      /** @description Uncosted model events valued at the price table. */
      token_valued: components["schemas"]["Money"];
      /** @description Cost line items, prorated. The sum covers every line item, listed or not. */
      manual: components["schemas"]["Money"];
      total: components["schemas"]["Money"];
      /** @description The cost line items reaching the client in the period, by `total`, largest first, then by `id`. At most 100: `manual_lines_omitted` counts the rest. */
      manual_lines: components["schemas"]["ManualCostLine"][];
      /** @description How many line items `manual_lines` leaves out, `0` when it lists every one. */
      manual_lines_omitted: number;
      /** @description One line for each model and band that valued an event: a model's base rates and each of its tiers are separate lines. At most 1,000, as the price table holds at most 200 models of at most five bands. By model compared case-insensitively, then by Unicode code point, then by `prompt_tokens_over`, the base rates first. */
      token_lines: components["schemas"]["TokenCostLine"][];
      /** @description Cost per agent, by `total`, largest first, then by `agent_id`. At most 100: `agent_lines_omitted` counts the rest. */
      agent_lines: components["schemas"]["AgentCostLine"][];
      /** @description How many agents `agent_lines` leaves out, `0` when it lists every one. */
      agent_lines_omitted: number;
      coverage: components["schemas"]["CostCoverage"];
    };
    /** @description A cost computation, as a calculation stored before `snapshot_version` 2 holds it. */
    CostResultV1: {
      /** @description The sum of event `cost`. */
      pass_through: components["schemas"]["Money"];
      /** @description Uncosted model events valued at the price table. */
      token_valued: components["schemas"]["Money"];
      /** @description Cost line items, prorated. The sum covers every line item, listed or not. */
      manual: components["schemas"]["Money"];
      total: components["schemas"]["Money"];
      /** @description The cost line items reaching the client in the period, by `total`, largest first, then by `id`. At most 100: `manual_lines_omitted` counts the rest. */
      manual_lines: components["schemas"]["ManualCostLine"][];
      /** @description How many line items `manual_lines` leaves out, `0` when it lists every one. */
      manual_lines_omitted: number;
      /** @description One line for each model the price table prices, so at most 200, as the price table holds at most 200 models. By `total`, largest first, then by model compared by Unicode code point. */
      token_lines: components["schemas"]["TokenCostLineV1"][];
      /** @description Cost per agent, by `total`, largest first, then by `agent_id`. At most 100: `agent_lines_omitted` counts the rest. */
      agent_lines: components["schemas"]["AgentCostLine"][];
      /** @description How many agents `agent_lines` leaves out, `0` when it lists every one. */
      agent_lines_omitted: number;
      coverage: components["schemas"]["CostCoverageV1"];
    };
    /** @description A client's value over a period. */
    ClientValue: {
      client_id: components["schemas"]["Uuid"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      period: components["schemas"]["Period"];
    } & components["schemas"]["ValueResult"];
    /** @description A client's operating cost over a period. */
    ClientCost: {
      client_id: components["schemas"]["Uuid"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      period: components["schemas"]["Period"];
    } & components["schemas"]["CostResult"];
    /** @description A client's ROI over a period: value and cost, composed and divided. */
    RoiResult: {
      client_id: components["schemas"]["Uuid"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      period: components["schemas"]["Period"];
      ratios: components["schemas"]["Ratios"];
      value: components["schemas"]["ValueResult"];
      cost: components["schemas"]["CostResult"];
    };
    /** @description A client's ROI over a period, as a calculation stored before `snapshot_version` 2 holds it. */
    RoiResultV1: {
      client_id: components["schemas"]["Uuid"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      period: components["schemas"]["Period"];
      ratios: components["schemas"]["Ratios"];
      value: components["schemas"]["ValueResult"];
      cost: components["schemas"]["CostResultV1"];
    };
    /** @description Pre-validation flags for a period, computed live and stored nowhere. */
    Anomalies: {
      client_id: components["schemas"]["Uuid"];
      period: components["schemas"]["Period"];
      /** @description The currency of `cost_spikes`. */
      currency: components["schemas"]["Currency"];
      /** @description The scale `cost` and `baseline` in `cost_spikes` are rounded to. */
      minor_units: components["schemas"]["MinorUnits"];
      /** @description Days in the period with no outcome events, ascending. */
      zero_outcome_days: components["schemas"]["Date"][];
      /** @description Ascending by date. */
      cost_spikes: {
        date: components["schemas"]["Date"];
        /** @description The day's cost, rounded to `minor_units`. */
        cost: components["schemas"]["Money"];
        /** @description The baseline the day is compared with, rounded to `minor_units`. The spike is judged on the unrounded figures, so a rounded `cost` near three times the rounded `baseline` can still be a spike. */
        baseline: components["schemas"]["Money"];
      }[];
      /** @description Outcome types no line item prices, by quantity, largest first, then by outcome type compared by Unicode code point. At most 100: `unmapped_outcome_types_omitted` counts the rest. */
      unmapped_outcome_types: {
        outcome_type: string;
        events: number;
        quantity: number;
      }[];
      /** @description How many unmapped outcome types `unmapped_outcome_types` leaves out, `0` when it lists every one. */
      unmapped_outcome_types_omitted: number;
    };
    /** @description An event as stored, with its agent's name and the client it counts toward. */
    AttributedEvent: {
      /** @description The event id: a 64-bit integer as a decimal string, because JavaScript numbers lose precision above 2^53. */
      id: string;
      timestamp: components["schemas"]["Instant"];
      agent_id: components["schemas"]["Uuid"];
      agent_name: string;
      category: components["schemas"]["EventCategory"] | (string & {});
      event_type: string;
      outcome_type: string | null;
      quantity: number;
      /** @description In the response's `currency`. */
      cost: components["schemas"]["Money"] | null;
      tokens_in: number | null;
      tokens_out: number | null;
      /** @description Input tokens read from a prompt cache, part of `tokens_in`; `null` when not sent. */
      tokens_in_cache_read: number | null;
      /** @description Input tokens written to the vendor's shorter-lived cache, part of `tokens_in`; `null` when not sent. */
      tokens_in_cache_write: number | null;
      /** @description Input tokens written to the vendor's longer-lived cache, part of `tokens_in`; `null` when not sent. */
      tokens_in_cache_write_long: number | null;
      model: string | null;
      /** @description The key the event carried, as stored: as sent to `POST /v1/events`, trimmed by a CSV import. `null` when it carried none, or only whitespace. */
      client_key: string | null;
      source: components["schemas"]["EventSource"] | (string & {});
      /** @description When the API stored the event. An imported or late event arrives after its `timestamp`, sometimes long after. */
      created_at: components["schemas"]["Instant"];
      /** @description The CSV import that wrote the event, or `null` when it was sent to `POST /v1/events`. */
      import_batch_id: components["schemas"]["Uuid"] | null;
      /** @description The client the event counts toward: the client whose key it carried, or, when it carried none, the one client its agent is assigned to. `null` when it counts toward no client: its key names none, or it carried no key and its agent is assigned to no client or to several. */
      client_id: components["schemas"]["Uuid"] | null;
      /** @description The name of the client in `client_id`, or `null` with it. */
      client_name: string | null;
      /** @description How the event's cost was, or would be, reached under the price table at the time of the read, whether or not the event is attributed. An event of a published calculation can therefore show a basis other than the one its snapshot froze. `null` for an event outside the `model` category that carries neither a cost nor token counts. */
      cost_basis: (components["schemas"]["CostBasis"] | (string & {})) | null;
    };
    /** @description The events behind a client's totals. The shared list envelope plus this list's own members. It is the one list that returns `total` on every request, and the one whose `page` and cursor are one offset with two spellings. */
    ClientEventList: {
      client_id: components["schemas"]["Uuid"];
      period: components["schemas"]["Period"];
      /** @description The currency of every `cost` in `data`, given once here. An event's stored `currency` is not exposed: it is always `null` or the workspace currency, because a mismatching event is refused. */
      currency: components["schemas"]["Currency"];
      /** @description The page requested, or `null` when the request used `cursor`. */
      page: number | null;
      /** @description Every event matching the filters, not only this page. */
      total: number;
      /** @description At most `limit`, in the requested order; ties break on the event id, descending. */
      data: components["schemas"]["AttributedEvent"][];
      has_more: boolean;
      /** @description Opaque. Encodes the offset after this page. */
      next_cursor: string | null;
    };
    /** @description The workspace's events: newest first by `timestamp`, then by id, unless `sort` asks for another order. */
    EventList: {
      /** @description The arrival limit this page was read under: the `as_of` sent, the cursor's, or the one issued. Send it on later requests to read the same events. */
      as_of: components["schemas"]["Instant"];
      /** @description The period sent. Both bounds are `null` when neither was sent. */
      period: components["schemas"]["Period"];
      /** @description The `client_id` filter, or `null` when none was sent. */
      client_id: components["schemas"]["Uuid"] | null;
      /** @description The currency of every `cost` in `data`, given once here. */
      currency: components["schemas"]["Currency"];
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every event matching the filters, up to 10,000, or `null` when the request did not send `page`. With `import_batch_id` it is exact, and may pass 10,000. */
      total: number | null;
      /** @description `true` when more than 10,000 events matched and `total` is 10,000; `false` when `total` is exact; `null` when the request did not send `page`. */
      total_capped: boolean | null;
      /** @description At most `limit`, in the requested order; ties break on the event id, descending. */
      data: components["schemas"]["AttributedEvent"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. It carries `as_of`. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description How many events a view of the workspace's events holds: in all, per day and per category. */
    EventSummary: {
      /** @description The arrival limit the counts were read under, as on the list. */
      as_of: components["schemas"]["Instant"];
      period: components["schemas"]["Period"];
      /** @description The `client_id` filter, or `null` when none was sent. */
      client_id: components["schemas"]["Uuid"] | null;
      /** @description Every event the view holds, counted exactly. Under the same parameters it equals the list's `total` whenever the list's `total_capped` is `false`. */
      total: number;
      /** @description One entry per 24 hours from `from`, ascending, zeros included. The last is shorter when the period is not a whole number of days. Empty when `from` equals `to`. */
      days: components["schemas"]["EventDayCount"][];
      /** @description One entry per category, in the order `session`, `task`, `model`, `outcome`, `exception`, zeros included. With `category` sent, the others are `0`. */
      categories: components["schemas"]["EventCategoryCount"][];
    };
    /** @description The events whose `timestamp` falls in one day of the period. */
    EventDayCount: {
      /** @description Where the day starts. It ends 24 hours later, or at the period's end. */
      start: components["schemas"]["Instant"];
      count: number;
    };
    /** @description The events of one category. */
    EventCategoryCount: {
      category: components["schemas"]["EventCategory"] | (string & {});
      count: number;
    };
    /** @description The workspace's events in the order the API stored them, newest first, then by id descending. */
    EventArrivalList: {
      /** @description The end of the arrival window, exclusive. Send it as the next poll's `since`. */
      as_of: components["schemas"]["Instant"];
      /** @description The start of the arrival window, inclusive, or `null` when none was sent. */
      since: components["schemas"]["Instant"] | null;
      /** @description The bounds sent. A bound not sent is `null`. */
      period: components["schemas"]["Period"];
      /** @description The `client_id` filter, or `null` when none was sent. */
      client_id: components["schemas"]["Uuid"] | null;
      /** @description The currency of every `cost` in `data`, given once here. */
      currency: components["schemas"]["Currency"];
      /** @description The matching events in the window, from `since` to `as_of`, up to 10,000; `null` without `since`. */
      count: number | null;
      /** @description `true` when more than 10,000 events matched and `count` is 10,000; `null` without `since`. */
      count_capped: boolean | null;
      /** @description At most `limit`, newest arrival first; ties break on the event id, descending. */
      data: components["schemas"]["AttributedEvent"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. It carries `as_of`. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description The validation checklist: the attestation recorded when the calculation was validated. All four checks are `false` until the calculation is validated. */
    Checklist: {
      coverage_confirmed: boolean;
      counts_spot_checked: boolean;
      costs_reviewed: boolean;
      unit_values_current: boolean;
      /** @description Free text, `""` when empty. */
      note: string;
    };
    /** @description The validation checklist, attesting that the figures were reviewed. All four checks must be `true`; an incomplete attestation is refused, not stored. */
    ChecklistInput: {
      /** @constant */
      coverage_confirmed: true;
      /** @constant */
      counts_spot_checked: true;
      /** @constant */
      costs_reviewed: true;
      /** @constant */
      unit_values_current: true;
      /** @description Free text, at most 2,000 characters. Absent or `null` is stored as `""`. */
      note?: string | null;
    };
    /** @description The ROI result frozen when the calculation was created, never rewritten. It is served with the field names it was stored with. A change to its shape increments `snapshot_version`, and this spec describes every version still stored: read `snapshot_version` first. Version 2 is the `RoiResult` shape, which every calculation created now stores. Version 1 is `RoiResultV1`, stored before the cost breakdown gained token lines per price tier and the coverage partition: its token rates are per 1,000 tokens, and its coverage counts `uncosted_model_events`. Every list is stored whole. When served, each list the live ROI read limits is put in the same order and limited the same way, and its count of omitted entries is added beside it, so a snapshot and a live read of the same data match. The frozen totals cover every entry. A later `snapshot_version` may be served without a new API version, as a new enum value may: a client must not fail on a version it does not know, and can rely only on `snapshot_version` in such a snapshot. */
    CalculationSnapshot:
      | components["schemas"]["CalculationSnapshotV1"]
      | components["schemas"]["CalculationSnapshotV2"];
    /** @description A calculation snapshot stored before `snapshot_version` 2. */
    CalculationSnapshotV1: {
      /** @constant */
      snapshot_version: 1;
    } & components["schemas"]["RoiResultV1"];
    /** @description A calculation snapshot in the current `RoiResult` shape. */
    CalculationSnapshotV2: {
      /** @constant */
      snapshot_version: 2;
    } & components["schemas"]["RoiResult"];
    /** @description A calculation: a client's ROI for one ended period, frozen for validation and publication. */
    Calculation: {
      id: components["schemas"]["Uuid"];
      client_id: components["schemas"]["Uuid"];
      state: components["schemas"]["CalculationState"] | (string & {});
      period: components["schemas"]["Period"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      /** @description `null` when the client had no active value model. */
      value_total: components["schemas"]["Money"] | null;
      cost_total: components["schemas"]["Money"];
      ratios: components["schemas"]["Ratios"];
      checklist: components["schemas"]["Checklist"];
      created_at: components["schemas"]["Instant"];
      validated_at: components["schemas"]["Instant"] | null;
      published_at: components["schemas"]["Instant"] | null;
      snapshot: components["schemas"]["CalculationSnapshot"];
    };
    /** @description A calculation as the lists return it: without `snapshot`, with `is_current`, the client's name and the number of coverage findings. */
    CalculationSummary: {
      id: components["schemas"]["Uuid"];
      client_id: components["schemas"]["Uuid"];
      /** @description The client's name as its record holds it now. */
      client_name: string;
      state: components["schemas"]["CalculationState"] | (string & {});
      period: components["schemas"]["Period"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      /** @description `null` when the client had no active value model. */
      value_total: components["schemas"]["Money"] | null;
      cost_total: components["schemas"]["Money"];
      ratios: components["schemas"]["Ratios"];
      checklist: components["schemas"]["Checklist"];
      created_at: components["schemas"]["Instant"];
      validated_at: components["schemas"]["Instant"] | null;
      published_at: components["schemas"]["Instant"] | null;
      /** @description Whether this is the figure for its period: the latest publication covering it. `null` when the calculation is not published. */
      is_current: boolean | null;
      /** @description How many coverage findings the calculation's frozen figures hold: the disclosures a report composed from it would list, including those a report leaves out of the shared copy by default. When the client had no value model for the period, the findings about value count as one, `no_value_model`. A report keeps the disclosures it was composed with, so a report composed earlier can list a different set, more or fewer than this count. */
      coverage_findings: number;
    };
    CalculationCreate: {
      /** @description The ended period to freeze. Digits below a microsecond are dropped from each bound before any check, because storage keeps no finer. A bound before `1900-01-01T00:00:00Z` is refused with `out_of_range` at its own pointer. `from` must be before `to`: a period with `from` at or after `to` holds no instant, and is refused with `out_of_range` at `/period/from`. `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` at `/period`. `to` must be at or before the start of the current UTC day, and after the client's first recorded activity; either failure is refused with `out_of_range` at `/period/to`. A client with no recorded events or charges at all is refused with `out_of_range` at `/period`, because no period can succeed. */
      period: components["schemas"]["PeriodInput"];
    };
    /** @description One coverage finding as it appears on a report. */
    Disclosure: {
      kind: components["schemas"]["DisclosureKind"] | (string & {});
      /** @description The facts a caller needs to write the sentence for this finding. Its members depend on `kind`, as `DisclosureKind` lists. */
      facts: Record<string, unknown>;
      /** @description Whether the finding goes out on the shared report. */
      included: boolean;
      /** @description The owner's own wording. `null` means use the default sentence, which `""` would not. */
      text: string | null;
    };
    DisclosureEdit: {
      /** @description Names one of the report's stored findings, spelled as a read returns it. A kind that is not one of them is refused with `invalid_value` at `/disclosures/<index>/kind`. */
      kind: components["schemas"]["DisclosureKind"];
      included: boolean;
      /** @description At most 500 characters. `null` restores the default sentence. */
      text?: string | null;
    };
    /** @description A report: the editorial layer over a published calculation. */
    Report: {
      id: components["schemas"]["Uuid"];
      calculation_id: components["schemas"]["Uuid"];
      /** @description The client of the report's calculation. */
      client_id: components["schemas"]["Uuid"];
      /** @description The client's name as its record holds it now, so renaming the client renames it on every report. The recipient sees `letterhead_client_name` instead. */
      client_name: string;
      /** @description The period of the report's calculation. */
      period: components["schemas"]["Period"];
      state: components["schemas"]["ReportState"] | (string & {});
      /** @description Free text, as the recipient sees it: the letterhead's "For" line. It starts as the client's name and may differ from it. */
      letterhead_client_name: string;
      /** @description Free text, as the recipient sees it: the letterhead's "From" line. It starts as the workspace's name and may differ from it. */
      letterhead_workspace_name: string;
      /** @description Free text, `""` when empty. */
      note: string;
      /** @description In the order the calculation's coverage produced them. At most 13: each kind appears at most once, and `no_value_model` never appears beside the six findings about value it replaces. */
      disclosures: components["schemas"]["Disclosure"][];
      /** @description The link token, once shared. `null` before the report is shared. */
      share_token: string | null;
      shared_at: components["schemas"]["Instant"] | null;
      revoked_at: components["schemas"]["Instant"] | null;
      first_viewed_at: components["schemas"]["Instant"] | null;
      last_viewed_at: components["schemas"]["Instant"] | null;
      created_at: components["schemas"]["Instant"];
    };
    /** @description A report as the list returns it: without `disclosures`. Read the report for its findings. */
    ReportSummary: {
      id: components["schemas"]["Uuid"];
      calculation_id: components["schemas"]["Uuid"];
      /** @description The client of the report's calculation. */
      client_id: components["schemas"]["Uuid"];
      /** @description The client's name as its record holds it now, so renaming the client renames it on every report. The recipient sees `letterhead_client_name` instead. */
      client_name: string;
      /** @description The period of the report's calculation. */
      period: components["schemas"]["Period"];
      state: components["schemas"]["ReportState"] | (string & {});
      /** @description Free text, as the recipient sees it: the letterhead's "For" line. It starts as the client's name and may differ from it. */
      letterhead_client_name: string;
      /** @description Free text, as the recipient sees it: the letterhead's "From" line. It starts as the workspace's name and may differ from it. */
      letterhead_workspace_name: string;
      /** @description Free text, `""` when empty. */
      note: string;
      /** @description The link token, once shared. `null` before the report is shared. */
      share_token: string | null;
      shared_at: components["schemas"]["Instant"] | null;
      revoked_at: components["schemas"]["Instant"] | null;
      first_viewed_at: components["schemas"]["Instant"] | null;
      last_viewed_at: components["schemas"]["Instant"] | null;
      created_at: components["schemas"]["Instant"];
    };
    /** @description A report with its recipient preview, as the single read returns it. */
    ReportWithPreview: components["schemas"]["Report"] & {
      /** @description Exactly what `GET /report` would return. `null` when the preview cannot be rendered. */
      preview: components["schemas"]["PublicReport"] | null;
    };
    /** @description A JSON Merge Patch (RFC 7396). An array replaces the stored array whole. A shared report is refused with `report_shared`. */
    ReportPatch: {
      /** @description Free text, 1 to 200 characters counted in Unicode code points, padding included. Not trimmed: the value is stored as sent. Blank after trimming white space is `required`, and longer than 200 characters is `too_long`. */
      letterhead_client_name?: string;
      /** @description Free text, 1 to 200 characters counted in Unicode code points, padding included. Not trimmed: the value is stored as sent. Blank after trimming white space is `required`, and longer than 200 characters is `too_long`. */
      letterhead_workspace_name?: string;
      /** @description Free text, at most 2,000 characters. `null` clears it to `""`. */
      note?: string | null;
      /** @description Replaces the editorial state of every finding. It must name each stored finding exactly once: a missing one is `required`, an unknown one `invalid_value`, a repeated one `duplicate`. At most 50: a longer array is refused at its 51st element with one `too_many` at `/disclosures`. */
      disclosures?: components["schemas"]["DisclosureEdit"][];
    };
    /** @description A shared report as its recipient reads it. */
    PublicReport: {
      client_name: string;
      workspace_name: string;
      /** @description Free text, `""` when empty. */
      note: string;
      /** @description The included findings only, in report order. At most 13: each kind appears at most once, and `no_value_model` never appears beside the six findings about value it replaces. */
      disclosures: components["schemas"]["Disclosure"][];
      period: components["schemas"]["Period"];
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      /** @description The calculation's snapshot, narrowed to what a recipient sees. */
      snapshot: {
        /**
         * @description The version of the calculation snapshot this was narrowed from. The members here are the same in both versions. A later version may be served without a new API version: a client must not fail on a version it does not know.
         * @enum {integer}
         */
        snapshot_version: 1 | 2 | (number & {});
        currency: components["schemas"]["Currency"];
        minor_units: components["schemas"]["MinorUnits"];
        period: components["schemas"]["Period"];
        ratios: components["schemas"]["Ratios"];
        value: {
          value_model: {
            name: string;
            version: number;
          } | null;
          lines: components["schemas"]["ValueLine"][];
          total: components["schemas"]["Money"] | null;
        };
        cost: {
          pass_through: components["schemas"]["Money"];
          token_valued: components["schemas"]["Money"];
          manual: components["schemas"]["Money"];
          total: components["schemas"]["Money"];
        };
      };
      /** @description The client's abutting prior published period. */
      compared_to: {
        period: components["schemas"]["Period"];
        value_total: components["schemas"]["Money"] | null;
        cost_total: components["schemas"]["Money"];
        roi: components["schemas"]["Ratio"] | null;
      } | null;
    };
    /** @description One client's published figure for the month. `reason` is `null` exactly when the client is counted in the totals. */
    PortfolioClient: {
      client_id: components["schemas"]["Uuid"];
      name: string;
      status: components["schemas"]["ClientStatus"] | (string & {});
      renewal_date: components["schemas"]["Date"] | null;
      value_total: components["schemas"]["Money"] | null;
      cost_total: components["schemas"]["Money"] | null;
      roi: components["schemas"]["Ratio"] | null;
      reason:
        | (components["schemas"]["PortfolioExclusionReason"] | (string & {}))
        | null;
    };
    /** @description What the counted clients' calculations for the month record about cost they could not see or estimated: the same calculations the totals sum. */
    DashboardCostCoverage: {
      /** @description Model events valued from their token counts at the price table, so estimated, summed over the counted clients' calculations. */
      token_valued_events: number;
      /** @description Models whose events the price table could not value, grouped across the calculations by model compared case-insensitively after trimming, whatever the reason, with their events summed. By `events`, largest first, then by model compared by Unicode code point. At most 100: `unpriceable_models_omitted` counts the rest. */
      unpriceable_models: {
        model: string;
        events: number;
      }[];
      /** @description How many models `unpriceable_models` leaves out, `0` when it lists every one. */
      unpriceable_models_omitted: number;
      /** @description The events of every unpriceable model, listed or not. */
      unpriceable_events: number;
      /** @description Model events with no cost and either no token counts or no model, which add nothing to the cost. Only calculations counted in `recorded` record them. */
      uncosted_events: number;
      /** @description Events outside the `model` category that carried a cost or token counts, which never count toward cost. Only calculations counted in `recorded` record them. */
      outside_model_events: number;
      /** @description How many of the `counted` clients' calculations record `uncosted_events` and `outside_model_events`. A calculation whose snapshot is at `snapshot_version` 1 records neither. Each of its model events with no cost is in exactly one of two places, token counts or not: in `token_valued_events` when the price table held its model, where an event with no token counts adds 0 to the cost, and otherwise in `unpriceable_models` and `unpriceable_events`, where an event with no model is listed under the model `""`. */
      recorded: number;
    };
    /** @description The workspace's published figures for one month. `GET /v1/dashboard`, which returns it, and `GET /v1/dashboard/renewals` are expected to change shape before `/v1` is declared stable. */
    Dashboard: {
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      period: components["schemas"]["Period"];
      /** @description Whether the month has ended. */
      period_ended: boolean;
      latest_published_month: components["schemas"]["Month"] | null;
      /** @description The sum of the counted clients' value totals, added as decimals. It equals the `total` of every `value_by_outcome` entry plus `value_by_outcome_omitted_total`, for figures of up to 15 significant digits. */
      value_total: components["schemas"]["Money"];
      cost_total: components["schemas"]["Money"];
      ratios: components["schemas"]["Ratios"];
      /** @description Clients counted in the totals. */
      counted: number;
      /** @description In the requested sort order; clients with no value for the sort key last, then by name, then by id. At most 1,000: `clients_omitted` counts the rest. */
      clients: components["schemas"]["PortfolioClient"][];
      /** @description How many clients `clients` leaves out, `0` when it lists every one. `counted` and the totals cover every client. */
      clients_omitted: number;
      /** @description The five counted clients with the highest `value_total`, largest first, then by `client_id`, chosen from every client whether or not `clients` lists it, and whatever `sort` and `dir` say. Fewer than five when fewer are counted. Each entry has the shape of a `clients` entry, with a `value_total` and a `reason` of `null`. */
      top_clients: components["schemas"]["PortfolioClient"][];
      cost_components: {
        pass_through: components["schemas"]["Money"];
        token_valued: components["schemas"]["Money"];
        manual: components["schemas"]["Money"];
      };
      /** @description Value by priced outcome type across the counted clients, by `total`, largest first, then by outcome type compared by Unicode code point. An outcome type is grouped ignoring case and surrounding spaces, with its value and events summed across spellings. At most 100: `value_by_outcome_omitted` counts the rest. */
      value_by_outcome: {
        outcome_type: string;
        label: string;
        total: components["schemas"]["Money"];
        events: number;
      }[];
      /** @description How many outcome types `value_by_outcome` leaves out, `0` when it lists every one. `value_total` covers every one. */
      value_by_outcome_omitted: number;
      /** @description The value of the outcome types `value_by_outcome` leaves out, `0` when it lists every one. The `total` of every listed entry plus this equals `value_total` exactly, as decimals, for figures of up to 15 significant digits, so a chart can show the rest as one share without adding money itself. */
      value_by_outcome_omitted_total: components["schemas"]["Money"];
      /** @description The five agents with the highest cost across the counted clients' figures, by `total`, largest first, then by `agent_id`. An agent serving several clients is one entry, with its cost summed across them. Only a figure that records cost per agent contributes: `agent_costs_recorded` says how many do. Fewer than five when fewer agents appear in those figures. */
      agent_costs: components["schemas"]["AgentCostLine"][];
      /** @description How many counted clients have a figure that records cost per agent. A figure records cost per agent even when no agent has any cost. Compare it with `counted`. When it is lower, some figures were published before the API recorded cost per agent, and they never gain it, so `agent_costs` ranks agents over only part of `cost_total`. */
      agent_costs_recorded: number;
      /** @description Unpriced outcome types across the counted clients' figures, by event count, largest first, then by outcome type compared by Unicode code point. An outcome type is grouped ignoring case and surrounding spaces, with its events summed across spellings. At most 100: `unpriced_outcome_types_omitted` counts the rest. */
      unpriced_outcome_types: {
        outcome_type: string;
        events: number;
      }[];
      /** @description How many unpriced outcome types `unpriced_outcome_types` leaves out, `0` when it lists every one. */
      unpriced_outcome_types_omitted: number;
      /** @description Charges on agents serving several clients or none, which reach no client, by `total`, largest first, then by label compared by Unicode code point, then by `id`. At most 100: `unallocated_charges_omitted` counts the rest. */
      unallocated_charges: {
        id: components["schemas"]["Uuid"];
        label: string;
        agent_id: components["schemas"]["Uuid"];
        agent_name: string;
        total: components["schemas"]["Money"];
      }[];
      /** @description How many charges `unallocated_charges` leaves out, `0` when it lists every one. */
      unallocated_charges_omitted: number;
      cost_coverage: components["schemas"]["DashboardCostCoverage"];
      onboarding: {
        has_client: boolean;
        has_assigned_agent: boolean;
        has_priced_outcomes: boolean;
        has_events: boolean;
        has_published: boolean;
      };
    };
    /** @description A client's renewal readiness, from its latest published figures. `health` and `unavailable` are never both set. */
    Renewal: {
      client_id: components["schemas"]["Uuid"];
      name: string;
      /** @description For a client with a `renewal_term`, the next renewal on or after the list's `today`. Otherwise the date as set, which may be before `today`. */
      renewal_date: components["schemas"]["Date"];
      /** @description How often the renewal recurs. `null` when the client has no term. */
      renewal_term:
        | (components["schemas"]["RenewalTerm"] | (string & {}))
        | null;
      roi: components["schemas"]["Ratio"] | null;
      /** @description The client's latest published period. `null` when it has none. */
      period: components["schemas"]["Period"] | null;
      /** @description The published calculation `roi` and `period` come from. `null` exactly when `period` is. */
      calculation_id: components["schemas"]["Uuid"] | null;
      health: {
        direction: components["schemas"]["HealthDirection"] | (string & {});
        /** @description The change in percentage points, one decimal place. */
        delta_points: number;
        current_roi: components["schemas"]["Ratio"];
        prior_roi: components["schemas"]["Ratio"];
      } | null;
      unavailable:
        | (components["schemas"]["HealthUnavailable"] | (string & {}))
        | null;
      prior_period: components["schemas"]["Month"] | null;
    };
    /** @description An API key. The secret is never returned after creation. */
    ApiKey: {
      id: components["schemas"]["Uuid"];
      /** @description Free text. */
      name: string;
      /** @description `aia_` plus the key-id: the first 12 characters of the token, so an owner can match a leaked token to its key. */
      prefix: string;
      /** @description In the order `ingest`, `read`, `write`. */
      scopes: (components["schemas"]["Scope"] | (string & {}))[];
      created_at: components["schemas"]["Instant"];
      /** @description Accurate to 60 seconds. */
      last_used_at: components["schemas"]["Instant"] | null;
      revoked_at: components["schemas"]["Instant"] | null;
    };
    /** @description A newly created key, with the complete bearer value. `token` appears in this one response and nowhere else. */
    ApiKeyWithToken: components["schemas"]["ApiKey"] & {
      /** @description The complete bearer value: `aia_`, the 8-character key-id, and the 43-character secret. */
      token: string;
    };
    ApiKeyCreate: {
      /** @description Free text, 1 to 100 characters after trimming white space (the Unicode `White_Space` property) from both ends. The trimmed name is stored. Blank after trimming is `required`, and longer than 100 characters after trimming is `too_long`. The trimmed name must not contain a control character (Unicode category Cc), a line separator (U+2028), a paragraph separator (U+2029), a bidirectional embedding, override or isolate control (U+202A to U+202E, U+2066 to U+2069), or a byte order mark (U+FEFF): `invalid_format`. The first three keep a name on one line; the bidirectional controls and the byte order mark keep the name a reader sees the same as the name stored. The zero-width joiner and non-joiner (U+200D, U+200C) are allowed. `pattern` states the character rule exactly, padding included: white space at either end may hold a tab or a line break, because trimming removes it. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 100 would refuse a padded name the server accepts. */
      name: string;
      /** @description 1 to 3 scopes. A repeated value is refused with `duplicate`, an unknown one with `invalid_value`. */
      scopes: components["schemas"]["Scope"][];
    };
    /** @description A canonical event. A problem with one event rejects that event only, as row errors; an unknown member is such a problem. `category` outside `EventCategory` is refused with `invalid_value`. `currency` is not part of the deduplication hash. */
    EventInput: {
      /** @description An optional sender-chosen id. A repeat within the workspace is a duplicate. The SDKs generate one per event. At most 200 characters, counted as sent; more is refused with `too_long`. */
      event_id?: string | null;
      /** @description When the event happened. At most 24 hours in the future. */
      timestamp: components["schemas"]["InstantInput"];
      /** @description The agent that acted. An agent not seen before is created. 1 to 200 characters, counted as sent; more is refused with `too_long`. */
      agent_key: string;
      /** @description The client the event belongs to. Required on a `model` or `outcome` event whose agent is assigned to two or more clients; without it the row is refused with `client_key_required`. A key of white space only counts as no key. At most 200 characters, counted as sent; more is refused with `too_long`. */
      client_key?: string | null;
      category: components["schemas"]["EventCategory"];
      /** @description What the agent did. 1 to 200 characters, counted as sent; more is refused with `too_long`. */
      event_type: string;
      /** @description Required when `category` is `outcome`. At most 200 characters, counted as sent; more is refused with `too_long`, whatever the `category`. */
      outcome_type?: string | null;
      /** @description Absent, `null` or `0` means 1. Its magnitude is below 10,000,000,000. */
      quantity?: number | null;
      /** @description In `currency`, or the workspace currency. Its magnitude is below 100,000,000, with at most 6 decimal places; more is refused with `too_precise`. May be negative: a vendor credit. */
      cost?: components["schemas"]["Money"] | null;
      /** @description Every input token, cached or not. A negative count is refused with `out_of_range`. It must be at least the sum of the three cache counts, which are parts of it; less is refused with `out_of_range`. The rest of it is uncached input. */
      tokens_in?: number | null;
      /** @description A negative count is refused with `out_of_range`. */
      tokens_out?: number | null;
      /** @description Input tokens read from a prompt cache. Part of `tokens_in`, not added to it; absent or `null` means 0. A negative count is refused with `out_of_range`. A count sent without `tokens_in`, 0 included, refuses `tokens_in` with `required`. */
      tokens_in_cache_read?: number | null;
      /** @description Input tokens written to the vendor's shorter-lived cache, such as a 5-minute or 30-minute cache. Part of `tokens_in`, not added to it; absent or `null` means 0. A negative count is refused with `out_of_range`. A count sent without `tokens_in`, 0 included, refuses `tokens_in` with `required`. */
      tokens_in_cache_write?: number | null;
      /** @description Input tokens written to the vendor's longer-lived cache, such as a 1-hour or 12-hour cache. Part of `tokens_in`, not added to it; absent or `null` means 0. A negative count is refused with `out_of_range`. A count sent without `tokens_in`, 0 included, refuses `tokens_in` with `required`. */
      tokens_in_cache_write_long?: number | null;
      /** @description The model the agent invoked. The price table is keyed by it. At most 200 characters, counted as sent; more is refused with `too_long`. */
      model?: string | null;
      /** @description The currency of `cost`. Absent means the workspace currency. A different currency is refused with `currency_mismatch`, never converted. */
      currency?: components["schemas"]["Currency"] | null;
      /** @description Free-form. Any members, at most 8 KB serialised; more is refused with `too_large`. A repeated member name is refused with `duplicate`. */
      metadata?: Record<string, unknown> | null;
    };
    EventBatch: {
      /** @description 1 to 500 events. More than 500 is `413` `payload_too_large`. */
      events: components["schemas"]["EventInput"][];
    };
    /** @description One problem with a rejected ingest row. A row with several problems has one entry for each, all carrying its `index`; its `pointer` locates the problem, so it starts `/events/<index>`. */
    IngestRowError: {
      /** @description The zero-based position of the row in `events`. */
      index: number;
      code: components["schemas"]["FieldErrorCode"] | (string & {});
      /**
       * @description An RFC 6901 JSON Pointer, absolute within the request body.
       * @example /events/3/timestamp
       */
      pointer: string;
      detail: string;
    };
    /** @description The outcome of an ingest batch. Partial acceptance is a success. */
    IngestResult: {
      /** @description Rows stored. */
      accepted: number;
      /** @description Rows already stored, by `event_id` or content hash. */
      duplicates: number;
      /** @description Rows refused, counted once each however many problems they have, and however many of their entries `errors` holds. Each has at least one entry in `errors` unless `errors_truncated` is `true`. `accepted`, `duplicates` and `rejected` sum to the batch's length. */
      rejected: number;
      /** @description One entry per problem, ascending by `index` whichever check rejected the row. A row's entries are contiguous, in the order the row's checks run: first whether the row is a JSON object, then its shape (unknown, mistyped and repeated members, excess decimal places and malformed timestamps, in the order they appear in the row), then the field rules in field order, then the attribution guard. A row that fails one check is not checked by the later ones. At most 20 entries per row; a row with more keeps its first 20. The whole list is also at most 1,000,000 bytes, counted as the array is written in the response, brackets and commas included. Within that limit, each rejected row's first entry is kept in preference to any row's later entries. The first entries are taken in `index` order, and one that does not fit in the space left is skipped. The later entries of the rows that kept their first are then taken in order, and the first that does not fit ends them. The list stays in `index` order. So the entries kept for a row are always its first ones, and a rejected row has none only when its first entry did not fit. Either limit sets `errors_truncated`. `[]` when no row was rejected. */
      errors: components["schemas"]["IngestRowError"][];
      /** @description Whether `errors` omits any problem: a rejected row had more than 20, or the 1,000,000-byte limit left entries out. The counts always cover the whole batch. */
      errors_truncated: boolean;
    };
    /** @description How a CSV file maps onto canonical events. Each row's mapped values are held to the rules of `EventInput`. A `cost` with more than 6 decimal places is refused with `too_precise`, as on ingest. A `quantity` or `cost` cell must be a decimal number, `^[+-]?[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?$` after trimming, and a token count cell, `tokens_in`, `tokens_out` or a cache count, an integer, `^[+-]?[0-9]+$`; anything else, hexadecimal, underscores, `Inf` and `NaN` included, is refused with `invalid_format`. An empty cell is not provided. An empty `currency` cell declares no currency. An `event_id`, `agent_key`, `client_key`, `event_type`, `outcome_type` or `model` value holds at most 200 characters, as on ingest. A cell is counted after trimming, and a constant as given. A longer value refuses its row with `too_long` at its column, or with a `null` column for a constant. A cell bound to `event_id`, `agent_key`, `client_key`, `category`, `event_type`, `outcome_type` or `model` that is not valid UTF-8 refuses its row with `invalid_format` at its column, as one holding U+0000 does. */
    ImportMapping: {
      /** @description Canonical field name to the file's column name. `timestamp`, `agent_key`, `event_type` and `category` must each be bound here or in `constants`. A column name is at most 256 bytes of UTF-8; a longer one is refused with `too_long` at its member. `maxLength` counts characters, so the server's byte limit is the tighter. */
      columns?: {
        [key: string]: string;
      };
      /** @description Canonical field name to a value used for every row. `timestamp` and `event_id` cannot be constants. A field cannot be bound in both maps. A constant for `agent_key`, `client_key`, `event_type`, `outcome_type` or `model` holds at most 200 characters, counted as sent; a longer one refuses every row with `too_long`. */
      constants?: {
        [key: string]: string;
      };
      /**
       * @description An IANA zone for timestamps without an offset. Default `UTC`. `Local` is refused.
       * @default UTC
       * @example Asia/Tokyo
       */
      timezone?: string;
      /**
       * @description The field delimiter. Default `,`.
       * @default ,
       * @enum {string}
       */
      delimiter?: "," | ";" | "\t";
    };
    /** @description Two parts, in this order: `mapping`, then `file`. The server reads them in that order and never buffers the file whole. A request-level problem in this body is located by `part` (see `FieldError`): a mapping member by `part` `mapping` and a `pointer` into the mapping, such as `/columns/client_key`; a mapped column absent from the file header by `part` `file` and that `column`; a missing or misordered part by `part` alone. A part after `file` is refused with `unknown_field` on that part, and a `mapping` part over 65,536 bytes with `too_large`. A header that names a column more than once is refused with `duplicate` on `part` `file` and that `column`, one entry per repeated name in the order each first repeats, before any `required` entry for a mapped column the header lacks. Names compare exactly, untrimmed, so `Bot` and `Bot ` are two columns. Blank header cells may repeat unless the mapping binds the blank name. */
    ImportUpload: {
      mapping: components["schemas"]["ImportMapping"];
      /** @description The CSV file, with a header row. At most 250,000 data rows. Each header name is at most 256 bytes of UTF-8; a longer one is refused with `too_long` on `part` `file`, located by its position in the `detail` and carrying no `column`, before any repeated-name or missing-column check. A header name that is not valid UTF-8 is accepted, but the mapping cannot bind it, and the response writes each such byte as U+FFFD wherever it names the column. The part's file name is stored with the import, so one that is not valid UTF-8 is refused with `invalid_format` on `part` `file`, as one holding U+0000 is. A file name of more than 255 characters, counted as Unicode code points after a directory part separated by `/` is dropped, is refused with `too_long` on `part` `file`. A backslash is not a separator: `C:\ops\august.csv` is counted and stored whole. */
      file: string;
    };
    /** @description One problem with a rejected CSV row. A row with several problems has one entry for each, all carrying its `row`. */
    ImportRowError: {
      /** @description The one-based line number in the file, counting the header. */
      row: number;
      /** @description The file's column the problem is in. `null` when the value came from a constant or the problem has no column. */
      column: string | null;
      code: components["schemas"]["FieldErrorCode"] | (string & {});
      detail: string;
    };
    /** @description A mapped event as commit would store it. Every field is present; an unset one is `null`. */
    PreviewEvent: {
      event_id: string | null;
      timestamp: components["schemas"]["Instant"];
      agent_key: string;
      client_key: string | null;
      category: components["schemas"]["EventCategory"] | (string & {});
      event_type: string;
      outcome_type: string | null;
      quantity: number;
      cost: components["schemas"]["Money"] | null;
      tokens_in: number | null;
      tokens_out: number | null;
      tokens_in_cache_read: number | null;
      tokens_in_cache_write: number | null;
      tokens_in_cache_write_long: number | null;
      model: string | null;
      currency: components["schemas"]["Currency"] | null;
      metadata: Record<string, unknown> | null;
    };
    /** @description One of the first 20 data rows. A valid row has its `event` and `errors` `[]`; a rejected row has `event` `null` and 1 to 16 `errors`. */
    PreviewRow: {
      /** @description The one-based line number, counting the header. */
      row: number;
      event: components["schemas"]["PreviewEvent"] | null;
      /** @description The row's problems, in the order the row's entries take in the response's `errors`. `[]` for a valid row. At most 16: one for each field a mapping can bind. */
      errors: components["schemas"]["ImportRowError"][];
    };
    /** @description What committing the file would do. Nothing is written. */
    ImportPreview: {
      total_rows: number;
      valid: number;
      /** @description Rows the file would reject, counted once each however many problems they have. */
      rejected: number;
      /** @description The first 20 data rows, in file order, broken rows included. */
      preview: components["schemas"]["PreviewRow"][];
      /** @description One entry per problem, ascending by `row`. A row's entries follow the order its checks run: first whether the record can be read as CSV, then each field's cell and rules in field order, then the attribution guard. A row that fails one check is not checked by the later ones. At most 1,000 in all: the first 1,000 in that order, which may end partway through a row. A CSV row has at most 16 entries, one for each field a mapping can bind. */
      errors: components["schemas"]["ImportRowError"][];
      /** @description Whether `errors` omits any problem because of the 1,000 cap. The counts always cover the whole file. */
      errors_truncated: boolean;
      /** @description The first 100 columns the mapping does not bind, in the header's order, left to right. A blank header cell is a column too, listed as `""`. `ignored_columns_omitted` counts the rest. */
      ignored_columns: string[];
      /** @description How many columns the mapping does not bind beyond the 100 in `ignored_columns`. `0` when the list is complete. */
      ignored_columns_omitted: number;
      /** @description Set when the file has timestamps without an offset and the last import used a different timezone, so re-imported rows would not deduplicate. Human text. */
      timezone_warning: string | null;
    };
    /** @description The outcome of a CSV import. Partial acceptance is a success. */
    ImportResult: {
      import_batch_id: components["schemas"]["Uuid"];
      accepted: number;
      duplicates: number;
      /** @description Rows rejected, counted once each however many problems they have. */
      rejected: number;
      /** @description As on the preview: one entry per problem, by `row`, at most 1,000 in all. `[]` when no row was rejected. */
      errors: components["schemas"]["ImportRowError"][];
      /** @description Whether `errors` omits any problem, as on the preview. */
      errors_truncated: boolean;
    };
    /** @description One CSV import and its counts. `total_rows` is `accepted` plus `duplicates` plus `rejected`. */
    ImportSummary: {
      id: components["schemas"]["Uuid"];
      /** @description The file part's file name, without a directory part separated by `/`: a part named `exports/august.csv` is stored as `august.csv`. A backslash is not a separator, so `C:\ops\august.csv` is stored whole. `""` when the file part named none. */
      filename: string;
      /** @description The file's data rows, not counting the header. */
      total_rows: number;
      /** @description The events this import wrote, counted when the import is read: the `import_batch_id` of each is the import's `id`. */
      accepted: number;
      /** @description `total_rows` less `rejected` and `accepted`. At the commit, these are the valid rows that wrote no event: an event with the same `event_id`, or the same content hash, was already stored, or an earlier row of the same file had the same `event_id`. Identical rows of one file without an `event_id` are each written, so they are not counted here. */
      duplicates: number;
      /** @description Rows refused, counted once each however many problems they had. */
      rejected: number;
      created_at: components["schemas"]["Instant"];
    };
    /** @description One CSV import, its counts and the mapping it ran with. */
    Import: {
      id: components["schemas"]["Uuid"];
      /** @description The file part's file name, without a directory part separated by `/`: a part named `exports/august.csv` is stored as `august.csv`. A backslash is not a separator, so `C:\ops\august.csv` is stored whole. `""` when the file part named none. */
      filename: string;
      /** @description The file's data rows, not counting the header. */
      total_rows: number;
      /** @description The events this import wrote, counted when the import is read: the `import_batch_id` of each is the import's `id`. */
      accepted: number;
      /** @description `total_rows` less `rejected` and `accepted`. At the commit, these are the valid rows that wrote no event: an event with the same `event_id`, or the same content hash, was already stored, or an earlier row of the same file had the same `event_id`. Identical rows of one file without an `event_id` are each written, so they are not counted here. */
      duplicates: number;
      /** @description Rows refused, counted once each however many problems they had. */
      rejected: number;
      created_at: components["schemas"]["Instant"];
      mapping: components["schemas"]["AppliedImportMapping"];
    };
    /** @description The mapping an import ran with, with every member present: a member the import did not send holds the value it applied. It has the members of `ImportMapping`, so it can be sent as the next import's `mapping`. A value the server's current rules refuse is refused then as in any mapping. */
    AppliedImportMapping: {
      /** @description Canonical field name to the file's column name, as in `ImportMapping`. `{}` when the import bound none. */
      columns: {
        [key: string]: string;
      };
      /** @description Canonical field name to the value used for every row, as in `ImportMapping`. `{}` when the import had none. */
      constants: {
        [key: string]: string;
      };
      /** @description The IANA zone applied to timestamps without an offset. `UTC` when the import named none. */
      timezone: string;
      /** @description The field delimiter. `,` when the import named none. */
      delimiter: components["schemas"]["ImportDelimiter"] | (string & {});
    };
    /**
     * @description A CSV field delimiter, a comma, a semicolon or a tab.
     * @enum {string}
     */
    ImportDelimiter: "," | ";" | "\t";
    /** @description Liveness. */
    Health: {
      status: "ok" | (string & {});
      /** @description The build version. */
      version: string;
    };
    /** @description The workspace's imports: newest first, then id. */
    ImportList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every import in the workspace, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ImportSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Clients, ordered by name case-insensitively, then id. */
    ClientList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every client matching the filters and search, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["Client"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Agents, ordered by name case-insensitively, then id. Includes agents ingest created. */
    AgentList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every agent matching the filters and search, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["AgentListItem"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Value models: active first, then newest first, then id. */
    ValueModelList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every value model matching the filters and search, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ValueModelSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Outcome types by summed quantity, largest first, then by name. */
    OutcomeTypeList: {
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["OutcomeTypeUsage"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Templates in display order. */
    ValueTemplateList: {
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ValueTemplate"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Line items, newest first, then id. */
    CostLineItemList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every line item matching the filters and search, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["CostLineItem"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description A client's calculations: latest period first, then newest first, then id. */
    CalculationList: {
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["CalculationSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description A calculation's reports, newest first, then id. */
    ReportList: {
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ReportSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description The workspace's calculations: latest period first, then newest first, then id. */
    WorkspaceCalculationList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every calculation matching the filters, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["CalculationSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description The workspace's reports: newest first, then id. */
    WorkspaceReportList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every report matching the filters, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ReportSummary"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Active clients with a renewal date, by the renewal date shown, then by name case-insensitively, then by id. */
    RenewalList: {
      /** @description The page requested, or `null` when the request did not send `page`. */
      page: number | null;
      /** @description Every client matching `window` and `renewal_term`, not only this page, or `null` when the request did not send `page`. */
      total: number | null;
      /** @description The date the renewal dates were rolled against and `window` measured from: the `today` sent, or the current UTC date. */
      today: components["schemas"]["Date"];
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["Renewal"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description Every key in the workspace, revoked keys included, newest first, then id. */
    ApiKeyList: {
      /** @description One page of items, at most `limit`, in the documented order. */
      data: components["schemas"]["ApiKey"][];
      /** @description Whether another page exists. */
      has_more: boolean;
      /** @description The opaque cursor for the next page. Clients must not parse it. */
      next_cursor: string | null;
    };
    /** @description A redeemed invite. The address can now sign in with an email code. */
    InviteRedemption: {
      /** @description The address the invite was sent to, in lower case. */
      email: string;
      /** @description When the invite's link stops working, 24 hours after the invite was sent. An invite whose address signs in before then no longer expires, and its workspace can be created after this instant. */
      expires_at: components["schemas"]["Instant"];
    };
    /** @description The open invite to the signed-in session's email address. Its address has signed in, so it no longer expires. */
    OpenInvite: {
      /** @description The address the invite was sent to, in lower case. */
      email: string;
    };
    WorkspaceCreate: {
      /** @description The token from the invite link, exactly as the link carries it. A value that is not in the form of an invite token, `""` included, is `invalid_format`, and a token that names no invite is `unknown_reference`. Absent or `null` uses the open invite to the session's email address instead. It is used on create only and is never returned. */
      invite_token?: string | null;
      /** @description Free text, trimmed of white space (the Unicode `White_Space` property) at both ends. The trimmed name is stored. It holds 1 to 200 characters, counted in Unicode code points after trimming: blank after trimming is `required`, and longer than 200 characters after trimming is `too_long`. U+0000 is `invalid_format`, as in every request string. No JSON Schema keyword measures a length after trimming, so the schema states no `maxLength`; a `maxLength` of 200 would refuse a padded name the server accepts. */
      name: string;
      /** @description The workspace's currency, an ISO 4217 code in upper case. A lower-case code is `invalid_format`. Every money figure in the workspace is in it. */
      currency: components["schemas"]["Currency"];
    };
    /** @description The workspace a credential belongs to. */
    Workspace: {
      id: components["schemas"]["Uuid"];
      /** @description Free text. */
      name: string;
      currency: components["schemas"]["Currency"];
      minor_units: components["schemas"]["MinorUnits"];
      created_at: components["schemas"]["Instant"];
    };
    /**
     * @description A guided-setup step, in its fixed order: `add_client`, `add_agent`, `price_outcomes`, `bring_in_data`, `create_draft_calculation`.
     * @enum {string}
     */
    OnboardingStep:
      | "add_client"
      | "add_agent"
      | "price_outcomes"
      | "bring_in_data"
      | "create_draft_calculation";
    OnboardingStepProgress: {
      step: components["schemas"]["OnboardingStep"] | (string & {});
      /** @description Whether the workspace's data completes the step: a client; an agent assigned to a client; a line item on an active value model; an event; a calculation in any state. */
      completed: boolean;
      /** @description When the step was skipped, or `null` when it is not skipped. */
      skipped_at: components["schemas"]["Instant"] | null;
    };
    /** @description The guided setup's progress. */
    Onboarding: {
      /** @description Every step, in the fixed order of `OnboardingStep`. */
      steps: components["schemas"]["OnboardingStepProgress"][];
      /** @description The first step neither completed nor skipped: where the owner resumes. `null` once every step is completed or skipped. */
      current_step:
        | (components["schemas"]["OnboardingStep"] | (string & {}))
        | null;
      /** @description Whether any calculation in the workspace is published. */
      has_published: boolean;
    };
    OnboardingSkippedStepsSet: {
      /** @description The steps to mark skipped, at most five. A repeated step is refused with `duplicate`, an unknown one with `invalid_value`. `[]` clears every skip. */
      steps: components["schemas"]["OnboardingStep"][];
    };
  };
  responses: {
    /** @description `invalid_json`: the body is not one JSON object. `validation_failed`: a field, parameter, header or multipart part breaks a rule; `errors` lists every problem. */
    BadRequest: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/validation_failed",
         *       "title": "The request is invalid",
         *       "status": 400,
         *       "detail": "2 problems were found in the request.",
         *       "code": "validation_failed",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b",
         *       "errors": [
         *         {
         *           "code": "required",
         *           "pointer": "/name",
         *           "detail": "name is required"
         *         },
         *         {
         *           "code": "unknown_field",
         *           "parameter": "form",
         *           "detail": "form is not a parameter of this operation"
         *         }
         *       ]
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "invalid_json" | "validation_failed";
        };
      };
    };
    /** @description No credential, or the credential failed. */
    Unauthenticated: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        "WWW-Authenticate": components["headers"]["WWW-Authenticate"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/unauthenticated",
         *       "title": "Authentication is required",
         *       "status": 401,
         *       "detail": "The API key is not valid.",
         *       "code": "unauthenticated",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "unauthenticated";
        };
      };
    };
    /** @description The API key lacks the `ingest` scope. */
    ForbiddenKeyOnly: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        /** @description `Bearer error="insufficient_scope", scope="ingest"` (RFC 6750 §3.1). */
        "WWW-Authenticate": string;
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/insufficient_scope",
         *       "title": "The API key lacks the required scope",
         *       "status": 403,
         *       "detail": "This operation needs a key with the ingest scope.",
         *       "code": "insufficient_scope",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "insufficient_scope";
        };
      };
    };
    /** @description `insufficient_scope`: the API key lacks the operation's scope, which `WWW-Authenticate` names. `account_not_provisioned`: the session's user has no workspace. */
    ForbiddenKeyOrSession: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        /** @description Sent with `insufficient_scope` only: `Bearer error="insufficient_scope", scope="<scope>"`. */
        "WWW-Authenticate"?: string;
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/insufficient_scope",
         *       "title": "The API key lacks the required scope",
         *       "status": 403,
         *       "detail": "This operation needs a key with the read scope.",
         *       "code": "insufficient_scope",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "insufficient_scope" | "account_not_provisioned";
        };
      };
    };
    /** @description `session_required`: any API key, whatever its scopes. `account_not_provisioned`: the session's user has no workspace. */
    ForbiddenSessionOnly: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/session_required",
         *       "title": "This action requires a signed-in session",
         *       "status": 403,
         *       "detail": "This action requires a signed-in session; API keys cannot perform it.",
         *       "code": "session_required",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "session_required" | "account_not_provisioned";
        };
      };
    };
    /** @description The id names nothing in the workspace, or is malformed. */
    NotFound: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/not_found",
         *       "title": "The resource was not found",
         *       "status": 404,
         *       "detail": "client not found",
         *       "code": "not_found",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "not_found";
        };
      };
    };
    /** @description The body is over the operation's limit: its `x-body-limit`, or the `1M` default when it declares none. */
    PayloadTooLarge: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/payload_too_large",
         *       "title": "The request is too large",
         *       "status": 413,
         *       "detail": "The request body exceeds 1 MB.",
         *       "code": "payload_too_large",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "payload_too_large";
        };
      };
    };
    /** @description The query string holds more than 10,000 parameters. Every `&`-separated pair counts, empty ones included. No parameter is at fault on its own, so the response carries no `errors`. */
    UriTooLong: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/uri_too_long",
         *       "title": "The request URI is too long",
         *       "status": 414,
         *       "detail": "The query string holds more than 10000 parameters.",
         *       "code": "uri_too_long",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "uri_too_long";
        };
      };
    };
    /** @description The `Content-Type` is not one this operation takes, or names a `charset` other than `utf-8` on a JSON media type. */
    UnsupportedMediaType: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/unsupported_media_type",
         *       "title": "The content type is not supported",
         *       "status": 415,
         *       "detail": "Send the body as application/json, in UTF-8.",
         *       "code": "unsupported_media_type",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "unsupported_media_type";
        };
      };
    };
    /** @description The `Content-Type` is not one this `PATCH` takes, or names a `charset` other than `utf-8`. `Accept-Patch` lists the patch formats the resource takes (RFC 5789 §2.2). */
    UnsupportedMediaTypePatch: {
      headers: {
        "Accept-Patch": components["headers"]["Accept-Patch"];
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/unsupported_media_type",
         *       "title": "The content type is not supported",
         *       "status": 415,
         *       "detail": "Send the body as application/merge-patch+json or application/json, in UTF-8.",
         *       "code": "unsupported_media_type",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "unsupported_media_type";
        };
      };
    };
    /** @description The `Idempotency-Key` was used in the last 24 hours with a different request. */
    IdempotencyKeyReused: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/idempotency_key_reused",
         *       "title": "The idempotency key was used with a different request",
         *       "status": 422,
         *       "detail": "This Idempotency-Key was used with a different request.",
         *       "code": "idempotency_key_reused",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "idempotency_key_reused";
        };
      };
    };
    /** @description The API key is over its rate limit. */
    RateLimited: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        "Retry-After": components["headers"]["Retry-After"];
        /** @description Sent on every response to an API key once the rate limiter has run: absent on `401` and `403`, and on every response to a session. The quota left in the one policy the request consumed, as IETF draft-ietf-httpapi-ratelimit-headers-11 specifies. On a `429` it is `r=0`, and `t` equals `Retry-After`, e.g. `"api";r=0;t=1`. It tracks the draft, and may change to follow a newer draft without being treated as a breaking change. Do not base retries on it; retry on `Retry-After`. */
        RateLimit: string;
        /** @description Sent whenever `RateLimit` is. Every policy the key is subject to, as IETF draft-11 specifies. It tracks the draft, and may change to follow a newer draft without being treated as a breaking change. */
        "RateLimit-Policy": string;
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/rate_limited",
         *       "title": "Too many requests",
         *       "status": 429,
         *       "detail": "Retry after 1 second.",
         *       "code": "rate_limited",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "rate_limited";
        };
      };
    };
    /** @description An unexpected error. Nothing was stored. */
    InternalError: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/internal_error",
         *       "title": "An internal error occurred",
         *       "status": 500,
         *       "detail": "An internal error occurred. Quote the request id if you report it.",
         *       "code": "internal_error",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "internal_error";
        };
      };
    };
    /** @description A service the operation depends on did not respond successfully. Nothing was kept, so the request may be retried. */
    UpstreamFailed: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "type": "https://api.allisai.ai/errors/upstream_failed",
         *       "title": "A service the API depends on did not respond successfully",
         *       "status": 502,
         *       "detail": "An internal error occurred. Quote the request id if you report it.",
         *       "code": "upstream_failed",
         *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
         *     }
         */
        "application/problem+json": components["schemas"]["Problem"] & {
          /** @enum {unknown} */
          code?: "upstream_failed";
        };
      };
    };
    /** @description The request is invalid. On `GET` the code is `invalid_json` or `validation_failed`. No body: a response to `HEAD` carries the status and headers only, and no `Content-Length`. `Content-Type` is `application/problem+json`, as on `GET`; send the request as `GET` to read the problem document. */
    BadRequestHead: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content?: never;
    };
    /** @description The body is over the operation's limit. On `GET` the code is `payload_too_large`. No body: a response to `HEAD` carries the status and headers only, and no `Content-Length`. `Content-Type` is `application/problem+json`, as on `GET`; send the request as `GET` to read the problem document. */
    PayloadTooLargeHead: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content?: never;
    };
    /** @description The query string holds more than 10,000 parameters. On `GET` the code is `uri_too_long`. No body: a response to `HEAD` carries the status and headers only, and no `Content-Length`. `Content-Type` is `application/problem+json`, as on `GET`; send the request as `GET` to read the problem document. */
    UriTooLongHead: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content?: never;
    };
    /** @description An unexpected error. On `GET` the code is `internal_error`. No body: a response to `HEAD` carries the status and headers only, and no `Content-Length`. `Content-Type` is `application/problem+json`, as on `GET`; send the request as `GET` to read the problem document. */
    InternalErrorHead: {
      headers: {
        "X-Request-Id": components["headers"]["X-Request-Id"];
        RateLimit: components["headers"]["RateLimit"];
        "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
        [name: string]: unknown;
      };
      content?: never;
    };
  };
  parameters: {
    /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
    Id: components["schemas"]["UuidInput"];
    /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
    Limit: number;
    /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
    Cursor: string;
    /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
    NumberedPage: number;
    /** @description Only rows whose name holds this text, matched case-insensitively and anywhere in the name. Every character matches itself: `%`, `_` and `\` are not wildcards. 1 to 200 characters; a longer value is refused with `too_long`. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. Combines with the filters by AND, and binds the cursor as a filter does. */
    NameSearch: components["schemas"]["SearchText"];
    /**
     * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-08-01T00:00:00Z
     */
    FromOptional: components["schemas"]["InstantInput"];
    /**
     * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-09-01T00:00:00Z
     */
    ToOptional: components["schemas"]["InstantInput"];
    /**
     * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-08-01T00:00:00Z
     */
    FromRequired: components["schemas"]["InstantInput"];
    /**
     * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-09-01T00:00:00Z
     */
    ToRequired: components["schemas"]["InstantInput"];
    /**
     * @description Start of the period of event time, inclusive. Required, and refused with `required` when missing, unless `import_batch_id` is sent; then `from` and `to` are both sent or neither, and one without the other is refused with `required` on the missing one. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-08-01T00:00:00Z
     */
    EventsFrom: components["schemas"]["InstantInput"];
    /**
     * @description End of the period of event time, exclusive. Required, and refused with `required` when missing, unless `import_batch_id` is sent; then `from` and `to` are both sent or neither. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
     * @example 2026-09-01T00:00:00Z
     */
    EventsTo: components["schemas"]["InstantInput"];
    /** @description The arrival limit: only events the API stored before this instant. Leave it out on a view's first request, and the response issues one; send that value on later requests to read the same events. A value later than the server can yet hold still is refused with `out_of_range`, and so is one before `1900-01-01T00:00:00Z`. With `cursor`, it must name the cursor's limit, or the cursor is refused with `invalid_value`; without it, the cursor's limit applies. A cursor whose limit is later than the server can yet hold still is refused with `invalid_value` too. That happens only after a rare delay inside the database; reload the view without the cursor. With `import_batch_id`, it is issued and returned but not applied, because an import's events appear together when it commits. Otherwise an event falls below the limit a second or two after the API stores it, and later while a long request, such as a large import, is still in progress. A read straight after an ingest may not include it yet. */
    AsOf: components["schemas"]["InstantInput"];
    /** @description Only events that count toward this client: those carrying its client key, compared ignoring case and surrounding spaces, and those carrying no key from an agent assigned to this client alone. They are the events `GET /v1/clients/{id}/events` lists for it. An id that names no client in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
    EventClientFilter: components["schemas"]["UuidInput"];
    /** @description Only events from this agent. An id that names no agent in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
    EventAgentFilter: components["schemas"]["UuidInput"];
    /** @description Only events of this category. Any other value is refused with `invalid_value`. */
    EventCategoryFilter: components["schemas"]["EventCategory"];
    /** @description Only events with this outcome type, compared ignoring case and surrounding spaces. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. */
    EventOutcomeTypeFilter: string;
    /** @description Only events that arrived this way. Any other value is refused with `invalid_value`. */
    EventSourceFilter: components["schemas"]["EventSource"];
    /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
    IdempotencyKey: string;
  };
  requestBodies: never;
  headers: {
    /** @description The request's id, to quote in support requests. Echoes the request's `X-Request-Id` when it was at most 200 bytes of visible ASCII; otherwise generated. */
    "X-Request-Id": string;
    /** @description Sent on every response to an API key once the rate limiter has run: absent on `401` and `403`, and on every response to a session. The quota left in the one policy the request consumed, as IETF draft-ietf-httpapi-ratelimit-headers-11 specifies, e.g. `"api";r=599;t=1`. It tracks the draft, and may change to follow a newer draft without being treated as a breaking change. Do not base retries on it; retry on `Retry-After`. */
    RateLimit: string;
    /** @description Sent whenever `RateLimit` is. Every policy the key is subject to, as IETF draft-11 specifies. It tracks the draft, and may change to follow a newer draft without being treated as a breaking change. */
    "RateLimit-Policy": string;
    /** @description Seconds to wait before retrying (RFC 9110 §10.2.3). Takes precedence over the RateLimit fields. */
    "Retry-After": number;
    /** @description RFC 9110 §11.6.1 and RFC 6750 §3. `Bearer` alone when no credential, or a credential under another scheme, was sent. `Bearer error="invalid_token"` when the credential failed. A `403` `insufficient_scope` carries its own challenge, declared on the `Forbidden` responses. */
    "WWW-Authenticate": string;
    /** @description The path of the created resource (RFC 9110 §15.3.2). */
    Location: string;
    /** @description `true` when this response is a replay of the stored response to an earlier request with the same `Idempotency-Key`; absent on the first response. The resource was not created again. */
    "Idempotent-Replayed": "true";
    /** @description `no-store`: the request or the response carries a secret, or the response carries a shared report. */
    "Cache-Control": "no-store";
    /** @description The patch formats the resource takes, sent with every `415` to a `PATCH` (RFC 5789 §2.2, §3.1). */
    "Accept-Patch": "application/merge-patch+json, application/json";
    /** @description The methods the path takes, sent with every `405` (RFC 9110 §15.5.6). */
    Allow: string;
    /** @description RFC 9745. Sent by a deprecated operation: the instant the deprecation took or takes effect, as a structured-field date, e.g. `@1688169599`. */
    Deprecation: string;
    /** @description RFC 8594. The HTTP-date after which the operation may stop responding. Never earlier than `Deprecation`; at least 90 days after it. */
    Sunset: string;
    /** @description RFC 8288. On a deprecated operation, carries `rel="deprecation"` pointing at the migration notes (RFC 9745). */
    Link: string;
    /** @description Includes `Authorization`: the response depends on the token. It may also name `Origin`, which the CORS policy adds. */
    Vary: string;
  };
  pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
  getHealth: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "status": "ok",
           *       "version": "v0.1.0"
           *     }
           */
          "application/json": components["schemas"]["Health"];
        };
      };
      400: components["responses"]["BadRequest"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  headHealth: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. No body. `Content-Type` and `Content-Length` are those the `GET` response carries. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequestHead"];
      413: components["responses"]["PayloadTooLargeHead"];
      414: components["responses"]["UriTooLongHead"];
      500: components["responses"]["InternalErrorHead"];
    };
  };
  getProblemType: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /**
         * @description A request-level error code, spelled as a problem document's `code`.
         * @example validation_failed
         */
        code: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Found. `Location` is the code's page on the documentation site. */
      302: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          /** @description The code's page on the documentation site: `https://docs.allisai.ai/errors/` followed by the code. */
          Location: string;
          /** @description The redirect may be cached for a day. It is not permanent, so a client keeps requesting the `type` rather than storing the page's URL. */
          "Cache-Control": "public, max-age=86400";
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      /** @description The path names no error code. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/not_found",
           *       "title": "The resource was not found",
           *       "status": 404,
           *       "detail": "The path names no error code.",
           *       "code": "not_found",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  headProblemType: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /**
         * @description A request-level error code, spelled as a problem document's `code`.
         * @example validation_failed
         */
        code: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Found. No body and no `Content-Length`. `Location` is the code's page on the documentation site. */
      302: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          /** @description The code's page on the documentation site: `https://docs.allisai.ai/errors/` followed by the code. */
          Location: string;
          /** @description The redirect may be cached for a day. It is not permanent, so a client keeps requesting the `type` rather than storing the page's URL. */
          "Cache-Control": "public, max-age=86400";
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequestHead"];
      /** @description The path names no error code. No body and no `Content-Length`. `Content-Type` is `application/problem+json`, as on `GET`, which returns the problem document, whose `code` is `not_found`. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content?: never;
      };
      413: components["responses"]["PayloadTooLargeHead"];
      414: components["responses"]["UriTooLongHead"];
      500: components["responses"]["InternalErrorHead"];
    };
  };
  getSharedReport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          Vary: components["headers"]["Vary"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_name": "Acme Logistics",
           *       "workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100
           *         }
           *       },
           *       "compared_to": {
           *         "period": {
           *           "from": "2026-07-01T00:00:00Z",
           *           "to": "2026-08-01T00:00:00Z"
           *         },
           *         "value_total": 351600,
           *         "cost_total": 80400,
           *         "roi": 3.373134328358209
           *       }
           *     }
           */
          "application/json": components["schemas"]["PublicReport"];
        };
      };
      400: components["responses"]["BadRequest"];
      /** @description The token is missing, unknown or revoked. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/not_found",
           *       "title": "The resource was not found",
           *       "status": 404,
           *       "detail": "report not available",
           *       "code": "not_found",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  listEvents: {
    parameters: {
      query?: {
        /**
         * @description Start of the period of event time, inclusive. Required, and refused with `required` when missing, unless `import_batch_id` is sent; then `from` and `to` are both sent or neither, and one without the other is refused with `required` on the missing one. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["EventsFrom"];
        /**
         * @description End of the period of event time, exclusive. Required, and refused with `required` when missing, unless `import_batch_id` is sent; then `from` and `to` are both sent or neither. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["EventsTo"];
        /** @description The arrival limit: only events the API stored before this instant. Leave it out on a view's first request, and the response issues one; send that value on later requests to read the same events. A value later than the server can yet hold still is refused with `out_of_range`, and so is one before `1900-01-01T00:00:00Z`. With `cursor`, it must name the cursor's limit, or the cursor is refused with `invalid_value`; without it, the cursor's limit applies. A cursor whose limit is later than the server can yet hold still is refused with `invalid_value` too. That happens only after a rare delay inside the database; reload the view without the cursor. With `import_batch_id`, it is issued and returned but not applied, because an import's events appear together when it commits. Otherwise an event falls below the limit a second or two after the API stores it, and later while a long request, such as a large import, is still in progress. A read straight after an ingest may not include it yet. */
        as_of?: components["parameters"]["AsOf"];
        /** @description Only events that count toward this client: those carrying its client key, compared ignoring case and surrounding spaces, and those carrying no key from an agent assigned to this client alone. They are the events `GET /v1/clients/{id}/events` lists for it. An id that names no client in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["parameters"]["EventClientFilter"];
        /** @description Only events from this agent. An id that names no agent in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        agent_id?: components["parameters"]["EventAgentFilter"];
        /** @description Only events of this category. Any other value is refused with `invalid_value`. */
        category?: components["parameters"]["EventCategoryFilter"];
        /** @description Only events with this outcome type, compared ignoring case and surrounding spaces. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. */
        outcome_type?: components["parameters"]["EventOutcomeTypeFilter"];
        /** @description Only events that arrived this way. Any other value is refused with `invalid_value`. */
        source?: components["parameters"]["EventSourceFilter"];
        /** @description Only the events one CSV import wrote: the `import_batch_id` the import returned. With it, `from` and `to` are optional, both or neither. `as_of` is issued and returned but not applied, because an import's events appear together when it commits, and `total` is exact. An id that names no import in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        import_batch_id?: components["schemas"]["UuidInput"];
        /** @description Sort key. `timestamp` and `cost` default to descending; `agent_name`, `attributed_by` and `source` to ascending. `attributed_by` sorts events that carried a client key apart from those that did not. `cost` puts events without a cost last in both directions. An order other than `timestamp` descending needs `page` or a cursor issued in that order; without either it is refused with `required` on `page`. */
        sort?: "timestamp" | "cost" | "agent_name" | "attributed_by" | "source";
        /** @description Sort direction. Absent means the sort key's default. */
        dir?: "asc" | "desc";
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in the requested order at offset `(page − 1) × limit`, and fills `total` and `total_capped`. Without `page` nothing is counted, and `page`, `total` and `total_capped` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows. Under one `as_of`, a page's rows and their numbers stay the same on every request. */
        page?: number;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "as_of": "2026-08-31T05:02:00Z",
           *       "period": {
           *         "from": "2026-08-24T05:02:00Z",
           *         "to": "2026-08-31T05:02:00Z"
           *       },
           *       "client_id": null,
           *       "currency": "JPY",
           *       "page": 1,
           *       "total": 1,
           *       "total_capped": false,
           *       "data": [
           *         {
           *           "id": "9007199254740993",
           *           "timestamp": "2026-08-30T03:12:45.5Z",
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "category": "outcome",
           *           "event_type": "ticket_closed",
           *           "outcome_type": "ticket_resolved",
           *           "quantity": 1,
           *           "cost": null,
           *           "tokens_in": null,
           *           "tokens_out": null,
           *           "tokens_in_cache_read": null,
           *           "tokens_in_cache_write": null,
           *           "tokens_in_cache_write_long": null,
           *           "model": null,
           *           "client_key": "acme",
           *           "source": "api",
           *           "created_at": "2026-08-30T03:12:46.102Z",
           *           "import_batch_id": null,
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "cost_basis": null
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["EventList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  ingestEvents: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "events": [
         *         {
         *           "event_id": "01J9ZQ3K7X8V2M4N6P0R5T1W3Y",
         *           "timestamp": "2026-08-14T03:12:45.5Z",
         *           "agent_key": "support-bot",
         *           "client_key": "acme",
         *           "category": "outcome",
         *           "event_type": "ticket_closed",
         *           "outcome_type": "ticket_resolved",
         *           "quantity": 1
         *         },
         *         {
         *           "timestamp": "2026-08-14T03:12:40Z",
         *           "agent_key": "support-bot",
         *           "client_key": "acme",
         *           "category": "model",
         *           "event_type": "completion",
         *           "model": "gpt-4o",
         *           "tokens_in": 1840,
         *           "tokens_in_cache_read": 1024,
         *           "tokens_out": 312,
         *           "cost": 0.3683,
         *           "currency": "JPY",
         *           "metadata": {
         *             "ticket": "T-48812"
         *           }
         *         }
         *       ]
         *     }
         */
        "application/json": components["schemas"]["EventBatch"];
      };
    };
    responses: {
      /** @description The batch was processed. Rows that failed are in `errors`. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "accepted": 1,
           *       "duplicates": 0,
           *       "rejected": 1,
           *       "errors": [
           *         {
           *           "index": 1,
           *           "code": "out_of_range",
           *           "pointer": "/events/1/tokens_in",
           *           "detail": "tokens_in must not be negative"
           *         },
           *         {
           *           "index": 1,
           *           "code": "currency_mismatch",
           *           "pointer": "/events/1/currency",
           *           "detail": "currency USD differs from the workspace currency JPY"
           *         }
           *       ],
           *       "errors_truncated": false
           *     }
           */
          "application/json": components["schemas"]["IngestResult"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOnly"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getEventSummary: {
    parameters: {
      query: {
        /**
         * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from: components["parameters"]["FromRequired"];
        /**
         * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to: components["parameters"]["ToRequired"];
        /** @description The arrival limit: only events the API stored before this instant. Leave it out on a view's first request, and the response issues one; send that value on later requests to read the same events. A value later than the server can yet hold still is refused with `out_of_range`, and so is one before `1900-01-01T00:00:00Z`. With `cursor`, it must name the cursor's limit, or the cursor is refused with `invalid_value`; without it, the cursor's limit applies. A cursor whose limit is later than the server can yet hold still is refused with `invalid_value` too. That happens only after a rare delay inside the database; reload the view without the cursor. With `import_batch_id`, it is issued and returned but not applied, because an import's events appear together when it commits. Otherwise an event falls below the limit a second or two after the API stores it, and later while a long request, such as a large import, is still in progress. A read straight after an ingest may not include it yet. */
        as_of?: components["parameters"]["AsOf"];
        /** @description Only events that count toward this client: those carrying its client key, compared ignoring case and surrounding spaces, and those carrying no key from an agent assigned to this client alone. They are the events `GET /v1/clients/{id}/events` lists for it. An id that names no client in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["parameters"]["EventClientFilter"];
        /** @description Only events from this agent. An id that names no agent in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        agent_id?: components["parameters"]["EventAgentFilter"];
        /** @description Only events of this category. Any other value is refused with `invalid_value`. */
        category?: components["parameters"]["EventCategoryFilter"];
        /** @description Only events with this outcome type, compared ignoring case and surrounding spaces. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. */
        outcome_type?: components["parameters"]["EventOutcomeTypeFilter"];
        /** @description Only events that arrived this way. Any other value is refused with `invalid_value`. */
        source?: components["parameters"]["EventSourceFilter"];
        /** @description Only the events one CSV import wrote: the `import_batch_id` the import returned. `as_of` is then issued and returned but not applied, as on the list. An id that names no import in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        import_batch_id?: components["schemas"]["UuidInput"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "as_of": "2026-08-31T05:02:00Z",
           *       "period": {
           *         "from": "2026-08-28T15:00:00Z",
           *         "to": "2026-08-31T15:00:00Z"
           *       },
           *       "client_id": null,
           *       "total": 5,
           *       "days": [
           *         {
           *           "start": "2026-08-28T15:00:00Z",
           *           "count": 3
           *         },
           *         {
           *           "start": "2026-08-29T15:00:00Z",
           *           "count": 0
           *         },
           *         {
           *           "start": "2026-08-30T15:00:00Z",
           *           "count": 2
           *         }
           *       ],
           *       "categories": [
           *         {
           *           "category": "session",
           *           "count": 0
           *         },
           *         {
           *           "category": "task",
           *           "count": 1
           *         },
           *         {
           *           "category": "model",
           *           "count": 3
           *         },
           *         {
           *           "category": "outcome",
           *           "count": 1
           *         },
           *         {
           *           "category": "exception",
           *           "count": 0
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["EventSummary"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listEventArrivals: {
    parameters: {
      query?: {
        /** @description Start of the arrival window, inclusive: only events the API stored at or after this instant. At most 24 hours before the request; an earlier one is refused with `out_of_range`, and a feed further behind reloads without `since`. It must not be after the response's `as_of`, the one sent, the cursor's or the one issued, or it is refused with `out_of_range`; reload the feed without `since`. Equal to it, the window is empty. Without it, `count` and `count_capped` are `null`. */
        since?: components["schemas"]["InstantInput"];
        /** @description The arrival limit: only events the API stored before this instant. Leave it out on a view's first request, and the response issues one; send that value on later requests to read the same events. A value later than the server can yet hold still is refused with `out_of_range`, and so is one before `1900-01-01T00:00:00Z`. With `cursor`, it must name the cursor's limit, or the cursor is refused with `invalid_value`; without it, the cursor's limit applies. A cursor whose limit is later than the server can yet hold still is refused with `invalid_value` too. That happens only after a rare delay inside the database; reload the view without the cursor. With `import_batch_id`, it is issued and returned but not applied, because an import's events appear together when it commits. Otherwise an event falls below the limit a second or two after the API stores it, and later while a long request, such as a large import, is still in progress. A read straight after an ingest may not include it yet. */
        as_of?: components["parameters"]["AsOf"];
        /**
         * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["FromOptional"];
        /**
         * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["ToOptional"];
        /** @description Only events that count toward this client: those carrying its client key, compared ignoring case and surrounding spaces, and those carrying no key from an agent assigned to this client alone. They are the events `GET /v1/clients/{id}/events` lists for it. An id that names no client in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["parameters"]["EventClientFilter"];
        /** @description Only events from this agent. An id that names no agent in the workspace matches no event. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        agent_id?: components["parameters"]["EventAgentFilter"];
        /** @description Only events of this category. Any other value is refused with `invalid_value`. */
        category?: components["parameters"]["EventCategoryFilter"];
        /** @description Only events with this outcome type, compared ignoring case and surrounding spaces. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. */
        outcome_type?: components["parameters"]["EventOutcomeTypeFilter"];
        /** @description Only events that arrived this way. Any other value is refused with `invalid_value`. */
        source?: components["parameters"]["EventSourceFilter"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "as_of": "2026-08-31T05:02:05Z",
           *       "since": "2026-08-31T05:02:00Z",
           *       "period": {
           *         "from": null,
           *         "to": null
           *       },
           *       "client_id": null,
           *       "currency": "JPY",
           *       "count": 1,
           *       "count_capped": false,
           *       "data": [
           *         {
           *           "id": "9007199254741001",
           *           "timestamp": "2026-08-31T05:02:01Z",
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "category": "model",
           *           "event_type": "completion",
           *           "outcome_type": null,
           *           "quantity": 1,
           *           "cost": 0.3683,
           *           "tokens_in": 1840,
           *           "tokens_out": 312,
           *           "tokens_in_cache_read": null,
           *           "tokens_in_cache_write": null,
           *           "tokens_in_cache_write_long": null,
           *           "model": "gpt-4o",
           *           "client_key": null,
           *           "source": "api",
           *           "created_at": "2026-08-31T05:02:02.481Z",
           *           "import_batch_id": null,
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "cost_basis": "sent"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["EventArrivalList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  previewImport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "mapping": {
         *         "columns": {
         *           "timestamp": "Time",
         *           "agent_key": "Agent",
         *           "client_key": "Client",
         *           "category": "Category",
         *           "event_type": "Type",
         *           "cost": "Cost",
         *           "currency": "Currency"
         *         },
         *         "constants": {},
         *         "timezone": "Asia/Tokyo",
         *         "delimiter": ","
         *       },
         *       "file": "Time,Agent,Client,Category,Type,Cost,Currency\n2026-08-14 12:12:40,support-bot,acme,model,completion,0.3683,JPY\n"
         *     }
         */
        "multipart/form-data": components["schemas"]["ImportUpload"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "total_rows": 2,
           *       "valid": 1,
           *       "rejected": 1,
           *       "preview": [
           *         {
           *           "row": 2,
           *           "event": {
           *             "event_id": null,
           *             "timestamp": "2026-08-14T03:12:40Z",
           *             "agent_key": "support-bot",
           *             "client_key": "acme",
           *             "category": "model",
           *             "event_type": "completion",
           *             "outcome_type": null,
           *             "quantity": 1,
           *             "cost": 0.3683,
           *             "tokens_in": null,
           *             "tokens_out": null,
           *             "tokens_in_cache_read": null,
           *             "tokens_in_cache_write": null,
           *             "tokens_in_cache_write_long": null,
           *             "model": null,
           *             "currency": "JPY",
           *             "metadata": null
           *           },
           *           "errors": []
           *         },
           *         {
           *           "row": 3,
           *           "event": null,
           *           "errors": [
           *             {
           *               "row": 3,
           *               "column": "Cost",
           *               "code": "too_precise",
           *               "detail": "cost must have at most 6 decimal places"
           *             },
           *             {
           *               "row": 3,
           *               "column": "Currency",
           *               "code": "currency_mismatch",
           *               "detail": "currency USD differs from the workspace currency JPY"
           *             }
           *           ]
           *         }
           *       ],
           *       "errors": [
           *         {
           *           "row": 3,
           *           "column": "Cost",
           *           "code": "too_precise",
           *           "detail": "cost must have at most 6 decimal places"
           *         },
           *         {
           *           "row": 3,
           *           "column": "Currency",
           *           "code": "currency_mismatch",
           *           "detail": "currency USD differs from the workspace currency JPY"
           *         }
           *       ],
           *       "errors_truncated": false,
           *       "ignored_columns": [
           *         "Notes"
           *       ],
           *       "ignored_columns_omitted": 0,
           *       "timezone_warning": null
           *     }
           */
          "application/json": components["schemas"]["ImportPreview"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listImports: {
    parameters: {
      query?: {
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": 1,
           *       "total": 1,
           *       "data": [
           *         {
           *           "id": "9c0d1e2f-3a4b-4c5d-9e6f-708192a3b4c5",
           *           "filename": "support-bot-august.csv",
           *           "total_rows": 1200,
           *           "accepted": 1180,
           *           "duplicates": 15,
           *           "rejected": 5,
           *           "created_at": "2026-09-01T02:30:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ImportList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  commitImport: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "mapping": {
         *         "columns": {
         *           "timestamp": "Time",
         *           "agent_key": "Agent",
         *           "client_key": "Client",
         *           "category": "Category",
         *           "event_type": "Type",
         *           "cost": "Cost",
         *           "currency": "Currency"
         *         },
         *         "constants": {},
         *         "timezone": "Asia/Tokyo",
         *         "delimiter": ","
         *       },
         *       "file": "Time,Agent,Client,Category,Type,Cost,Currency\n2026-08-14 12:12:40,support-bot,acme,model,completion,0.3683,JPY\n"
         *     }
         */
        "multipart/form-data": components["schemas"]["ImportUpload"];
      };
    };
    responses: {
      /** @description The file was imported. Rows that failed are in `errors`. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "import_batch_id": "9c0d1e2f-3a4b-4c5d-9e6f-708192a3b4c5",
           *       "accepted": 1,
           *       "duplicates": 0,
           *       "rejected": 1,
           *       "errors": [
           *         {
           *           "row": 3,
           *           "column": "Cost",
           *           "code": "too_precise",
           *           "detail": "cost must have at most 6 decimal places"
           *         },
           *         {
           *           "row": 3,
           *           "column": "Currency",
           *           "code": "currency_mismatch",
           *           "detail": "currency USD differs from the workspace currency JPY"
           *         }
           *       ],
           *       "errors_truncated": false
           *     }
           */
          "application/json": components["schemas"]["ImportResult"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `idempotency_key_in_use`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/idempotency_key_in_use",
           *       "title": "A request with this idempotency key is in progress",
           *       "status": 409,
           *       "detail": "Another request with the same `Idempotency-Key` is still running. Retry after it completes.",
           *       "code": "idempotency_key_in_use",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getImport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "9c0d1e2f-3a4b-4c5d-9e6f-708192a3b4c5",
           *       "filename": "support-bot-august.csv",
           *       "total_rows": 1200,
           *       "accepted": 1180,
           *       "duplicates": 15,
           *       "rejected": 5,
           *       "created_at": "2026-09-01T02:30:00Z",
           *       "mapping": {
           *         "columns": {
           *           "timestamp": "Time",
           *           "agent_key": "Agent",
           *           "client_key": "Client",
           *           "category": "Category",
           *           "event_type": "Type",
           *           "cost": "Cost"
           *         },
           *         "constants": {},
           *         "timezone": "Asia/Tokyo",
           *         "delimiter": ","
           *       }
           *     }
           */
          "application/json": components["schemas"]["Import"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listClients: {
    parameters: {
      query?: {
        /** @description Only rows whose name holds this text, matched case-insensitively and anywhere in the name. Every character matches itself: `%`, `_` and `\` are not wildcards. 1 to 200 characters; a longer value is refused with `too_long`. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. Combines with the filters by AND, and binds the cursor as a filter does. */
        q?: components["parameters"]["NameSearch"];
        /** @description Only clients with this status. Any other value is refused with `invalid_value`. */
        status?: components["schemas"]["ClientStatus"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": 1,
           *       "total": 1,
           *       "data": [
           *         {
           *           "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "name": "Acme Logistics",
           *           "status": "active",
           *           "client_key": "acme",
           *           "renewal_date": "2030-12-31",
           *           "renewal_term": "annual",
           *           "notes": "",
           *           "created_at": "2026-07-14T09:30:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ClientList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createClient: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "name": "Acme Logistics",
         *       "status": "active",
         *       "client_key": "acme",
         *       "renewal_date": "2030-12-31",
         *       "renewal_term": "annual"
         *     }
         */
        "application/json": components["schemas"]["ClientCreate"];
      };
    };
    responses: {
      /** @description Created. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme Logistics",
           *       "status": "active",
           *       "client_key": "acme",
           *       "renewal_date": "2030-12-31",
           *       "renewal_term": "annual",
           *       "notes": "",
           *       "created_at": "2026-07-14T09:30:00Z"
           *     }
           */
          "application/json": components["schemas"]["Client"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `idempotency_key_in_use`, `client_key_in_use`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/client_key_in_use",
           *       "title": "The client key is in use",
           *       "status": 409,
           *       "detail": "Another client in the workspace already has this `client_key`; keys are compared ignoring case.",
           *       "code": "client_key_in_use",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use" | "client_key_in_use";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClient: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme Logistics",
           *       "status": "active",
           *       "client_key": "acme",
           *       "renewal_date": "2030-12-31",
           *       "renewal_term": "annual",
           *       "notes": "",
           *       "created_at": "2026-07-14T09:30:00Z",
           *       "agents": [
           *         {
           *           "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_key": "support-bot",
           *           "name": "Support bot",
           *           "status": "active"
           *         }
           *       ],
           *       "earliest_activity_at": "2026-07-15T02:11:04.25Z"
           *     }
           */
          "application/json": components["schemas"]["ClientDetail"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteClient: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `client_has_events`, `client_has_calculations`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "client_has_events" | "client_has_calculations";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  updateClient: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    /** @description A JSON Merge Patch (RFC 7396). SDKs send `application/merge-patch+json`; `application/json` is accepted and read the same way. */
    requestBody: {
      content: {
        /**
         * @example {
         *       "status": "churned"
         *     }
         */
        "application/merge-patch+json": components["schemas"]["ClientPatch"];
        /**
         * @example {
         *       "status": "churned"
         *     }
         */
        "application/json": components["schemas"]["ClientPatch"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme Logistics",
           *       "status": "churned",
           *       "client_key": "acme",
           *       "renewal_date": "2030-12-31",
           *       "renewal_term": "annual",
           *       "notes": "",
           *       "created_at": "2026-07-14T09:30:00Z"
           *     }
           */
          "application/json": components["schemas"]["Client"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `client_key_in_use`, `client_key_has_events`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/client_key_has_events",
           *       "title": "Events reference this client key",
           *       "status": 409,
           *       "detail": "Clearing a `client_key` that events carry would orphan them. Rename it instead.",
           *       "code": "client_key_has_events",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "client_key_in_use" | "client_key_has_events";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaTypePatch"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  setClientAgents: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "agent_ids": [
         *         "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d"
         *       ]
         *     }
         */
        "application/json": components["schemas"]["ClientAgentsSet"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "agents": [
           *         {
           *           "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_key": "support-bot",
           *           "name": "Support bot",
           *           "status": "active"
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ClientAgents"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClientValueModel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme support value",
           *       "status": "active",
           *       "version": 3,
           *       "currency": "JPY",
           *       "created_at": "2026-07-20T01:00:00Z",
           *       "updated_at": "2026-08-02T04:15:00Z",
           *       "archived_at": null,
           *       "line_items": [
           *         {
           *           "id": "4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80",
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 1200,
           *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket.",
           *           "position": 0
           *         },
           *         {
           *           "id": "5d6e7f80-9a0b-4c1d-8e2f-4a5b6c7d8e9f",
           *           "outcome_type": "escalation_avoided",
           *           "label": "Escalation to a human agent avoided",
           *           "unit_value": 450.5,
           *           "provenance_note": "",
           *           "position": 1
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ValueModel"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `not_found`: the client does not exist. `no_active_value_model`: it exists and has no active value model. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/no_active_value_model",
           *       "title": "The client has no active value model",
           *       "status": 404,
           *       "detail": "This client has no active value model.",
           *       "code": "no_active_value_model",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found" | "no_active_value_model";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createValueModel: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "name": "Acme support value",
         *       "template_id": "support-automation"
         *     }
         */
        "application/json": components["schemas"]["ValueModelCreate"];
      };
    };
    responses: {
      /** @description Created. `Location` is `/v1/value-models/{id}`. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme support value",
           *       "status": "active",
           *       "version": 1,
           *       "currency": "JPY",
           *       "created_at": "2026-07-20T01:00:00Z",
           *       "updated_at": "2026-07-20T01:00:00Z",
           *       "archived_at": null,
           *       "line_items": [
           *         {
           *           "id": "4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80",
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 0,
           *           "provenance_note": "Agree this unit value with the client and record how it was derived.",
           *           "position": 0
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ValueModel"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `idempotency_key_in_use`, `value_model_exists`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/value_model_exists",
           *       "title": "The client already has an active value model",
           *       "status": 409,
           *       "detail": "Archive the active model before creating another.",
           *       "code": "value_model_exists",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use" | "value_model_exists";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteValueModel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `not_found`: the client does not exist. `no_active_value_model`: it exists and has no active value model. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/no_active_value_model",
           *       "title": "The client has no active value model",
           *       "status": 404,
           *       "detail": "This client has no active value model.",
           *       "code": "no_active_value_model",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found" | "no_active_value_model";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  updateValueModel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    /** @description A JSON Merge Patch (RFC 7396). SDKs send `application/merge-patch+json`; `application/json` is accepted and read the same way. */
    requestBody: {
      content: {
        /**
         * @example {
         *       "status": "archived"
         *     }
         */
        "application/merge-patch+json": components["schemas"]["ValueModelPatch"];
        /**
         * @example {
         *       "status": "archived"
         *     }
         */
        "application/json": components["schemas"]["ValueModelPatch"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme support value",
           *       "status": "archived",
           *       "version": 3,
           *       "currency": "JPY",
           *       "created_at": "2026-07-20T01:00:00Z",
           *       "updated_at": "2026-08-02T04:15:00Z",
           *       "archived_at": "2026-08-02T04:15:00Z",
           *       "line_items": [
           *         {
           *           "id": "4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80",
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 1200,
           *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket.",
           *           "position": 0
           *         },
           *         {
           *           "id": "5d6e7f80-9a0b-4c1d-8e2f-4a5b6c7d8e9f",
           *           "outcome_type": "escalation_avoided",
           *           "label": "Escalation to a human agent avoided",
           *           "unit_value": 450.5,
           *           "provenance_note": "",
           *           "position": 1
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ValueModel"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `not_found`: the client does not exist. `no_active_value_model`: it exists and has no active value model. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/no_active_value_model",
           *       "title": "The client has no active value model",
           *       "status": 404,
           *       "detail": "This client has no active value model.",
           *       "code": "no_active_value_model",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found" | "no_active_value_model";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaTypePatch"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  setValueModelLineItems: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "version": 3,
         *       "line_items": [
         *         {
         *           "outcome_type": "ticket_resolved",
         *           "label": "Support ticket resolved autonomously",
         *           "unit_value": 1200,
         *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
         *         },
         *         {
         *           "outcome_type": "escalation_avoided",
         *           "label": "Escalation to a human agent avoided",
         *           "unit_value": 450.5
         *         }
         *       ]
         *     }
         */
        "application/json": components["schemas"]["ValueLineItemsSet"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme support value",
           *       "status": "active",
           *       "version": 4,
           *       "currency": "JPY",
           *       "created_at": "2026-07-20T01:00:00Z",
           *       "updated_at": "2026-08-02T04:15:00Z",
           *       "archived_at": null,
           *       "line_items": [
           *         {
           *           "id": "4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80",
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 1200,
           *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket.",
           *           "position": 0
           *         },
           *         {
           *           "id": "5d6e7f80-9a0b-4c1d-8e2f-4a5b6c7d8e9f",
           *           "outcome_type": "escalation_avoided",
           *           "label": "Escalation to a human agent avoided",
           *           "unit_value": 450.5,
           *           "provenance_note": "",
           *           "position": 1
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ValueModel"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `not_found`: the client does not exist. `no_active_value_model`: it exists and has no active value model. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/no_active_value_model",
           *       "title": "The client has no active value model",
           *       "status": 404,
           *       "detail": "This client has no active value model.",
           *       "code": "no_active_value_model",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found" | "no_active_value_model";
          };
        };
      };
      /** @description `value_model_version_stale`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/value_model_version_stale",
           *       "title": "The value model changed since it was read",
           *       "status": 409,
           *       "detail": "The `version` sent is not the stored one. Reload the model and reapply the change.",
           *       "code": "value_model_version_stale",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "value_model_version_stale";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listClientOutcomeTypes: {
    parameters: {
      query?: {
        /**
         * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["FromOptional"];
        /**
         * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["ToOptional"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "outcome_type": "ticket_resolved",
           *           "events": 340,
           *           "quantity": 340,
           *           "priced": true
           *         },
           *         {
           *           "outcome_type": "survey_sent",
           *           "events": 12,
           *           "quantity": 12,
           *           "priced": false
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["OutcomeTypeList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClientValue: {
    parameters: {
      query?: {
        /**
         * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["FromOptional"];
        /**
         * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["ToOptional"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "value_model": {
           *         "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *         "name": "Acme support value",
           *         "version": 3
           *       },
           *       "lines": [
           *         {
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 1200,
           *           "events": 340,
           *           "quantity": 340,
           *           "total": 408000,
           *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *         }
           *       ],
           *       "total": 408000,
           *       "coverage": {
           *         "unpriced_outcome_types": [
           *           {
           *             "outcome_type": "survey_sent",
           *             "events": 12,
           *             "quantity": 12,
           *             "priced": null
           *           }
           *         ],
           *         "unpriced_outcome_types_omitted": 0,
           *         "unmatched_client_keys": [],
           *         "unmatched_client_keys_omitted": 0,
           *         "unattributable_outcome_events": 0,
           *         "client_key_unset": false,
           *         "line_items_empty": false,
           *         "period_precedes_model": false
           *       }
           *     }
           */
          "application/json": components["schemas"]["ClientValue"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClientCost: {
    parameters: {
      query: {
        /**
         * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from: components["parameters"]["FromRequired"];
        /**
         * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to: components["parameters"]["ToRequired"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "pass_through": 52000,
           *       "token_valued": 3100,
           *       "manual": 30000,
           *       "total": 85100,
           *       "manual_lines": [
           *         {
           *           "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *           "label": "Hosting",
           *           "target": {
           *             "kind": "client",
           *             "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *             "name": "Acme Logistics"
           *           },
           *           "monthly_amount": 30000,
           *           "covered_days": 31,
           *           "total": 30000
           *         }
           *       ],
           *       "manual_lines_omitted": 0,
           *       "token_lines": [
           *         {
           *           "model": "gpt-4o",
           *           "prompt_tokens_over": null,
           *           "events": 220,
           *           "tokens_in": 4000000,
           *           "tokens_in_cache_read": 0,
           *           "tokens_in_cache_write": 0,
           *           "tokens_in_cache_write_long": 0,
           *           "tokens_out": 1000000,
           *           "input_per_million": 400,
           *           "output_per_million": 1500,
           *           "cache_read_per_million": null,
           *           "cache_write_per_million": null,
           *           "cache_write_long_per_million": null,
           *           "total": 3100
           *         }
           *       ],
           *       "agent_lines": [
           *         {
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 0,
           *           "total": 55100
           *         }
           *       ],
           *       "agent_lines_omitted": 0,
           *       "coverage": {
           *         "model_events": 260,
           *         "billed_events": 40,
           *         "unpriceable_models": [],
           *         "unpriceable_models_omitted": 0,
           *         "token_valued_events": 220,
           *         "unpriceable_events": 0,
           *         "no_model_events": 0,
           *         "untokened_events": 0,
           *         "outside_model_events": 0,
           *         "unattributed_line_items": [],
           *         "unattributed_line_items_omitted": 0,
           *         "partially_covered_line_items": [],
           *         "partially_covered_line_items_omitted": 0,
           *         "prorated_through": "2026-08-31",
           *         "period_truncated": false
           *       }
           *     }
           */
          "application/json": components["schemas"]["ClientCost"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClientRoi: {
    parameters: {
      query: {
        /**
         * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from: components["parameters"]["FromRequired"];
        /**
         * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to: components["parameters"]["ToRequired"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "value": {
           *         "value_model": {
           *           "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *           "name": "Acme support value",
           *           "version": 3
           *         },
           *         "lines": [
           *           {
           *             "outcome_type": "ticket_resolved",
           *             "label": "Support ticket resolved autonomously",
           *             "unit_value": 1200,
           *             "events": 340,
           *             "quantity": 340,
           *             "total": 408000,
           *             "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *           }
           *         ],
           *         "total": 408000,
           *         "coverage": {
           *           "unpriced_outcome_types": [
           *             {
           *               "outcome_type": "survey_sent",
           *               "events": 12,
           *               "quantity": 12,
           *               "priced": null
           *             }
           *           ],
           *           "unpriced_outcome_types_omitted": 0,
           *           "unmatched_client_keys": [],
           *           "unmatched_client_keys_omitted": 0,
           *           "unattributable_outcome_events": 0,
           *           "client_key_unset": false,
           *           "line_items_empty": false,
           *           "period_precedes_model": false
           *         }
           *       },
           *       "cost": {
           *         "pass_through": 52000,
           *         "token_valued": 3100,
           *         "manual": 30000,
           *         "total": 85100,
           *         "manual_lines": [
           *           {
           *             "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *             "label": "Hosting",
           *             "target": {
           *               "kind": "client",
           *               "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *               "name": "Acme Logistics"
           *             },
           *             "monthly_amount": 30000,
           *             "covered_days": 31,
           *             "total": 30000
           *           }
           *         ],
           *         "manual_lines_omitted": 0,
           *         "token_lines": [
           *           {
           *             "model": "gpt-4o",
           *             "prompt_tokens_over": null,
           *             "events": 220,
           *             "tokens_in": 4000000,
           *             "tokens_in_cache_read": 0,
           *             "tokens_in_cache_write": 0,
           *             "tokens_in_cache_write_long": 0,
           *             "tokens_out": 1000000,
           *             "input_per_million": 400,
           *             "output_per_million": 1500,
           *             "cache_read_per_million": null,
           *             "cache_write_per_million": null,
           *             "cache_write_long_per_million": null,
           *             "total": 3100
           *           }
           *         ],
           *         "agent_lines": [
           *           {
           *             "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *             "agent_name": "Support bot",
           *             "pass_through": 52000,
           *             "token_valued": 3100,
           *             "manual": 0,
           *             "total": 55100
           *           }
           *         ],
           *         "agent_lines_omitted": 0,
           *         "coverage": {
           *           "model_events": 260,
           *           "billed_events": 40,
           *           "unpriceable_models": [],
           *           "unpriceable_models_omitted": 0,
           *           "token_valued_events": 220,
           *           "unpriceable_events": 0,
           *           "no_model_events": 0,
           *           "untokened_events": 0,
           *           "outside_model_events": 0,
           *           "unattributed_line_items": [],
           *           "unattributed_line_items_omitted": 0,
           *           "partially_covered_line_items": [],
           *           "partially_covered_line_items_omitted": 0,
           *           "prorated_through": "2026-08-31",
           *           "period_truncated": false
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["RoiResult"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listClientEvents: {
    parameters: {
      query: {
        /**
         * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from: components["parameters"]["FromRequired"];
        /**
         * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to: components["parameters"]["ToRequired"];
        /** @description Only events of this category. */
        category?: components["schemas"]["EventCategory"];
        /** @description Only events with this outcome type. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. */
        outcome_type?: string;
        /** @description Only events from this agent. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        agent_id?: components["schemas"]["UuidInput"];
        /** @description Sort key. `timestamp` and `cost` default to descending; `agent_name`, `attributed_by` and `source` to ascending. `attributed_by` sorts events that carried a client key apart from those attributed by solo-agent assignment. `cost` puts events without a cost last in both directions. */
        sort?: "timestamp" | "cost" | "agent_name" | "attributed_by" | "source";
        /** @description Sort direction. Absent means the sort key's default. */
        dir?: "asc" | "desc";
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1: the offset `(page − 1) × limit`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000, the most a cursor holds; a larger one is refused with `out_of_range` on `page`. A page whose next offset would exceed 10,000,000 has `has_more` false and a null `next_cursor`, even if rows remain. */
        page?: number;
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "page": 1,
           *       "total": 2,
           *       "data": [
           *         {
           *           "id": "9007199254740993",
           *           "timestamp": "2026-08-14T03:12:45.5Z",
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "category": "outcome",
           *           "event_type": "ticket_closed",
           *           "outcome_type": "ticket_resolved",
           *           "quantity": 1,
           *           "cost": null,
           *           "tokens_in": null,
           *           "tokens_out": null,
           *           "tokens_in_cache_read": null,
           *           "tokens_in_cache_write": null,
           *           "tokens_in_cache_write_long": null,
           *           "model": null,
           *           "client_key": "acme",
           *           "source": "api",
           *           "created_at": "2026-08-14T03:12:46.102Z",
           *           "import_batch_id": null,
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "cost_basis": null
           *         },
           *         {
           *           "id": "9007199254740992",
           *           "timestamp": "2026-08-14T03:12:40Z",
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "category": "model",
           *           "event_type": "completion",
           *           "outcome_type": null,
           *           "quantity": 1,
           *           "cost": 0.3683,
           *           "tokens_in": 1840,
           *           "tokens_out": 312,
           *           "tokens_in_cache_read": null,
           *           "tokens_in_cache_write": null,
           *           "tokens_in_cache_write_long": null,
           *           "model": "gpt-4o",
           *           "client_key": null,
           *           "source": "csv",
           *           "created_at": "2026-09-01T00:20:00Z",
           *           "import_batch_id": "4d3c2b1a-0f9e-4d8c-b7a6-5f4e3d2c1b0a",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "cost_basis": "sent"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ClientEventList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listClientCalculations: {
    parameters: {
      query?: {
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "state": "published",
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "currency": "JPY",
           *           "minor_units": 0,
           *           "value_total": 408000,
           *           "cost_total": 85100,
           *           "ratios": {
           *             "roi": 3.7943595769682728,
           *             "value_to_cost": 4.794359576968272,
           *             "undefined_reason": null
           *           },
           *           "checklist": {
           *             "coverage_confirmed": true,
           *             "counts_spot_checked": true,
           *             "costs_reviewed": true,
           *             "unit_values_current": true,
           *             "note": "Spot-checked 20 tickets against the helpdesk export."
           *           },
           *           "created_at": "2026-09-02T00:10:00Z",
           *           "validated_at": "2026-09-02T00:40:00Z",
           *           "published_at": "2026-09-02T00:45:00Z",
           *           "is_current": true,
           *           "coverage_findings": 2
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["CalculationList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createCalculation: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "period": {
         *         "from": "2026-08-01T00:00:00Z",
         *         "to": "2026-09-01T00:00:00Z"
         *       }
         *     }
         */
        "application/json": components["schemas"]["CalculationCreate"];
      };
    };
    responses: {
      /** @description Created as a draft. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "state": "draft",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "checklist": {
           *         "coverage_confirmed": false,
           *         "counts_spot_checked": false,
           *         "costs_reviewed": false,
           *         "unit_values_current": false,
           *         "note": ""
           *       },
           *       "created_at": "2026-09-02T00:10:00Z",
           *       "validated_at": null,
           *       "published_at": null,
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000,
           *           "coverage": {
           *             "unpriced_outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "events": 12,
           *                 "quantity": 12,
           *                 "priced": null
           *               }
           *             ],
           *             "unpriced_outcome_types_omitted": 0,
           *             "unmatched_client_keys": [],
           *             "unmatched_client_keys_omitted": 0,
           *             "unattributable_outcome_events": 0,
           *             "client_key_unset": false,
           *             "line_items_empty": false,
           *             "period_precedes_model": false
           *           }
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100,
           *           "manual_lines": [
           *             {
           *               "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *               "label": "Hosting",
           *               "target": {
           *                 "kind": "client",
           *                 "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *                 "name": "Acme Logistics"
           *               },
           *               "monthly_amount": 30000,
           *               "covered_days": 31,
           *               "total": 30000
           *             }
           *           ],
           *           "manual_lines_omitted": 0,
           *           "token_lines": [
           *             {
           *               "model": "gpt-4o",
           *               "prompt_tokens_over": null,
           *               "events": 220,
           *               "tokens_in": 4000000,
           *               "tokens_in_cache_read": 0,
           *               "tokens_in_cache_write": 0,
           *               "tokens_in_cache_write_long": 0,
           *               "tokens_out": 1000000,
           *               "input_per_million": 400,
           *               "output_per_million": 1500,
           *               "cache_read_per_million": null,
           *               "cache_write_per_million": null,
           *               "cache_write_long_per_million": null,
           *               "total": 3100
           *             }
           *           ],
           *           "agent_lines": [
           *             {
           *               "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *               "agent_name": "Support bot",
           *               "pass_through": 52000,
           *               "token_valued": 3100,
           *               "manual": 0,
           *               "total": 55100
           *             }
           *           ],
           *           "agent_lines_omitted": 0,
           *           "coverage": {
           *             "model_events": 260,
           *             "billed_events": 40,
           *             "unpriceable_models": [],
           *             "unpriceable_models_omitted": 0,
           *             "token_valued_events": 220,
           *             "unpriceable_events": 0,
           *             "no_model_events": 0,
           *             "untokened_events": 0,
           *             "outside_model_events": 0,
           *             "unattributed_line_items": [],
           *             "unattributed_line_items_omitted": 0,
           *             "partially_covered_line_items": [],
           *             "partially_covered_line_items_omitted": 0,
           *             "prorated_through": "2026-08-31",
           *             "period_truncated": false
           *           }
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["Calculation"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `idempotency_key_in_use`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/idempotency_key_in_use",
           *       "title": "A request with this idempotency key is in progress",
           *       "status": 409,
           *       "detail": "Another request with the same `Idempotency-Key` is still running. Retry after it completes.",
           *       "code": "idempotency_key_in_use",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getClientAnomalies: {
    parameters: {
      query: {
        /**
         * @description Start of the period, inclusive. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from: components["parameters"]["FromRequired"];
        /**
         * @description End of the period, exclusive. Required: an open period would prorate to the current day, so the figure would change with the day it was read. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to: components["parameters"]["ToRequired"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "zero_outcome_days": [
           *         "2026-08-15",
           *         "2026-08-16"
           *       ],
           *       "cost_spikes": [
           *         {
           *           "date": "2026-08-21",
           *           "cost": 9800,
           *           "baseline": 1650
           *         }
           *       ],
           *       "unmapped_outcome_types": [
           *         {
           *           "outcome_type": "survey_sent",
           *           "events": 12,
           *           "quantity": 12
           *         }
           *       ],
           *       "unmapped_outcome_types_omitted": 0
           *     }
           */
          "application/json": components["schemas"]["Anomalies"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listAgents: {
    parameters: {
      query?: {
        /** @description Only rows whose name holds this text, matched case-insensitively and anywhere in the name. Every character matches itself: `%`, `_` and `\` are not wildcards. 1 to 200 characters; a longer value is refused with `too_long`. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. Combines with the filters by AND, and binds the cursor as a filter does. */
        q?: components["parameters"]["NameSearch"];
        /** @description Only agents with this status. Any other value is refused with `invalid_value`. */
        status?: components["schemas"]["AgentStatus"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": null,
           *       "total": null,
           *       "data": [
           *         {
           *           "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_key": "support-bot",
           *           "name": "Support bot",
           *           "framework": "LangGraph",
           *           "version": "1.4.0",
           *           "status": "active",
           *           "created_at": "2026-07-14T09:31:00Z",
           *           "client_count": 1
           *         }
           *       ],
           *       "has_more": true,
           *       "next_cursor": "eyJ2IjoxLCJmIjoiOWMxZTJiN2Q0ZTVmOGEwYiIsIm8iOjEwMH0"
           *     }
           */
          "application/json": components["schemas"]["AgentList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createAgent: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "agent_key": "support-bot",
         *       "name": "Support bot",
         *       "framework": "LangGraph",
         *       "version": "1.4.0",
         *       "status": "active"
         *     }
         */
        "application/json": components["schemas"]["AgentCreate"];
      };
    };
    responses: {
      /** @description Created. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *       "agent_key": "support-bot",
           *       "name": "Support bot",
           *       "framework": "LangGraph",
           *       "version": "1.4.0",
           *       "status": "active",
           *       "created_at": "2026-07-14T09:31:00Z"
           *     }
           */
          "application/json": components["schemas"]["Agent"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `idempotency_key_in_use`, `agent_key_in_use`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/agent_key_in_use",
           *       "title": "The agent key is in use",
           *       "status": 409,
           *       "detail": "Another agent in the workspace already has this `agent_key`.",
           *       "code": "agent_key_in_use",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use" | "agent_key_in_use";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getAgent: {
    parameters: {
      query?: {
        /**
         * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["FromOptional"];
        /**
         * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["ToOptional"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *       "agent_key": "support-bot",
           *       "name": "Support bot",
           *       "framework": "LangGraph",
           *       "version": "1.4.0",
           *       "status": "active",
           *       "created_at": "2026-07-14T09:31:00Z",
           *       "clients": [
           *         {
           *           "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "name": "Acme Logistics",
           *           "status": "active"
           *         }
           *       ],
           *       "clients_omitted": 0,
           *       "stats": {
           *         "events": 1840,
           *         "cost_total": 52000,
           *         "currency": "JPY",
           *         "minor_units": 0
           *       }
           *     }
           */
          "application/json": components["schemas"]["AgentDetail"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteAgent: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `agent_has_events`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/agent_has_events",
           *       "title": "The agent has events",
           *       "status": 409,
           *       "detail": "An agent that events reference cannot be deleted. Set its status to `retired` instead.",
           *       "code": "agent_has_events",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "agent_has_events";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  updateAgent: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    /** @description A JSON Merge Patch (RFC 7396). SDKs send `application/merge-patch+json`; `application/json` is accepted and read the same way. */
    requestBody: {
      content: {
        /**
         * @example {
         *       "status": "retired"
         *     }
         */
        "application/merge-patch+json": components["schemas"]["AgentPatch"];
        /**
         * @example {
         *       "status": "retired"
         *     }
         */
        "application/json": components["schemas"]["AgentPatch"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *       "agent_key": "support-bot",
           *       "name": "Support bot",
           *       "framework": "LangGraph",
           *       "version": "1.4.0",
           *       "status": "retired",
           *       "created_at": "2026-07-14T09:31:00Z"
           *     }
           */
          "application/json": components["schemas"]["Agent"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaTypePatch"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listValueModels: {
    parameters: {
      query?: {
        /** @description Only rows whose name holds this text, matched case-insensitively and anywhere in the name. Every character matches itself: `%`, `_` and `\` are not wildcards. 1 to 200 characters; a longer value is refused with `too_long`. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. Combines with the filters by AND, and binds the cursor as a filter does. */
        q?: components["parameters"]["NameSearch"];
        /** @description Only models with this status. Any other value is refused with `invalid_value`. */
        status?: components["schemas"]["ValueModelStatus"];
        /** @description Only this client's models. An id that names no client in the workspace matches no model, so the list is empty. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["schemas"]["UuidInput"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": null,
           *       "total": null,
           *       "data": [
           *         {
           *           "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "name": "Acme support value",
           *           "status": "active",
           *           "version": 3,
           *           "line_items": 2,
           *           "created_at": "2026-07-20T01:00:00Z",
           *           "updated_at": "2026-08-02T04:15:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ValueModelList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getValueModel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "name": "Acme support value",
           *       "status": "active",
           *       "version": 3,
           *       "currency": "JPY",
           *       "created_at": "2026-07-20T01:00:00Z",
           *       "updated_at": "2026-08-02T04:15:00Z",
           *       "archived_at": null,
           *       "line_items": [
           *         {
           *           "id": "4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80",
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "unit_value": 1200,
           *           "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket.",
           *           "position": 0
           *         },
           *         {
           *           "id": "5d6e7f80-9a0b-4c1d-8e2f-4a5b6c7d8e9f",
           *           "outcome_type": "escalation_avoided",
           *           "label": "Escalation to a human agent avoided",
           *           "unit_value": 450.5,
           *           "provenance_note": "",
           *           "position": 1
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["ValueModel"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listOutcomeTypes: {
    parameters: {
      query?: {
        /**
         * @description Start of a half-open range, inclusive. Absent means unbounded. Must not be after `to`, or it is refused with `out_of_range` on `from`. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-08-01T00:00:00Z
         */
        from?: components["parameters"]["FromOptional"];
        /**
         * @description End of a half-open range, exclusive. Absent means unbounded. Each sent bound must be at or after `1900-01-01T00:00:00Z` and before `10000-01-01T00:00:00Z`; otherwise it is refused with `out_of_range` on its own parameter. Digits below a microsecond are dropped before any check. When both bounds are sent, `to` may be at most 731 days after `from`; a longer period is refused with `out_of_range` on `from`.
         * @example 2026-09-01T00:00:00Z
         */
        to?: components["parameters"]["ToOptional"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "outcome_type": "ticket_resolved",
           *           "events": 340,
           *           "quantity": 340,
           *           "priced": null
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["OutcomeTypeList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listValueTemplates: {
    parameters: {
      query?: {
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "support-automation",
           *           "name": "Support automation",
           *           "description": "Tickets an agent resolves or deflects without a human.",
           *           "line_items": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 0,
           *               "provenance_note": "Agree this unit value with the client and record how it was derived."
           *             }
           *           ]
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ValueTemplateList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listCostLineItems: {
    parameters: {
      query?: {
        /** @description Only line items whose label holds this text, matched case-insensitively and anywhere in the label. Every character matches itself: `%`, `_` and `\` are not wildcards. 1 to 200 characters; a longer value is refused with `too_long`. An empty value, or one with leading or trailing whitespace, is refused with `invalid_format`. Combines with the filters by AND, and binds the cursor as a filter does. */
        q?: components["schemas"]["SearchText"];
        /** @description Only line items charged to a client, or only those charged to an agent. Any other value is refused with `invalid_value`. */
        target_kind?: components["schemas"]["CostTargetKind"];
        /** @description Only line items charged to this client or agent, the line item's `target.id`. An id that names nothing in the workspace matches no line item, so the list is empty. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        target_id?: components["schemas"]["UuidInput"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": null,
           *       "total": null,
           *       "data": [
           *         {
           *           "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *           "label": "Hosting",
           *           "target": {
           *             "kind": "client",
           *             "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *             "name": "Acme Logistics"
           *           },
           *           "monthly_amount": 30000,
           *           "currency": "JPY",
           *           "start_date": "2026-07-01",
           *           "end_date": null,
           *           "created_at": "2026-07-20T01:05:00Z",
           *           "updated_at": "2026-07-20T01:05:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["CostLineItemList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createCostLineItem: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "label": "Hosting",
         *       "target": {
         *         "kind": "client",
         *         "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5"
         *       },
         *       "monthly_amount": 30000,
         *       "start_date": "2026-07-01"
         *     }
         */
        "application/json": components["schemas"]["CostLineItemCreate"];
      };
    };
    responses: {
      /** @description Created. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *       "label": "Hosting",
           *       "target": {
           *         "kind": "client",
           *         "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "name": "Acme Logistics"
           *       },
           *       "monthly_amount": 30000,
           *       "currency": "JPY",
           *       "start_date": "2026-07-01",
           *       "end_date": null,
           *       "created_at": "2026-07-20T01:05:00Z",
           *       "updated_at": "2026-07-20T01:05:00Z"
           *     }
           */
          "application/json": components["schemas"]["CostLineItem"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      /** @description `idempotency_key_in_use`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/idempotency_key_in_use",
           *       "title": "A request with this idempotency key is in progress",
           *       "status": 409,
           *       "detail": "Another request with the same `Idempotency-Key` is still running. Retry after it completes.",
           *       "code": "idempotency_key_in_use",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getCostLineItem: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *       "label": "Hosting",
           *       "target": {
           *         "kind": "client",
           *         "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "name": "Acme Logistics"
           *       },
           *       "monthly_amount": 30000,
           *       "currency": "JPY",
           *       "start_date": "2026-07-01",
           *       "end_date": null,
           *       "created_at": "2026-07-20T01:05:00Z",
           *       "updated_at": "2026-07-20T01:05:00Z"
           *     }
           */
          "application/json": components["schemas"]["CostLineItem"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteCostLineItem: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  updateCostLineItem: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    /** @description A JSON Merge Patch (RFC 7396). SDKs send `application/merge-patch+json`; `application/json` is accepted and read the same way. */
    requestBody: {
      content: {
        /**
         * @example {
         *       "end_date": "2026-12-31"
         *     }
         */
        "application/merge-patch+json": components["schemas"]["CostLineItemPatch"];
        /**
         * @example {
         *       "end_date": "2026-12-31"
         *     }
         */
        "application/json": components["schemas"]["CostLineItemPatch"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *       "label": "Hosting",
           *       "target": {
           *         "kind": "client",
           *         "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "name": "Acme Logistics"
           *       },
           *       "monthly_amount": 30000,
           *       "currency": "JPY",
           *       "start_date": "2026-07-01",
           *       "end_date": "2026-12-31",
           *       "created_at": "2026-07-20T01:05:00Z",
           *       "updated_at": "2026-09-01T00:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["CostLineItem"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaTypePatch"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getPriceTable: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "currency": "USD",
           *       "models": [
           *         {
           *           "model": "claude-haiku-5-5",
           *           "input_per_million": 0.1,
           *           "output_per_million": 0.5,
           *           "cache_read_per_million": 0.01,
           *           "cache_write_per_million": 0.125,
           *           "cache_write_long_per_million": 0.2,
           *           "tiers": [
           *             {
           *               "prompt_tokens_over": 100000,
           *               "input_per_million": 0.5,
           *               "output_per_million": 2.5,
           *               "cache_read_per_million": 0.05,
           *               "cache_write_per_million": 0.625,
           *               "cache_write_long_per_million": 1
           *             }
           *           ]
           *         },
           *         {
           *           "model": "claude-sonnet-5-5",
           *           "input_per_million": 2,
           *           "output_per_million": 10,
           *           "cache_read_per_million": 0.1,
           *           "cache_write_per_million": 2.5,
           *           "cache_write_long_per_million": 4,
           *           "tiers": []
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["PriceTable"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  setPriceTable: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "models": [
         *         {
         *           "model": "claude-haiku-5-5",
         *           "input_per_million": 0.1,
         *           "output_per_million": 0.5,
         *           "cache_read_per_million": 0.01,
         *           "cache_write_per_million": 0.125,
         *           "cache_write_long_per_million": 0.2,
         *           "tiers": [
         *             {
         *               "prompt_tokens_over": 100000,
         *               "input_per_million": 0.5,
         *               "output_per_million": 2.5,
         *               "cache_read_per_million": 0.05,
         *               "cache_write_per_million": 0.625,
         *               "cache_write_long_per_million": 1
         *             }
         *           ]
         *         },
         *         {
         *           "model": "claude-sonnet-5-5",
         *           "input_per_million": 2,
         *           "output_per_million": 10,
         *           "cache_read_per_million": 0.1,
         *           "cache_write_per_million": 2.5,
         *           "cache_write_long_per_million": 4,
         *           "tiers": []
         *         }
         *       ]
         *     }
         */
        "application/json": components["schemas"]["PriceTableSet"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "currency": "USD",
           *       "models": [
           *         {
           *           "model": "claude-haiku-5-5",
           *           "input_per_million": 0.1,
           *           "output_per_million": 0.5,
           *           "cache_read_per_million": 0.01,
           *           "cache_write_per_million": 0.125,
           *           "cache_write_long_per_million": 0.2,
           *           "tiers": [
           *             {
           *               "prompt_tokens_over": 100000,
           *               "input_per_million": 0.5,
           *               "output_per_million": 2.5,
           *               "cache_read_per_million": 0.05,
           *               "cache_write_per_million": 0.625,
           *               "cache_write_long_per_million": 1
           *             }
           *           ]
           *         },
           *         {
           *           "model": "claude-sonnet-5-5",
           *           "input_per_million": 2,
           *           "output_per_million": 10,
           *           "cache_read_per_million": 0.1,
           *           "cache_write_per_million": 2.5,
           *           "cache_write_long_per_million": 4,
           *           "tiers": []
           *         }
           *       ]
           *     }
           */
          "application/json": components["schemas"]["PriceTable"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listCalculations: {
    parameters: {
      query?: {
        /** @description Only this client's calculations. An id that names no client in the workspace matches no calculation, so the list is empty. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["schemas"]["UuidInput"];
        /** @description Only calculations in this state. Any other value is refused with `invalid_value`. */
        state?: components["schemas"]["CalculationState"];
        /** @description Only calculations whose period is exactly this calendar month in UTC, from its first instant to the first instant of the next. A period with any other bounds, such as a quarter, a week inside the month, or the month bounded at another offset, does not match. A value not in `YYYY-MM` form is refused with `invalid_format`, and a month before `1900-01` or after `9999-12` with `out_of_range`. */
        month?: components["schemas"]["Month"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": 1,
           *       "total": 1,
           *       "data": [
           *         {
           *           "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "state": "published",
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "currency": "JPY",
           *           "minor_units": 0,
           *           "value_total": 408000,
           *           "cost_total": 85100,
           *           "ratios": {
           *             "roi": 3.7943595769682728,
           *             "value_to_cost": 4.794359576968272,
           *             "undefined_reason": null
           *           },
           *           "checklist": {
           *             "coverage_confirmed": true,
           *             "counts_spot_checked": true,
           *             "costs_reviewed": true,
           *             "unit_values_current": true,
           *             "note": "Spot-checked 20 tickets against the helpdesk export."
           *           },
           *           "created_at": "2026-09-02T00:10:00Z",
           *           "validated_at": "2026-09-02T00:40:00Z",
           *           "published_at": "2026-09-02T00:45:00Z",
           *           "is_current": true,
           *           "coverage_findings": 2
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["WorkspaceCalculationList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getCalculation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "state": "published",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "checklist": {
           *         "coverage_confirmed": true,
           *         "counts_spot_checked": true,
           *         "costs_reviewed": true,
           *         "unit_values_current": true,
           *         "note": "Spot-checked 20 tickets against the helpdesk export."
           *       },
           *       "created_at": "2026-09-02T00:10:00Z",
           *       "validated_at": "2026-09-02T00:40:00Z",
           *       "published_at": "2026-09-02T00:45:00Z",
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000,
           *           "coverage": {
           *             "unpriced_outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "events": 12,
           *                 "quantity": 12,
           *                 "priced": null
           *               }
           *             ],
           *             "unpriced_outcome_types_omitted": 0,
           *             "unmatched_client_keys": [],
           *             "unmatched_client_keys_omitted": 0,
           *             "unattributable_outcome_events": 0,
           *             "client_key_unset": false,
           *             "line_items_empty": false,
           *             "period_precedes_model": false
           *           }
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100,
           *           "manual_lines": [
           *             {
           *               "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *               "label": "Hosting",
           *               "target": {
           *                 "kind": "client",
           *                 "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *                 "name": "Acme Logistics"
           *               },
           *               "monthly_amount": 30000,
           *               "covered_days": 31,
           *               "total": 30000
           *             }
           *           ],
           *           "manual_lines_omitted": 0,
           *           "token_lines": [
           *             {
           *               "model": "gpt-4o",
           *               "prompt_tokens_over": null,
           *               "events": 220,
           *               "tokens_in": 4000000,
           *               "tokens_in_cache_read": 0,
           *               "tokens_in_cache_write": 0,
           *               "tokens_in_cache_write_long": 0,
           *               "tokens_out": 1000000,
           *               "input_per_million": 400,
           *               "output_per_million": 1500,
           *               "cache_read_per_million": null,
           *               "cache_write_per_million": null,
           *               "cache_write_long_per_million": null,
           *               "total": 3100
           *             }
           *           ],
           *           "agent_lines": [
           *             {
           *               "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *               "agent_name": "Support bot",
           *               "pass_through": 52000,
           *               "token_valued": 3100,
           *               "manual": 0,
           *               "total": 55100
           *             }
           *           ],
           *           "agent_lines_omitted": 0,
           *           "coverage": {
           *             "model_events": 260,
           *             "billed_events": 40,
           *             "unpriceable_models": [],
           *             "unpriceable_models_omitted": 0,
           *             "token_valued_events": 220,
           *             "unpriceable_events": 0,
           *             "no_model_events": 0,
           *             "untokened_events": 0,
           *             "outside_model_events": 0,
           *             "unattributed_line_items": [],
           *             "unattributed_line_items_omitted": 0,
           *             "partially_covered_line_items": [],
           *             "partially_covered_line_items_omitted": 0,
           *             "prorated_through": "2026-08-31",
           *             "period_truncated": false
           *           }
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["Calculation"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteCalculation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `calculation_not_draft`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/calculation_not_draft",
           *       "title": "The calculation is not a draft",
           *       "status": 409,
           *       "detail": "Only a draft can be deleted. A validated or published calculation is a record.",
           *       "code": "calculation_not_draft",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "calculation_not_draft";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  validateCalculation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "coverage_confirmed": true,
         *       "counts_spot_checked": true,
         *       "costs_reviewed": true,
         *       "unit_values_current": true,
         *       "note": "Spot-checked 20 tickets against the helpdesk export."
         *     }
         */
        "application/json": components["schemas"]["ChecklistInput"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "state": "validated",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "checklist": {
           *         "coverage_confirmed": true,
           *         "counts_spot_checked": true,
           *         "costs_reviewed": true,
           *         "unit_values_current": true,
           *         "note": "Spot-checked 20 tickets against the helpdesk export."
           *       },
           *       "created_at": "2026-09-02T00:10:00Z",
           *       "validated_at": "2026-09-02T00:40:00Z",
           *       "published_at": null,
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000,
           *           "coverage": {
           *             "unpriced_outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "events": 12,
           *                 "quantity": 12,
           *                 "priced": null
           *               }
           *             ],
           *             "unpriced_outcome_types_omitted": 0,
           *             "unmatched_client_keys": [],
           *             "unmatched_client_keys_omitted": 0,
           *             "unattributable_outcome_events": 0,
           *             "client_key_unset": false,
           *             "line_items_empty": false,
           *             "period_precedes_model": false
           *           }
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100,
           *           "manual_lines": [
           *             {
           *               "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *               "label": "Hosting",
           *               "target": {
           *                 "kind": "client",
           *                 "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *                 "name": "Acme Logistics"
           *               },
           *               "monthly_amount": 30000,
           *               "covered_days": 31,
           *               "total": 30000
           *             }
           *           ],
           *           "manual_lines_omitted": 0,
           *           "token_lines": [
           *             {
           *               "model": "gpt-4o",
           *               "prompt_tokens_over": null,
           *               "events": 220,
           *               "tokens_in": 4000000,
           *               "tokens_in_cache_read": 0,
           *               "tokens_in_cache_write": 0,
           *               "tokens_in_cache_write_long": 0,
           *               "tokens_out": 1000000,
           *               "input_per_million": 400,
           *               "output_per_million": 1500,
           *               "cache_read_per_million": null,
           *               "cache_write_per_million": null,
           *               "cache_write_long_per_million": null,
           *               "total": 3100
           *             }
           *           ],
           *           "agent_lines": [
           *             {
           *               "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *               "agent_name": "Support bot",
           *               "pass_through": 52000,
           *               "token_valued": 3100,
           *               "manual": 0,
           *               "total": 55100
           *             }
           *           ],
           *           "agent_lines_omitted": 0,
           *           "coverage": {
           *             "model_events": 260,
           *             "billed_events": 40,
           *             "unpriceable_models": [],
           *             "unpriceable_models_omitted": 0,
           *             "token_valued_events": 220,
           *             "unpriceable_events": 0,
           *             "no_model_events": 0,
           *             "untokened_events": 0,
           *             "outside_model_events": 0,
           *             "unattributed_line_items": [],
           *             "unattributed_line_items_omitted": 0,
           *             "partially_covered_line_items": [],
           *             "partially_covered_line_items_omitted": 0,
           *             "prorated_through": "2026-08-31",
           *             "period_truncated": false
           *           }
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["Calculation"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `calculation_transition_invalid`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/calculation_transition_invalid",
           *       "title": "The calculation's state does not allow this action",
           *       "status": 409,
           *       "detail": "calculation is not in a state that allows this transition",
           *       "code": "calculation_transition_invalid",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "calculation_transition_invalid";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      500: components["responses"]["InternalError"];
    };
  };
  publishCalculation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "state": "published",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "checklist": {
           *         "coverage_confirmed": true,
           *         "counts_spot_checked": true,
           *         "costs_reviewed": true,
           *         "unit_values_current": true,
           *         "note": "Spot-checked 20 tickets against the helpdesk export."
           *       },
           *       "created_at": "2026-09-02T00:10:00Z",
           *       "validated_at": "2026-09-02T00:40:00Z",
           *       "published_at": "2026-09-02T00:45:00Z",
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000,
           *           "coverage": {
           *             "unpriced_outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "events": 12,
           *                 "quantity": 12,
           *                 "priced": null
           *               }
           *             ],
           *             "unpriced_outcome_types_omitted": 0,
           *             "unmatched_client_keys": [],
           *             "unmatched_client_keys_omitted": 0,
           *             "unattributable_outcome_events": 0,
           *             "client_key_unset": false,
           *             "line_items_empty": false,
           *             "period_precedes_model": false
           *           }
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100,
           *           "manual_lines": [
           *             {
           *               "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *               "label": "Hosting",
           *               "target": {
           *                 "kind": "client",
           *                 "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *                 "name": "Acme Logistics"
           *               },
           *               "monthly_amount": 30000,
           *               "covered_days": 31,
           *               "total": 30000
           *             }
           *           ],
           *           "manual_lines_omitted": 0,
           *           "token_lines": [
           *             {
           *               "model": "gpt-4o",
           *               "prompt_tokens_over": null,
           *               "events": 220,
           *               "tokens_in": 4000000,
           *               "tokens_in_cache_read": 0,
           *               "tokens_in_cache_write": 0,
           *               "tokens_in_cache_write_long": 0,
           *               "tokens_out": 1000000,
           *               "input_per_million": 400,
           *               "output_per_million": 1500,
           *               "cache_read_per_million": null,
           *               "cache_write_per_million": null,
           *               "cache_write_long_per_million": null,
           *               "total": 3100
           *             }
           *           ],
           *           "agent_lines": [
           *             {
           *               "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *               "agent_name": "Support bot",
           *               "pass_through": 52000,
           *               "token_valued": 3100,
           *               "manual": 0,
           *               "total": 55100
           *             }
           *           ],
           *           "agent_lines_omitted": 0,
           *           "coverage": {
           *             "model_events": 260,
           *             "billed_events": 40,
           *             "unpriceable_models": [],
           *             "unpriceable_models_omitted": 0,
           *             "token_valued_events": 220,
           *             "unpriceable_events": 0,
           *             "no_model_events": 0,
           *             "untokened_events": 0,
           *             "outside_model_events": 0,
           *             "unattributed_line_items": [],
           *             "unattributed_line_items_omitted": 0,
           *             "partially_covered_line_items": [],
           *             "partially_covered_line_items_omitted": 0,
           *             "prorated_through": "2026-08-31",
           *             "period_truncated": false
           *           }
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["Calculation"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `calculation_transition_invalid`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/calculation_transition_invalid",
           *       "title": "The calculation's state does not allow this action",
           *       "status": 409,
           *       "detail": "calculation is not in a state that allows this transition",
           *       "code": "calculation_transition_invalid",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "calculation_transition_invalid";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  reopenCalculation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "state": "draft",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "checklist": {
           *         "coverage_confirmed": false,
           *         "counts_spot_checked": false,
           *         "costs_reviewed": false,
           *         "unit_values_current": false,
           *         "note": ""
           *       },
           *       "created_at": "2026-09-02T00:10:00Z",
           *       "validated_at": null,
           *       "published_at": null,
           *       "snapshot": {
           *         "snapshot_version": 2,
           *         "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "ratios": {
           *           "roi": 3.7943595769682728,
           *           "value_to_cost": 4.794359576968272,
           *           "undefined_reason": null
           *         },
           *         "value": {
           *           "value_model": {
           *             "id": "3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f",
           *             "name": "Acme support value",
           *             "version": 3
           *           },
           *           "lines": [
           *             {
           *               "outcome_type": "ticket_resolved",
           *               "label": "Support ticket resolved autonomously",
           *               "unit_value": 1200,
           *               "events": 340,
           *               "quantity": 340,
           *               "total": 408000,
           *               "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *             }
           *           ],
           *           "total": 408000,
           *           "coverage": {
           *             "unpriced_outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "events": 12,
           *                 "quantity": 12,
           *                 "priced": null
           *               }
           *             ],
           *             "unpriced_outcome_types_omitted": 0,
           *             "unmatched_client_keys": [],
           *             "unmatched_client_keys_omitted": 0,
           *             "unattributable_outcome_events": 0,
           *             "client_key_unset": false,
           *             "line_items_empty": false,
           *             "period_precedes_model": false
           *           }
           *         },
           *         "cost": {
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 30000,
           *           "total": 85100,
           *           "manual_lines": [
           *             {
           *               "id": "5e6f7a8b-9c0d-4e1f-8a2b-4c5d6e7f8091",
           *               "label": "Hosting",
           *               "target": {
           *                 "kind": "client",
           *                 "id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *                 "name": "Acme Logistics"
           *               },
           *               "monthly_amount": 30000,
           *               "covered_days": 31,
           *               "total": 30000
           *             }
           *           ],
           *           "manual_lines_omitted": 0,
           *           "token_lines": [
           *             {
           *               "model": "gpt-4o",
           *               "prompt_tokens_over": null,
           *               "events": 220,
           *               "tokens_in": 4000000,
           *               "tokens_in_cache_read": 0,
           *               "tokens_in_cache_write": 0,
           *               "tokens_in_cache_write_long": 0,
           *               "tokens_out": 1000000,
           *               "input_per_million": 400,
           *               "output_per_million": 1500,
           *               "cache_read_per_million": null,
           *               "cache_write_per_million": null,
           *               "cache_write_long_per_million": null,
           *               "total": 3100
           *             }
           *           ],
           *           "agent_lines": [
           *             {
           *               "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *               "agent_name": "Support bot",
           *               "pass_through": 52000,
           *               "token_valued": 3100,
           *               "manual": 0,
           *               "total": 55100
           *             }
           *           ],
           *           "agent_lines_omitted": 0,
           *           "coverage": {
           *             "model_events": 260,
           *             "billed_events": 40,
           *             "unpriceable_models": [],
           *             "unpriceable_models_omitted": 0,
           *             "token_valued_events": 220,
           *             "unpriceable_events": 0,
           *             "no_model_events": 0,
           *             "untokened_events": 0,
           *             "outside_model_events": 0,
           *             "unattributed_line_items": [],
           *             "unattributed_line_items_omitted": 0,
           *             "partially_covered_line_items": [],
           *             "partially_covered_line_items_omitted": 0,
           *             "prorated_through": "2026-08-31",
           *             "period_truncated": false
           *           }
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["Calculation"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `calculation_transition_invalid`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/calculation_transition_invalid",
           *       "title": "The calculation's state does not allow this action",
           *       "status": 409,
           *       "detail": "calculation is not in a state that allows this transition",
           *       "code": "calculation_transition_invalid",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "calculation_transition_invalid";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  listCalculationReports: {
    parameters: {
      query?: {
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *           "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "state": "draft",
           *           "letterhead_client_name": "Acme Logistics",
           *           "letterhead_workspace_name": "Northwind AI",
           *           "note": "August was the first full month on the new routing rules.",
           *           "share_token": null,
           *           "shared_at": null,
           *           "revoked_at": null,
           *           "first_viewed_at": null,
           *           "last_viewed_at": null,
           *           "created_at": "2026-09-02T01:00:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ReportList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createReport: {
    parameters: {
      query?: never;
      header?: {
        /** @description Optional, sent once. 1 to 255 characters of visible ASCII not starting with `"`, or a structured-field String of 1 to 255 visible ASCII characters; the quoted form `"abc"` is the same key as `abc`. A repeat within 24 hours, in the same workspace, with the same method, path, query, media type and body, replays the stored response with `Idempotent-Replayed: true`; with a different request it is `422` `idempotency_key_reused`; while the first is still running it is `409` `idempotency_key_in_use`. Only `2xx` outcomes are stored. A malformed value, `""` included, or the header sent twice is refused with `invalid_format`, located by `header`. */
        "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
      };
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Created. `Location` is `/v1/reports/{id}`. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *       "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "client_name": "Acme Logistics",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "state": "draft",
           *       "letterhead_client_name": "Acme Logistics",
           *       "letterhead_workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "share_token": null,
           *       "shared_at": null,
           *       "revoked_at": null,
           *       "first_viewed_at": null,
           *       "last_viewed_at": null,
           *       "created_at": "2026-09-02T01:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["Report"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `idempotency_key_in_use`, `calculation_not_published`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/calculation_not_published",
           *       "title": "The calculation is not published",
           *       "status": 409,
           *       "detail": "A report can be composed only on a published calculation.",
           *       "code": "calculation_not_published",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "idempotency_key_in_use" | "calculation_not_published";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      422: components["responses"]["IdempotencyKeyReused"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listReports: {
    parameters: {
      query?: {
        /** @description Only reports on this client's calculations. An id that names no client in the workspace matches no report, so the list is empty. An id in any spelling but the RFC 9562 string form is refused with `invalid_format`. */
        client_id?: components["schemas"]["UuidInput"];
        /** @description Only reports in this state. Any other value is refused with `invalid_value`. */
        state?: components["schemas"]["ReportState"];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": null,
           *       "total": null,
           *       "data": [
           *         {
           *           "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *           "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "client_name": "Acme Logistics",
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "state": "shared",
           *           "letterhead_client_name": "Acme Logistics K.K.",
           *           "letterhead_workspace_name": "Northwind AI",
           *           "note": "August was the first full month on the new routing rules.",
           *           "share_token": "q3Vb8Kx0dT1uYwZr5LmN2oPa7sCe4fGh9iJk6lMn0Qp",
           *           "shared_at": "2026-09-03T01:00:00Z",
           *           "revoked_at": null,
           *           "first_viewed_at": "2026-09-03T05:20:00Z",
           *           "last_viewed_at": "2026-09-04T09:10:00Z",
           *           "created_at": "2026-09-02T01:00:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["WorkspaceReportList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  getReport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *       "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "client_name": "Acme Logistics",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "state": "draft",
           *       "letterhead_client_name": "Acme Logistics",
           *       "letterhead_workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "share_token": null,
           *       "shared_at": null,
           *       "revoked_at": null,
           *       "first_viewed_at": null,
           *       "last_viewed_at": null,
           *       "created_at": "2026-09-02T01:00:00Z",
           *       "preview": {
           *         "client_name": "Acme Logistics",
           *         "workspace_name": "Northwind AI",
           *         "note": "August was the first full month on the new routing rules.",
           *         "disclosures": [
           *           {
           *             "kind": "unpriced",
           *             "facts": {
           *               "outcome_types": [
           *                 {
           *                   "outcome_type": "survey_sent",
           *                   "quantity": 12
           *                 }
           *               ],
           *               "outcome_types_omitted": 0
           *             },
           *             "included": true,
           *             "text": null
           *           },
           *           {
           *             "kind": "token_valued",
           *             "facts": {
           *               "events": 220
           *             },
           *             "included": true,
           *             "text": "Model costs for 220 events were valued from token counts at list prices."
           *           }
           *         ],
           *         "period": {
           *           "from": "2026-08-01T00:00:00Z",
           *           "to": "2026-09-01T00:00:00Z"
           *         },
           *         "currency": "JPY",
           *         "minor_units": 0,
           *         "snapshot": {
           *           "snapshot_version": 2,
           *           "currency": "JPY",
           *           "minor_units": 0,
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "ratios": {
           *             "roi": 3.7943595769682728,
           *             "value_to_cost": 4.794359576968272,
           *             "undefined_reason": null
           *           },
           *           "value": {
           *             "value_model": {
           *               "name": "Acme support value",
           *               "version": 3
           *             },
           *             "lines": [
           *               {
           *                 "outcome_type": "ticket_resolved",
           *                 "label": "Support ticket resolved autonomously",
           *                 "unit_value": 1200,
           *                 "events": 340,
           *                 "quantity": 340,
           *                 "total": 408000,
           *                 "provenance_note": "Agreed with Acme ops lead, 2026-07-20: fully loaded cost of a tier-1 ticket."
           *               }
           *             ],
           *             "total": 408000
           *           },
           *           "cost": {
           *             "pass_through": 52000,
           *             "token_valued": 3100,
           *             "manual": 30000,
           *             "total": 85100
           *           }
           *         },
           *         "compared_to": {
           *           "period": {
           *             "from": "2026-07-01T00:00:00Z",
           *             "to": "2026-08-01T00:00:00Z"
           *           },
           *           "value_total": 351600,
           *           "cost_total": 80400,
           *           "roi": 3.373134328358209
           *         }
           *       }
           *     }
           */
          "application/json": components["schemas"]["ReportWithPreview"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  deleteReport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Deleted. */
      204: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `report_shared`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/report_shared",
           *       "title": "The report has been shared",
           *       "status": 409,
           *       "detail": "A shared report cannot be edited, deleted or shared again.",
           *       "code": "report_shared",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "report_shared";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  updateReport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    /** @description A JSON Merge Patch (RFC 7396). SDKs send `application/merge-patch+json`; `application/json` is accepted and read the same way. */
    requestBody: {
      content: {
        /**
         * @example {
         *       "note": "August was the first full month on the new routing rules.",
         *       "disclosures": [
         *         {
         *           "kind": "unpriced",
         *           "included": true,
         *           "text": null
         *         },
         *         {
         *           "kind": "token_valued",
         *           "included": true,
         *           "text": "Model costs for 220 events were valued from token counts at list prices."
         *         }
         *       ]
         *     }
         */
        "application/merge-patch+json": components["schemas"]["ReportPatch"];
        /**
         * @example {
         *       "note": "August was the first full month on the new routing rules.",
         *       "disclosures": [
         *         {
         *           "kind": "unpriced",
         *           "included": true,
         *           "text": null
         *         },
         *         {
         *           "kind": "token_valued",
         *           "included": true,
         *           "text": "Model costs for 220 events were valued from token counts at list prices."
         *         }
         *       ]
         *     }
         */
        "application/json": components["schemas"]["ReportPatch"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *       "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "client_name": "Acme Logistics",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "state": "draft",
           *       "letterhead_client_name": "Acme Logistics",
           *       "letterhead_workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "share_token": null,
           *       "shared_at": null,
           *       "revoked_at": null,
           *       "first_viewed_at": null,
           *       "last_viewed_at": null,
           *       "created_at": "2026-09-02T01:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["Report"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      404: components["responses"]["NotFound"];
      /** @description `report_shared`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/report_shared",
           *       "title": "The report has been shared",
           *       "status": 409,
           *       "detail": "A shared report cannot be edited, deleted or shared again.",
           *       "code": "report_shared",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "report_shared";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaTypePatch"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  shareReport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *       "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "client_name": "Acme Logistics",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "state": "shared",
           *       "letterhead_client_name": "Acme Logistics",
           *       "letterhead_workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "share_token": "q3Vb8Kx0dT1uYwZr5LmN2oPa7sCe4fGh9iJk6lMn0Qp",
           *       "shared_at": "2026-09-02T01:20:00Z",
           *       "revoked_at": null,
           *       "first_viewed_at": null,
           *       "last_viewed_at": null,
           *       "created_at": "2026-09-02T01:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["Report"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `report_shared`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/report_shared",
           *       "title": "The report has been shared",
           *       "status": 409,
           *       "detail": "A shared report cannot be edited, deleted or shared again.",
           *       "code": "report_shared",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "report_shared";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  revokeReport: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "8b9c0d1e-2f3a-4b4c-8d5e-6f708192a3b4",
           *       "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *       "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *       "client_name": "Acme Logistics",
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "state": "revoked",
           *       "letterhead_client_name": "Acme Logistics",
           *       "letterhead_workspace_name": "Northwind AI",
           *       "note": "August was the first full month on the new routing rules.",
           *       "disclosures": [
           *         {
           *           "kind": "unpriced",
           *           "facts": {
           *             "outcome_types": [
           *               {
           *                 "outcome_type": "survey_sent",
           *                 "quantity": 12
           *               }
           *             ],
           *             "outcome_types_omitted": 0
           *           },
           *           "included": true,
           *           "text": null
           *         },
           *         {
           *           "kind": "token_valued",
           *           "facts": {
           *             "events": 220
           *           },
           *           "included": true,
           *           "text": "Model costs for 220 events were valued from token counts at list prices."
           *         }
           *       ],
           *       "share_token": "q3Vb8Kx0dT1uYwZr5LmN2oPa7sCe4fGh9iJk6lMn0Qp",
           *       "shared_at": "2026-09-02T01:20:00Z",
           *       "revoked_at": "2026-09-20T08:00:00Z",
           *       "first_viewed_at": "2026-09-03T00:12:00Z",
           *       "last_viewed_at": "2026-09-18T06:40:00Z",
           *       "created_at": "2026-09-02T01:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["Report"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `report_not_shared`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/report_not_shared",
           *       "title": "The report has no active link",
           *       "status": 409,
           *       "detail": "Revoking a report that was never shared, or is already revoked.",
           *       "code": "report_not_shared",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "report_not_shared";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  getDashboard: {
    parameters: {
      query: {
        /** @description The calendar month, between `1900-01` and `9999-12`. */
        month: components["schemas"]["Month"];
        /** @description Sort key for `clients`. Every key defaults to ascending. A client with no value in the sorted column sorts after every client with one, in both directions. Ties are broken by `name`, A to Z and case-insensitively, whichever way the column runs, then by `id`. The sort orders `clients` only; `top_clients` keeps its own order. */
        sort?: "name" | "value_total" | "cost_total" | "roi" | "renewal_date";
        /** @description Sort direction. */
        dir?: "asc" | "desc";
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "period": {
           *         "from": "2026-08-01T00:00:00Z",
           *         "to": "2026-09-01T00:00:00Z"
           *       },
           *       "period_ended": true,
           *       "latest_published_month": "2026-08",
           *       "value_total": 408000,
           *       "cost_total": 85100,
           *       "ratios": {
           *         "roi": 3.7943595769682728,
           *         "value_to_cost": 4.794359576968272,
           *         "undefined_reason": null
           *       },
           *       "counted": 1,
           *       "clients": [
           *         {
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "name": "Acme Logistics",
           *           "status": "active",
           *           "renewal_date": "2030-12-31",
           *           "value_total": 408000,
           *           "cost_total": 85100,
           *           "roi": 3.7943595769682728,
           *           "reason": null
           *         },
           *         {
           *           "client_id": "7e2d3c4b-5a6f-4d7e-9f80-a1b2c3d4e5f6",
           *           "name": "Fabrikam",
           *           "status": "prospect",
           *           "renewal_date": null,
           *           "value_total": null,
           *           "cost_total": null,
           *           "roi": null,
           *           "reason": "never_published"
           *         }
           *       ],
           *       "clients_omitted": 0,
           *       "top_clients": [
           *         {
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "name": "Acme Logistics",
           *           "status": "active",
           *           "renewal_date": "2030-12-31",
           *           "value_total": 408000,
           *           "cost_total": 85100,
           *           "roi": 3.7943595769682728,
           *           "reason": null
           *         }
           *       ],
           *       "cost_components": {
           *         "pass_through": 52000,
           *         "token_valued": 3100,
           *         "manual": 30000
           *       },
           *       "value_by_outcome": [
           *         {
           *           "outcome_type": "ticket_resolved",
           *           "label": "Support ticket resolved autonomously",
           *           "total": 408000,
           *           "events": 340
           *         }
           *       ],
           *       "value_by_outcome_omitted": 0,
           *       "value_by_outcome_omitted_total": 0,
           *       "agent_costs": [
           *         {
           *           "agent_id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
           *           "agent_name": "Support bot",
           *           "pass_through": 52000,
           *           "token_valued": 3100,
           *           "manual": 0,
           *           "total": 55100
           *         }
           *       ],
           *       "agent_costs_recorded": 1,
           *       "unpriced_outcome_types": [
           *         {
           *           "outcome_type": "survey_sent",
           *           "events": 12
           *         }
           *       ],
           *       "unpriced_outcome_types_omitted": 0,
           *       "unallocated_charges": [],
           *       "unallocated_charges_omitted": 0,
           *       "cost_coverage": {
           *         "token_valued_events": 220,
           *         "unpriceable_models": [],
           *         "unpriceable_models_omitted": 0,
           *         "unpriceable_events": 0,
           *         "uncosted_events": 0,
           *         "outside_model_events": 0,
           *         "recorded": 1
           *       },
           *       "onboarding": {
           *         "has_client": true,
           *         "has_assigned_agent": true,
           *         "has_priced_outcomes": true,
           *         "has_events": true,
           *         "has_published": true
           *       }
           *     }
           */
          "application/json": components["schemas"]["Dashboard"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listRenewals: {
    parameters: {
      query?: {
        /**
         * @description The caller's current date, which every renewal date is rolled against and `window` is measured from. From the current UTC date less one day to the current UTC date plus one, so that any time zone's date is accepted; any other date is refused with `out_of_range`. Absent means the current UTC date. The response's `today` says which date applied, and a cursor is valid only under that date, so send it on later pages. A later page that leaves `today` out and is read after midnight UTC is refused with `invalid_value` on `cursor`.
         * @example 2026-11-10
         */
        today?: components["schemas"]["DateInput"];
        /** @description Only clients whose renewal date falls in this window. Absent lists every date. Any other value is refused with `invalid_value`. */
        window?: components["schemas"]["RenewalWindow"];
        /** @description Only clients with one of these terms, `none` naming a client with no term. Repeat the parameter for several terms, as in `renewal_term=annual&renewal_term=none`; their order does not matter. Absent lists every term. A value sent twice is refused with `duplicate`, and any other value with `invalid_value`. */
        renewal_term?: components["schemas"]["RenewalTermFilter"][];
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
        /** @description Page number, from 1. Reads the list in its documented order at offset `(page − 1) × limit`, and fills `total` with the count of every row matching the filters and search. Without `page` nothing is counted, and `page` and `total` are `null`. Not with `cursor`: both together are refused with `mutually_exclusive` on `cursor`. The offset must not exceed 10,000,000; a larger one is refused with `out_of_range` on `page`. A page past the last returns no rows and the true `total`. The response's `next_cursor` continues the list after the page's last row, so a cursor walk can start from any page. */
        page?: components["parameters"]["NumberedPage"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "page": 1,
           *       "total": 1,
           *       "today": "2026-11-10",
           *       "data": [
           *         {
           *           "client_id": "6f1c2d3e-4b5a-4c6d-8e7f-90a1b2c3d4e5",
           *           "name": "Acme Logistics",
           *           "renewal_date": "2030-12-31",
           *           "renewal_term": "annual",
           *           "roi": 3.7943595769682728,
           *           "period": {
           *             "from": "2026-08-01T00:00:00Z",
           *             "to": "2026-09-01T00:00:00Z"
           *           },
           *           "calculation_id": "7a8b9c0d-1e2f-4a3b-9c4d-5e6f708192a3",
           *           "health": {
           *             "direction": "improving",
           *             "delta_points": 41.9,
           *             "current_roi": 3.7943595769682728,
           *             "prior_roi": 3.373134328358209
           *           },
           *           "unavailable": null,
           *           "prior_period": "2026-07"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["RenewalList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  listApiKeys: {
    parameters: {
      query?: {
        /** @description Page size, 1 to 200. A value outside the range is refused with `out_of_range`, never clamped. */
        limit?: components["parameters"]["Limit"];
        /** @description `next_cursor` from the previous page. Valid only with the filters and sort it was issued under; otherwise refused with `invalid_value`. An empty value is refused with `invalid_format`, like any empty query parameter. `limit` may change between pages. */
        cursor?: components["parameters"]["Cursor"];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "0f8e5a2c-3b1d-4c6e-9a7f-2d4b8c1e6f30",
           *           "name": "production ingest",
           *           "prefix": "aia_AbCdEfGh",
           *           "scopes": [
           *             "ingest"
           *           ],
           *           "created_at": "2026-10-09T09:30:00Z",
           *           "last_used_at": "2026-10-10T02:14:00Z",
           *           "revoked_at": null
           *         },
           *         {
           *           "id": "1e9f6b3d-4c2e-4d7f-8b80-3e5c9d2f7a41",
           *           "name": "Provisioned key",
           *           "prefix": "aia_Zx9Yw8Vu",
           *           "scopes": [
           *             "ingest"
           *           ],
           *           "created_at": "2026-06-01T00:00:00Z",
           *           "last_used_at": "2026-10-09T09:58:00Z",
           *           "revoked_at": "2026-10-09T10:00:00Z"
           *         }
           *       ],
           *       "has_more": false,
           *       "next_cursor": null
           *     }
           */
          "application/json": components["schemas"]["ApiKeyList"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  createApiKey: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "name": "production ingest",
         *       "scopes": [
         *         "ingest"
         *       ]
         *     }
         */
        "application/json": components["schemas"]["ApiKeyCreate"];
      };
    };
    responses: {
      /** @description Created. The only response that carries `token`. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "0f8e5a2c-3b1d-4c6e-9a7f-2d4b8c1e6f30",
           *       "name": "production ingest",
           *       "prefix": "aia_AbCdEfGh",
           *       "scopes": [
           *         "ingest"
           *       ],
           *       "created_at": "2026-10-09T09:30:00Z",
           *       "last_used_at": null,
           *       "revoked_at": null,
           *       "token": "aia_AbCdEfGhq3Vb8Kx0dT1uYwZr5LmN2oPa7sCe4fGh9iJk6lMn0Qp"
           *     }
           */
          "application/json": components["schemas"]["ApiKeyWithToken"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      500: components["responses"]["InternalError"];
    };
  };
  getApiKey: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "0f8e5a2c-3b1d-4c6e-9a7f-2d4b8c1e6f30",
           *       "name": "production ingest",
           *       "prefix": "aia_AbCdEfGh",
           *       "scopes": [
           *         "ingest"
           *       ],
           *       "created_at": "2026-10-09T09:30:00Z",
           *       "last_used_at": null,
           *       "revoked_at": null
           *     }
           */
          "application/json": components["schemas"]["ApiKey"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  revokeApiKey: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description A resource id, in the RFC 9562 string form in either case. A malformed or unknown id is `404` `not_found`, so the response never reveals whether a resource exists; a spelling such as `{<uuid>}` or `urn:uuid:<uuid>` is malformed. */
        id: components["parameters"]["Id"];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "0f8e5a2c-3b1d-4c6e-9a7f-2d4b8c1e6f30",
           *       "name": "production ingest",
           *       "prefix": "aia_AbCdEfGh",
           *       "scopes": [
           *         "ingest"
           *       ],
           *       "created_at": "2026-10-09T09:30:00Z",
           *       "last_used_at": null,
           *       "revoked_at": "2026-10-10T03:00:00Z"
           *     }
           */
          "application/json": components["schemas"]["ApiKey"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenSessionOnly"];
      404: components["responses"]["NotFound"];
      /** @description `api_key_revoked`: the request conflicts with the current state. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/api_key_revoked",
           *       "title": "The API key is already revoked",
           *       "status": 409,
           *       "detail": "Revoking a key that is already revoked.",
           *       "code": "api_key_revoked",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "api_key_revoked";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  getInvite: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. The invite is open, and its address has signed in. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "email": "owner@acme.example"
           *     }
           */
          "application/json": components["schemas"]["OpenInvite"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      /** @description `session_required`: any API key, whatever its scopes. */
      403: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/session_required",
           *       "title": "This action requires a signed-in session",
           *       "status": 403,
           *       "detail": "This action requires a signed-in session; API keys cannot perform it.",
           *       "code": "session_required",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "session_required";
          };
        };
      };
      /** @description No open invite to the session's email address, or the session has no email address. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/not_found",
           *       "title": "The resource was not found",
           *       "status": 404,
           *       "detail": "no open invite for this account",
           *       "code": "not_found",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found";
          };
        };
      };
      /** @description `invite_expired`: the invite's address did not sign in within the 24 hours after it was sent. `email_has_workspace`: the session's account or the invited address already belongs to a workspace. Checked in that order. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/invite_expired",
           *       "title": "The invite has expired",
           *       "status": 409,
           *       "detail": "This invite has expired. Reply to the invite email to ask for a new one.",
           *       "code": "invite_expired",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "invite_expired" | "email_has_workspace";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
    };
  };
  redeemInvite: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. The invited address can now sign in. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "email": "owner@acme.example",
           *       "expires_at": "2026-11-03T09:14:00Z"
           *     }
           */
          "application/json": components["schemas"]["InviteRedemption"];
        };
      };
      400: components["responses"]["BadRequest"];
      /** @description The token is missing, malformed or unknown. */
      404: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/not_found",
           *       "title": "The resource was not found",
           *       "status": 404,
           *       "detail": "invite not found",
           *       "code": "not_found",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?: "not_found";
          };
        };
      };
      /** @description `invite_revoked`, `invite_used` or `invite_expired`: the invite is not open, checked in that order. `email_has_workspace`: the invited address already belongs to a workspace. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          "Cache-Control": components["headers"]["Cache-Control"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/invite_expired",
           *       "title": "The invite has expired",
           *       "status": 409,
           *       "detail": "This invite has expired. Reply to the invite email to ask for a new one.",
           *       "code": "invite_expired",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?:
              | "invite_revoked"
              | "invite_used"
              | "invite_expired"
              | "email_has_workspace";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      500: components["responses"]["InternalError"];
      502: components["responses"]["UpstreamFailed"];
    };
  };
  getWorkspace: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "0f8e2c1a-5b3d-4e6f-8a7b-9c0d1e2f3a4b",
           *       "name": "Acme AI",
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "created_at": "2026-11-02T10:01:12Z"
           *     }
           */
          "application/json": components["schemas"]["Workspace"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  createWorkspace: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "invite_token": "<token from the invite link>",
         *       "name": "Acme AI",
         *       "currency": "JPY"
         *     }
         */
        "application/json": components["schemas"]["WorkspaceCreate"];
      };
    };
    responses: {
      /** @description Created. */
      201: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          Location: components["headers"]["Location"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "id": "0f8e2c1a-5b3d-4e6f-8a7b-9c0d1e2f3a4b",
           *       "name": "Acme AI",
           *       "currency": "JPY",
           *       "minor_units": 0,
           *       "created_at": "2026-11-02T10:01:12Z"
           *     }
           */
          "application/json": components["schemas"]["Workspace"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      /** @description `session_required`: any API key, whatever its scopes. `invite_email_mismatch`: the session's email address is not the one the invite was sent to. It is checked before the invite's state. `account_not_provisioned`: a request without `invite_token` from a session with no open invite to its address and no workspace. */
      403: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/invite_email_mismatch",
           *       "title": "The invite was sent to another email address",
           *       "status": 403,
           *       "detail": "This invite was sent to another email address. Sign in with the address the invite was sent to.",
           *       "code": "invite_email_mismatch",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?:
              | "session_required"
              | "invite_email_mismatch"
              | "account_not_provisioned";
          };
        };
      };
      /** @description `invite_revoked`, `invite_used` or `invite_expired`: the invite is not open, checked in that order. `email_has_workspace`: the session's account or the invited address already belongs to a workspace. */
      409: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "type": "https://api.allisai.ai/errors/invite_used",
           *       "title": "The invite has been used",
           *       "status": 409,
           *       "detail": "This invite has already been used to create a workspace. Sign in instead.",
           *       "code": "invite_used",
           *       "request_id": "3a9f6c1e2b7d4e5f8a0b1c2d3e4f5a6b"
           *     }
           */
          "application/problem+json": components["schemas"]["Problem"] & {
            /** @enum {unknown} */
            code?:
              | "invite_revoked"
              | "invite_used"
              | "invite_expired"
              | "email_has_workspace";
          };
        };
      };
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      500: components["responses"]["InternalError"];
    };
  };
  getOnboarding: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "steps": [
           *         {
           *           "step": "add_client",
           *           "completed": true,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "add_agent",
           *           "completed": false,
           *           "skipped_at": "2026-11-02T10:05:00Z"
           *         },
           *         {
           *           "step": "price_outcomes",
           *           "completed": false,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "bring_in_data",
           *           "completed": false,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "create_draft_calculation",
           *           "completed": false,
           *           "skipped_at": null
           *         }
           *       ],
           *       "current_step": "price_outcomes",
           *       "has_published": false
           *     }
           */
          "application/json": components["schemas"]["Onboarding"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
  setOnboardingSkippedSteps: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        /**
         * @example {
         *       "steps": [
         *         "add_agent"
         *       ]
         *     }
         */
        "application/json": components["schemas"]["OnboardingSkippedStepsSet"];
      };
    };
    responses: {
      /** @description OK. */
      200: {
        headers: {
          "X-Request-Id": components["headers"]["X-Request-Id"];
          RateLimit: components["headers"]["RateLimit"];
          "RateLimit-Policy": components["headers"]["RateLimit-Policy"];
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "steps": [
           *         {
           *           "step": "add_client",
           *           "completed": true,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "add_agent",
           *           "completed": false,
           *           "skipped_at": "2026-11-02T10:05:00Z"
           *         },
           *         {
           *           "step": "price_outcomes",
           *           "completed": false,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "bring_in_data",
           *           "completed": false,
           *           "skipped_at": null
           *         },
           *         {
           *           "step": "create_draft_calculation",
           *           "completed": false,
           *           "skipped_at": null
           *         }
           *       ],
           *       "current_step": "price_outcomes",
           *       "has_published": false
           *     }
           */
          "application/json": components["schemas"]["Onboarding"];
        };
      };
      400: components["responses"]["BadRequest"];
      401: components["responses"]["Unauthenticated"];
      403: components["responses"]["ForbiddenKeyOrSession"];
      413: components["responses"]["PayloadTooLarge"];
      414: components["responses"]["UriTooLong"];
      415: components["responses"]["UnsupportedMediaType"];
      429: components["responses"]["RateLimited"];
      500: components["responses"]["InternalError"];
    };
  };
}
