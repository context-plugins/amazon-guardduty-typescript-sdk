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
  detectorMasterRequestSchema,
  type DetectorMasterRequest,
} from "../models/detector-master-request.js";
import {
  getMasterAccountResponseSchema,
  type GetMasterAccountResponse,
} from "../models/get-master-account-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import type { Servers } from "../servers.js";

export class MasterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Invitation
   *
   * @remarks
   * Accepts the invitation to be monitored by a GuardDuty administrator account.
   *
   * @returns Success
   *
   * @throws {@link MasterApi.AcceptInvitation2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  acceptInvitation2(
    request: MasterApi.AcceptInvitation2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MasterApi.AcceptInvitation2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMasterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MasterApi.AcceptInvitation2Error,
      },
      options,
    );
  }

  /**
   * Disassociate From Master Account
   *
   * @remarks
   * Disassociates the current GuardDuty member account from its administrator account. When you
   * disassociate an invited member from a GuardDuty delegated administrator, the member account
   * details obtained from the CreateMembers API, including the associated email addresses, are
   * retained. This is done so that the delegated administrator can invoke the InviteMembers API
   * without the need to invoke the CreateMembers API again. To remove the details associated with a
   * member account, the delegated administrator must invoke the DeleteMembers API.
   *
   * @returns Success
   *
   * @throws {@link MasterApi.DisassociateFromMasterAccount2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  disassociateFromMasterAccount2(
    request: MasterApi.DisassociateFromMasterAccount2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MasterApi.DisassociateFromMasterAccount2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MasterApi.DisassociateFromMasterAccount2Error,
      },
      options,
    );
  }

  /**
   * Get Master Account
   *
   * @remarks
   * Provides the details for the GuardDuty administrator account associated with the current
   * GuardDuty member account.
   *
   * @returns Success
   *
   * @throws {@link MasterApi.GetMasterAccount2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  getMasterAccount2(
    request: MasterApi.GetMasterAccount2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMasterAccountResponse, MasterApi.GetMasterAccount2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMasterAccountResponseSchema },
        errorFactory: MasterApi.GetMasterAccount2Error,
      },
      options,
    );
  }
}

export namespace MasterApi {
  export type AcceptInvitation2Request = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMasterRequest;
  };

  export class AcceptInvitation2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInvitation2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateFromMasterAccount2Request = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class DisassociateFromMasterAccount2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateFromMasterAccount2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMasterAccount2Request = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
  };

  export class GetMasterAccount2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMasterAccount2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
