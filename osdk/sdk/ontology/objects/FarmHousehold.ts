import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LivestockHerd } from './LivestockHerd.js';
import type { HouseholdTask } from './HouseholdTask.js';
import type { SupplyProcurement } from './SupplyProcurement.js';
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

export namespace FarmHousehold {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foodSecurityLevel'
    | 'governanceStatus'
    | 'householdId'
    | 'householdName'
    | 'laborCapacity'
    | 'regionCode'
    | 'registrationTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly herdRecords: LivestockHerd.ObjectSet;
    readonly procurementRecords: SupplyProcurement.ObjectSet;
    readonly taskRecords: HouseholdTask.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FoodSecurityLevel'
     */
    readonly foodSecurityLevel: $PropType['string'] | undefined;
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
    readonly householdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HouseholdName'
     */
    readonly householdName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaborCapacity'
     */
    readonly laborCapacity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationTimestamp'
     */
    readonly registrationTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FarmHousehold, FarmHousehold.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarmHousehold.Props = keyof FarmHousehold.Props,
  > = $Osdk.Instance<FarmHousehold, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FarmHousehold.Props = keyof FarmHousehold.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FarmHousehold extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FarmHousehold';
  primaryKeyApiName: 'householdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FarmHousehold.ObjectSet;
    props: FarmHousehold.Props;
    linksType: FarmHousehold.Links;
    strictProps: FarmHousehold.StrictProps;
    requiredProps: 'householdId';
    apiName: 'FarmHousehold';
    description: 'A subsistence farming household that owns and manages livestock for household consumption.';
    displayName: 'Farm Household';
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
      herdRecords: $ObjectMetadata.Link<LivestockHerd, true>;
      procurementRecords: $ObjectMetadata.Link<SupplyProcurement, true>;
      taskRecords: $ObjectMetadata.Link<HouseholdTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'householdId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FoodSecurityLevel'
       */
      foodSecurityLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
      householdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdName'
       */
      householdName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaborCapacity'
       */
      laborCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationTimestamp'
       */
      registrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.FarmHousehold';
    status: 'ACTIVE';
    titleProperty: 'householdId';
    type: 'object';
    visibility: undefined;
  };
}

export const FarmHousehold = {
  type: 'object',
  apiName: 'FarmHousehold',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'householdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FarmHousehold',
  },
} satisfies FarmHousehold & { internalDoNotUseMetadata: { rid: string } } as FarmHousehold;
