<!-- Generated file — do not edit; regenerated with the SDK. -->

# InvitationApi — operations

Accessor: `client.invitationApi` · Source: `src/resources/invitation-api.ts` · 4 operations · Request and error types: namespace `InvitationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### declineInvitations

- **Signature**: `declineInvitations(request?: InvitationApi.DeclineInvitationsRequest, options?: RequestOptions): ApiPromise<DeclineInvitationsResponse, InvitationApi.DeclineInvitationsError>`
- **Wire**: `POST /invitation/decline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeclineInvitationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvitationApi.DeclineInvitationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvitationApi.DeclineInvitationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvitationDeclineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvitationDeclineRequest` | `invitationDeclineRequestSchema` | `src/models/invitation-decline-request.ts` |
| `DeclineInvitationsResponse` | `declineInvitationsResponseSchema` | `src/models/decline-invitations-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteInvitations

- **Signature**: `deleteInvitations(request?: InvitationApi.DeleteInvitationsRequest, options?: RequestOptions): ApiPromise<DeleteInvitationsResponse, InvitationApi.DeleteInvitationsError>`
- **Wire**: `POST /invitation/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteInvitationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvitationApi.DeleteInvitationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvitationApi.DeleteInvitationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvitationDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvitationDeleteRequest` | `invitationDeleteRequestSchema` | `src/models/invitation-delete-request.ts` |
| `DeleteInvitationsResponse` | `deleteInvitationsResponseSchema` | `src/models/delete-invitations-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getInvitationsCount

- **Signature**: `getInvitationsCount(options?: RequestOptions): ApiPromise<GetInvitationsCountResponse, InvitationApi.GetInvitationsCountError>`
- **Wire**: `GET /invitation/count`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInvitationsCountResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvitationApi.GetInvitationsCountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInvitationsCountResponse` | `getInvitationsCountResponseSchema` | `src/models/get-invitations-count-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listInvitations

- **Signature**: `listInvitations(request?: InvitationApi.ListInvitationsRequest, options?: RequestOptions): ApiPromise<ListInvitationsResponse, InvitationApi.ListInvitationsError>`
- **Wire**: `GET /invitation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInvitationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `InvitationApi.ListInvitationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvitationApi.ListInvitationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInvitationsResponse` | `listInvitationsResponseSchema` | `src/models/list-invitations-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

