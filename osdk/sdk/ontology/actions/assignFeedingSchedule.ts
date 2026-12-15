import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignFeedingSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedQuantityKg: {
      displayName: 'FeedQuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    feedType: {
      displayName: 'FeedType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotAssigned: {
      displayName: 'RobotAssigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleStatus: {
      displayName: 'ScheduleStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a feeding schedule entry for a herd, assigning the farm-logistics robot if available.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedQuantityKg: ActionParam.PrimitiveType<'double'>;

    readonly feedType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotAssigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly scheduleStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a feeding schedule entry for a herd, assigning the farm-logistics robot if available.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignFeedingSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignFeedingSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a feeding schedule entry for a herd, assigning the farm-logistics robot if available.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feedQuantityKg
 * @param {ActionParam.PrimitiveType<"string">} feedType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [herdId]
 * @param {ActionParam.PrimitiveType<"boolean">} [robotAssigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"string">} [scheduleStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignFeedingSchedule extends ActionDefinition<assignFeedingSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignFeedingSchedule';
    description: 'Creates or updates a feeding schedule entry for a herd, assigning the farm-logistics robot if available.';
    displayName: 'Assign Feeding Schedule';
    modifiedEntities: {
      FeedingSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignFeedingSchedule.ParamsDefinition;
    rid: 'ri.action.assign-feeding-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-feeding-schedule';

    signatures: assignFeedingSchedule.Signatures;
  };
  apiName: 'assignFeedingSchedule';
  type: 'action';
  unsanitizedApiName: 'assign-feeding-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignFeedingSchedule: assignFeedingSchedule = {
  apiName: 'assignFeedingSchedule',
  type: 'action',
  unsanitizedApiName: 'assign-feeding-schedule',
  osdkMetadata: $osdkMetadata,
};
