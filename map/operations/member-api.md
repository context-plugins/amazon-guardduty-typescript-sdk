<!-- Generated file — do not edit; regenerated with the SDK. -->

# MemberApi — operations

Accessor: `client.memberApi` · Source: `src/resources/member-api.ts` · 10 operations · Request and error types: namespace `MemberApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMembers2

- **Signature**: `createMembers2(request: MemberApi.CreateMembers2Request, options?: RequestOptions): ApiPromise<CreateMembersResponse, MemberApi.CreateMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.CreateMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.CreateMembers2Request` (2):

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

### deleteMembers2

- **Signature**: `deleteMembers2(request: MemberApi.DeleteMembers2Request, options?: RequestOptions): ApiPromise<DeleteMembersResponse, MemberApi.DeleteMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.DeleteMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.DeleteMembers2Request` (2):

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

### disassociateMembers2

- **Signature**: `disassociateMembers2(request: MemberApi.DisassociateMembers2Request, options?: RequestOptions): ApiPromise<DisassociateMembersResponse, MemberApi.DisassociateMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.DisassociateMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.DisassociateMembers2Request` (2):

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

### getMemberDetectors2

- **Signature**: `getMemberDetectors2(request: MemberApi.GetMemberDetectors2Request, options?: RequestOptions): ApiPromise<GetMemberDetectorsResponse, MemberApi.GetMemberDetectors2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/detector/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMemberDetectorsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.GetMemberDetectors2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.GetMemberDetectors2Request` (2):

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

### getMembers2

- **Signature**: `getMembers2(request: MemberApi.GetMembers2Request, options?: RequestOptions): ApiPromise<GetMembersResponse, MemberApi.GetMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.GetMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.GetMembers2Request` (2):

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

### inviteMembers2

- **Signature**: `inviteMembers2(request: MemberApi.InviteMembers2Request, options?: RequestOptions): ApiPromise<InviteMembersResponse, MemberApi.InviteMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/invite`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InviteMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.InviteMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.InviteMembers2Request` (2):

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

### listMembers2

- **Signature**: `listMembers2(request: MemberApi.ListMembers2Request, options?: RequestOptions): ApiPromise<ListMembersResponse, MemberApi.ListMembers2Error>`
- **Wire**: `GET /detector/{DetectorId}/member`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.ListMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.ListMembers2Request` (4):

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

### startMonitoringMembers2

- **Signature**: `startMonitoringMembers2(request: MemberApi.StartMonitoringMembers2Request, options?: RequestOptions): ApiPromise<StartMonitoringMembersResponse, MemberApi.StartMonitoringMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMonitoringMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.StartMonitoringMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.StartMonitoringMembers2Request` (2):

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

### stopMonitoringMembers2

- **Signature**: `stopMonitoringMembers2(request: MemberApi.StopMonitoringMembers2Request, options?: RequestOptions): ApiPromise<StopMonitoringMembersResponse, MemberApi.StopMonitoringMembers2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopMonitoringMembersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.StopMonitoringMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.StopMonitoringMembers2Request` (2):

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

### updateMemberDetectors2

- **Signature**: `updateMemberDetectors2(request: MemberApi.UpdateMemberDetectors2Request, options?: RequestOptions): ApiPromise<UpdateMemberDetectorsResponse, MemberApi.UpdateMemberDetectors2Error>`
- **Wire**: `POST /detector/{DetectorId}/member/detector/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMemberDetectorsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MemberApi.UpdateMemberDetectors2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberApi.UpdateMemberDetectors2Request` (2):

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

