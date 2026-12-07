<!-- Generated file — do not edit; regenerated with the SDK. -->

# Threatentityset — operations

Accessor: `client.threatentityset` · Source: `src/resources/threatentityset.ts` · 5 operations · Request and error types: namespace `Threatentityset`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createThreatEntitySet

- **Signature**: `createThreatEntitySet(request: Threatentityset.CreateThreatEntitySetRequest, options?: RequestOptions): ApiPromise<CreateThreatEntitySetResponse, Threatentityset.CreateThreatEntitySetError>`
- **Wire**: `POST /detector/{DetectorId}/threatentityset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThreatEntitySetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatentityset.CreateThreatEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatentityset.CreateThreatEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorThreatentitysetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorThreatentitysetRequest` | `detectorThreatentitysetRequestSchema` | `src/models/detector-threatentityset-request.ts` |
| `CreateThreatEntitySetResponse` | `createThreatEntitySetResponseSchema` | `src/models/create-threat-entity-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteThreatEntitySet

- **Signature**: `deleteThreatEntitySet(request: Threatentityset.DeleteThreatEntitySetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Threatentityset.DeleteThreatEntitySetError>`
- **Wire**: `DELETE /detector/{DetectorId}/threatentityset/{ThreatEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatentityset.DeleteThreatEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatentityset.DeleteThreatEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatEntitySetId` | `path` | `ThreatEntitySetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getThreatEntitySet

- **Signature**: `getThreatEntitySet(request: Threatentityset.GetThreatEntitySetRequest, options?: RequestOptions): ApiPromise<GetThreatEntitySetResponse, Threatentityset.GetThreatEntitySetError>`
- **Wire**: `GET /detector/{DetectorId}/threatentityset/{ThreatEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetThreatEntitySetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatentityset.GetThreatEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatentityset.GetThreatEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatEntitySetId` | `path` | `ThreatEntitySetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetThreatEntitySetResponse` | `getThreatEntitySetResponseSchema` | `src/models/get-threat-entity-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listThreatEntitySets

- **Signature**: `listThreatEntitySets(request: Threatentityset.ListThreatEntitySetsRequest, options?: RequestOptions): ApiPromise<ListThreatEntitySetsResponse, Threatentityset.ListThreatEntitySetsError>`
- **Wire**: `GET /detector/{DetectorId}/threatentityset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThreatEntitySetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatentityset.ListThreatEntitySetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatentityset.ListThreatEntitySetsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThreatEntitySetsResponse` | `listThreatEntitySetsResponseSchema` | `src/models/list-threat-entity-sets-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateThreatEntitySet

- **Signature**: `updateThreatEntitySet(request: Threatentityset.UpdateThreatEntitySetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Threatentityset.UpdateThreatEntitySetError>`
- **Wire**: `POST /detector/{DetectorId}/threatentityset/{ThreatEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatentityset.UpdateThreatEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatentityset.UpdateThreatEntitySetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatEntitySetId` | `path` | `ThreatEntitySetId` | `string` | yes |
| `body` | `body` | — | `DetectorThreatentitysetRequestUpdateThreatEntitySet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorThreatentitysetRequestUpdateThreatEntitySet` | `detectorThreatentitysetRequestUpdateThreatEntitySetSchema` | `src/models/detector-threatentityset-request-update-threat-entity-set.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

