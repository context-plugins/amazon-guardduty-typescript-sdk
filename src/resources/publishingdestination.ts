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
  createPublishingDestinationResponseSchema,
  type CreatePublishingDestinationResponse,
} from "../models/create-publishing-destination-response.js";
import {
  describePublishingDestinationResponseSchema,
  type DescribePublishingDestinationResponse,
} from "../models/describe-publishing-destination-response.js";
import {
  detectorPublishingDestinationRequestUpdatePublishingDestinationSchema,
  type DetectorPublishingDestinationRequestUpdatePublishingDestination,
} from "../models/detector-publishing-destination-request-update-publishing-destination.js";
import {
  detectorPublishingDestinationRequestSchema,
  type DetectorPublishingDestinationRequest,
} from "../models/detector-publishing-destination-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listPublishingDestinationsResponseSchema,
  type ListPublishingDestinationsResponse,
} from "../models/list-publishing-destinations-response.js";
import type { Servers } from "../servers.js";

export class Publishingdestination {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Publishing Destination
   *
   * @remarks
   * Creates a publishing destination where you can export your GuardDuty findings. Before you start
   * exporting the findings, the destination resource must exist.
   *
   * @returns Success
   *
   * @throws {@link Publishingdestination.CreatePublishingDestination2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPublishingDestination2(
    request: Publishingdestination.CreatePublishingDestination2Request,
    options?: RequestOptions,
  ): ApiPromise<
    CreatePublishingDestinationResponse,
    Publishingdestination.CreatePublishingDestination2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorPublishingDestinationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPublishingDestinationResponseSchema },
        errorFactory: Publishingdestination.CreatePublishingDestination2Error,
      },
      options,
    );
  }

  /**
   * Delete Publishing Destination
   *
   * @remarks
   * Deletes the publishing definition with the specified destinationId.
   *
   * @returns Success
   *
   * @throws {@link Publishingdestination.DeletePublishingDestination2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePublishingDestination2(
    request: Publishingdestination.DeletePublishingDestination2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Publishingdestination.DeletePublishingDestination2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Publishingdestination.DeletePublishingDestination2Error,
      },
      options,
    );
  }

  /**
   * Describe Publishing Destination
   *
   * @remarks
   * Returns information about the publishing destination specified by the provided destinationId.
   *
   * @returns Success
   *
   * @throws {@link Publishingdestination.DescribePublishingDestination2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePublishingDestination2(
    request: Publishingdestination.DescribePublishingDestination2Request,
    options?: RequestOptions,
  ): ApiPromise<
    DescribePublishingDestinationResponse,
    Publishingdestination.DescribePublishingDestination2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePublishingDestinationResponseSchema },
        errorFactory: Publishingdestination.DescribePublishingDestination2Error,
      },
      options,
    );
  }

  /**
   * List Publishing Destinations
   *
   * @remarks
   * Returns a list of publishing destinations associated with the specified detectorId.
   *
   * @returns Success
   *
   * @throws {@link Publishingdestination.ListPublishingDestinations2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPublishingDestinations2(
    request: Publishingdestination.ListPublishingDestinations2Request,
    options?: RequestOptions,
  ): ApiPromise<ListPublishingDestinationsResponse, Publishingdestination.ListPublishingDestinations2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination"),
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
        success: { kind: "json", schema: listPublishingDestinationsResponseSchema },
        errorFactory: Publishingdestination.ListPublishingDestinations2Error,
      },
      options,
    );
  }

  /**
   * Update Publishing Destination
   *
   * @remarks
   * Updates information about the publishing destination specified by the destinationId.
   *
   * @returns Success
   *
   * @throws {@link Publishingdestination.UpdatePublishingDestination2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePublishingDestination2(
    request: Publishingdestination.UpdatePublishingDestination2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Publishingdestination.UpdatePublishingDestination2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => detectorPublishingDestinationRequestUpdatePublishingDestinationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Publishingdestination.UpdatePublishingDestination2Error,
      },
      options,
    );
  }
}

export namespace Publishingdestination {
  export type CreatePublishingDestination2Request = {
    /**
     * The ID of the GuardDuty detector associated with the publishing destination. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorPublishingDestinationRequest;
  };

  export class CreatePublishingDestination2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePublishingDestination2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeletePublishingDestination2Request = {
    /**
     * The unique ID of the detector associated with the publishing destination to delete. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to delete. */
    destinationId: string;
  };

  export class DeletePublishingDestination2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePublishingDestination2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DescribePublishingDestination2Request = {
    /**
     * The unique ID of the detector associated with the publishing destination to retrieve. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to retrieve. */
    destinationId: string;
  };

  export class DescribePublishingDestination2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePublishingDestination2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListPublishingDestinations2Request = {
    /**
     * The detector ID for which you want to retrieve the publishing destination. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request to a list action. For subsequent calls, use the
     * NextToken value returned from the previous request to continue listing results after the
     * first page.
     */
    nextToken?: string;
  };

  export class ListPublishingDestinations2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPublishingDestinations2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdatePublishingDestination2Request = {
    /**
     * The ID of the detector associated with the publishing destinations to update. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to update. */
    destinationId: string;
    body?: DetectorPublishingDestinationRequestUpdatePublishingDestination;
  };

  export class UpdatePublishingDestination2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePublishingDestination2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
