<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 8 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCoverageStatistics2

- **Signature**: `getCoverageStatistics2(request: Operations.GetCoverageStatistics2Request, options?: RequestOptions): ApiPromise<GetCoverageStatisticsResponse, Operations.GetCoverageStatistics2Error>`
- **Wire**: `POST /detector/{DetectorId}/coverage/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCoverageStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.GetCoverageStatistics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCoverageStatistics2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorCoverageStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorCoverageStatisticsRequest` | `detectorCoverageStatisticsRequestSchema` | `src/models/detector-coverage-statistics-request.ts` |
| `GetCoverageStatisticsResponse` | `getCoverageStatisticsResponseSchema` | `src/models/get-coverage-statistics-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMalwareScanSettings2

- **Signature**: `getMalwareScanSettings2(request: Operations.GetMalwareScanSettings2Request, options?: RequestOptions): ApiPromise<GetMalwareScanSettingsResponse, Operations.GetMalwareScanSettings2Error>`
- **Wire**: `GET /detector/{DetectorId}/malware-scan-settings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMalwareScanSettingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.GetMalwareScanSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMalwareScanSettings2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMalwareScanSettingsResponse` | `getMalwareScanSettingsResponseSchema` | `src/models/get-malware-scan-settings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getOrganizationStatistics

- **Signature**: `getOrganizationStatistics(options?: RequestOptions): ApiPromise<GetOrganizationStatisticsResponse, Operations.GetOrganizationStatisticsError>`
- **Wire**: `GET /organization/statistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrganizationStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.GetOrganizationStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrganizationStatisticsResponse` | `getOrganizationStatisticsResponseSchema` | `src/models/get-organization-statistics-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getRemainingFreeTrialDays2

- **Signature**: `getRemainingFreeTrialDays2(request: Operations.GetRemainingFreeTrialDays2Request, options?: RequestOptions): ApiPromise<GetRemainingFreeTrialDaysResponse, Operations.GetRemainingFreeTrialDays2Error>`
- **Wire**: `POST /detector/{DetectorId}/freeTrial/daysRemaining`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRemainingFreeTrialDaysResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.GetRemainingFreeTrialDays2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRemainingFreeTrialDays2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFreeTrialDaysRemainingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFreeTrialDaysRemainingRequest` | `detectorFreeTrialDaysRemainingRequestSchema` | `src/models/detector-free-trial-days-remaining-request.ts` |
| `GetRemainingFreeTrialDaysResponse` | `getRemainingFreeTrialDaysResponseSchema` | `src/models/get-remaining-free-trial-days-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getUsageStatistics2

- **Signature**: `getUsageStatistics2(request: Operations.GetUsageStatistics2Request, options?: RequestOptions): ApiPromise<GetUsageStatisticsResponse, Operations.GetUsageStatistics2Error>`
- **Wire**: `POST /detector/{DetectorId}/usage/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetUsageStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.GetUsageStatistics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUsageStatistics2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorUsageStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorUsageStatisticsRequest` | `detectorUsageStatisticsRequestSchema` | `src/models/detector-usage-statistics-request.ts` |
| `GetUsageStatisticsResponse` | `getUsageStatisticsResponseSchema` | `src/models/get-usage-statistics-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listCoverage2

- **Signature**: `listCoverage2(request: Operations.ListCoverage2Request, options?: RequestOptions): ApiPromise<ListCoverageResponse, Operations.ListCoverage2Error>`
- **Wire**: `POST /detector/{DetectorId}/coverage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCoverageResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.ListCoverage2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCoverage2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorCoverageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorCoverageRequest` | `detectorCoverageRequestSchema` | `src/models/detector-coverage-request.ts` |
| `ListCoverageResponse` | `listCoverageResponseSchema` | `src/models/list-coverage-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### sendObjectMalwareScan

- **Signature**: `sendObjectMalwareScan(request?: Operations.SendObjectMalwareScanRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.SendObjectMalwareScanError>`
- **Wire**: `POST /object-malware-scan/send`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.SendObjectMalwareScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendObjectMalwareScanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ObjectMalwareScanSendRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ObjectMalwareScanSendRequest` | `objectMalwareScanSendRequestSchema` | `src/models/object-malware-scan-send-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateMalwareScanSettings2

- **Signature**: `updateMalwareScanSettings2(request: Operations.UpdateMalwareScanSettings2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateMalwareScanSettings2Error>`
- **Wire**: `POST /detector/{DetectorId}/malware-scan-settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Operations.UpdateMalwareScanSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateMalwareScanSettings2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `GetMalwareScanSettingsResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMalwareScanSettingsResponse` | `getMalwareScanSettingsResponseSchema` | `src/models/get-malware-scan-settings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

