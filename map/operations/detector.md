<!-- Generated file — do not edit; regenerated with the SDK. -->

# Detector — operations

Accessor: `client.detector` · Source: `src/resources/detector.ts` · 57 operations · Request and error types: namespace `Detector`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptAdministratorInvitation2

- **Signature**: `acceptAdministratorInvitation2(request: Detector.AcceptAdministratorInvitation2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.AcceptAdministratorInvitation2Error>`
- **Wire**: `POST /detector/{DetectorId}/administrator`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.AcceptAdministratorInvitation2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.AcceptAdministratorInvitation2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorAdministratorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorAdministratorRequest` | `detectorAdministratorRequestSchema` | `src/models/detector-administrator-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### acceptInvitation

- **Signature**: `acceptInvitation(request: Detector.AcceptInvitationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.AcceptInvitationError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /detector/{DetectorId}/master`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.AcceptInvitationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.AcceptInvitationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMasterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMasterRequest` | `detectorMasterRequestSchema` | `src/models/detector-master-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### archiveFindings

- **Signature**: `archiveFindings(request: Detector.ArchiveFindingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.ArchiveFindingsError>`
- **Wire**: `POST /detector/{DetectorId}/findings/archive`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ArchiveFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ArchiveFindingsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsArchiveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsArchiveRequest` | `detectorFindingsArchiveRequestSchema` | `src/models/detector-findings-archive-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createDetector

- **Signature**: `createDetector(request?: Detector.CreateDetectorRequest, options?: RequestOptions): ApiPromise<CreateDetectorResponse, Detector.CreateDetectorError>`
- **Wire**: `POST /detector`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDetectorResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateDetectorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DetectorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorRequest` | `detectorRequestSchema` | `src/models/detector-request.ts` |
| `CreateDetectorResponse` | `createDetectorResponseSchema` | `src/models/create-detector-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createFilter

- **Signature**: `createFilter(request: Detector.CreateFilterRequest, options?: RequestOptions): ApiPromise<CreateFilterResponse, Detector.CreateFilterError>`
- **Wire**: `POST /detector/{DetectorId}/filter`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateFilterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFilterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFilterRequest` | `detectorFilterRequestSchema` | `src/models/detector-filter-request.ts` |
| `CreateFilterResponse` | `createFilterResponseSchema` | `src/models/create-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createIpSet

- **Signature**: `createIpSet(request: Detector.CreateIpSetRequest, options?: RequestOptions): ApiPromise<CreateIpSetResponse, Detector.CreateIpSetError>`
- **Wire**: `POST /detector/{DetectorId}/ipset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIpSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateIpSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateIpSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorIpsetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorIpsetRequest` | `detectorIpsetRequestSchema` | `src/models/detector-ipset-request.ts` |
| `CreateIpSetResponse` | `createIpSetResponseSchema` | `src/models/create-ip-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createMembers

- **Signature**: `createMembers(request: Detector.CreateMembersRequest, options?: RequestOptions): ApiPromise<CreateMembersResponse, Detector.CreateMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberRequest` | `detectorMemberRequestSchema` | `src/models/detector-member-request.ts` |
| `CreateMembersResponse` | `createMembersResponseSchema` | `src/models/create-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createPublishingDestination

- **Signature**: `createPublishingDestination(request: Detector.CreatePublishingDestinationRequest, options?: RequestOptions): ApiPromise<CreatePublishingDestinationResponse, Detector.CreatePublishingDestinationError>`
- **Wire**: `POST /detector/{DetectorId}/publishingDestination`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePublishingDestinationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreatePublishingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreatePublishingDestinationRequest` (2):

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

### createSampleFindings

- **Signature**: `createSampleFindings(request: Detector.CreateSampleFindingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.CreateSampleFindingsError>`
- **Wire**: `POST /detector/{DetectorId}/findings/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateSampleFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateSampleFindingsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsCreateRequest` | `detectorFindingsCreateRequestSchema` | `src/models/detector-findings-create-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### createThreatIntelSet

- **Signature**: `createThreatIntelSet(request: Detector.CreateThreatIntelSetRequest, options?: RequestOptions): ApiPromise<CreateThreatIntelSetResponse, Detector.CreateThreatIntelSetError>`
- **Wire**: `POST /detector/{DetectorId}/threatintelset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThreatIntelSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.CreateThreatIntelSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.CreateThreatIntelSetRequest` (2):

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

### deleteDetector

- **Signature**: `deleteDetector(request: Detector.DeleteDetectorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DeleteDetectorError>`
- **Wire**: `DELETE /detector/{DetectorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeleteDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeleteDetectorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteFilter

- **Signature**: `deleteFilter(request: Detector.DeleteFilterRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DeleteFilterError>`
- **Wire**: `DELETE /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeleteFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeleteFilterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteIpSet

- **Signature**: `deleteIpSet(request: Detector.DeleteIpSetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DeleteIpSetError>`
- **Wire**: `DELETE /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeleteIpSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeleteIpSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteMembers

- **Signature**: `deleteMembers(request: Detector.DeleteMembersRequest, options?: RequestOptions): ApiPromise<DeleteMembersResponse, Detector.DeleteMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeleteMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeleteMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberDeleteRequest` | `detectorMemberDeleteRequestSchema` | `src/models/detector-member-delete-request.ts` |
| `DeleteMembersResponse` | `deleteMembersResponseSchema` | `src/models/delete-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deletePublishingDestination

- **Signature**: `deletePublishingDestination(request: Detector.DeletePublishingDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DeletePublishingDestinationError>`
- **Wire**: `DELETE /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeletePublishingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeletePublishingDestinationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `destinationId` | `path` | `DestinationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteThreatIntelSet

- **Signature**: `deleteThreatIntelSet(request: Detector.DeleteThreatIntelSetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DeleteThreatIntelSetError>`
- **Wire**: `DELETE /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DeleteThreatIntelSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DeleteThreatIntelSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatIntelSetId` | `path` | `ThreatIntelSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### describeMalwareScans

- **Signature**: `describeMalwareScans(request: Detector.DescribeMalwareScansRequest, options?: RequestOptions): ApiPromise<DescribeMalwareScansResponse, Detector.DescribeMalwareScansError>`
- **Wire**: `POST /detector/{DetectorId}/malware-scans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeMalwareScansResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DescribeMalwareScansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DescribeMalwareScansRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMalwareScansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMalwareScansRequest` | `detectorMalwareScansRequestSchema` | `src/models/detector-malware-scans-request.ts` |
| `DescribeMalwareScansResponse` | `describeMalwareScansResponseSchema` | `src/models/describe-malware-scans-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### describeOrganizationConfiguration2

- **Signature**: `describeOrganizationConfiguration2(request: Detector.DescribeOrganizationConfiguration2Request, options?: RequestOptions): ApiPromise<DescribeOrganizationConfigurationResponse, Detector.DescribeOrganizationConfiguration2Error>`
- **Wire**: `GET /detector/{DetectorId}/admin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeOrganizationConfigurationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DescribeOrganizationConfiguration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DescribeOrganizationConfiguration2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeOrganizationConfigurationResponse` | `describeOrganizationConfigurationResponseSchema` | `src/models/describe-organization-configuration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### describePublishingDestination

- **Signature**: `describePublishingDestination(request: Detector.DescribePublishingDestinationRequest, options?: RequestOptions): ApiPromise<DescribePublishingDestinationResponse, Detector.DescribePublishingDestinationError>`
- **Wire**: `GET /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePublishingDestinationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DescribePublishingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DescribePublishingDestinationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `destinationId` | `path` | `DestinationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePublishingDestinationResponse` | `describePublishingDestinationResponseSchema` | `src/models/describe-publishing-destination-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateFromAdministratorAccount2

- **Signature**: `disassociateFromAdministratorAccount2(request: Detector.DisassociateFromAdministratorAccount2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DisassociateFromAdministratorAccount2Error>`
- **Wire**: `POST /detector/{DetectorId}/administrator/disassociate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DisassociateFromAdministratorAccount2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DisassociateFromAdministratorAccount2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateFromMasterAccount

- **Signature**: `disassociateFromMasterAccount(request: Detector.DisassociateFromMasterAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.DisassociateFromMasterAccountError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /detector/{DetectorId}/master/disassociate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DisassociateFromMasterAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DisassociateFromMasterAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateMembers

- **Signature**: `disassociateMembers(request: Detector.DisassociateMembersRequest, options?: RequestOptions): ApiPromise<DisassociateMembersResponse, Detector.DisassociateMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.DisassociateMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.DisassociateMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberDisassociateRequest` | `detectorMemberDisassociateRequestSchema` | `src/models/detector-member-disassociate-request.ts` |
| `DisassociateMembersResponse` | `disassociateMembersResponseSchema` | `src/models/disassociate-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getAdministratorAccount2

- **Signature**: `getAdministratorAccount2(request: Detector.GetAdministratorAccount2Request, options?: RequestOptions): ApiPromise<GetAdministratorAccountResponse, Detector.GetAdministratorAccount2Error>`
- **Wire**: `GET /detector/{DetectorId}/administrator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAdministratorAccountResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetAdministratorAccount2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetAdministratorAccount2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAdministratorAccountResponse` | `getAdministratorAccountResponseSchema` | `src/models/get-administrator-account-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getCoverageStatistics

- **Signature**: `getCoverageStatistics(request: Detector.GetCoverageStatisticsRequest, options?: RequestOptions): ApiPromise<GetCoverageStatisticsResponse, Detector.GetCoverageStatisticsError>`
- **Wire**: `POST /detector/{DetectorId}/coverage/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCoverageStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetCoverageStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetCoverageStatisticsRequest` (2):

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

### getDetector

- **Signature**: `getDetector(request: Detector.GetDetectorRequest, options?: RequestOptions): ApiPromise<GetDetectorResponse, Detector.GetDetectorError>`
- **Wire**: `GET /detector/{DetectorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDetectorResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetDetectorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDetectorResponse` | `getDetectorResponseSchema` | `src/models/get-detector-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getFilter

- **Signature**: `getFilter(request: Detector.GetFilterRequest, options?: RequestOptions): ApiPromise<GetFilterResponse, Detector.GetFilterError>`
- **Wire**: `GET /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetFilterRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFilterResponse` | `getFilterResponseSchema` | `src/models/get-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getFindings

- **Signature**: `getFindings(request: Detector.GetFindingsRequest, options?: RequestOptions): ApiPromise<GetFindingsResponse, Detector.GetFindingsError>`
- **Wire**: `POST /detector/{DetectorId}/findings/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetFindingsRequest` (2):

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

### getFindingsStatistics

- **Signature**: `getFindingsStatistics(request: Detector.GetFindingsStatisticsRequest, options?: RequestOptions): ApiPromise<GetFindingsStatisticsResponse, Detector.GetFindingsStatisticsError>`
- **Wire**: `POST /detector/{DetectorId}/findings/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetFindingsStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetFindingsStatisticsRequest` (2):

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

### getIpSet

- **Signature**: `getIpSet(request: Detector.GetIpSetRequest, options?: RequestOptions): ApiPromise<GetIpSetResponse, Detector.GetIpSetError>`
- **Wire**: `GET /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIpSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetIpSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetIpSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIpSetResponse` | `getIpSetResponseSchema` | `src/models/get-ip-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMalwareScanSettings

- **Signature**: `getMalwareScanSettings(request: Detector.GetMalwareScanSettingsRequest, options?: RequestOptions): ApiPromise<GetMalwareScanSettingsResponse, Detector.GetMalwareScanSettingsError>`
- **Wire**: `GET /detector/{DetectorId}/malware-scan-settings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMalwareScanSettingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetMalwareScanSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetMalwareScanSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMalwareScanSettingsResponse` | `getMalwareScanSettingsResponseSchema` | `src/models/get-malware-scan-settings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMasterAccount

- **Signature**: `getMasterAccount(request: Detector.GetMasterAccountRequest, options?: RequestOptions): ApiPromise<GetMasterAccountResponse, Detector.GetMasterAccountError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /detector/{DetectorId}/master`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMasterAccountResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetMasterAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetMasterAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMasterAccountResponse` | `getMasterAccountResponseSchema` | `src/models/get-master-account-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMemberDetectors

- **Signature**: `getMemberDetectors(request: Detector.GetMemberDetectorsRequest, options?: RequestOptions): ApiPromise<GetMemberDetectorsResponse, Detector.GetMemberDetectorsError>`
- **Wire**: `POST /detector/{DetectorId}/member/detector/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMemberDetectorsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetMemberDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetMemberDetectorsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberDetectorGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberDetectorGetRequest` | `detectorMemberDetectorGetRequestSchema` | `src/models/detector-member-detector-get-request.ts` |
| `GetMemberDetectorsResponse` | `getMemberDetectorsResponseSchema` | `src/models/get-member-detectors-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMembers

- **Signature**: `getMembers(request: Detector.GetMembersRequest, options?: RequestOptions): ApiPromise<GetMembersResponse, Detector.GetMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberGetRequest` | `detectorMemberGetRequestSchema` | `src/models/detector-member-get-request.ts` |
| `GetMembersResponse` | `getMembersResponseSchema` | `src/models/get-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getRemainingFreeTrialDays

- **Signature**: `getRemainingFreeTrialDays(request: Detector.GetRemainingFreeTrialDaysRequest, options?: RequestOptions): ApiPromise<GetRemainingFreeTrialDaysResponse, Detector.GetRemainingFreeTrialDaysError>`
- **Wire**: `POST /detector/{DetectorId}/freeTrial/daysRemaining`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRemainingFreeTrialDaysResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetRemainingFreeTrialDaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetRemainingFreeTrialDaysRequest` (2):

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

### getThreatIntelSet

- **Signature**: `getThreatIntelSet(request: Detector.GetThreatIntelSetRequest, options?: RequestOptions): ApiPromise<GetThreatIntelSetResponse, Detector.GetThreatIntelSetError>`
- **Wire**: `GET /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetThreatIntelSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetThreatIntelSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetThreatIntelSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `threatIntelSetId` | `path` | `ThreatIntelSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetThreatIntelSetResponse` | `getThreatIntelSetResponseSchema` | `src/models/get-threat-intel-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getUsageStatistics

- **Signature**: `getUsageStatistics(request: Detector.GetUsageStatisticsRequest, options?: RequestOptions): ApiPromise<GetUsageStatisticsResponse, Detector.GetUsageStatisticsError>`
- **Wire**: `POST /detector/{DetectorId}/usage/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetUsageStatisticsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.GetUsageStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.GetUsageStatisticsRequest` (2):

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

### inviteMembers

- **Signature**: `inviteMembers(request: Detector.InviteMembersRequest, options?: RequestOptions): ApiPromise<InviteMembersResponse, Detector.InviteMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/invite`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InviteMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.InviteMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.InviteMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberInviteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberInviteRequest` | `detectorMemberInviteRequestSchema` | `src/models/detector-member-invite-request.ts` |
| `InviteMembersResponse` | `inviteMembersResponseSchema` | `src/models/invite-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listCoverage

- **Signature**: `listCoverage(request: Detector.ListCoverageRequest, options?: RequestOptions): ApiPromise<ListCoverageResponse, Detector.ListCoverageError>`
- **Wire**: `POST /detector/{DetectorId}/coverage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCoverageResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListCoverageRequest` (2):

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

### listDetectors

- **Signature**: `listDetectors(request?: Detector.ListDetectorsRequest, options?: RequestOptions): ApiPromise<ListDetectorsResponse, Detector.ListDetectorsError>`
- **Wire**: `GET /detector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDetectorsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListDetectorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDetectorsResponse` | `listDetectorsResponseSchema` | `src/models/list-detectors-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listFilters

- **Signature**: `listFilters(request: Detector.ListFiltersRequest, options?: RequestOptions): ApiPromise<ListFiltersResponse, Detector.ListFiltersError>`
- **Wire**: `GET /detector/{DetectorId}/filter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFiltersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListFiltersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFiltersResponse` | `listFiltersResponseSchema` | `src/models/list-filters-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listFindings

- **Signature**: `listFindings(request: Detector.ListFindingsRequest, options?: RequestOptions): ApiPromise<ListFindingsResponse, Detector.ListFindingsError>`
- **Wire**: `POST /detector/{DetectorId}/findings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListFindingsRequest` (2):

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

### listIpSets

- **Signature**: `listIpSets(request: Detector.ListIpSetsRequest, options?: RequestOptions): ApiPromise<ListIpSetsResponse, Detector.ListIpSetsError>`
- **Wire**: `GET /detector/{DetectorId}/ipset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIpSetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListIpSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListIpSetsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIpSetsResponse` | `listIpSetsResponseSchema` | `src/models/list-ip-sets-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listMembers

- **Signature**: `listMembers(request: Detector.ListMembersRequest, options?: RequestOptions): ApiPromise<ListMembersResponse, Detector.ListMembersError>`
- **Wire**: `GET /detector/{DetectorId}/member`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListMembersRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `onlyAssociated` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMembersResponse` | `listMembersResponseSchema` | `src/models/list-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listPublishingDestinations

- **Signature**: `listPublishingDestinations(request: Detector.ListPublishingDestinationsRequest, options?: RequestOptions): ApiPromise<ListPublishingDestinationsResponse, Detector.ListPublishingDestinationsError>`
- **Wire**: `GET /detector/{DetectorId}/publishingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPublishingDestinationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListPublishingDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListPublishingDestinationsRequest` (3):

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

### listThreatIntelSets

- **Signature**: `listThreatIntelSets(request: Detector.ListThreatIntelSetsRequest, options?: RequestOptions): ApiPromise<ListThreatIntelSetsResponse, Detector.ListThreatIntelSetsError>`
- **Wire**: `GET /detector/{DetectorId}/threatintelset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThreatIntelSetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.ListThreatIntelSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.ListThreatIntelSetsRequest` (3):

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

### startMonitoringMembers

- **Signature**: `startMonitoringMembers(request: Detector.StartMonitoringMembersRequest, options?: RequestOptions): ApiPromise<StartMonitoringMembersResponse, Detector.StartMonitoringMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMonitoringMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.StartMonitoringMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.StartMonitoringMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberStartRequest` | `detectorMemberStartRequestSchema` | `src/models/detector-member-start-request.ts` |
| `StartMonitoringMembersResponse` | `startMonitoringMembersResponseSchema` | `src/models/start-monitoring-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### stopMonitoringMembers

- **Signature**: `stopMonitoringMembers(request: Detector.StopMonitoringMembersRequest, options?: RequestOptions): ApiPromise<StopMonitoringMembersResponse, Detector.StopMonitoringMembersError>`
- **Wire**: `POST /detector/{DetectorId}/member/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopMonitoringMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.StopMonitoringMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.StopMonitoringMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberStopRequest` | `detectorMemberStopRequestSchema` | `src/models/detector-member-stop-request.ts` |
| `StopMonitoringMembersResponse` | `stopMonitoringMembersResponseSchema` | `src/models/stop-monitoring-members-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### unarchiveFindings

- **Signature**: `unarchiveFindings(request: Detector.UnarchiveFindingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UnarchiveFindingsError>`
- **Wire**: `POST /detector/{DetectorId}/findings/unarchive`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UnarchiveFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UnarchiveFindingsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsUnarchiveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsUnarchiveRequest` | `detectorFindingsUnarchiveRequestSchema` | `src/models/detector-findings-unarchive-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateDetector

- **Signature**: `updateDetector(request: Detector.UpdateDetectorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateDetectorError>`
- **Wire**: `POST /detector/{DetectorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateDetectorRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorRequestUpdateDetector` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorRequestUpdateDetector` | `detectorRequestUpdateDetectorSchema` | `src/models/detector-request-update-detector.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateFilter

- **Signature**: `updateFilter(request: Detector.UpdateFilterRequest, options?: RequestOptions): ApiPromise<UpdateFilterResponse, Detector.UpdateFilterError>`
- **Wire**: `POST /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateFilterRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |
| `body` | `body` | — | `DetectorFilterRequestUpdateFilter` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFilterRequestUpdateFilter` | `detectorFilterRequestUpdateFilterSchema` | `src/models/detector-filter-request-update-filter.ts` |
| `UpdateFilterResponse` | `updateFilterResponseSchema` | `src/models/update-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateFindingsFeedback

- **Signature**: `updateFindingsFeedback(request: Detector.UpdateFindingsFeedbackRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateFindingsFeedbackError>`
- **Wire**: `POST /detector/{DetectorId}/findings/feedback`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateFindingsFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateFindingsFeedbackRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFindingsFeedbackRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFindingsFeedbackRequest` | `detectorFindingsFeedbackRequestSchema` | `src/models/detector-findings-feedback-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateIpSet

- **Signature**: `updateIpSet(request: Detector.UpdateIpSetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateIpSetError>`
- **Wire**: `POST /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateIpSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateIpSetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |
| `body` | `body` | — | `DetectorIpsetRequestUpdateIpSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorIpsetRequestUpdateIpSet` | `detectorIpsetRequestUpdateIpSetSchema` | `src/models/detector-ipset-request-update-ip-set.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateMalwareScanSettings

- **Signature**: `updateMalwareScanSettings(request: Detector.UpdateMalwareScanSettingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateMalwareScanSettingsError>`
- **Wire**: `POST /detector/{DetectorId}/malware-scan-settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateMalwareScanSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateMalwareScanSettingsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `GetMalwareScanSettingsResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMalwareScanSettingsResponse` | `getMalwareScanSettingsResponseSchema` | `src/models/get-malware-scan-settings-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateMemberDetectors

- **Signature**: `updateMemberDetectors(request: Detector.UpdateMemberDetectorsRequest, options?: RequestOptions): ApiPromise<UpdateMemberDetectorsResponse, Detector.UpdateMemberDetectorsError>`
- **Wire**: `POST /detector/{DetectorId}/member/detector/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMemberDetectorsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateMemberDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateMemberDetectorsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMemberDetectorUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMemberDetectorUpdateRequest` | `detectorMemberDetectorUpdateRequestSchema` | `src/models/detector-member-detector-update-request.ts` |
| `UpdateMemberDetectorsResponse` | `updateMemberDetectorsResponseSchema` | `src/models/update-member-detectors-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateOrganizationConfiguration2

- **Signature**: `updateOrganizationConfiguration2(request: Detector.UpdateOrganizationConfiguration2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateOrganizationConfiguration2Error>`
- **Wire**: `POST /detector/{DetectorId}/admin`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateOrganizationConfiguration2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateOrganizationConfiguration2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorAdminRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorAdminRequest` | `detectorAdminRequestSchema` | `src/models/detector-admin-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updatePublishingDestination

- **Signature**: `updatePublishingDestination(request: Detector.UpdatePublishingDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdatePublishingDestinationError>`
- **Wire**: `POST /detector/{DetectorId}/publishingDestination/{DestinationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdatePublishingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdatePublishingDestinationRequest` (3):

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

### updateThreatIntelSet

- **Signature**: `updateThreatIntelSet(request: Detector.UpdateThreatIntelSetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detector.UpdateThreatIntelSetError>`
- **Wire**: `POST /detector/{DetectorId}/threatintelset/{ThreatIntelSetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Detector.UpdateThreatIntelSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detector.UpdateThreatIntelSetRequest` (3):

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

