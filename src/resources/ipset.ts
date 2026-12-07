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
import { createIpSetResponseSchema, type CreateIpSetResponse } from "../models/create-ip-set-response.js";
import {
  detectorIpsetRequestUpdateIpSetSchema,
  type DetectorIpsetRequestUpdateIpSet,
} from "../models/detector-ipset-request-update-ip-set.js";
import { detectorIpsetRequestSchema, type DetectorIpsetRequest } from "../models/detector-ipset-request.js";
import { getIpSetResponseSchema, type GetIpSetResponse } from "../models/get-ip-set-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listIpSetsResponseSchema, type ListIpSetsResponse } from "../models/list-ip-sets-response.js";
import type { Servers } from "../servers.js";

export class Ipset {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create IPSet
   *
   * @remarks
   * Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet
   * is a list of IP addresses that are trusted for secure communication with Amazon Web Services
   * infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are
   * included in IPSets. Only users from the administrator account can use this operation.
   *
   * @returns Success
   *
   * @throws {@link Ipset.CreateIpSet2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIpSet2(
    request: Ipset.CreateIpSet2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateIpSetResponse, Ipset.CreateIpSet2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorIpsetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIpSetResponseSchema },
        errorFactory: Ipset.CreateIpSet2Error,
      },
      options,
    );
  }

  /**
   * Delete IPSet
   *
   * @remarks
   * Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console
   * user interface.
   *
   * @returns Success
   *
   * @throws {@link Ipset.DeleteIpSet2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIpSet2(
    request: Ipset.DeleteIpSet2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ipset.DeleteIpSet2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ipset.DeleteIpSet2Error,
      },
      options,
    );
  }

  /**
   * Get IPSet
   *
   * @remarks
   * Retrieves the IPSet specified by the ipSetId.
   *
   * @returns Success
   *
   * @throws {@link Ipset.GetIpSet2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIpSet2(
    request: Ipset.GetIpSet2Request,
    options?: RequestOptions,
  ): ApiPromise<GetIpSetResponse, Ipset.GetIpSet2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIpSetResponseSchema },
        errorFactory: Ipset.GetIpSet2Error,
      },
      options,
    );
  }

  /**
   * List IPSets
   *
   * @remarks
   * Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this
   * operation from a member account, the IPSets returned are the IPSets from the associated
   * administrator account.
   *
   * @returns Success
   *
   * @throws {@link Ipset.ListIpSets2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIpSets2(
    request: Ipset.ListIpSets2Request,
    options?: RequestOptions,
  ): ApiPromise<ListIpSetsResponse, Ipset.ListIpSets2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset"),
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
        success: { kind: "json", schema: listIpSetsResponseSchema },
        errorFactory: Ipset.ListIpSets2Error,
      },
      options,
    );
  }

  /**
   * Update IPSet
   *
   * @remarks
   * Updates the IPSet specified by the IPSet ID.
   *
   * @returns Success
   *
   * @throws {@link Ipset.UpdateIpSet2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIpSet2(
    request: Ipset.UpdateIpSet2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ipset.UpdateIpSet2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorIpsetRequestUpdateIpSetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ipset.UpdateIpSet2Error,
      },
      options,
    );
  }
}

export namespace Ipset {
  export type CreateIpSet2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create an IPSet.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorIpsetRequest;
  };

  export class CreateIpSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIpSet2Error> = [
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

  export type DeleteIpSet2Request = {
    /**
     * The unique ID of the detector associated with the IPSet. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the IPSet to delete. */
    ipSetId: string;
  };

  export class DeleteIpSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIpSet2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetIpSet2Request = {
    /**
     * The unique ID of the detector that is associated with the IPSet. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The unique ID of the IPSet to retrieve. */
    ipSetId: string;
  };

  export class GetIpSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIpSet2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListIpSets2Request = {
    /**
     * The unique ID of the detector that is associated with IPSet. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items you want in the response.
     * The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListIpSets2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIpSets2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateIpSet2Request = {
    /**
     * The detectorID that specifies the GuardDuty service whose IPSet you want to update. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that specifies the IPSet that you want to update. */
    ipSetId: string;
    body?: DetectorIpsetRequestUpdateIpSet;
  };

  export class UpdateIpSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIpSet2Error> = [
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
