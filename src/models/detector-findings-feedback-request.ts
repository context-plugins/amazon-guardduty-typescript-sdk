import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedbackSchema, type Feedback } from "./feedback.js";

export type DetectorFindingsFeedbackRequest = {
  /** The IDs of the findings that you want to mark as useful or not useful. */
  findingIds: string[];
  /** The feedback for the finding. */
  feedback: Feedback;
  /** Additional feedback about the GuardDuty findings. */
  comments?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsFeedbackRequestSchema: Schema<DetectorFindingsFeedbackRequest> =
  s.object<DetectorFindingsFeedbackRequest>(
    {
      findingIds: s.array(s.string()),
      feedback: feedbackSchema,
      comments: s.optional(s.string()),
      _keysMap: {
        findingIds: "FindingIds",
        feedback: "Feedback",
        comments: "Comments",
      },
    },
    { additionalProperties: s.json() },
  );
