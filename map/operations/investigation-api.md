<!-- Generated file — do not edit; regenerated with the SDK. -->

# InvestigationApi — operations

Accessor: `client.investigationApi` · Source: `src/resources/investigation-api.ts` · 3 operations · Request and error types: namespace `InvestigationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInvestigation

- **Signature**: `createInvestigation(request: InvestigationApi.CreateInvestigationRequest, options?: RequestOptions): ApiPromise<CreateInvestigationResponse, InvestigationApi.CreateInvestigationError>`
- **Wire**: `POST /detector/{DetectorId}/investigation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInvestigationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvestigationApi.CreateInvestigationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvestigationApi.CreateInvestigationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorInvestigationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorInvestigationRequest` | `detectorInvestigationRequestSchema` | `src/models/detector-investigation-request.ts` |
| `CreateInvestigationResponse` | `createInvestigationResponseSchema` | `src/models/create-investigation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getInvestigation

- **Signature**: `getInvestigation(request: InvestigationApi.GetInvestigationRequest, options?: RequestOptions): ApiPromise<GetInvestigationResponse, InvestigationApi.GetInvestigationError>`
- **Wire**: `GET /detector/{DetectorId}/investigation/{InvestigationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInvestigationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvestigationApi.GetInvestigationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvestigationApi.GetInvestigationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `investigationId` | `path` | `InvestigationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInvestigationResponse` | `getInvestigationResponseSchema` | `src/models/get-investigation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listInvestigations

- **Signature**: `listInvestigations(request: InvestigationApi.ListInvestigationsRequest, options?: RequestOptions): ApiPromise<ListInvestigationsResponse, InvestigationApi.ListInvestigationsError>`
- **Wire**: `POST /detector/{DetectorId}/investigation/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInvestigationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvestigationApi.ListInvestigationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvestigationApi.ListInvestigationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorInvestigationListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorInvestigationListRequest` | `detectorInvestigationListRequestSchema` | `src/models/detector-investigation-list-request.ts` |
| `ListInvestigationsResponse` | `listInvestigationsResponseSchema` | `src/models/list-investigations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

