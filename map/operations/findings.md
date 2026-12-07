<!-- Generated file — do not edit; regenerated with the SDK. -->

# Findings — operations

Accessor: `client.findings` · Source: `src/resources/findings.ts` · 7 operations · Request and error types: namespace `Findings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### archiveFindings2

- **Signature**: `archiveFindings2(request: Findings.ArchiveFindings2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Findings.ArchiveFindings2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/archive`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.ArchiveFindings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ArchiveFindings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsArchiveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsArchiveRequest` | `detectorFindingsArchiveRequestSchema` | `src/models/detector-findings-archive-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createSampleFindings2

- **Signature**: `createSampleFindings2(request: Findings.CreateSampleFindings2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Findings.CreateSampleFindings2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.CreateSampleFindings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.CreateSampleFindings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsCreateRequest` | `detectorFindingsCreateRequestSchema` | `src/models/detector-findings-create-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getFindings2

- **Signature**: `getFindings2(request: Findings.GetFindings2Request, options?: RequestOptions): ApiPromise<GetFindingsResponse, Findings.GetFindings2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.GetFindings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetFindings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsGetRequest` | `detectorFindingsGetRequestSchema` | `src/models/detector-findings-get-request.ts` |
| `GetFindingsResponse` | `getFindingsResponseSchema` | `src/models/get-findings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getFindingsStatistics2

- **Signature**: `getFindingsStatistics2(request: Findings.GetFindingsStatistics2Request, options?: RequestOptions): ApiPromise<GetFindingsStatisticsResponse, Findings.GetFindingsStatistics2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.GetFindingsStatistics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetFindingsStatistics2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsStatisticsRequest` | `detectorFindingsStatisticsRequestSchema` | `src/models/detector-findings-statistics-request.ts` |
| `GetFindingsStatisticsResponse` | `getFindingsStatisticsResponseSchema` | `src/models/get-findings-statistics-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listFindings2

- **Signature**: `listFindings2(request: Findings.ListFindings2Request, options?: RequestOptions): ApiPromise<ListFindingsResponse, Findings.ListFindings2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.ListFindings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ListFindings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsRequest` | `detectorFindingsRequestSchema` | `src/models/detector-findings-request.ts` |
| `ListFindingsResponse` | `listFindingsResponseSchema` | `src/models/list-findings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### unarchiveFindings2

- **Signature**: `unarchiveFindings2(request: Findings.UnarchiveFindings2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Findings.UnarchiveFindings2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/unarchive`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.UnarchiveFindings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.UnarchiveFindings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsUnarchiveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsUnarchiveRequest` | `detectorFindingsUnarchiveRequestSchema` | `src/models/detector-findings-unarchive-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateFindingsFeedback2

- **Signature**: `updateFindingsFeedback2(request: Findings.UpdateFindingsFeedback2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Findings.UpdateFindingsFeedback2Error>`
- **Wire**: `POST /detector/{DetectorId}/findings/feedback`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Findings.UpdateFindingsFeedback2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.UpdateFindingsFeedback2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsFeedbackRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsFeedbackRequest` | `detectorFindingsFeedbackRequestSchema` | `src/models/detector-findings-feedback-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

