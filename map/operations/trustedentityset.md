<!-- Generated file — do not edit; regenerated with the SDK. -->

# Trustedentityset — operations

Accessor: `client.trustedentityset` · Source: `src/resources/trustedentityset.ts` · 5 operations · Request and error types: namespace `Trustedentityset`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrustedEntitySet

- **Signature**: `createTrustedEntitySet(request: Trustedentityset.CreateTrustedEntitySetRequest, options?: RequestOptions): ApiPromise<CreateTrustedEntitySetResponse, Trustedentityset.CreateTrustedEntitySetError>`
- **Wire**: `POST /detector/{DetectorId}/trustedentityset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTrustedEntitySetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Trustedentityset.CreateTrustedEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustedentityset.CreateTrustedEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorTrustedentitysetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorTrustedentitysetRequest` | `detectorTrustedentitysetRequestSchema` | `src/models/detector-trustedentityset-request.ts` |
| `CreateTrustedEntitySetResponse` | `createTrustedEntitySetResponseSchema` | `src/models/create-trusted-entity-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteTrustedEntitySet

- **Signature**: `deleteTrustedEntitySet(request: Trustedentityset.DeleteTrustedEntitySetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Trustedentityset.DeleteTrustedEntitySetError>`
- **Wire**: `DELETE /detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Trustedentityset.DeleteTrustedEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustedentityset.DeleteTrustedEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `trustedEntitySetId` | `path` | `TrustedEntitySetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getTrustedEntitySet

- **Signature**: `getTrustedEntitySet(request: Trustedentityset.GetTrustedEntitySetRequest, options?: RequestOptions): ApiPromise<GetTrustedEntitySetResponse, Trustedentityset.GetTrustedEntitySetError>`
- **Wire**: `GET /detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTrustedEntitySetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Trustedentityset.GetTrustedEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustedentityset.GetTrustedEntitySetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `trustedEntitySetId` | `path` | `TrustedEntitySetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTrustedEntitySetResponse` | `getTrustedEntitySetResponseSchema` | `src/models/get-trusted-entity-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listTrustedEntitySets

- **Signature**: `listTrustedEntitySets(request: Trustedentityset.ListTrustedEntitySetsRequest, options?: RequestOptions): ApiPromise<ListTrustedEntitySetsResponse, Trustedentityset.ListTrustedEntitySetsError>`
- **Wire**: `GET /detector/{DetectorId}/trustedentityset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTrustedEntitySetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Trustedentityset.ListTrustedEntitySetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustedentityset.ListTrustedEntitySetsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTrustedEntitySetsResponse` | `listTrustedEntitySetsResponseSchema` | `src/models/list-trusted-entity-sets-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateTrustedEntitySet

- **Signature**: `updateTrustedEntitySet(request: Trustedentityset.UpdateTrustedEntitySetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Trustedentityset.UpdateTrustedEntitySetError>`
- **Wire**: `POST /detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Trustedentityset.UpdateTrustedEntitySetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustedentityset.UpdateTrustedEntitySetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `trustedEntitySetId` | `path` | `TrustedEntitySetId` | `string` | yes |
| `body` | `body` | — | `DetectorTrustedentitysetRequestUpdateTrustedEntitySet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorTrustedentitysetRequestUpdateTrustedEntitySet` | `detectorTrustedentitysetRequestUpdateTrustedEntitySetSchema` | `src/models/detector-trustedentityset-request-update-trusted-entity-set.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

