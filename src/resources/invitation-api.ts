import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  declineInvitationsResponseSchema,
  type DeclineInvitationsResponse,
} from "../models/decline-invitations-response.js";
import {
  deleteInvitationsResponseSchema,
  type DeleteInvitationsResponse,
} from "../models/delete-invitations-response.js";
import {
  getInvitationsCountResponseSchema,
  type GetInvitationsCountResponse,
} from "../models/get-invitations-count-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  invitationDeclineRequestSchema,
  type InvitationDeclineRequest,
} from "../models/invitation-decline-request.js";
import {
  invitationDeleteRequestSchema,
  type InvitationDeleteRequest,
} from "../models/invitation-delete-request.js";
import {
  listInvitationsResponseSchema,
  type ListInvitationsResponse,
} from "../models/list-invitations-response.js";
import type { Servers } from "../servers.js";

export class InvitationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Decline Invitations
   *
   * @remarks
   * Declines invitations sent to the current member account by Amazon Web Services accounts
   * specified by their account IDs.
   *
   * @returns Success
   *
   * @throws {@link InvitationApi.DeclineInvitationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  declineInvitations(
    request: InvitationApi.DeclineInvitationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeclineInvitationsResponse, InvitationApi.DeclineInvitationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/invitation/decline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invitationDeclineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: declineInvitationsResponseSchema },
        errorFactory: InvitationApi.DeclineInvitationsError,
      },
      options,
    );
  }

  /**
   * Delete Invitations
   *
   * @remarks
   * Deletes invitations sent to the current member account by Amazon Web Services accounts
   * specified by their account IDs.
   *
   * @returns Success
   *
   * @throws {@link InvitationApi.DeleteInvitationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInvitations(
    request: InvitationApi.DeleteInvitationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteInvitationsResponse, InvitationApi.DeleteInvitationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/invitation/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invitationDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteInvitationsResponseSchema },
        errorFactory: InvitationApi.DeleteInvitationsError,
      },
      options,
    );
  }

  /**
   * Get Invitations Count
   *
   * @remarks
   * Returns the count of all GuardDuty membership invitations that were sent to the current member
   * account except the currently accepted invitation.
   *
   * @returns Success
   *
   * @throws {@link InvitationApi.GetInvitationsCountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInvitationsCount(
    options?: RequestOptions,
  ): ApiPromise<GetInvitationsCountResponse, InvitationApi.GetInvitationsCountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/invitation/count"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInvitationsCountResponseSchema },
        errorFactory: InvitationApi.GetInvitationsCountError,
      },
      options,
    );
  }

  /**
   * List Invitations
   *
   * @remarks
   * Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link InvitationApi.ListInvitationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInvitations(
    request: InvitationApi.ListInvitationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInvitationsResponse, InvitationApi.ListInvitationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/invitation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInvitationsResponseSchema },
        errorFactory: InvitationApi.ListInvitationsError,
      },
      options,
    );
  }
}

export namespace InvitationApi {
  export type DeclineInvitationsRequest = {
    body?: InvitationDeclineRequest;
  };

  export class DeclineInvitationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeclineInvitationsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteInvitationsRequest = {
    body?: InvitationDeleteRequest;
  };

  export class DeleteInvitationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInvitationsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export class GetInvitationsCountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvitationsCountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListInvitationsRequest = {
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListInvitationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvitationsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
