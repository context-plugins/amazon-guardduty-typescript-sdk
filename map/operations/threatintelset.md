<!-- Generated file — do not edit; regenerated with the SDK. -->

# Threatintelset — operations

Accessor: `client.threatintelset` · Source: `src/resources/threatintelset.ts` · 5 operations · Request and error types: namespace `Threatintelset`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createThreatIntelSet2

- **Signature**: `createThreatIntelSet2(request: Threatintelset.CreateThreatIntelSet2Request, options?: RequestOptions): ApiPromise<CreateThreatIntelSetResponse, Threatintelset.CreateThreatIntelSet2Error>`
- **Wire**: `POST /detector/{DetectorId}/threatintelset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThreatIntelSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatintelset.CreateThreatIntelSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatintelset.CreateThreatIntelSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorThreatintelsetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorThreatintelsetRequest` | `detectorThreatintelsetRequestSchema` | `src/models/detector-threatintelset-request.ts` |
| `CreateThreatIntelSetResponse` | `createThreatIntelSetResponseSchema` | `src/models/create-threat-intel-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteThreatIntelSet2

- **Signature**: `deleteThreatIntelSet2(request: Threatintelset.DeleteThreatIntelSet2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Threatintelset.DeleteThreatIntelSet2Error>`
- **Wire**: `DELETE /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatintelset.DeleteThreatIntelSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatintelset.DeleteThreatIntelSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatIntelSetId` | `path` | `ThreatIntelSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getThreatIntelSet2

- **Signature**: `getThreatIntelSet2(request: Threatintelset.GetThreatIntelSet2Request, options?: RequestOptions): ApiPromise<GetThreatIntelSetResponse, Threatintelset.GetThreatIntelSet2Error>`
- **Wire**: `GET /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetThreatIntelSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatintelset.GetThreatIntelSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatintelset.GetThreatIntelSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatIntelSetId` | `path` | `ThreatIntelSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetThreatIntelSetResponse` | `getThreatIntelSetResponseSchema` | `src/models/get-threat-intel-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listThreatIntelSets2

- **Signature**: `listThreatIntelSets2(request: Threatintelset.ListThreatIntelSets2Request, options?: RequestOptions): ApiPromise<ListThreatIntelSetsResponse, Threatintelset.ListThreatIntelSets2Error>`
- **Wire**: `GET /detector/{DetectorId}/threatintelset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThreatIntelSetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatintelset.ListThreatIntelSets2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatintelset.ListThreatIntelSets2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThreatIntelSetsResponse` | `listThreatIntelSetsResponseSchema` | `src/models/list-threat-intel-sets-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateThreatIntelSet2

- **Signature**: `updateThreatIntelSet2(request: Threatintelset.UpdateThreatIntelSet2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Threatintelset.UpdateThreatIntelSet2Error>`
- **Wire**: `POST /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Threatintelset.UpdateThreatIntelSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Threatintelset.UpdateThreatIntelSet2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatIntelSetId` | `path` | `ThreatIntelSetId` | `string` | yes |
| `body` | `body` | — | `DetectorThreatintelsetRequestUpdateThreatIntelSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorThreatintelsetRequestUpdateThreatIntelSet` | `detectorThreatintelsetRequestUpdateThreatIntelSetSchema` | `src/models/detector-threatintelset-request-update-threat-intel-set.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

