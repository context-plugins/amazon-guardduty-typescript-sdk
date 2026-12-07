<!-- Generated file — do not edit; regenerated with the SDK. -->

# Publishingdestination — operations

Accessor: `client.publishingdestination` · Source: `src/resources/publishingdestination.ts` · 5 operations · Request and error types: namespace `Publishingdestination`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPublishingDestination2

- **Signature**: `createPublishingDestination2(request: Publishingdestination.CreatePublishingDestination2Request, options?: RequestOptions): ApiPromise<CreatePublishingDestinationResponse, Publishingdestination.CreatePublishingDestination2Error>`
- **Wire**: `POST /detector/{DetectorId}/publishingDestination`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePublishingDestinationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Publishingdestination.CreatePublishingDestination2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Publishingdestination.CreatePublishingDestination2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorPublishingDestinationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorPublishingDestinationRequest` | `detectorPublishingDestinationRequestSchema` | `src/models/detector-publishing-destination-request.ts` |
| `CreatePublishingDestinationResponse` | `createPublishingDestinationResponseSchema` | `src/models/create-publishing-destination-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deletePublishingDestination2

- **Signature**: `deletePublishingDestination2(request: Publishingdestination.DeletePublishingDestination2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Publishingdestination.DeletePublishingDestination2Error>`
- **Wire**: `DELETE /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Publishingdestination.DeletePublishingDestination2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Publishingdestination.DeletePublishingDestination2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `destinationId` | `path` | `DestinationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### describePublishingDestination2

- **Signature**: `describePublishingDestination2(request: Publishingdestination.DescribePublishingDestination2Request, options?: RequestOptions): ApiPromise<DescribePublishingDestinationResponse, Publishingdestination.DescribePublishingDestination2Error>`
- **Wire**: `GET /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePublishingDestinationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Publishingdestination.DescribePublishingDestination2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Publishingdestination.DescribePublishingDestination2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `destinationId` | `path` | `DestinationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePublishingDestinationResponse` | `describePublishingDestinationResponseSchema` | `src/models/describe-publishing-destination-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listPublishingDestinations2

- **Signature**: `listPublishingDestinations2(request: Publishingdestination.ListPublishingDestinations2Request, options?: RequestOptions): ApiPromise<ListPublishingDestinationsResponse, Publishingdestination.ListPublishingDestinations2Error>`
- **Wire**: `GET /detector/{DetectorId}/publishingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPublishingDestinationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Publishingdestination.ListPublishingDestinations2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Publishingdestination.ListPublishingDestinations2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPublishingDestinationsResponse` | `listPublishingDestinationsResponseSchema` | `src/models/list-publishing-destinations-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updatePublishingDestination2

- **Signature**: `updatePublishingDestination2(request: Publishingdestination.UpdatePublishingDestination2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Publishingdestination.UpdatePublishingDestination2Error>`
- **Wire**: `POST /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Publishingdestination.UpdatePublishingDestination2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Publishingdestination.UpdatePublishingDestination2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `destinationId` | `path` | `DestinationId` | `string` | yes |
| `body` | `body` | — | `DetectorPublishingDestinationRequestUpdatePublishingDestination` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorPublishingDestinationRequestUpdatePublishingDestination` | `detectorPublishingDestinationRequestUpdatePublishingDestinationSchema` | `src/models/detector-publishing-destination-request-update-publishing-destination.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

