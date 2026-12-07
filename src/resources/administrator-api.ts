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
  detectorAdministratorRequestSchema,
  type DetectorAdministratorRequest,
} from "../models/detector-administrator-request.js";
import {
  getAdministratorAccountResponseSchema,
  type GetAdministratorAccountResponse,
} from "../models/get-administrator-account-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import type { Servers } from "../servers.js";

export class AdministratorApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Administrator Invitation
   *
   * @remarks
   * Accepts the invitation to be a member account and get monitored by a GuardDuty administrator
   * account that sent the invitation.
   *
   * @returns Success
   *
   * @throws {@link AdministratorApi.AcceptAdministratorInvitationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptAdministratorInvitation(
    request: AdministratorApi.AcceptAdministratorInvitationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AdministratorApi.AcceptAdministratorInvitationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorAdministratorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AdministratorApi.AcceptAdministratorInvitationError,
      },
      options,
    );
  }

  /**
   * Disassociate From Administrator Account
   *
   * @remarks
   * Disassociates the current GuardDuty member account from its administrator account. When you
   * disassociate an invited member from a GuardDuty delegated administrator, the member account
   * details obtained from the CreateMembers API, including the associated email addresses, are
   * retained. This is done so that the delegated administrator can invoke the InviteMembers API
   * without the need to invoke the CreateMembers API again. To remove the details associated with a
   * member account, the delegated administrator must invoke the DeleteMembers API. With
   * autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an
   * error if you attempt to disable GuardDuty in a member account.
   *
   * @returns Success
   *
   * @throws {@link AdministratorApi.DisassociateFromAdministratorAccountError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateFromAdministratorAccount(
    request: AdministratorApi.DisassociateFromAdministratorAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AdministratorApi.DisassociateFromAdministratorAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AdministratorApi.DisassociateFromAdministratorAccountError,
      },
      options,
    );
  }

  /**
   * Get Administrator Account
   *
   * @remarks
   * Provides the details of the GuardDuty administrator account associated with the current
   * GuardDuty member account. Based on the type of account that runs this API, the following list
   * shows how the API behavior varies: When the GuardDuty administrator account runs this API, it
   * will return success (HTTP 200) but no content. When a member account runs this API, it will
   * return the details of the GuardDuty administrator account that is associated with this calling
   * member account. When an individual account (not associated with an organization) runs this API,
   * it will return success (HTTP 200) but no content.
   *
   * @returns Success
   *
   * @throws {@link AdministratorApi.GetAdministratorAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAdministratorAccount(
    request: AdministratorApi.GetAdministratorAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAdministratorAccountResponse, AdministratorApi.GetAdministratorAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAdministratorAccountResponseSchema },
        errorFactory: AdministratorApi.GetAdministratorAccountError,
      },
      options,
    );
  }
}

export namespace AdministratorApi {
  export type AcceptAdministratorInvitationRequest = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
    body?: DetectorAdministratorRequest;
  };

  export class AcceptAdministratorInvitationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptAdministratorInvitationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateFromAdministratorAccountRequest = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class DisassociateFromAdministratorAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateFromAdministratorAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetAdministratorAccountRequest = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class GetAdministratorAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAdministratorAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
