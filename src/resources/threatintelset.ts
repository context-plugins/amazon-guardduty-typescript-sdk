import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createThreatIntelSetResponseSchema,
  type CreateThreatIntelSetResponse,
} from "../models/create-threat-intel-set-response.js";
import {
  detectorThreatintelsetRequestUpdateThreatIntelSetSchema,
  type DetectorThreatintelsetRequestUpdateThreatIntelSet,
} from "../models/detector-threatintelset-request-update-threat-intel-set.js";
import {
  detectorThreatintelsetRequestSchema,
  type DetectorThreatintelsetRequest,
} from "../models/detector-threatintelset-request.js";
import {
  getThreatIntelSetResponseSchema,
  type GetThreatIntelSetResponse,
} from "../models/get-threat-intel-set-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listThreatIntelSetsResponseSchema,
  type ListThreatIntelSetsResponse,
} from "../models/list-threat-intel-sets-response.js";
import type { Servers } from "../servers.js";

export class Threatintelset {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Threat Intel Set
   *
   * @remarks
   * Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses.
   * GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account
   * can use this operation.
   *
   * @returns Success
   *
   * @throws {@link Threatintelset.CreateThreatIntelSet2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThreatIntelSet2(
    request: Threatintelset.CreateThreatIntelSet2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateThreatIntelSetResponse, Threatintelset.CreateThreatIntelSet2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatintelsetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createThreatIntelSetResponseSchema },
        errorFactory: Threatintelset.CreateThreatIntelSet2Error,
      },
      options,
    );
  }

  /**
   * Delete Threat Intel Set
   *
   * @remarks
   * Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Threatintelset.DeleteThreatIntelSet2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThreatIntelSet2(
    request: Threatintelset.DeleteThreatIntelSet2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Threatintelset.DeleteThreatIntelSet2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Threatintelset.DeleteThreatIntelSet2Error,
      },
      options,
    );
  }

  /**
   * Get Threat Intel Set
   *
   * @remarks
   * Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Threatintelset.GetThreatIntelSet2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThreatIntelSet2(
    request: Threatintelset.GetThreatIntelSet2Request,
    options?: RequestOptions,
  ): ApiPromise<GetThreatIntelSetResponse, Threatintelset.GetThreatIntelSet2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getThreatIntelSetResponseSchema },
        errorFactory: Threatintelset.GetThreatIntelSet2Error,
      },
      options,
    );
  }

  /**
   * List Threat Intel Sets
   *
   * @remarks
   * Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use
   * this operation from a member account, the ThreatIntelSets associated with the administrator
   * account are returned.
   *
   * @returns Success
   *
   * @throws {@link Threatintelset.ListThreatIntelSets2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThreatIntelSets2(
    request: Threatintelset.ListThreatIntelSets2Request,
    options?: RequestOptions,
  ): ApiPromise<ListThreatIntelSetsResponse, Threatintelset.ListThreatIntelSets2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThreatIntelSetsResponseSchema },
        errorFactory: Threatintelset.ListThreatIntelSets2Error,
      },
      options,
    );
  }

  /**
   * Update Threat Intel Set
   *
   * @remarks
   * Updates the ThreatIntelSet specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Threatintelset.UpdateThreatIntelSet2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThreatIntelSet2(
    request: Threatintelset.UpdateThreatIntelSet2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Threatintelset.UpdateThreatIntelSet2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatintelsetRequestUpdateThreatIntelSetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Threatintelset.UpdateThreatIntelSet2Error,
      },
      options,
    );
  }
}

export namespace Threatintelset {
  export type CreateThreatIntelSet2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create a
     * threatIntelSet. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorThreatintelsetRequest;
  };

  export class CreateThreatIntelSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThreatIntelSet2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteThreatIntelSet2Request = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the threatIntelSet that you want to delete. */
    threatIntelSetId: string;
  };

  export class DeleteThreatIntelSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThreatIntelSet2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetThreatIntelSet2Request = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the threatIntelSet that you want to get. */
    threatIntelSetId: string;
  };

  export class GetThreatIntelSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThreatIntelSet2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListThreatIntelSets2Request = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter to paginate results in the response. Set the value of this
     * parameter to null on your first call to the list action. For subsequent calls to the action,
     * fill nextToken in the request with the value of NextToken from the previous response to
     * continue listing data.
     */
    nextToken?: string;
  };

  export class ListThreatIntelSets2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThreatIntelSets2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateThreatIntelSet2Request = {
    /**
     * The detectorID that specifies the GuardDuty service whose ThreatIntelSet you want to update.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that specifies the ThreatIntelSet that you want to update. */
    threatIntelSetId: string;
    body?: DetectorThreatintelsetRequestUpdateThreatIntelSet;
  };

  export class UpdateThreatIntelSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThreatIntelSet2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
