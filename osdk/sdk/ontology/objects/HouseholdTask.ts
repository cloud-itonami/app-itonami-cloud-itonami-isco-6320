import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmHousehold } from './FarmHousehold.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HouseholdTask {
  export type PropertyKeys =
    | 'assignedLaborer'
    | 'completionTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'householdId'
    | 'taskDescription'
    | 'taskId'
    | 'taskPriority'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly householdRecord: $SingleLinkAccessor<FarmHousehold>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedLaborer'
     */
    readonly assignedLaborer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletionTimestamp'
     */
    readonly completionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedHours'
     */
    readonly estimatedHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdId'
     */
    readonly householdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaskPriority'
     */
    readonly taskPriority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HouseholdTask, HouseholdTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdTask.Props = keyof HouseholdTask.Props,
  > = $Osdk.Instance<HouseholdTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdTask.Props = keyof HouseholdTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HouseholdTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HouseholdTask';
  primaryKeyApiName: 'taskId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HouseholdTask.ObjectSet;
    props: HouseholdTask.Props;
    linksType: HouseholdTask.Links;
    strictProps: HouseholdTask.StrictProps;
    requiredProps: 'taskId';
    apiName: 'HouseholdTask';
    description: 'A labor task assigned to household members for farm operations.';
    displayName: 'Household Task';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      householdRecord: $ObjectMetadata.Link<FarmHousehold, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taskId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedLaborer'
       */
      assignedLaborer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletionTimestamp'
       */
      completionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedHours'
       */
      estimatedHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdId'
       */
      householdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskPriority'
       */
      taskPriority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HouseholdTask';
    status: 'ACTIVE';
    titleProperty: 'taskId';
    type: 'object';
    visibility: undefined;
  };
}

export const HouseholdTask = {
  type: 'object',
  apiName: 'HouseholdTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taskId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HouseholdTask',
  },
} satisfies HouseholdTask & { internalDoNotUseMetadata: { rid: string } } as HouseholdTask;
